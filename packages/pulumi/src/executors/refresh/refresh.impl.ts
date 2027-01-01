import { ExecutorContext, workspaceRoot } from '@nx/devkit'
import { booleanFlag, buildCommand, flag } from '@nx-extend/core'
import { execSync } from 'child_process'
import { join } from 'path'
import { which } from 'shelljs'

export interface RefreshOptions {
  stack?: string,
  skipPreview?: boolean,
  yes?: boolean,
  root?: string,
}

export default async function createExecutor(
  options: RefreshOptions,
  context: ExecutorContext
): Promise<{ success: boolean }> {
  if (!which('pulumi')) {
    throw new Error('pulumi is not installed!')
  }

  const { sourceRoot } = context.projectsConfigurations.projects[context.projectName]

  execSync(buildCommand([
    'PULUMI_EXPERIMENTAL=true',
    'pulumi refresh --suppress-progress',
    flag('stack', options.stack),
    booleanFlag('skip-preview', options.skipPreview),
    booleanFlag('yes', options.yes)
  ]), {
    cwd: join(workspaceRoot, options.root ?? sourceRoot),
    stdio: 'inherit'
  })

  return { success: true }
}
