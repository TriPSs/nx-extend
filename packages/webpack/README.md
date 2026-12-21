# @nx-extend/webpack

Bundle an Nx project with Webpack and `NxAppWebpackPlugin`.

## Add a build target

Install `@nx-extend/webpack` and Webpack 5. Use versions of `@nx/devkit` and `@nx/webpack` that match your workspace's Nx version.

```sh
npm install -D @nx-extend/webpack webpack@5
```

In the application's `project.json`, add a build target like this example for a project named `api`.

```json
{
  "targets": {
    "build": {
      "executor": "@nx-extend/webpack:build",
      "outputs": ["{options.outputPath}"],
      "options": {
        "main": "apps/api/src/main.ts",
        "tsConfig": "apps/api/tsconfig.app.json",
        "outputPath": "dist/apps/api"
      }
    }
  }
}
```

Run `npx nx build api` to emit `dist/apps/api/main.js`. The executor defaults to the Node target and TypeScript compiler. Set `target` or `compiler` to override those defaults, and use `--watch` to rebuild as files change.

Set `generatePackageJson` to `true` to emit a package manifest and lockfile. Set `webpackConfig` to a workspace-relative file or array of files. Each file can export Webpack options to merge or a function that receives the configuration and `{ options, context }`.

The `node` and `async-node` targets expose entry exports through `module.exports` by default. To use a different output format, set it in `webpackConfig`.

## Use in a custom executor

Add `@nx-extend/webpack` to your plugin's dependencies. The [Cloud Run](../gcp-cloud-run/README.md) and [Cloud Functions](../gcp-functions/README.md) executors use the shared helper this way.

```ts
import { buildWithWebpack, type WebpackBuildOptions } from '@nx-extend/webpack'
import type { ExecutorContext } from '@nx/devkit'

export default async function* build(options: WebpackBuildOptions, context: ExecutorContext) {
  yield* buildWithWebpack(options, context)
}
```

The helper yields `success`, `outfile` and `outputPath` after each build.
