import { buildWithWebpack } from '@nx-extend/webpack'

import type { ExecutorContext } from '@nx/devkit'
import type { WebpackBuildOptions } from '@nx-extend/webpack'

import { generatePackageJson } from '../../utils/generate-package-json'

export interface RawOptions extends WebpackBuildOptions {
  generateLockFile?: boolean
  omitOptionalDependencies?: boolean
}

export async function* buildExecutor(
  options: RawOptions,
  context: ExecutorContext
) {
  for await (const { success, outfile, outputPath } of buildWithWebpack({
    ...options,
    generatePackageJson: false
  }, context)) {
    if (success && (options.generatePackageJson ?? true)) {
      generatePackageJson(
        context,
        { outputPath, outputFileName: options.outputFileName },
        outfile,
        options.omitOptionalDependencies,
        options.generateLockFile
      )
    }

    yield { success, outfile }
  }
}

export default buildExecutor
