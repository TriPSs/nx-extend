# @nx-extend/webpack

Build a Node.js bundle from an Nx executor using Webpack and `NxAppWebpackPlugin`. The [Cloud Run](../gcp-cloud-run/README.md) and [Cloud Functions](../gcp-functions/README.md) executors use this package to build their applications.

## Use in a custom executor

Add `@nx-extend/webpack` to your plugin's dependencies. In the workspace running the executor, install Webpack 5 and use versions of `@nx/devkit` and `@nx/webpack` that match Nx.

```ts
import { buildWithWebpack, type WebpackBuildOptions } from '@nx-extend/webpack'
import type { ExecutorContext } from '@nx/devkit'

export default async function* build(options: WebpackBuildOptions, context: ExecutorContext) {
  yield* buildWithWebpack(options, context)
}
```

Set `main` and `tsConfig` to workspace-relative paths. The helper yields `success`, `outfile` and `outputPath` after each build. Set `watch` to rebuild when files change. Set `webpackConfig` to one or more workspace-relative files to merge a Webpack configuration or apply a configuration function.
