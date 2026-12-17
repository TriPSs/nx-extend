<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-secrets

Encrypt local JSON files and deploy them as versions in [Google Cloud Secret Manager](https://cloud.google.com/secret-manager).

## Create a secrets project

```sh
npm install -D @nx-extend/gcp-secrets
npx nx generate @nx-extend/gcp-secrets:init secrets
```

The generator creates sample files under the project's `src` directory. Replace the samples before deploying. The executors scan the source directory recursively, so keep unrelated files elsewhere.

Supply `GCP_SECRETS_ENCRYPTION_KEY` through your local environment or CI secret store. **Without this key the executors warn and skip work, even if Nx reports success.** Use the same key to decrypt the files later.

## Prepare a file

For example, save this as `src/notifications.json` in the generated project. The default secret name is the filename without its extension.

```json
{
  "apiKey": "example-only",
  "__gcp_metadata": {
    "status": "decrypted",
    "labels": ["team=notifications"],
    "onUpdateBehavior": "disable"
  }
}
```

```sh
npx nx run secrets:encrypt --secret=notifications
```

Encryption rewrites the file in place. Check that the values are encrypted before committing. Keep sensitive values as nonempty strings. Metadata, numbers and nested object values can remain readable.

To edit the file, run `npx nx run secrets:decrypt --secret=notifications`, make your changes and encrypt it again. Omit `--secret` to process all files.

## Publish a version

Authenticate `gcloud`, check the project ID and review the update policy first. **The default policy destroys the previous version.** The example disables it instead.

```sh
npx nx run secrets:deploy --project=my-gcp-project --secret=notifications
```

Deployment temporarily writes decrypted data to disk. Check the source files and workspace `tmp` directory after an interrupted deployment.

| Metadata field | Meaning |
| --- | --- |
| `status` | `decrypted` or `encrypted`, maintained by the local targets. |
| `labels` | Array of `key=value` pairs. Supply `[]` for no labels. |
| `onUpdateBehavior` | `destroy` removes the previous version, `disable` disables it and `none` leaves it unchanged. |
| `keysAreSecrets` | Set to `true` to create one secret per top-level data key instead of a single JSON secret. |
| `serviceAccounts` | Desired Secret Accessor members. When supplied, the executor can remove existing members omitted from the list. |
