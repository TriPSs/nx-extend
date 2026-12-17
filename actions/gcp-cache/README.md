# Nx GCP Cache action

Start a Google Cloud Storage-backed Nx cache for the current GitHub Actions job. The action configures Nx in subsequent steps and stops the server at the end of the job. [GitHub post actions](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax#runspost)

Authenticate to Google Cloud before the cache step. The service account needs read and create permissions on the cache bucket. [Full workflow example](../../packages/gcp-cache/README.md#github-actions)

```yaml
- uses: TriPSs/nx-extend/actions/gcp-cache@master
  with:
    bucket: ${{ vars.NX_CACHE_BUCKET }}
- run: yarn nx run-many -t build
```

Set the optional `prefix` input to store artifacts under a different object prefix. The default is `nx-cache/v1`.
