import { compute } from '@pulumi/gcp'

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
    return new compute.SecurityPolicy(this.name, {
        project: GCP_PROJECT_ID,
        ...this.args,
        name: this.name,
        rules: [...this.rules]
      },
      this.opts
    )
  }

}
