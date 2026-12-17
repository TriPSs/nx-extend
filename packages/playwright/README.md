<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/playwright

**Deprecated.** The Nx Extend Playwright plugin and its legacy `playwright` runner have been removed. Use [@nx/playwright](https://nx.dev/docs/technologies/test-tools/playwright/introduction) for existing and new projects.

## Migrate a test project

1. Keep your tests and `playwright.config.ts`. Run `npx nx add @nx/playwright` in the workspace.
2. Replace `@nx-extend/playwright:test` with the Nx Playwright target. If you use [@nx-extend/e2e-runner](../e2e-runner/README.md), set `runner` to `@nx/playwright` and `config` to the workspace-relative Playwright config path.
3. Replace calls to the old `codegen` target with `npx playwright codegen http://localhost:4200`, using your application's URL.
4. Check the target with `npx nx show project web-e2e` and run `npx nx run web-e2e:e2e` using your project name. Remove `@nx-extend/playwright` once no project references it.
