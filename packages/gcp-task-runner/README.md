# @nx-extend/gcp-task-runner

<a href="https://www.npmjs.com/package/@nx-extend/gcp-task-runner" rel="nofollow">
  <img src="https://badgen.net/npm/v/@nx-extend/gcp-task-runner" alt="@nx-extend/gcp-task-runner NPM package">
</a>

> **Deprecated.** Support for `@nx-extend/gcp-task-runner` has ended.

Use `@nx-extend/gcp-cache` to back Nx's HTTP remote cache with Google Cloud Storage. [GCP Cache setup guide](https://github.com/TriPSs/nx-extend/blob/master/packages/gcp-cache/README.md)

## Migration

1. Remove the `@nx/gcs-cache` dependency alias that points to `@nx-extend/gcp-task-runner`.
2. Remove the `gcs` entry from `nx.json`.
3. Configure `@nx-extend/gcp-cache` with your bucket and Google Cloud credentials.
