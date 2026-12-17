<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-cloud-run

Deploy an Nx project's build directory or a container image to [Cloud Run](https://cloud.google.com/run) with the Google Cloud CLI.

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

**By default the executor passes `--allow-unauthenticated`.** The example omits that flag by setting `allowUnauthenticated` to `false`. Review existing access grants separately. The executor passes `--set-env-vars` even when the map is empty, so include all environment variables you want to keep.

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
