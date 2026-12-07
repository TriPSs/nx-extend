import * as gcp from '@pulumi/gcp'
import * as pulumi from '@pulumi/pulumi'

import type { ServiceAccountResource } from './resources/service-account.resource'

import { GCP_PROJECT_ID } from './config'
import { iamRoles } from './iam-roles'

export interface GithubRepositoryIdentity {
  repo: string
  sa: ServiceAccountResource
}

/**
 * Creates one GitHub identity provider for the listed `owner/repo` repositories.
 * Each repository can impersonate its supplied service account.
 */
export function createGithubIdentityProvider(
  repos: ReadonlyArray<GithubRepositoryIdentity>,
  poolOpts: pulumi.CustomResourceOptions = {},
  providerOpts: pulumi.CustomResourceOptions = {}
): pulumi.Output<string> {
  if (repos.length === 0) {
    throw new Error('Provide at least one GitHub repository in owner/repo form.')
  }

  const repositoryNames = repos.map((entry) => entry.repo)
  if (repositoryNames.some((repo) => !/^[^/\s]+\/[^/\s]+$/.test(repo))) {
    throw new Error('GitHub repositories must use owner/repo form.')
  }

  if (new Set(repositoryNames.map((repo) => repo.toLowerCase())).size !== repositoryNames.length) {
    throw new Error('GitHub repositories in the identity provider must be unique.')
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
      'attribute.repository': 'assertion.repository'
    }
  }, {
    protect: true,
    ...providerOpts
  })

  for (const { repo, sa } of repos) {
    new gcp.serviceaccount.IAMMember(`workload-identity-user-${repo}`, {
      serviceAccountId: sa.id,
      role: iamRoles.iam.workloadIdentityUser,
      member: pulumi.interpolate`principalSet://iam.googleapis.com/${githubPool.name}/attribute.repository/${repo}`
    })
  }

  return githubPoolProvider.name
}
