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
| `prefix` | Object prefix. Defaults to `nx-cache/v1`. Use the same value in jobs that share results. |

The action exports `NX_SELF_HOSTED_REMOTE_CACHE_SERVER` and `NX_SELF_HOSTED_REMOTE_CACHE_ACCESS_TOKEN` for the rest of the job. Start a separate instance in each matrix job. The action bundles the cache server, so you can skip installing the CLI.
