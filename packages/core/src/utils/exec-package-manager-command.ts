import {
  detectPackageManager,
  getPackageManagerCommand as nxGetPackageManagerCommand
} from '@nx/devkit'

import { buildCommand } from './build-command'
import { execCommand, Options } from './exec'

export function getPackageManagerDlxCommand(packageManagerRoot?: string) {
  return process.env.NX_EXTEND_COMMAND_USE_NPX
    ? 'npx'
    : nxGetPackageManagerCommand(detectPackageManager(packageManagerRoot), packageManagerRoot).dlx
}

interface PackageManagerCommandOptions extends Options {
  packageManagerRoot?: string
  npxOptions?: string
}

export function execPackageManagerCommand(
  command: string,
  {
    packageManagerRoot,
    npxOptions = '',
    ...options
  }: PackageManagerCommandOptions = {}
) {
  const dlx = getPackageManagerDlxCommand(packageManagerRoot)

  return execCommand(buildCommand([
    dlx,
    dlx === 'npx' && npxOptions,
    command
  ]), options)
}
