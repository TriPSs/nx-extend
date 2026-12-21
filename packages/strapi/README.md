<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/strapi

Generate a TypeScript [Strapi](https://strapi.io/) 5 application, develop the admin panel and package the server for deployment.

## Create the CMS

Use Node.js 24 and run the generator from the Nx workspace root.

```sh
npm install -D @nx-extend/strapi
npx nx generate @nx-extend/strapi:init cms
npx nx show project cms
```

The `init` generator fetches a pinned version of `create-strapi` on demand using the workspace's package manager. It runs with `--no-install` and `--no-run`. Install the application's dependencies in the directory shown as `root`. For example, if it is `apps/cms`, run the following from the workspace root.

```sh
(cd apps/cms && npm install)
npx nx serve cms
```

For a standalone installation inside a Yarn 4 workspace, use `(cd apps/cms && touch yarn.lock && yarn install)` in place of the npm install step.

## Develop the admin panel

```sh
npx nx serve cms --watchAdmin
```

The `serve` target runs `strapi develop`. By default it builds the admin panel at startup and disables admin file watching. Use `--build=false` to skip that build.

## Package for deployment

```sh
npx nx build cms --configuration=production
```

The generated production configuration passes `--minify` to `strapi build`. The executor collects compiled server files, the Vite admin build, public assets and a deployment `package.json` in `dist/<project-root>`. The package's `start` script runs `strapi start`.

| Option | Target | Behavior |
| --- | --- | --- |
| `root` | Both | Override the Strapi project directory relative to the workspace root. |
| `envVars` | Both | Supply environment values in `project.json`. Existing environment values win during builds. The serve target gives `envVars` precedence. |
| `outputPath`, `tsConfig` | `build` | Required build settings supplied by the generator. |
| `production` | `build` | Enable minification. Defaults to `false`. |
| `generateLockFile` | `build` | Request a lockfile alongside the deployment package. |
