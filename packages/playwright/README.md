<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/playwright

**Deprecated.** Use [@nx/playwright](https://nx.dev/docs/technologies/test-tools/playwright/introduction) for new projects. This guide covers workspaces that still use the Nx Extend executors.

## Check an existing project

The legacy `init` generator added `e2e` and `codegen` targets. Start the application separately, then run one of these commands with your test project name.

```sh
npx nx run web-e2e:e2e
npx nx run web-e2e:codegen --url=http://localhost:4200
```

`e2e` runs Playwright in the project directory. Add `--headed`, `--debug` or `--ui` to inspect a run. `codegen` opens the recorder at the supplied URL.

## Migrate

1. Add the Nx Playwright plugin with `npx nx add @nx/playwright` and configure it for the existing Playwright config and tests.
2. Run `npx nx show project web-e2e` and verify the replacement test target. If you use [@nx-extend/e2e-runner](https://github.com/TriPSs/nx-extend/tree/master/packages/e2e-runner), switch its `runner` from `playwright` to `@nx/playwright` and supply the Playwright configuration path.
3. Run the tests and replace any scripts that call the legacy `codegen` target. Remove `@nx-extend/playwright` once no project references it.
