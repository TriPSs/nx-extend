<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/github-pages

**Deprecated.** The Nx Extend GitHub Pages executor has been removed. Publish the static output of your existing Nx build with [GitHub Pages and GitHub Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Migrate a site

1. Run `npx nx build web` with your project name. Locate the output directory containing `index.html`, often `dist/apps/web`.
2. Select GitHub Actions as the Pages publishing source. In the workflow, build the site and pass that directory to [upload-pages-artifact](https://github.com/actions/upload-pages-artifact). Publish the artifact with [deploy-pages](https://github.com/actions/deploy-pages).
3. Verify the deployed URL, including asset paths. Replace calls to the old `deploy` target and remove the `@nx-extend/github-pages` dependency.
4. Retire `GH_PAGES_ACCESS_TOKEN` if no other workflow uses it.
