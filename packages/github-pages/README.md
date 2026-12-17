<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/github-pages

This package contains a deployment implementation for [GitHub Pages](https://pages.github.com/).

> **Executor unavailable in this branch.** The [executor manifest](https://github.com/TriPSs/nx-extend/blob/master/packages/github-pages/executors.json) registers `build` with a missing implementation. It does not register `@nx-extend/github-pages:deploy`. Adding that target to a project will fail during executor resolution.

## Check an existing installation

```sh
npx nx list @nx-extend/github-pages
```

Check whether your installed version lists `deploy` before relying on an existing workflow. If it is missing, use a separate [GitHub Pages publishing workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for the site's build output.

## Existing deployment settings

For maintainers reviewing [the deployment code](https://github.com/TriPSs/nx-extend/blob/master/packages/github-pages/src/executors/deploy/deploy.impl.ts), these are the inputs it reads.

| Setting | Purpose |
| --- | --- |
| `targets.build.options.outputPath` | Directory containing the static site. The build must finish before publication. |
| `branch` | Destination branch, defaulting to `gh-pages`. |
| `GH_PAGES_ACCESS_TOKEN` | Token supplied through the workflow environment. |
| `GITHUB_WORKSPACE` | Checkout directory provided by GitHub Actions. |
