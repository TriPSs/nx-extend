<a href="https://github.com/TriPSs/nx-extend"><img src="https://raw.githubusercontent.com/TriPSs/nx-extend/master/docs/assets/nx-extend.png" width="100%" alt="Nx Extend"></a>

# @nx-extend/pulumi

Manage [Pulumi](https://www.pulumi.com/) stacks from Nx and share TypeScript code with your applications.

## Create a project

Install the Pulumi CLI on your PATH, sign in to your backend and configure your cloud credentials. Choose `gcp`, `aws` or `azure` for the TypeScript template.

```sh
npm install -D @nx-extend/pulumi
npx nx generate @nx-extend/pulumi:init infra --provider=gcp
npx nx show project infra
```

The generator creates a project with an `index.ts` entry point and a `pulumi.ts` program. In the generated project directory, select an existing stack with `pulumi stack select dev` or create one with `pulumi stack init dev`. Set any provider configuration the program needs.

## Preview and update

From the workspace root, review the proposed changes.

```sh
npx nx run infra:preview --stack=dev
```

When the diff matches your intent, run `npx nx run infra:up --stack=dev`. Each target uses the selected stack when `stack` is omitted. Set `root` to override the workspace-relative Pulumi working directory, which defaults to the project's `sourceRoot`.

| Generated target | Behavior |
| --- | --- |
| `preview` | Show a detailed diff. Pass `--expectNoChanges` to fail when changes are pending. |
| `up` | Update resources. `--yes` accepts the update and `--skipPreview` omits the preview. |
| `refresh` | Reconcile stack state with the provider. Review the proposed state changes before confirming. |
| `import` | Adopt an existing resource. Provide its type token, logical name and provider ID as `target`, `name` and `id`. |

## Add a configuration target

The generator creates the four targets above. To manage configuration from Nx, add the following entry inside `targets` in `project.json`.

```json
{
  "config": {
    "executor": "@nx-extend/pulumi:config"
  }
}
```

```sh
npx nx run infra:config --action=set --name=gcp:region --value=us-central1 --stack=dev
```

Use `--path` for nested keys. The executor supports `--secret`, but passing a value on the command line can expose it in logs or shell history. Use Pulumi's interactive secret prompt for sensitive values.

## Google Cloud helpers

The `@nx-extend/pulumi/gcp` entry point reads `gcp:project` and `gcpR:projectNumber` from the stack. Set both before importing the helpers.

### Load balancers and security policies

Import `LoadBalancerResource` and `SecurityPolicyResource` from `@nx-extend/pulumi/gcp`.
Register at least one IP address with `addIp()` before calling `create()`. If creating
HTTPS proxies, also register at least one certificate with `addSsl()`. Host rules
can share a `pathMatcherName` when they use the same backend.

`SecurityPolicyResource.addRule()` accepts ordinary Compute security policy rules
and rules with `sourceRanges`. When using `sourceRanges`, supply at least one IP
range. The helper splits lists longer than ten ranges into rules with consecutive
priorities starting at the specified priority. All rule priorities must be unique
across the policy.

Use `addStandaloneRule(name, args, opts?)` to chain rules that Pulumi manages
as separate `gcp.compute.SecurityPolicyRule` resources. Supply the Pulumi
logical name and rule arguments. The helper supplies the policy name and project.

```ts
import { SecurityPolicyResource } from '@nx-extend/pulumi/gcp'

export const backendPolicy = new SecurityPolicyResource('backend-policy', { type: 'CLOUD_ARMOR' })
  .addStandaloneRule('backend-sqli', {
    priority: 1000,
    action: 'deny(403)',
    preview: true,
    match: {
      expr: { expression: `evaluatePreconfiguredWaf('sqli-v422-stable', {'sensitivity': 1})` }
    }
  })
  .create()
```

Standalone rules use the policy as their default Pulumi parent and inherit its
provider and protection settings. The rule options can override these defaults.

When moving an existing stack-level rule under the policy, keep its logical name
and pass `{ aliases: [{ parent: rootStackResource }] }` in the rule options.
Import `rootStackResource` from `@pulumi/pulumi`.
[Pulumi aliases](https://www.pulumi.com/docs/iac/concepts/resources/options/aliases/)

Choose one rule declaration method per policy. `addRule()` sets the inline rule
list. With `addStandaloneRule()`, the inline list stays unset so other resources
or services can manage their own rules on the policy.

For a policy whose rules are managed entirely elsewhere, call `create()`
directly. Cloud Armor supplies the default allow rule on creation.

### GitHub Workload Identity Federation

`createGithubIdentityProvider` creates one GCP workload identity provider that accepts tokens
from the listed GitHub repositories. Supply at least one `{ repo, sa }` entry. Each `sa` may be a `ServiceAccountResource` or a native `gcp.serviceaccount.Account`. Use `owner/repo`
with the casing GitHub includes in its token. Repeat a repository with a different `workflow`
or ref to grant access to the same or a different service account. Each repository and workflow
combination must be unique and gets its own `roles/iam.workloadIdentityUser` grant.
The generated provider attribute condition must fit within Google Cloud's 4,096-character limit.

Set `workflow` to a path such as `.github/workflows/deploy.yml` to allow that workflow on any ref.
Append a full ref such as `@refs/heads/main` or `@refs/tags/v1.0.0` to limit the grant to that ref.
GitHub's `workflow_ref` claim identifies the calling workflow, including when it calls a reusable
workflow. Omit `workflow` to allow all workflows in the repository. [GitHub OIDC claims](https://docs.github.com/en/actions/reference/security/oidc)

`poolOpts` and `providerOpts` are optional Pulumi resource options for the pool and provider.
Both resources default to `protect: true`, which the corresponding options can override.

```ts
import { createGithubIdentityProvider, ServiceAccountResource } from '@nx-extend/pulumi/gcp'

const releaseAccount = new ServiceAccountResource('release-ci', 'Release CI')

export const githubIdentityProvider = createGithubIdentityProvider([
  { repo: 'my-org/releases', sa: releaseAccount, workflow: '.github/workflows/deploy.yml@refs/heads/main' },
  { repo: 'my-org/releases', sa: releaseAccount, workflow: '.github/workflows/rollback.yml@refs/heads/main' }
])
```

When adding workflows to an existing workflow grant for the first time, list the existing workflow
first so Pulumi can match its previous resource name. A repository-wide entry always keeps that name.

When upgrading from the shared IAM binding, run `pulumi state unprotect <binding-urn>` for the
`workload-identity-user` IAM binding, then remove it with `pulumi destroy --target <binding-urn>`.
Deploy the upgrade to create the individual IAM member resources. GitHub workflows that rely on
the old binding lose access between its removal and the new deployment.

To keep using the shared account, declare it with its existing
`github-ci` name and pass it as `sa` for the relevant repositories. Grant any project roles your
workflows still need, including the previously automatic `roles/iam.serviceAccountUser` and
`roles/serviceusage.serviceUsageConsumer` if applicable. If you retire the shared account, remove
its protection before deleting it.

### Import an existing Cloud Tasks queue

Pass `import` in the fourth `QueueResource` argument and match the queue's current
settings. To adopt a grant already tracked by Pulumi, pass its alias to
`queue.addEnqueuer(member, options)` or as the fourth argument to
`serviceAccount.addTaskQueueAccess`. The latter applies those options to the
enqueue grant.

```ts
import { GCP_DEFAULT_REGION_CRONS, GCP_PROJECT_ID, QueueResource, ServiceAccountResource } from '@nx-extend/pulumi/gcp'
import { rootStackResource } from '@pulumi/pulumi'

const queue = new QueueResource(
  'email-queue',
  { location: GCP_DEFAULT_REGION_CRONS },
  { protect: true },
  { import: `projects/${GCP_PROJECT_ID}/locations/${GCP_DEFAULT_REGION_CRONS}/queues/email-queue` }
)

const worker = new ServiceAccountResource('email-api')
worker.addTaskQueueAccess(queue, ['email-worker'], undefined, {
  aliases: [{ name: 'email-queue-email-api-enqueuer', parent: rootStackResource }]
})
```
