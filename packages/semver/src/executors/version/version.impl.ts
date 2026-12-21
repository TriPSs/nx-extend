import { logger } from '@nx/devkit'
import { mkdtemp, open, realpath, rename, rm, stat, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'

import type { VersionOptions } from './options'
import type { ReleaseFile, ReleasePlan } from './plan'
import type { ExecutorContext } from '@nx/devkit'

import { gitClient, readReleaseFile } from './git'
import { planRelease } from './plan'
import { preparePostTargets, runPostTargets } from './post-targets'

async function writeReleaseFile(file: ReleaseFile): Promise<void> {
  if (await readReleaseFile(file.path, true) !== file.previous) {
    throw new Error(`Release file changed during planning: ${file.gitPath}`)
  }

  const temp = await mkdtemp(join(dirname(file.path), '.nx-extend-release-'))

  try {
    const staged = join(temp, basename(file.path))
    const mode = file.previous === undefined ? undefined : (await stat(file.path)).mode

    await writeFile(staged, file.contents, { mode })
    await rename(staged, file.path)
  } finally {
    await rm(temp, { recursive: true, force: true })
  }
}

async function commitRelease(plan: ReleasePlan, options: VersionOptions): Promise<string> {
  const { git, head, release } = plan
  const { files, values, commitMessage } = release
  const written: ReleaseFile[] = []
  let staged = false

  try {
    for (const file of files) {
      await writeReleaseFile(file)
      written.push(file)
    }

    await git(['add', '--', ...files.map(({ gitPath }) => gitPath)])
    staged = true

    if (!options.skipCommit) await git(['commit', '--allow-empty', '-m', commitMessage])

    const commit = await git(['rev-parse', 'HEAD'])
    await git(['tag', '-a', '-m', `Release ${values.tag}`, '--', values.tag, commit])
    return commit
  } catch (error) {
    try {
      if (await git(['rev-parse', 'HEAD']) !== head || await git(['tag', '--list', values.tag])) {
        throw new Error('Git already recorded release changes. Keep them and inspect the release commit and tag.', { cause: error })
      }

      for (const file of written) {
        if (await readReleaseFile(file.path, true) !== file.contents
          || (staged && await git(['show', `:${file.gitPath}`]) !== file.contents.replace(/\r?\n$/, ''))) {
          throw new Error(`Release file changed after it was written: ${file.gitPath}`, { cause: error })
        }
      }

      if (staged) await git(['restore', '--staged', '--', ...written.map(({ gitPath }) => gitPath)])

      for (const file of written.reverse()) {
        if (file.previous === undefined) {
          await rm(file.path)
        } else {
          await writeReleaseFile({ ...file, contents: file.previous, previous: file.contents })
        }
      }
    } catch (recoveryError) {
      throw new AggregateError([error, recoveryError], `Could not complete release ${values.tag}: ${(error as Error).message}. ${(recoveryError as Error).message}`, { cause: recoveryError })
    }

    throw error
  }
}

async function versionProject(options: VersionOptions, context: ExecutorContext): Promise<{ success: boolean }> {
  const plan = await planRelease(options, context)
  const { git, release } = plan

  if (!release) {
    logger.info(`No releasable commits for ${context.projectName}.`)
    return { success: true }
  }

  const { values } = release
  const targets = preparePostTargets(options.postTargets ?? [], context, values)
  logger.info(`${context.projectName}: ${plan.currentVersion} → ${values.version} (${values.tag})`)

  if (options.dryRun) {
    logger.info(values.notes)
    logger.info(`Dry run: would update ${release.files.length} file(s), create tag ${values.tag}, and run ${targets.length} post target(s).`)
    return { success: true }
  }

  if (await git(['status', '--porcelain', '--untracked-files=all'])) {
    throw new Error('Releases require a clean working tree and index.')
  }

  const remote = options.remote ?? 'origin'
  const branch = options.push && !options.skipCommit ? await git(['symbolic-ref', '--quiet', 'HEAD']) : undefined
  if (options.push) await git(['remote', 'get-url', '--', remote])

  if (await git(['rev-parse', 'HEAD']) !== plan.head) {
    throw new Error('Git HEAD changed during release planning. Try again.')
  }

  const commit = await commitRelease(plan, options)

  try {
    if (options.push) {
      const refs = [...(branch ? [`${commit}:${branch}`] : []), `refs/tags/${values.tag}:refs/tags/${values.tag}`]
      await git(['push', '--atomic', '--', remote, ...refs])
    }

    await runPostTargets(targets, context)
  } catch (error) {
    throw new Error(`Release ${values.tag} was tagged, but a push or post target failed. Keep the release and retry the failed step: ${(error as Error).message}`, { cause: error })
  }

  return { success: true }
}

export default async function version(options: VersionOptions, context: ExecutorContext): Promise<{ success: boolean }> {
  if (options.dryRun) return versionProject(options, context)

  const directory = await realpath(resolve(context.root, await gitClient(context.root)(['rev-parse', '--git-common-dir'])))
  const lockPath = join(directory, 'nx-extend-release.lock')
  let lock

  try {
    lock = await open(lockPath, 'wx')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
      throw new Error(`A release already holds ${lockPath}. Run releases for the same repository with --parallel=1.`, { cause: error })
    }

    throw error
  }

  try {
    await lock.writeFile(`${process.pid}\n`)
    return await versionProject(options, context)
  } finally {
    await lock.close()
    await rm(lockPath, { force: true })
  }
}
