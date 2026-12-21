import { resolve } from 'node:path'
import { gt, valid } from 'semver'

import type { GitClient } from './git'
import type { ExecutorContext } from '@nx/devkit'

import { repositoryPath } from './git'

export async function legacyReleaseCommit(git: GitClient, project: string, version: string, path: string): Promise<string | undefined> {
  const subject = `chore(${project}): release version ${version}`
  const log = await git(['log', '--no-merges', '--format=%H%x00%s', '--fixed-strings', `--grep=${subject}`, '--', path])

  for (const line of log.split('\n')) {
    const [sha, message] = line.split('\0')
    if (message !== subject) continue

    const manifest = JSON.parse(await git(['show', `${sha}:${path}`]))
    if (manifest.version === version) return sha
  }
}

export async function updatedDependencies(
  git: GitClient,
  context: ExecutorContext,
  repositoryRoot: string,
  previousRef: string,
  head: string
): Promise<string[]> {
  const projects = context.projectsConfigurations.projects
  const dependencies = context.projectGraph?.dependencies[context.projectName] ?? []
  const manifests = new Set<string>()

  for (const { target } of dependencies) {
    if (target === context.projectName || !projects[target]) continue

    manifests.add(repositoryPath(repositoryRoot, resolve(context.root, projects[target].root, 'package.json')))
  }

  if (!manifests.size) return []

  const changed = await git(['diff', '--name-only', '--diff-filter=M', '-z', previousRef, head, '--', ...manifests])
  const updates: string[] = []

  for (const path of changed.split('\0').filter(Boolean)) {
    const previous = JSON.parse(await git(['show', `${previousRef}:${path}`]))
    const current = JSON.parse(await git(['show', `${head}:${path}`]))

    if (valid(previous.version) && valid(current.version) && gt(current.version, previous.version)) {
      updates.push(`- ${current.name ?? path} ${previous.version} → ${current.version}`)
    }
  }

  return updates.sort()
}
