<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/core

Internal utilities shared by [Nx Extend plugins](https://github.com/TriPSs/nx-extend#plugins). Install the plugin you want to use. It brings in `@nx-extend/core` when needed.

## For plugin authors

Import helpers from the package root. For example, a generator can derive the project name, directory and tags from the workspace layout.

```ts
import { normalizeOptions } from '@nx-extend/core'

const options = normalizeOptions(tree, {
  name: 'api',
  directory: 'services',
  tags: 'backend,team=platform'
})
```

With `appsDir` set to `apps`, this yields `projectName` equal to `services-api`, `projectRoot` equal to `apps/services/api` and two entries in `parsedTags`.

| Helper | Use |
| --- | --- |
| `buildCommand` | Join command fragments and omit disabled flags. |
| `flag` | Format `--name=value`, skipping missing values and empty strings. Enable `allowEmpty` to send `--name=`. |
| `booleanFlag` | Format `--name` for `true`. Pass `{ negatable: true }` to emit `--no-name` for `false`. |
| `commandArgs` | Collect string arguments and skip `false` and `undefined`. |
| `execCommand` | Run a command and inspect its result. |
| `execPackageManagerCommand` | Invoke a CLI with the workspace package manager. Set `packageManagerRoot` to detect the manager from a specific directory and `npxOptions` to supply flags to `npx`. |
| `getOutputDirectoryFromBuildTarget` | Read `outputPath`, following nested `buildTarget` references. Enable `useDeclaredOutputs` to also accept a single declared output. |

See the [utility exports](https://github.com/TriPSs/nx-extend/blob/master/packages/core/src/utils/index.ts) for the full list.
