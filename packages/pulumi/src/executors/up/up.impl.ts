import { ExecutorContext, workspaceRoot } from '@nx/devkit'
import { booleanFlag, buildCommand, flag, USE_VERBOSE_LOGGING_MINIMAL } from '@nx-extend/core'
import { execSync } from 'child_process'
import { join } from 'path'
import { which } from 'shelljs'

export interface UpOptions {
  stack?: string,
  exclude?: string | string[]
  skipPreview?: boolean
  yes?: boolean
  suppressOutputs?: boolean
  json?: boolean
  root?: string
}

export default async function createExecutor(
  options: UpOptions,
  context: ExecutorContext
): Promise<{ success: boolean }> {
  if (!which('pulumi')) {
    throw new Error('pulumi is not installed!')
  }

  const { sourceRoot } = context.projectsConfigurations.projects[context.projectName]
  const exclude = typeof options.exclude === 'string' ? [options.exclude] : options.exclude ?? []

  execSync(buildCommand([
    'pulumi up --suppress-progress',
    flag('stack', options.stack),
    ...exclude.map((urn) => flag('exclude', `'${urn.replace(/'/g, "'\\''")}'`)),
    booleanFlag('skip-preview', options.skipPreview),
    booleanFlag('yes', options.yes),
    booleanFlag('suppress-outputs', options.suppressOutputs),
    booleanFlag('debug', USE_VERBOSE_LOGGING_MINIMAL),
    booleanFlag('json', options.json)
  ]), {
    cwd: join(workspaceRoot, options.root ?? sourceRoot),
    stdio: 'inherit'
  })

  return { success: true }
}
