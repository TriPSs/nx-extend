import { logger, readJsonFile } from '@nx/devkit'
import { getOutputDirectoryFromBuildTarget } from '@nx-extend/core'
import { sync as spawnSync } from 'cross-spawn'
import { join, resolve } from 'node:path'

import type { ExecutorContext } from '@nx/devkit'

export interface PublishOptions {
  packageRoot?: string
  buildTarget?: string
  access?: 'public' | 'restricted'
  tag?: string
  registry?: string
  provenance?: boolean
  dryRun?: boolean
  skipExistingVersion?: boolean
}

interface PublishManifest {
  name: string
  version: string
  private?: boolean
  publishConfig?: { registry?: string }
}

function isPublished(manifest: PublishManifest, cwd: string, registry?: string): boolean {
  const packageVersion = `${manifest.name}@${manifest.version}`
  const args = ['view', '--json', '--workspaces=false', '--prefer-online']
  if (registry) args.push(`--registry=${registry}`)
  args.push('--', packageVersion, 'version')

  const result = spawnSync('npm', args, { cwd, encoding: 'utf8' })
  if (result.error) {
    throw new Error(`Could not check the registry for ${packageVersion}.`, { cause: result.error })
  }

  let response
  try {
    response = JSON.parse(result.stdout?.trim() || 'null')
  } catch (error) {
    throw new Error(`npm view returned an invalid response for ${packageVersion}.`, { cause: error })
  }

  if (result.status === 0) return response === manifest.version
  if (response?.error?.code === 'E404') return false

  throw new Error(`npm view failed for ${packageVersion} (${response?.error?.code ?? `exit ${result.status}`}).`)
}

export default async function publish(options: PublishOptions, context: ExecutorContext): Promise<{ success: boolean }> {
  const project = context.projectsConfigurations.projects[context.projectName]
  const buildTarget = options.buildTarget ?? (project.targets?.build ? 'build' : undefined)
  let directory = options.packageRoot ?? project.root

  if (!options.packageRoot && buildTarget) {
    directory = getOutputDirectoryFromBuildTarget(context, buildTarget, { useDeclaredOutputs: true })

    if (!directory) {
      throw new Error(`Build target "${buildTarget}" has no single package output directory. Set packageRoot explicitly.`)
    }
  }

  const cwd = resolve(context.root, directory)
  const manifest = readJsonFile<PublishManifest>(join(cwd, 'package.json'))

  if (!manifest.name || !manifest.version || manifest.private) {
    throw new Error(`Publishing requires a package.json with a name and version and private disabled in ${cwd}.`)
  }

  if (options.skipExistingVersion && !options.dryRun
    && isPublished(manifest, cwd, options.registry ?? manifest.publishConfig?.registry)) {
    logger.info(`${manifest.name}@${manifest.version} is already published.`)
    return { success: true }
  }

  const args = ['publish', '.', '--workspaces=false']

  for (const [key, value] of Object.entries({
    access: options.access,
    tag: options.tag,
    registry: options.registry,
    provenance: options.provenance,
    'dry-run': options.dryRun
  })) {
    if (value !== undefined) args.push(`--${key}=${value}`)
  }

  const result = spawnSync('npm', args, { cwd, stdio: 'inherit' })

  if (result.error) {
    throw new Error(`Could not run npm publish in ${cwd}: ${result.error.message}`, { cause: result.error })
  }

  return { success: result.status === 0 }
}
