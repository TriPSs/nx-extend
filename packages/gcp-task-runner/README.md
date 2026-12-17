<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-task-runner

**Deprecated.** Support for this task runner has ended. Use [@nx-extend/gcp-cache](https://github.com/TriPSs/nx-extend/tree/master/packages/gcp-cache) to share Nx artifacts through Cloud Storage.

## Migrate an existing workspace

1. Remove the `@nx/gcs-cache` dependency alias that points to `@nx-extend/gcp-task-runner`. Use your workspace package manager to update the lockfile.
2. Remove the `gcs` entry from `nx.json`.
3. Configure the [bucket and credentials](https://github.com/TriPSs/nx-extend/blob/master/packages/gcp-cache/README.md#cloud-storage-setup).
4. Start the new cache before running Nx in each job. Choose the [GitHub Action](https://github.com/TriPSs/nx-extend/tree/master/actions/gcp-cache) or [CLI](https://github.com/TriPSs/nx-extend/blob/master/packages/gcp-cache/README.md#cli-use).

The new cache uses a local HTTP server per job. Jobs share artifacts when they use the same bucket and prefix.
