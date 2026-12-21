import { logger, targetToTargetString } from '@nx/devkit'
import { EventEmitter, on } from 'node:events'
import { join, resolve } from 'node:path'

import type { ExecutorContext } from '@nx/devkit'
import type { NxAppWebpackPluginOptions } from '@nx/webpack/app-plugin'
import type { Compiler, Configuration } from 'webpack'

export interface WebpackBuildOptions extends NxAppWebpackPluginOptions {
  webpackConfig?: string | string[]
  watch?: boolean
  poll?: number
}

interface WebpackBuildResult {
  success: boolean
  outfile: string
  outputPath: string
}

export async function* buildWithWebpack(
  rawOptions: WebpackBuildOptions,
  context: ExecutorContext
): AsyncGenerator<WebpackBuildResult> {
  const { NxAppWebpackPlugin } = await import('@nx/webpack/app-plugin')
  const { webpack } = await import('webpack')
  const { merge } = await import('webpack-merge')

  const project = context.projectsConfigurations.projects[context.projectName]
  const outputPath = resolve(context.root, rawOptions.outputPath ?? join('dist', project.root))
  const outputFileName = rawOptions.outputFileName ?? 'main.js'
  const options = {
    target: 'node',
    compiler: 'tsc',
    sourceMap: true,
    outputHashing: 'none',
    ...rawOptions,
    outputPath,
    outputFileName,
    generatePackageJson: rawOptions.generatePackageJson ?? false
  } satisfies NxAppWebpackPluginOptions

  let config: Configuration = {
    context: resolve(context.root, project.root),
    // NxAppWebpackPlugin supplies the entries after Webpack normalizes the config.
    entry: {},
    output: { path: outputPath },
    watch: rawOptions.watch,
    watchOptions: { poll: rawOptions.poll },
    plugins: [new NxAppWebpackPlugin(options)]
  }

  for (const webpackConfig of [rawOptions.webpackConfig ?? []].flat()) {
    const loaded = require(resolve(context.root, webpackConfig))
    const customConfig = loaded.default ?? loaded

    config = typeof customConfig === 'function'
      ? await customConfig(config, { options, context })
      : merge(config, customConfig)
  }

  const target = config.target ?? options.target
  const { experiments, output } = config
  const moduleOutput = output?.module ??
    (experiments && 'outputModule' in experiments && experiments.outputModule === true)

  // Nx sets the legacy library target after Webpack normalizes the config.
  if (
    (target === 'node' || target === 'async-node') &&
    output?.library === undefined &&
    output?.libraryTarget === undefined &&
    output?.enabledLibraryTypes === undefined &&
    !moduleOutput
  ) {
    config.output = { ...output, library: { type: 'commonjs2' } }
  }

  const emitter = new EventEmitter()
  const builds = on(emitter, 'build')
  const previousBuildTarget = process.env.NX_BUILD_TARGET
  let compiler: Compiler | null

  // A build can be started by another target, such as the local runner's serve target.
  process.env.NX_BUILD_TARGET = targetToTargetString({
    project: context.projectName,
    target: context.targetName,
    configuration: context.configurationName
  })

  try {
    compiler = webpack(config, (error, stats) => {
      emitter.emit('build', error, stats)
    })
  } finally {
    if (previousBuildTarget === undefined) {
      delete process.env.NX_BUILD_TARGET
    } else {
      process.env.NX_BUILD_TARGET = previousBuildTarget
    }
  }

  try {
    for await (const [error, stats] of builds) {
      if (error) {
        throw error
      }

      if (!compiler || !stats) {
        throw new Error('Webpack did not return a build result')
      }

      logger.info(stats.toString(compiler.options.stats))

      const success = !stats.hasErrors()
      const artifactDirectory = compiler.options.output.path
      const outfile = join(artifactDirectory, outputFileName)

      yield { success, outfile, outputPath: artifactDirectory }

      if (!config.watch) {
        break
      }
    }
  } finally {
    if (compiler && config.watch) {
      await new Promise<void>((done, fail) => {
        compiler.close((error) => {
          if (error) {
            fail(error)
          } else {
            done()
          }
        })
      })
    }
  }
}
