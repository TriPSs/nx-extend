# @nx-extend/pulumi

<a href="https://www.npmjs.com/package/@nx-extend/pulumi" rel="nofollow">
  <img src="https://badgen.net/npm/v/@nx-extend/pulumi" alt="@nx-extend/pulumi NPM package">
</a>

**Nx plugin for deploying your resources with [Pulumi](https://www.pulumi.com/)**.

## Features

- Manage infrastructure as code with Pulumi
- Multiple executors for different Pulumi operations
- Stack management and configuration
- Preview changes before applying
- Import existing resources
- Refresh state

## Setup

### Prerequisites

- Pulumi CLI installed and available in PATH
- Pulumi account and project configured

### Install

```sh
npm install -D @nx-extend/pulumi
nx g @nx-extend/pulumi:init
```

## Usage

### Available Executors

#### Up

Deploy your Pulumi stack:

```sh
nx run <project-name>:up
```

##### Available options:

| Name       | Type     | Default | Description                                           |
|------------|----------|---------|-------------------------------------------------------|
| **`stack`** | `string` | -       | The target stack to use, if specified                 |
| **`root`**  | `string` | -       | The working directory to run Pulumi commands from     |

#### Preview

Preview changes to your stack:

```sh
nx run <project-name>:preview
```

##### Available options:

| Name       | Type     | Default | Description                                           |
|------------|----------|---------|-------------------------------------------------------|
| **`stack`** | `string` | -       | The target stack to use, if specified                 |
| **`root`**  | `string` | -       | The working directory to run Pulumi commands from     |

#### Refresh

Refresh the state of your stack:

```sh
nx run <project-name>:refresh
```

##### Available options:

| Name       | Type     | Default | Description                                           |
|------------|----------|---------|-------------------------------------------------------|
| **`stack`** | `string` | -       | The target stack to use, if specified                 |
| **`root`**  | `string` | -       | The working directory to run Pulumi commands from     |

#### Import

Import existing resources into your Pulumi stack:

```sh
nx run <project-name>:import
```

##### Available options:

| Name       | Type     | Default | Description                                           |
|------------|----------|---------|-------------------------------------------------------|
| **`stack`** | `string` | -       | The target stack to use, if specified                 |
| **`root`**  | `string` | -       | The working directory to run Pulumi commands from     |

### Config

Set config variable:

```sh
nx config <project-name> set --name="<name>" --value="<value>"
```

Set secret config variable:

```sh
nx config <project-name> set --secret --name="<name>" --value="<value>"
```

##### Available options:

| Name         | Type      | Default | Description                                         |
|--------------|-----------|---------|-----------------------------------------------------|
| **`stack`**  | `string`  | -       | The target stack to use, if specified               |
| **`root`**   | `string`  | -       | The working directory to run Pulumi commands from   |
| **`name`**   | `string`  | -       | The name of the config key to set                   |
| **`value`**  | `string`  | -       | The value to set                                    |
| **`secret`** | `boolean` | `false` | Whether to store the value as a secret              |

### GCP load balancers and security policies

Import `LoadBalancerResource` and `SecurityPolicyResource` from `@nx-extend/pulumi/gcp`.
Register at least one IP address with `addIp()` before calling `create()`. If creating
HTTPS proxies, also register at least one certificate with `addSsl()`. Host rules
can share a `pathMatcherName` when they use the same backend.

`SecurityPolicyResource.addRule()` accepts ordinary Compute security policy rules
and rules with `sourceRanges`. When using `sourceRanges`, supply at least one IP
range. The helper splits lists longer than ten ranges into rules with consecutive
priorities starting at the specified priority. All rule priorities must be unique
across the policy.

### GitHub Workload Identity Federation

`createGithubIdentityProvider` creates one GCP workload identity provider that accepts tokens
from the listed GitHub repositories. Supply at least one `{ repo, sa }` entry. Use `owner/repo`
with the casing GitHub includes in its token. Duplicate names are rejected case-insensitively.
Each repository gets an individual `roles/iam.workloadIdentityUser` grant on its supplied account.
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
  { repo: 'my-org/releases', sa: releaseAccount, workflow: '.github/workflows/deploy.yml@refs/heads/main' }
])
```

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

## Examples

### Basic Stack Deployment

```sh
nx run my-infrastructure:up --stack=production
```

### Preview Changes

```sh
nx run my-infrastructure:preview --stack=staging
```

### Set Configuration

```sh
nx config my-infrastructure set --name="region" --value="us-east-1"
nx config my-infrastructure set --secret --name="api-key" --value="secret-value"
```
