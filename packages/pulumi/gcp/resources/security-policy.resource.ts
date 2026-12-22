import { compute } from '@pulumi/gcp'
import { all } from '@pulumi/pulumi'

import type { types } from '@pulumi/gcp'
import type { CustomResourceOptions } from '@pulumi/pulumi'

import { GCP_PROJECT_ID } from '../config'

type PolicyArgs = Omit<compute.SecurityPolicyArgs, 'name' | 'rules'>
type PolicyRule = types.input.compute.SecurityPolicyRule
type SourceIpRule = Omit<PolicyRule, 'match' | 'priority'> & {
  priority: number
  sourceRanges: readonly string[]
}

export class SecurityPolicyResource {

  private readonly rules: PolicyRule[] = []

  constructor(
    private readonly name: string,
    private readonly args: PolicyArgs = {},
    private readonly opts?: CustomResourceOptions
  ) {}

  /** Source IP rules with more than ten ranges use consecutive priorities. */
  public addRule(rule: PolicyRule | SourceIpRule): this {
    if ('sourceRanges' in rule) {
      const { sourceRanges, priority, ...settings } = rule
      const rangesPerRule = 10

      if (!sourceRanges.length) {
        throw new Error('A source IP rule must specify at least one IP range.')
      }

      for (let start = 0; start < sourceRanges.length; start += rangesPerRule) {
        this.rules.push({
          ...settings,
          priority: priority + start / rangesPerRule,
          match: {
            versionedExpr: 'SRC_IPS_V1',
            config: { srcIpRanges: sourceRanges.slice(start, start + rangesPerRule) }
          }
        })
      }

    } else {
      this.rules.push(rule)
    }

    return this
  }

  public create(): compute.SecurityPolicy {
    const policyArgs: compute.SecurityPolicyArgs = {
      project: GCP_PROJECT_ID,
      ...this.args,
      name: this.name
    }

    // An unset rule list lets other resources or services manage rules on the policy.
    if (this.rules.length) {
      const rules = [...this.rules]
      policyArgs.rules = all(rules.map(({ priority }) => priority)).apply(priorities => {
        const usedPriorities = new Set<number>()

        for (const priority of priorities) {
          if (usedPriorities.has(priority)) {
            throw new Error(`Security policy "${this.name}" has multiple rules at priority ${priority}.`)
          }

          usedPriorities.add(priority)
        }

        return rules
      })
    }

    return new compute.SecurityPolicy(this.name, policyArgs, this.opts)
  }

}
