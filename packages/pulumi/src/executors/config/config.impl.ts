import { ExecutorContext, workspaceRoot } from '@nx/devkit'
import { booleanFlag, buildCommand, flag } from '@nx-extend/core'
import { execSync } from 'child_process'
import { join } from 'path'
import { which } from 'shelljs'

export interface PreviewOptions {
  stack?: string
  root?: string
  parent?: string
  showSecrets?: boolean
  action: string
  secret?: boolean
  path?: boolean
  name?: string
  value?: string
}

export default async function configExecutor(
  options: PreviewOptions,
  context: ExecutorContext
): Promise<{ success: boolean }> {
  if (!which('pulumi')) {
    throw new Error('pulumi is not installed!')
  }

  const { sourceRoot } = context.projectsConfigurations.projects[context.projectName]

  execSync(buildCommand([
    'PULUMI_EXPERIMENTAL=true',
    'pulumi config',
    options.action,
    booleanFlag('show-secrets', options.showSecrets),
    booleanFlag('secret', options.secret),
    booleanFlag('path', options.path),
    options.name && options.value && `"${options.name}" "${options.value}"`,
    flag('stack', options.stack)
  ]), {
    cwd: join(workspaceRoot, options.root ?? sourceRoot),
    stdio: 'inherit'
  })

  return { success: true }
}
