# @nx-extend/gcp-cache

Run an Nx HTTP remote cache on your CI runner and store the artifacts in Google Cloud Storage. Each job starts its own loopback server and shares artifacts through the bucket. [Nx self-hosted remote cache](https://nx.dev/docs/kb/self-hosted-caching)

## Cloud Storage setup

Create a private cache bucket and grant the CI service account `roles/storage.objectViewer` and `roles/storage.objectCreator` on that bucket. The server uses Google Application Default Credentials. Restrict write credentials to trusted workflows on protected refs. [Cloud Storage IAM roles](https://docs.cloud.google.com/storage/docs/access-control/iam-roles)

When migrating from `@nx-extend/gcp-task-runner`, remove the `@nx/gcs-cache` package alias and the `gcs` entry in `nx.json`.

## GitHub Actions

Set `GCP_WORKLOAD_IDENTITY_PROVIDER`, `GCP_CACHE_SERVICE_ACCOUNT`, and `NX_CACHE_BUCKET` as repository variables. Configure the Workload Identity grant for this workflow on your protected branch. [Authenticate to Google Cloud from GitHub Actions](https://github.com/google-github-actions/auth)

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

The action starts the server on `127.0.0.1`, configures Nx for subsequent steps, and stops the server at the end of the job. Objects use the `nx-cache/v1` prefix by default. Set the optional `prefix` input to choose another namespace. The server uses a generation precondition to reject writes to existing objects. [GCS request preconditions](https://docs.cloud.google.com/storage/docs/request-preconditions)

## CLI use

Install the package to run the cache directly.

```sh
yarn add -D @nx-extend/gcp-cache
```

With Application Default Credentials configured, load the exports printed by the start command. Pass `--prefix <object-prefix>` to choose an object namespace.

```sh
cache_env="$(yarn nx-gcp-cache start --bucket my-cache-bucket)"
eval "$cache_env"
yarn nx run-many -t build
kill "$NX_GCP_CACHE_PID"
```
