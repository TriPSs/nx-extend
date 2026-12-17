<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-storage

Upload a project's files to [Cloud Storage](https://cloud.google.com/storage) with `gsutil rsync -R`. Use one directory for a whole site or map several directories to different bucket prefixes.

## Upload a build

Install the plugin and authenticate `gsutil` with access to the destination bucket.

```sh
npm install -D @nx-extend/gcp-storage
```

For an app named `web`, merge the following target into `project.json`. Replace `my-static-site` with the bucket name, without `gs://`, and set `directory` to the actual workspace-relative build output.

```json
{
  "targets": {
    "upload": {
      "executor": "@nx-extend/gcp-storage:upload",
      "dependsOn": ["build"],
      "options": {
        "bucket": "my-static-site",
        "directory": "dist/apps/web",
        "gzip": true,
        "gzipExtensions": "js,css,html,svg"
      }
    }
  }
}
```

```sh
npx nx run web:upload
```

The target builds `web` first, then syncs the directory contents to `gs://my-static-site/`. Gzip compression during transfer is off by default. When enabled, the default extension list is `js,css,html`.

## Upload to multiple prefixes

Replace the `options` object above with a bucket and a `directories` list. Each entry is `localPath:/bucketPath`. Include the slash after the colon.

```json
{
  "bucket": "my-static-site",
  "directories": ["dist/apps/web:/web", "dist/apps/docs:/docs"]
}
```

Build both directories before uploading. `directories` takes precedence over `directory`. The executor processes the mappings in order and stops at the first invalid entry or failed upload. It does not pass the deletion flag to `rsync`, so remote-only files remain in the bucket.
