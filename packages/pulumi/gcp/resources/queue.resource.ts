import * as gcp from '@pulumi/gcp'
import * as pulumi from '@pulumi/pulumi'

import { GCP_PROJECT_ID } from '../config'
import { iamRoles } from '../iam-roles'
import { buildName, getFriendlyMemberName, getFriendlyRoleName } from '../naming'
import { BaseResource } from './base.resource'

export class QueueResource extends BaseResource {

  private readonly queue: gcp.cloudtasks.Queue

  constructor(
    private readonly queueName: string,
    private readonly args: Pick<gcp.cloudtasks.QueueArgs, 'location'> & Partial<Omit<gcp.cloudtasks.QueueArgs, 'location'>>,
    private readonly opts: pulumi.ComponentResourceOptions = {},
    private readonly queueOpts: pulumi.CustomResourceOptions = {}
  ) {
    super('queue-resource', queueName, {}, opts)

    this.queue = new gcp.cloudtasks.Queue(queueName, {
      name: queueName,
      project: GCP_PROJECT_ID,
      ...args
    }, {
      ...queueOpts,
      parent: this
    })
  }

  public create(): void {
    // Do nothing
  }

  public addEnqueuer(member: pulumi.Output<string>, opts?: pulumi.CustomResourceOptions): QueueResource {
    return this.addMember(member, iamRoles.cloudtasks.enqueuer, opts)
  }

  public addMember(member: pulumi.Output<string>, role: string, opts?: pulumi.CustomResourceOptions): QueueResource {
    member.apply((parsedMember) => {
      this.createMember(parsedMember, role, opts)
    })

    return this
  }

  private createMember(
    member: string,
    role: string,
    opts?: pulumi.CustomResourceOptions,
    condition?: gcp.projects.IAMMemberArgs['condition']
  ) {
    new gcp.cloudtasks.QueueIamMember(buildName(this.queueName, getFriendlyRoleName(getFriendlyMemberName(member), role)), {
      name: this.queue.name,
      location: this.queue.location,

      role,
      member,
      condition
    }, {
      deleteBeforeReplace: true,
      protect: false,
      ...opts,
      parent: this.queue
    })
  }

}
