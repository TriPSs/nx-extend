<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/e2e-runner

Start Nx services in parallel, wait for their health checks and run your end-to-end tests. The executor stops the processes it started when the tests finish or setup fails.

## Configure an existing test project

```sh
npm install -D @nx-extend/e2e-runner
```

For a project named `web-e2e` with Playwright already configured, merge the following into `project.json`. Adjust the configuration path, server targets and URLs to match your workspace.

```json
{
  "targets": {
    "e2e": {
      "executor": "@nx-extend/e2e-runner:run",
      "options": {
        "runner": "@nx/playwright",
        "config": "apps/web-e2e/playwright.config.ts",
        "targets": [
          {
            "target": "web:serve",
            "checkUrl": "http://localhost:4200/",
            "reuseExistingServer": true
          },
          {
            "target": "api:serve",
            "checkUrl": "http://localhost:9000/health",
            "checkMaxTries": 30
          }
        ]
      }
    }
  }
}
```

```sh
npx nx run web-e2e:e2e
```

If another tool starts both servers, pass `--skipTargets` to skip startup and health checks.

## Choose a runner

Install the runner you select. The executor forwards the remaining options alongside `runner` and `targets` to the selected runner.

| `runner` | Runs |
| --- | --- |
| `@nx/playwright` | Nx Playwright executor |
| `cypress` | Nx Cypress executor |
| `run-commands` | Nx command runner using `command` or `commands` |

If your target still uses `"runner": "playwright"`, follow the [migration guide](https://github.com/TriPSs/nx-extend/tree/master/packages/playwright) to switch to `@nx/playwright`.

## Configure each service

Provide a `target` such as `api:serve:development` and a `checkUrl` that returns a 2xx response when ready. Each request times out after 2.5 seconds. If a service never becomes ready, the test runner does not start.

| Option | Behavior |
| --- | --- |
| `checkMaxTries` | Defaults to 15 checks with a two-second delay between attempts. |
| `reuseExistingServer` | Accept a healthy server already on the URL and leave it running afterward. Otherwise an occupied URL fails setup. |
| `env` | Extra environment variables for the child process. The runner sets `NODE_ENV=test` unless overridden. |
| `logging` | Set to `true` to stream service logs or `false` to suppress them. By default logs follow verbose mode. |
| `rejectUnauthorized` | Set to `false` only for local health checks against a self-signed HTTPS endpoint. |
