<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/vercel

Use Nx to build a [Vercel](https://vercel.com/) project and deploy its prebuilt output. Preview and production builds use separate environment settings.

## Connect an existing app

```sh
npm install -D @nx-extend/vercel
```

Choose the Vercel team and project that own the app. Copy their IDs from the project settings or an existing `.vercel/project.json`. Authenticate the Vercel CLI or supply `VERCEL_TOKEN` through your CI environment. Keep `.vercel/` out of version control.

For a Next.js project called `web`, keep the existing `build` target and merge these additional targets into `project.json`. Set `buildTarget` to the underlying application build, which needs an `outputPath`.

```json
{
  "targets": {
    "vercel-build": {
      "executor": "@nx-extend/vercel:build",
      "options": {
        "projectId": "prj_example",
        "orgId": "team_example",
        "framework": "nextjs",
        "buildTarget": "web:build"
      }
    },
    "deploy": {
      "executor": "@nx-extend/vercel:deploy"
    }
  }
}
```

## Publish a preview

```sh
npx nx run web:vercel-build --deployment=preview
npx nx run web:deploy --deployment=preview
```

The first step writes the Vercel project settings and runs `vercel build`. The second runs `vercel deploy --prebuilt`. Run both in the same checkout.

## Publish to production

```sh
npx nx run web:vercel-build --deployment=production
npx nx run web:deploy --deployment=production
```

A named Nx configuration of `production` also selects production for that target. Use the same environment in both steps.

| Target | Options |
| --- | --- |
| `vercel-build` | `projectId` and `orgId` are required. `framework` defaults to `nextjs`. Set `nodeVersion` to `22.x`, `24.x` (the executor default) or `26.x`. |
| `vercel-build` | `buildTarget` defaults to `build-next` for Next.js and `build` otherwise. Set `outputPath` to override the inferred directory. |
| `vercel-build` | `config` selects a workspace-relative Vercel config file. `envVars` adds values to the local environment file. |
| `deploy` | `regions` selects deployment regions. Set `archive` to `tgz` for an archived upload. |

Use `--verbose` to enable Vercel CLI debug logging. Avoid sharing logs containing access tokens.
