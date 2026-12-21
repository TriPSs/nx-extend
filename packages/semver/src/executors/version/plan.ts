import { realpath } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { gt, inc, lt, prerelease, rcompare, valid, validRange } from 'semver'

import type { GitClient } from './git'
import type { ReleaseValues, VersionOptions } from './options'
import type { ExecutorContext } from '@nx/devkit'

import { parseCommits, prependChangelog, recommendedBump, releaseNotes } from './commits'
import { gitClient, readReleaseFile, repositoryPath } from './git'
import { legacyReleaseCommit, updatedDependencies } from './history'

interface PackageManifest {
  name: string
  version: string
}

interface ReleaseProject {
  directory: string
  manifest: PackageManifest
  previous: string
}

export interface ReleaseFile {
  path: string
  gitPath: string
  previous?: string
  contents: string
}

export interface ReleasePlan {
  git: GitClient
  head: string
  currentVersion: string
  release?: {
    values: ReleaseValues
    files: ReleaseFile[]
    commitMessage: string
  }
}

async function releaseProjects(context: ExecutorContext, repositoryRoot: string, sync: boolean): Promise<ReleaseProject[]> {
  const configs = context.projectsConfigurations.projects
  const roots = sync
    ? [context.root, ...Object.values(configs).map(project => resolve(context.root, project.root))]
    : [resolve(context.root, configs[context.projectName].root)]
  const projects = []
  const seen = new Set<string>()

  for (const root of roots) {
    const directory = await realpath(root)
    repositoryPath(repositoryRoot, directory)

    if (seen.has(directory)) continue
    seen.add(directory)

    const previous = await readReleaseFile(join(directory, 'package.json'), sync)
    if (previous === undefined) continue

    const manifest = JSON.parse(previous)

    if (sync && manifest && typeof manifest === 'object' && !Array.isArray(manifest) && manifest.version === undefined) continue

    if (!manifest || typeof manifest.name !== 'string' || !manifest.name.trim()
      || typeof manifest.version !== 'string' || valid(manifest.version) !== manifest.version) {
      throw new Error(`Release requires a package.json with a name and a valid version in ${directory}.`)
    }

    projects.push({ directory, manifest, previous })
  }

  if (!projects.length) throw new Error('No versioned package manifests were found.')

  return projects
}

function nextVersion(current: string, bump: string, preid?: string): string | null {
  if (bump !== 'major' && bump !== 'minor' && bump !== 'patch') return valid(bump) === bump ? bump : null

  const stable = inc(current, bump)
  if (!preid || !stable) return stable

  // Keep incrementing the current prerelease while it covers the selected bump.
  return prerelease(current) && inc(current, 'patch') === stable
    ? inc(current, 'prerelease', preid)
    : valid(`${stable}-${preid}.0`)
}

export async function planRelease(options: VersionOptions, context: ExecutorContext): Promise<ReleasePlan> {
  const workspaceRoot = await realpath(context.root)
  const repositoryRoot = await realpath(await gitClient(workspaceRoot)(['rev-parse', '--show-toplevel']))
  const git = gitClient(repositoryRoot)

  if (await git(['rev-parse', '--is-shallow-repository']) === 'true') {
    throw new Error('Releases require full Git history and tags. Use a full checkout before releasing.')
  }

  if (options.preid !== undefined && !valid(`0.0.0-${options.preid}.0`)) {
    throw new Error('preid must be a valid semantic version prerelease identifier.')
  }

  const head = await git(['rev-parse', '--verify', 'HEAD'])
  const projects = await releaseProjects(context, repositoryRoot, options.syncVersions ?? false)
  const name = context.projectName
  const prefix = (options.tagPrefix ?? (options.syncVersions ? 'v' : '{projectName}@')).replaceAll('{projectName}', name)
  const previousTag = (await git(['tag', '--merged', head])).split('\n')
    .filter(tag => tag.startsWith(prefix) && valid(tag.slice(prefix.length)) === tag.slice(prefix.length))
    .sort((left, right) => rcompare(left.slice(prefix.length), right.slice(prefix.length)))[0]
  const manifestVersion = projects.map(({ manifest }) => manifest.version).sort(rcompare)[0]
  let currentVersion = previousTag?.slice(prefix.length) ?? manifestVersion
  let previousRef = previousTag ? `refs/tags/${previousTag}` : undefined

  if (!options.syncVersions && (!previousRef || gt(manifestVersion, currentVersion))) {
    const manifestPath = repositoryPath(repositoryRoot, join(projects[0].directory, 'package.json'))
    const releaseCommit = await legacyReleaseCommit(git, name, manifestVersion, manifestPath)

    if (releaseCommit) {
      previousRef = releaseCommit
      currentVersion = manifestVersion
    }
  }

  for (const { manifest, directory } of projects) {
    if (previousTag && manifest.version !== currentVersion && (!options.skipCommit || gt(manifest.version, currentVersion))) {
      throw new Error(`Package version ${manifest.version} in ${directory} differs from the latest reachable release ${previousTag}.`)
    }
  }

  const historyPath = repositoryPath(repositoryRoot, options.syncVersions ? workspaceRoot : projects[0].directory)
  const commitsFor = async (path: string) => parseCommits(await git([
    'log', '--no-merges', '--format=%H%x00%B%x00', previousRef ? `${previousRef}..${head}` : head,
    '--', path
  ]))
  const commits = await commitsFor(historyPath)
  const updates = options.trackDeps && previousRef && !options.syncVersions && !options.releaseAs
    ? await updatedDependencies(git, context, repositoryRoot, previousRef, head)
    : []
  const bump = options.releaseAs ?? await recommendedBump(commits) ?? (updates.length ? 'patch' : undefined)
  const plan: ReleasePlan = { git, head, currentVersion }

  if (bump === undefined) return plan

  const version = nextVersion(currentVersion, bump, options.preid)
  if (!version) throw new Error('releaseAs must be major, minor, patch, or an exact semantic version.')

  if (lt(version, currentVersion) || (previousRef && !gt(version, currentVersion))) {
    throw new Error(`Release version ${version} must be newer than ${currentVersion}.`)
  }

  const tag = `${prefix}${version}`
  if (tag.startsWith('-')) throw new Error('Release tags must begin with a character other than a dash.')

  await git(['check-ref-format', `refs/tags/${tag}`])
  if (await git(['tag', '--list', tag])) throw new Error(`Release tag already exists: ${tag}`)

  const date = new Date().toISOString().slice(0, 10)
  const projectNotes = await releaseNotes(version, commits, date)
  const notes = updates.length ? `${projectNotes.trimEnd()}\n\n### Dependency updates\n\n${updates.join('\n')}\n` : projectNotes
  const files: ReleaseFile[] = projects.map(({ directory, manifest, previous }) => {
    const path = join(directory, 'package.json')
    return {
      path,
      gitPath: repositoryPath(repositoryRoot, path),
      previous,
      contents: JSON.stringify({ ...manifest, version }, null, 2) + '\n'
    }
  })
  const changelogRoots = new Set([
    ...(options.syncVersions ? [workspaceRoot] : []),
    ...(!options.skipProjectChangelog ? projects.map(({ directory }) => directory) : [])
  ])

  for (const directory of changelogRoots) {
    const path = join(directory, 'CHANGELOG.md')
    const previous = await readReleaseFile(path, true)
    const changelogPath = repositoryPath(repositoryRoot, directory)
    const entry = changelogPath === historyPath ? notes : await releaseNotes(version, await commitsFor(changelogPath), date)

    files.push({ path, gitPath: repositoryPath(repositoryRoot, path), previous, contents: prependChangelog(previous ?? '', entry) })
  }

  const identifiers = prerelease(version) ?? []
  const preid = (identifiers.length > 1 && typeof identifiers.at(-1) === 'number'
    ? identifiers.slice(0, -1) : identifiers).join('.')
  const npmTag = preid ? (validRange(preid) || preid === 'latest' ? 'next' : preid) : 'latest'

  plan.release = {
    files,
    commitMessage: (options.commitMessageFormat ?? 'chore({projectName}): Release {version}')
      .replace(/\{(projectName|version)\}/g, (_, field) => field === 'version' ? version : name),
    values: {
      projectName: name,
      version,
      tag,
      previousTag: previousTag ?? '',
      preid,
      npmTag,
      prerelease: identifiers.length > 0,
      notes,
      dryRun: options.dryRun ?? false
    }
  }

  return plan
}
