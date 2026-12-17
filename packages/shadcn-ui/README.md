<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/shadcn-ui

Share [shadcn/ui](https://ui.shadcn.com/) components and a Tailwind theme across React apps in an Nx workspace.

## Generate the libraries

Use a React workspace with `@nx/react`, `@nx/js`, `@nx/eslint` and a root `tsconfig.base.json`. Choose two new library names. The first holds components and the second holds styles and utilities.

```sh
npm install -D @nx-extend/shadcn-ui
npx nx generate @nx-extend/shadcn-ui:init ui ui-utils
npx nx add-component ui button
```

The generator writes `components.json` at the workspace root, registers TypeScript aliases and adds the `add-component` target to `ui`. Check any existing `components.json` before running it.

## Connect the app

For an app in `apps/web` and utilities in `libs/ui-utils`, use this in `apps/web/tailwind.config.ts`. Adjust the import for your workspace layout.

```ts
import { buildConfig } from '../../libs/ui-utils/src/tailwind.config'

export default buildConfig(__dirname)
```

Import the generated `global.css` once in the app entry point. Use the utility alias in `tsconfig.base.json`. For example, in a workspace scoped to `@acme`, use the following imports.

```tsx
import '@acme/ui-utils/global.css'
import { Button } from '@acme/ui/button'
```

The generated Tailwind 3 configuration scans app files and project dependencies. Edit the CSS variables in `global.css` to customize the [theme](https://ui.shadcn.com/themes).

## Add more components

```sh
npx nx add-component ui dialog
```

Choose names from the [component catalog](https://ui.shadcn.com/docs/components). Omitting the name passes `--all` to the shadcn CLI. Use `--overwrite` only when you want to replace existing component files.
