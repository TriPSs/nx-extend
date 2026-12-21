<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-functions

Build a TypeScript function, run it alongside other functions locally and deploy the compiled output with `gcloud functions deploy`.

## Create and build a function

Use a workspace with `@nx/js`, `@nx/webpack` and `webpack` installed. The build executor
runs Webpack with `NxAppWebpackPlugin` and packages the compiled function for deployment.
For custom `webpackConfig` files on Nx 24, use a standard Webpack configuration.
See the [Nx Webpack configuration guide](https://nx.dev/docs/kb/webpack-config-setup).

```sh
npm install -D @nx-extend/gcp-functions
npx nx generate @nx-extend/gcp-functions:init hello
npx nx build hello
```

Edit `src/main.ts` in the new project. The generated handler is named `Hello`. Keep the exported name and `deploy.options.entryPoint` in sync. The `build` target writes `main.js`, a deployment `package.json` and, with `generateLockFile` enabled, a lockfile to `dist/<project-root>`.

## Run locally

```sh
npx nx generate @nx-extend/gcp-functions:init-runner functions-runner
```

In the runner's `src/main.ts`, replace the example map with the Nx project name and the module that exports the handler. For projects in sibling directories, use the following.

```ts
import { bootstrapRunner } from '@nx-extend/gcp-functions/runner'

bootstrapRunner(new Map([['hello', import('../../hello/src/main')]]))
```

Run `npx nx serve functions-runner` and visit [the hello endpoint](http://localhost:8080/hello). The runner reads each project's `deploy` options. It serves HTTP and bucket handlers at the function name and Pub/Sub handlers at the topic name. Use [the health endpoint](http://localhost:8080/_check/health) to check startup.

## Deploy the build

Authenticate the Google Cloud CLI. In `project.json`, merge these values into `targets.deploy.options`. Keep the generated `envVarsFile` if you use `src/environments/production.yaml`.

```json
{
  "functionName": "hello",
  "entryPoint": "Hello",
  "project": "my-gcp-project",
  "region": "us-central1",
  "trigger": "http",
  "allowUnauthenticated": false,
  "memory": "256MB"
}
```

**HTTP functions allow unauthenticated calls by default.** Set `allowUnauthenticated` to `false` to pass `--no-allow-unauthenticated` when deploying.

```sh
npx nx build hello --configuration=production
npx nx run hello:deploy
```

The deploy target reads the configured build output. Rebuild after changing the handler.

The executor deploys generation 2 functions with `--gen2`. Omit `gen` or set it to `2`. If you upgrade an existing generation 1 function, use `--skip-detach` when committing the upgrade to keep the function deployable through the Cloud Functions v2 API. [Google Cloud upgrade reference](https://docs.cloud.google.com/sdk/gcloud/reference/functions/upgrade)

### Triggers and runtime

| Option | Behavior |
| --- | --- |
| `trigger`, `triggerValue` | Use `http` without a value, `topic` with a Pub/Sub topic, or `bucket` with a bucket name. Change the handler to accept the corresponding event. |
| `runtime` | `recommended` selects `nodejs24`. The schema also accepts `nodejs22`, `nodejs24` and `nodejs26`. |
| `cpu`, `concurrency` | Default to one CPU and one concurrent request per instance. |
| `memory`, `maxInstances`, `timeout` | Default memory is `128MB` and the instance limit is `10`. Set a timeout in seconds. |
| `retry` | Enable retries for event triggers. Defaults to `false`. |
| `envVarsFile`, `envVars` | Choose a YAML file or a map of environment variables. |
| `secrets` | Use a map such as `{ "API_KEY": "api-key:latest" }` or an array of `KEY=SECRET:VERSION` strings. |
| `serviceAccount`, `cloudSqlInstance` | Set the runtime identity or attach a Cloud SQL instance after deployment. |
| `ingressSettings` | Control incoming traffic. Non-HTTP triggers default to `internal-only` ingress. |
| `vpcConnector`, `egressSettings` | Select a connector and route `all` traffic or `private-ranges-only`. |
