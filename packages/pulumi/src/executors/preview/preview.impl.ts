import { ExecutorContext, workspaceRoot } from '@nx/devkit'
import { booleanFlag, buildCommand, flag } from '@nx-extend/core'
import { execSync } from 'child_process'
import { join } from 'path'
import { which } from 'shelljs'

export interface PreviewOptions {
  stack?: string
  root?: string

  expectNoChanges?: boolean
}

export default async function creatExecutor(
  options: PreviewOptions,
  context: ExecutorContext
): Promise<{ success: boolean }> {
  if (!which('pulumi')) {
    throw new Error('pulumi is not installed!')
  }

  const { sourceRoot } = context.projectsConfigurations.projects[context.projectName]

  execSync(buildCommand([
    'PULUMI_EXPERIMENTAL=true',
    'pulumi preview --diff --suppress-progress',
    flag('stack', options.stack),
    booleanFlag('expect-no-changes', options.expectNoChanges)
  ]), {
    cwd: join(workspaceRoot, options.root ?? sourceRoot),
    stdio: 'inherit'
  })

  return { success: true }
}
