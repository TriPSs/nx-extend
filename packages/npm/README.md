# @nx-extend/npm

Publish a built package to an npm registry from an Nx target.

```sh
npm install -D @nx-extend/npm
```

In the package project's `project.json`, add a target like this example.

```json
{
  "targets": {
    "publish": {
      "executor": "@nx-extend/npm:publish",
      "dependsOn": ["build"],
      "options": {
        "packageRoot": "dist/packages/my-package",
        "access": "public"
      }
    }
  }
}
```

Run `npx nx run my-package:publish --dryRun` to preview the publication. Run the same target without `--dryRun` once the package and registry are ready. npm uses its configured registry and credentials.

The executor uses `packageRoot` when supplied. Otherwise it resolves the output of `buildTarget` or the project's `build` target. A project with no build target can publish from its project directory. Set `tag`, `registry`, `access`, or `provenance` to override the corresponding npm settings. [npm publish reference](https://docs.npmjs.com/cli/v11/commands/npm-publish/)

Set `skipExistingVersion` to `true` for batches that can include versions already in the registry. A dry run always previews the package contents. [npm view reference](https://docs.npmjs.com/cli/v11/commands/npm-view/)

For versioning and publishing in order, configure [the semver version executor](../semver/README.md) with `postTargets`.
