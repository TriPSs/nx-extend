<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-cache

Share Nx task results between CI runners through a private Cloud Storage bucket. Each job runs its own [Nx HTTP cache](https://nx.dev/docs/kb/self-hosted-caching) on `127.0.0.1`. Use the [GitHub Action](#github-actions) for automatic cleanup or the [CLI](#cli-use) for other runners.

## Cloud Storage setup

1. Create a private bucket and grant the CI service account `roles/storage.objectViewer` and `roles/storage.objectCreator` on it. See [Cloud Storage IAM roles](https://docs.cloud.google.com/storage/docs/access-control/iam-roles).
2. Supply Google Application Default Credentials to the job. Restrict write credentials to trusted workflows on protected refs.
3. Use a private write prefix for pull request jobs and allow them to read the base branch cache. A [generation precondition](https://docs.cloud.google.com/storage/docs/request-preconditions) prevents overwriting an existing artifact.

Migrating from `@nx-extend/gcp-task-runner`? Remove the `@nx/gcs-cache` alias and the `gcs` entry in `nx.json` first.

## GitHub Actions

Configure [Workload Identity Federation](https://github.com/google-github-actions/auth) for your protected branch. Set `GCP_WORKLOAD_IDENTITY_PROVIDER`, `GCP_CACHE_SERVICE_ACCOUNT` and `NX_CACHE_BUCKET` as repository variables. Use the bucket name without `gs://`.

```yaml
name: Cached CI

on:
  push:
    branches: [main]

permissions:
  contents: read
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: corepack enable
      - run: yarn install --immutable

      - uses: google-github-actions/auth@v3
        with:
          workload_identity_provider: ${{ vars.GCP_WORKLOAD_IDENTITY_PROVIDER }}
          service_account: ${{ vars.GCP_CACHE_SERVICE_ACCOUNT }}

      - name: Start Nx remote cache
        uses: TriPSs/nx-extend/actions/gcp-cache@master
        with:
          bucket: ${{ vars.NX_CACHE_BUCKET }}

      - run: yarn nx run-many -t build
```

The [cache action](https://github.com/TriPSs/nx-extend/tree/master/actions/gcp-cache) handles startup, Nx environment variables and shutdown. It uses the branch or tag as the default prefix. PR jobs write to `pull-requests/<number>/<head-branch>` and try the base branch cache on a miss. Use the optional `prefix` input to choose a single namespace for reads and writes.

## CLI use

Use Node.js 22.15 or later. Install the CLI as a development dependency.

```sh
yarn add -D @nx-extend/gcp-cache
```

Outside GitHub Actions, the CLI prints shell exports. Run this in a subshell to keep the access token local and stop the process even if the build fails.

```sh
(
  set -e
  cache_env="$(yarn nx-gcp-cache start --bucket my-cache-bucket)"
  eval "$cache_env"
  trap 'kill "$NX_GCP_CACHE_PID"' EXIT
  yarn nx run-many -t build
)
```

The CLI uses the current Git branch as the default prefix. Pass `--prefix` from a detached checkout or outside a Git repository, or use `--prefix nx-cache/v1` to keep using entries from the previous default. When `GITHUB_ENV` is set, the CLI writes the variables there for subsequent steps instead of printing shell exports.
