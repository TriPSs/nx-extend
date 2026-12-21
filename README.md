<p align="center">
  <img src="./docs/assets/nx-extend.png" width="100%" alt="Nx Extend">
</p>

# nx-extend

Add deployment, infrastructure, testing and development tasks to an [Nx](https://nx.dev/) workspace. Install the plugin for the task you need, or use the [GitHub Actions](#github-actions) directly in CI.

## Try a plugin

In an existing Nx workspace, generate a [Docusaurus site](./packages/docusaurus/README.md) and start the preview server.

```sh
npm install -D @nx-extend/docusaurus
npx nx generate @nx-extend/docusaurus:app docs
npx nx serve docs
```

Open [localhost:3000](http://localhost:3000) and edit `docs/intro.md` inside the generated project. Run `npx nx build docs` to create a static site in `dist/<project-root>`.

The plugins in this branch target Nx 23. Some generators create a project, others add targets to an existing one. For executor-only packages, copy the target from the package guide into `project.json`.

## Plugins

### Apps and development

| Package | What you can do |
| --- | --- |
| [Docusaurus](./packages/docusaurus/README.md) | Create a docs site, preview changes and build static pages. |
| [React Email](./packages/react-email/README.md) | Preview React templates and export HTML or plain text. |
| [shadcn/ui](./packages/shadcn-ui/README.md) | Share components and Tailwind styles across React apps. |
| [Strapi](./packages/strapi/README.md) | Scaffold a CMS, develop the admin panel and package the server. |
| [Webpack](./packages/webpack/README.md) | Bundle an Nx project with a standalone build target. |
| [Translations](./packages/translations/README.md) | Extract FormatJS messages and sync localized catalogs. |
| [E2E runner](./packages/e2e-runner/README.md) | Start apps and APIs, wait for health checks and run tests. |
| [Changelog notifications](./packages/changelog-notify/README.md) | Send release notes to chat from a version target. |
| [Semver](./packages/semver/README.md) | Version packages and generate changelogs from Conventional Commits. |
| [npm](./packages/npm/README.md) | Publish package build artifacts to an npm registry. |

### Deployment and infrastructure

| Package | What you can do |
| --- | --- |
| [Firebase Hosting](./packages/firebase-hosting/README.md) | Publish the build output of an existing app. |
| [Vercel](./packages/vercel/README.md) | Build and deploy a Vercel project. |
| [Cloud Run](./packages/gcp-cloud-run/README.md) | Deploy a service from source or a container image. |
| [Cloud Functions](./packages/gcp-functions/README.md) | Build functions, run them locally and deploy them to Google Cloud. |
| [Cloud Storage](./packages/gcp-storage/README.md) | Upload build artifacts to a bucket. |
| [Secret Manager](./packages/gcp-secrets/README.md) | Encrypt local files and publish secret versions. |
| [GCP Cache](./packages/gcp-cache/README.md) | Share Nx task results through a Cloud Storage bucket. |
| [Pulumi](./packages/pulumi/README.md) | Preview and update stacks from a TypeScript project. |
| [Terraform](./packages/terraform/README.md) | Initialize a working directory, validate configuration and apply a saved plan. |

### Deprecated integrations

These four plugins have been removed. Follow the migration guide for your existing workspace.

| Migration guide | Replacement |
| --- | --- |
| [GitHub Pages](./packages/github-pages/README.md) | Publish the Nx build with GitHub's Pages actions. |
| [Deployment Manager](./packages/gcp-deployment-manager/README.md) | Migrate existing Google Cloud resources to a supported infrastructure tool. |
| [GCP task runner](./packages/gcp-task-runner/README.md) | Use [GCP Cache](./packages/gcp-cache/README.md) with Nx's HTTP cache. |
| [Playwright](./packages/playwright/README.md) | Use the official `@nx/playwright` plugin. |

## GitHub Actions

| Action | When to use it |
| --- | --- |
| [set-shas](./actions/set-shas/README.md) | Set `NX_BASE` and `NX_HEAD` before running affected tasks. |
| [plan](./actions/plan/README.md) | Turn matching projects and targets into a job matrix. |
| [run-many](./actions/run-many/README.md) | Run one target across selected projects or one slice of a matrix. |
| [gcp-cache](./actions/gcp-cache/README.md) | Start a remote cache for the job and stop it during cleanup. |

See the [complete matrix workflow](./actions/plan/README.md#example-workflow) for a pull request that splits builds and tests across runners.

## Contributing

Use Node.js 22.15 or later and the Yarn version pinned in [package.json](./package.json). From the repository root, install dependencies and run the checks for the project you changed. For example, to work on Strapi, run the following commands.

```sh
yarn install --immutable
yarn nx lint strapi
yarn nx test strapi
yarn nx build strapi
CI=true yarn nx e2e strapi-e2e --skip-nx-cache
```

Plugins live in `packages/` and share [core utilities](./packages/core/README.md) and [Webpack build support](./packages/webpack/README.md). Actions live in `actions/` and use Nx project names such as `actions-plan`. End-to-end suites in `e2e/` install dependencies in temporary workspaces.

[Browse issues](https://github.com/TriPSs/nx-extend/issues) or [report a problem](https://github.com/TriPSs/nx-extend/issues/new) with your Nx version, command and error output.

## Releasing packages

For a new package, create its npm entry with a staged or first publish from a maintainer account. In each package's settings, add a GitHub Actions trusted publisher for owner `TriPSs`, repository `nx-extend`, and workflow `release.yml`. Leave the environment blank and enable **Allow npm publish**. Complete the first trusted publish within two days of creating the configuration. [Staged publishing](https://docs.npmjs.com/staged-publishing/) · [Trusted publishing](https://docs.npmjs.com/trusted-publishers/)

Run the Release workflow from `master`. It rebuilds and commits changes to the tracked GitHub Action bundles before versioning, which requires a clean working tree. If npm returns `ENEEDAUTH`, check the failed package's trusted publisher settings and dispatch Release again after correcting them. The workflow skips versions already published to npm and pushes the commits and tags after publishing succeeds.

## License

[MIT](./LICENSE)
