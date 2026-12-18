<a href="../../README.md"><img src="../../docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# gcp-cache action

Share Nx build artifacts through Google Cloud Storage. This action starts a local HTTP cache for one job, configures subsequent Nx steps and stops the server during job cleanup.

## Add the cache to a job

After checkout and dependency installation, authenticate to Google Cloud and start the cache before running Nx. The job needs `contents: read` and `id-token: write` for this example.

```yaml
- uses: google-github-actions/auth@v3
  with:
    workload_identity_provider: ${{ vars.GCP_WORKLOAD_IDENTITY_PROVIDER }}
    service_account: ${{ vars.GCP_CACHE_SERVICE_ACCOUNT }}

- uses: TriPSs/nx-extend/actions/gcp-cache@master
  with:
    bucket: ${{ vars.NX_CACHE_BUCKET }}
- run: yarn nx run-many -t build
```

Use a private bucket and limit write access to trusted jobs. See the [bucket setup](../../packages/gcp-cache/README.md#cloud-storage-setup) and [complete workflow](../../packages/gcp-cache/README.md#github-actions).

## Inputs

| Input | Meaning |
| --- | --- |
| `bucket` | Required bucket name without `gs://`. |
| `prefix` | Optional object prefix for reads and writes. Defaults to the branch or tag name on regular runs and `pull-requests/<number>/<head-branch>` on pull requests. |

With defaults, a pull request checks its own prefix first and reads the base branch prefix on a miss. Writes go to the pull request prefix. Scope the PR service account's write access to `pull-requests/` in Cloud Storage and grant read access to the base branch cache.

Set `prefix: nx-cache/v1` to keep using entries from the previous default. An explicit prefix selects a single namespace for both reads and writes.

The action exports `NX_SELF_HOSTED_REMOTE_CACHE_SERVER` and `NX_SELF_HOSTED_REMOTE_CACHE_ACCESS_TOKEN` for the rest of the job. Start a separate instance in each matrix job. The action bundles the cache server, so you can skip installing the CLI.
