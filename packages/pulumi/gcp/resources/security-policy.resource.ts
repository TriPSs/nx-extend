import { compute } from '@pulumi/gcp'
import { all } from '@pulumi/pulumi'

import type { types } from '@pulumi/gcp'
import type { CustomResourceOptions, Input } from '@pulumi/pulumi'

import { GCP_PROJECT_ID } from '../config'

type PolicyArgs = Omit<compute.SecurityPolicyArgs, 'name' | 'rules'>
type PolicyRule = types.input.compute.SecurityPolicyRule
type StandaloneRuleArgs = Omit<compute.SecurityPolicyRuleArgs, 'project' | 'securityPolicy'>
type SourceIpRule = Omit<PolicyRule, 'match' | 'priority'> & {
  priority: number
  sourceRanges: readonly string[]
}

export class SecurityPolicyResource {

  private readonly rules: PolicyRule[] = []
  private readonly standaloneRules: {
    name: string
    args: StandaloneRuleArgs
    opts?: CustomResourceOptions
  }[] = []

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

  public addStandaloneRule(name: string, args: StandaloneRuleArgs, opts?: CustomResourceOptions): this {
    this.standaloneRules.push({ name, args, opts })

    return this
  }

  public create(): compute.SecurityPolicy {
    if (this.rules.length && this.standaloneRules.length) {
      throw new Error(`Security policy "${this.name}" cannot mix inline and standalone rules.`)
    }

    const policyArgs: compute.SecurityPolicyArgs = {
      project: GCP_PROJECT_ID,
      ...this.args,
      name: this.name
    }

    // An unset rule list lets other resources or services manage rules on the policy.
    if (this.rules.length) {
      const rules = [...this.rules]
      policyArgs.rules = this.validatePriorities(rules.map(({ priority }) => priority)).apply(() => rules)
    }

    const policy = new compute.SecurityPolicy(this.name, policyArgs, this.opts)

    if (this.standaloneRules.length) {
      const priorities = this.validatePriorities(this.standaloneRules.map(({ args }) => args.priority))

      for (const [index, { name, args, opts }] of this.standaloneRules.entries()) {
        new compute.SecurityPolicyRule(name, {
          ...args,
          project: policy.project,
          securityPolicy: policy.name,
          priority: priorities.apply(values => values[index])
        }, {
          parent: this.opts?.parent,
          provider: this.opts?.provider,
          ...opts
        })
      }
    }

    return policy
  }

  private validatePriorities(priorities: Input<number>[]) {
    return all(priorities).apply(values => {
      const usedPriorities = new Set<number>()

      for (const priority of values) {
        if (usedPriorities.has(priority)) {
          throw new Error(`Security policy "${this.name}" has multiple rules at priority ${priority}.`)
        }

        usedPriorities.add(priority)
      }

      return values
    })
  }

}
