<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-cloud-run

Deploy an Nx project's build directory or a container image to [Cloud Run](https://cloud.google.com/run) with the Google Cloud CLI.

## Build a Node.js application

Install the version of `@nx/webpack` that matches your Nx workspace and add `webpack`.
Add a build target to the application’s `project.json`.

```json
{
  "targets": {
    "build": {
      "executor": "@nx-extend/gcp-cloud-run:build",
      "outputs": ["{options.outputPath}"],
      "options": {
        "main": "apps/api/src/main.ts",
        "tsConfig": "apps/api/tsconfig.app.json",
        "outputPath": "dist/apps/api"
      }
    }
  }
}
```

Run `npx nx build api` to produce the bundle, deployment manifest and lockfile.
The manifest starts the bundle with `node .` by default and preserves a project’s existing start script.

## Add a deployment target

```sh
npm install -D @nx-extend/gcp-cloud-run
```

Authenticate `gcloud` and make sure the application has a `build` target with an `outputPath`. For an app called `api`, merge this target into `project.json`. Replace the Google Cloud project and region with your own.

```json
{
  "targets": {
    "deploy": {
      "executor": "@nx-extend/gcp-cloud-run:deploy",
      "dependsOn": ["build"],
      "options": {
        "project": "my-gcp-project",
        "region": "us-central1",
        "allowUnauthenticated": false,
        "memory": "512Mi",
        "envVars": { "NODE_ENV": "production" }
      }
    }
  }
}
```

## Review and deploy

```sh
npx nx run api:deploy --dryRun
```

Inspect the printed `gcloud run deploy` command, then run `npx nx run api:deploy` to deploy. The dry run still runs the build dependency and copies a configured Dockerfile into its output.

**By default the executor passes `--allow-unauthenticated`.** Set `allowUnauthenticated` to `false` to pass `--no-allow-unauthenticated`, as in the example. The executor accepts an `envVars` map, an `envVarsFile`, or `clearEnvVars`. For map-based deployments, include all environment variables you want to keep because an empty map clears them.

## Choose a deployment source

- **Build output** — The executor runs from the output directory of `<project>:build` and uses `--source=./`. Set `buildTarget` to read another target's output and adjust `dependsOn` accordingly. Set `dockerFile` to a workspace-relative file to copy it into that directory as `Dockerfile`.
- **Container image** — Set `image` to the registry URL. It takes precedence over `source`. The executor still needs a build output directory for its working directory.

## Service settings

| Options | Behavior |
| --- | --- |
| `name`, `serviceAccount` | Override the Nx project name used for the service or choose a runtime identity. |
| `concurrency`, `minInstances`, `maxInstances` | Default to 250 concurrent requests per instance, zero minimum instances and ten maximum. |
| `memory`, `cpu`, `cpuBoost`, `timeout` | Set container limits, startup CPU boost and request timeout. Memory defaults to `128Mi`. |
| `ingress`, `executionEnvironment` | Ingress defaults to `all`. Select `gen1` or `gen2` for the execution environment. |
| `vpcConnector`, `vpcEgress`, `cloudSqlInstance` | Configure a connector, route `all-traffic` or `private-ranges-only`, or attach Cloud SQL. |
| `revisionSuffix`, `tagWithVersion`, `noTraffic` | Name a revision, tag it from the project's package version or deploy it without shifting traffic. |
| `port`, `http2`, `command`, `args` | Set the listening port, HTTP/2 mode, entry point and comma-separated arguments. |
| `secrets` | Use `{ "API_KEY": "api-key:latest" }` or an array of `KEY=SECRET:VERSION` strings. |
| `sidecars` | Supply additional container options. Give every container, including the primary one, a `container` name. |
| `volumeName`, `volumeMount` | For example, pair `cache,type=in-memory,size=64Mi` with `cache,mount-path=/cache`. Volumes select `gcloud beta run deploy`. |

## Deploy a job

Add a `deploy-job` target to your job's `project.json`.

```json
{
  "targets": {
    "deploy-job": {
      "executor": "@nx-extend/gcp-cloud-run:deploy-job",
      "options": {
        "project": "my-gcp-project",
        "region": "us-central1",
        "image": "us-central1-docker.pkg.dev/my-gcp-project/jobs/nightly-export:latest",
        "tasks": 4,
        "parallelism": 2,
        "maxRetries": 1,
        "taskTimeout": "15m"
      }
    }
  }
}
```

```sh
npx nx run nightly-export:deploy-job --dryRun
npx nx run nightly-export:deploy-job
```

The job name defaults to the Nx project name. Set `executeNow` to start the job after deployment, or `wait` to start it and wait until it finishes. The dry run prints the gcloud arguments with environment values and secret references redacted.

Use `source` for a workspace-relative directory, absolute path, or gzipped `gs://` archive. To deploy build output, omit `image` and `source` and add a dependency on your build target. `buildTarget` defaults to `build` and uses its `outputPath` or a single declared output directory. Set `dockerFile` to stage a workspace-relative or absolute Dockerfile for local source.

Set `container` on the primary container when using `sidecars`. Give every sidecar a unique name and its own image. Jobs support container arguments, environment variables, secrets, Cloud SQL, VPC connectors, labels, and volumes. [Cloud Run jobs CLI reference](https://docs.cloud.google.com/sdk/gcloud/reference/run/jobs/deploy)
