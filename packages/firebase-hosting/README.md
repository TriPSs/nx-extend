<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/firebase-hosting

Publish an existing Nx application's build output to [Firebase Hosting](https://firebase.google.com/products/hosting).

## Add a Hosting site

Start with an Nx project named `web` and an existing Firebase site. Authenticate the Firebase CLI, then replace `my-web-site` with your site ID.

```sh
npm install -D @nx-extend/firebase-hosting
npx nx generate @nx-extend/firebase-hosting:add web my-web-site
```

The generator sets the project's `deploy` target and adds a Hosting entry to `firebase.json` at the workspace root. Check any existing `deploy` target first. For an app with `build.options.outputPath` set to `dist/apps/web`, the new entry looks like this.

```json
{
  "hosting": [
    {
      "target": "my-web-site",
      "public": "dist/apps/web",
      "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
      "rewrites": [{ "source": "**", "destination": "/index.html" }]
    }
  ]
}
```

Verify that `public` points to the directory containing the built `index.html`. Set it manually if Nx infers the output path. Review the catch-all rewrite if your site uses multiple HTML pages.

## Build and deploy

```sh
npx nx build web
npx nx run web:deploy --project=my-firebase-project
```

The executor applies the Hosting target mapping and then deploys only that target. It does not run the build.

| Option | Purpose |
| --- | --- |
| `site` | Hosting target name in `firebase.json`, set by the generator. |
| `identifier` | Firebase site ID when it differs from `site`. |
| `project` | Firebase project ID. Omit to use the CLI's selected project. |
| `message` | Release message for the deployment. |
| `cliVersion` | Pin the `firebase-tools` version. |
