import * as gcp from '@pulumi/gcp'
import * as pulumi from '@pulumi/pulumi'

import type { ServiceAccountResource } from './resources/service-account.resource'

import { GCP_PROJECT_ID } from './config'
import { iamRoles } from './iam-roles'

export interface GithubRepositoryIdentity {
  repo: string
  sa: ServiceAccountResource | gcp.serviceaccount.Account
  /** Repository-relative workflow path, optionally followed by a full Git ref such as @refs/heads/main. */
  workflow?: string
}

/**
 * Creates one GitHub identity provider for the listed `owner/repo` repositories.
 * Repeat a repository with distinct workflows to grant each workflow access to its supplied service account.
 *
 * A workflow path matches that file on any ref. Append the optional `@refs/heads/main`
 * suffix to restrict access to the `main` branch.
 *
 * @example
 * ```ts
 * import { createGithubIdentityProvider, ServiceAccountResource } from '@nx-extend/pulumi/gcp'
 *
 * const releaseAccount = new ServiceAccountResource('release-ci', 'Release CI')
 *
 * export const githubIdentityProvider = createGithubIdentityProvider([
 *   {
 *     repo: 'my-org/releases',
 *     sa: releaseAccount,
 *     workflow: '.github/workflows/deploy.yml'
 *   }
 * ])
 * ```
 */
export function createGithubIdentityProvider(
  repos: ReadonlyArray<GithubRepositoryIdentity>,
  poolOpts: pulumi.CustomResourceOptions = {},
  providerOpts: pulumi.CustomResourceOptions = {}
): pulumi.Output<string> {
  if (repos.length === 0) {
    throw new Error('Provide at least one GitHub repository in owner/repo form.')
  }

  const repositoryNames = [...new Set(repos.map((entry) => entry.repo))]
  if (repositoryNames.some((repo) => !/^[^/\s]+\/[^/\s]+$/.test(repo))) {
    throw new Error('GitHub repositories must use owner/repo form.')
  }

  if (new Set(repositoryNames.map((repo) => repo.toLowerCase())).size !== repositoryNames.length) {
    throw new Error('Use consistent casing for each GitHub repository.')
  }

  const workflowPattern = /^\.github\/workflows\/[^/\s]+\.ya?ml(?:@refs\/\S+)?$/
  const grants = repos.map(({ repo, sa, workflow }) => {
    if (workflow === undefined) {
      return { repo, sa, path: repo, attribute: 'repository' }
    }
    if (!workflowPattern.test(workflow)) {
      throw new Error('GitHub workflows must use .github/workflows/<file>.yml or .yaml, optionally followed by @refs/...')
    }

    const attribute = workflow.includes('@refs/') ? 'workflow_ref' : 'workflow_path'
    return { repo, sa, path: `${repo}/${workflow}`, attribute }
  })

  const usedNames = new Set(grants.map(({ path }) => path))
  if (usedNames.size !== grants.length) {
    throw new Error('Each GitHub repository and workflow combination must be unique.')
  }

  const attributeCondition = `assertion.repository in ${JSON.stringify(repositoryNames)}`
  const maxAttributeConditionLength = 4096
  if (attributeCondition.length > maxAttributeConditionLength) {
    throw new Error(`The GitHub repository list produces an attribute condition longer than ${maxAttributeConditionLength} characters.`)
  }

  const githubPool = new gcp.iam.WorkloadIdentityPool('github-pool', {
    project: GCP_PROJECT_ID,
    displayName: 'Github Pool',
    workloadIdentityPoolId: 'github-pool'
  }, {
    protect: true,
    ...poolOpts
  })

  const githubPoolProvider = new gcp.iam.WorkloadIdentityPoolProvider('github-provider', {
    project: GCP_PROJECT_ID,
    displayName: 'Github Pool',
    workloadIdentityPoolId: githubPool.workloadIdentityPoolId,
    workloadIdentityPoolProviderId: 'github-provider',
    oidc: {
      issuerUri: 'https://token.actions.githubusercontent.com'
    },
    attributeCondition,
    attributeMapping: {
      'google.subject': 'assertion.sub',
      'attribute.aud': 'assertion.aud',
      'attribute.actor': 'assertion.actor',
      'attribute.repository': 'assertion.repository',
      'attribute.workflow_path': 'has(assertion.workflow_ref) ? assertion.workflow_ref.split("@refs/")[0] : "-"',
      'attribute.workflow_ref': 'has(assertion.workflow_ref) ? assertion.workflow_ref : "-"'
    }
  }, {
    protect: true,
    ...providerOpts
  })

  for (const { repo, sa, path, attribute } of grants) {
    // The first workflow inherits the old name unless a repository-wide grant uses it.
    const aliases = usedNames.has(repo) ? [] : [{ name: `workload-identity-user-${repo}` }]
    usedNames.add(repo)

    new gcp.serviceaccount.IAMMember(`workload-identity-user-${path}`, {
      serviceAccountId: sa.id,
      role: iamRoles.iam.workloadIdentityUser,
      member: pulumi.interpolate`principalSet://iam.googleapis.com/${githubPool.name}/attribute.${attribute}/${path}`
    }, { dependsOn: githubPoolProvider, aliases })
  }

  return githubPoolProvider.name
}
