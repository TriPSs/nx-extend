<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/docusaurus

Create a [Docusaurus](https://docusaurus.io/) site with Nx targets for local development and static builds.

## Create a site

```sh
npm install -D @nx-extend/docusaurus
npx nx generate @nx-extend/docusaurus:app docs
npx nx serve docs
```

Open [localhost:3000](http://localhost:3000). Edit `docs/intro.md` in the generated project to change the first article, `src/pages/index.tsx` for the home page and `docusaurus.config.ts` for site settings.

`app` is an alias for `application`. The generator adds the site dependencies and registers `serve` and `build`. Use `--directory=team` to nest the site under the workspace apps directory (the project becomes `team-docs`), `--tags=docs,public` for Nx tags or `--skipFormat` to skip formatting.

## Preview changes

```sh
npx nx serve docs --port=4000 --open
```

The `@nx-extend/docusaurus:dev-server` executor listens on `localhost:3000` by default. Change `host` and `port` to bind elsewhere. `open` launches the browser and `hotOnly` disables full-page reloads when hot reload fails. Both flags default to `false`.

## Build the site

```sh
npx nx build docs
```

Publish the contents of `dist/<project-root>`. For example, a project rooted at `apps/docs` builds into `dist/apps/docs`.

| `@nx-extend/docusaurus:browser` option | Behavior |
| --- | --- |
| `outputPath` | Required workspace-relative destination, set by the generator. |
| `minify` | Minify JavaScript by default. Pass `--minify=false` to disable it. |
| `bundleAnalyzer` | Pass `--bundleAnalyzer` to inspect bundle sizes. |

For the older monorepo error that mentions [Docusaurus issue 3515](https://github.com/facebook/docusaurus/issues/3515), check the Terser version resolved by Yarn.

Originally built by [nx-plus](https://github.com/ZachJW34/nx-plus).
