import { readJsonFile, writeJsonFile } from '@nx/devkit'
import { buildWithWebpack } from '@nx-extend/webpack'
import { join } from 'node:path'

import type { ExecutorContext } from '@nx/devkit'
import type { WebpackBuildOptions } from '@nx-extend/webpack'

export async function* buildExecutor(
  options: WebpackBuildOptions,
  context: ExecutorContext
) {
  const generatePackageJson = options.generatePackageJson ?? true

  for await (const { success, outfile, outputPath } of buildWithWebpack({
    sourceMap: false,
    ...options,
    generatePackageJson
  }, context)) {
    if (success && generatePackageJson) {
      const packageJsonPath = join(outputPath, 'package.json')
      const manifest = readJsonFile(packageJsonPath)

      manifest.main = options.outputFileName ?? 'main.js'
      manifest.scripts ??= {}
      manifest.scripts.start ??= 'node .'

      writeJsonFile(packageJsonPath, manifest)
    }

    yield { success, outfile }
  }
}

export default buildExecutor
