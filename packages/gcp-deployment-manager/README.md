<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/gcp-deployment-manager

Inspect an existing Google Cloud Deployment Manager deployment from Nx.

> **Legacy service.** Google [discontinued standard support on April 1, 2026](https://docs.cloud.google.com/deployment-manager/docs/deprecations). Check the migration guidance before relying on these commands. For new infrastructure, see [Terraform](https://github.com/TriPSs/nx-extend/tree/master/packages/terraform) or [Pulumi](https://github.com/TriPSs/nx-extend/tree/master/packages/pulumi).

## Locate the configuration

If the workspace already has a Deployment Manager project, run `npx nx show project infra` with its Nx project name. To recreate the Nx project structure for an existing deployment, use the following commands.

```sh
npm install -D @nx-extend/gcp-deployment-manager
npx nx generate @nx-extend/gcp-deployment-manager:init infra --project=my-gcp-project
```

Replace the stub in `src/deployment.yml` with your configuration. Confirm the deployment `name` and Google Cloud `project` in `project.json`. The executor runs the authenticated `gcloud` CLI from the project's `sourceRoot`.

## Review a change

```sh
npx nx run infra:update --preview
```

The generator creates three targets. Each accepts `project`, `name` and `preview`. The name defaults to the Nx project name.

| Target | Effect |
| --- | --- |
| `create` | Create a deployment from `file` (default `deployment.yml` in the generated project). |
| `update` | Update from `file`. The default `createPolicy` is `create-or-acquire` and `deletePolicy` is `delete`. |
| `delete` | Delete the named deployment. The executor passes `-q` and skips the confirmation prompt. |
