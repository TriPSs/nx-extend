import { ExecutorContext, logger } from '@nx/devkit'
import { booleanFlag, buildCommand, execCommand, flag } from '@nx-extend/core'
import { join } from 'path'

import { ValidMemory } from '../../types'
import { getValidSecrets } from '../../utils/get-valid-secrets'
import { validateResources } from '../../utils/validate-resources'

export interface DeployExecutorSchema {
  functionName: string
  runtime?: 'nodejs22' | 'nodejs24' | 'nodejs26' | 'recommended'
  entryPoint?: string
  serviceAccount?: string
  memory?: ValidMemory
  region: string
  envVarsFile?: string
  envVars?: Record<string, string>
  allowUnauthenticated?: boolean
  maxInstances?: number
  trigger?: 'http' | 'topic' | 'resource' | 'event' | 'bucket'
  triggerValue?: string
  triggerEvent?: string
  triggerLocation?: string
  ingressSettings?: 'all' | 'internal-only' | 'internal-and-gclb'
  egressSettings?: 'all' | 'private-ranges-only'
  vpcConnector?: string
  project?: string
  retry?: boolean
  secrets?: string[] | Record<string, string>

  /** Accepted for compatibility with existing generation 2 configurations. */
  gen?: 2
  concurrency?: number
  timeout?: number
  cloudSqlInstance?: string
  cpu?: number
  __runner?: {
    endpoint?: string
  }
}

export async function deployExecutor(
  options: DeployExecutorSchema,
  context: ExecutorContext
): Promise<{ success: boolean }> {
  if (options.gen !== undefined && options.gen !== 2) {
    throw new Error('Cloud Functions deploy requires generation 2. Upgrade the function before deploying.')
  }

  const {
    functionName,
    region,
    trigger = 'http',
    triggerValue,
    triggerEvent,
    triggerLocation,
    envVarsFile,
    envVars,
    maxInstances = 10,
    project,
    memory = '128MB',
    serviceAccount,
    entryPoint,
    retry = false,
    egressSettings,
    vpcConnector,
    secrets = [],
    concurrency = 1,
    cloudSqlInstance,
    timeout,
    cpu = 1
  } = options

  let runtime = options.runtime || 'recommended'
  // If "recommended" option is selected set the currently recommended one of Google (https://cloud.google.com/functions/docs/concepts/nodejs-runtime)
  if (runtime === 'recommended') {
    runtime = 'nodejs24'
  }

  // Options with default values based of trigger type
  const {
    ingressSettings = trigger === 'http' ? undefined : 'internal-only',

    allowUnauthenticated = trigger === 'http' ? true : undefined
  } = options

  validateResources({ cpu, memory })

  const memoryMiB = memory.replace(/MB$/, 'Mi')
  let deploymentCpu = cpu
  if (concurrency > 1 && cpu < 1) {
    logger.warn('Setting "cpu" to "1" because concurrency is greater than 1')
    deploymentCpu = 1
  }

  if (triggerValue && trigger === 'http') {
    throw new Error('"triggerValue" is not accepted when trigger is "http"!')
  }

  const { targets } = context.projectsConfigurations.projects[context.projectName]

  const validSecrets = getValidSecrets(secrets)

  const setEnvVars = Object.keys(envVars || {}).reduce((env, envVar) => {
    env.push(`${envVar}=${envVars[envVar]}`)

    return env
  }, [])

  let { success } = execCommand(buildCommand([
    'gcloud functions deploy',
    functionName,
    '--gen2',
    triggerValue ? flag(`trigger-${trigger}`, triggerValue) : `--trigger-${trigger}`,
    flag('trigger-event', triggerEvent),
    flag('trigger-location', triggerLocation),
    flag('runtime', runtime),
    flag('memory', memoryMiB),
    flag('region', region),
    concurrency > 0 && flag('concurrency', concurrency),
    flag('cpu', deploymentCpu),

    flag('entry-point', entryPoint),
    flag('env-vars-file', envVarsFile),
    flag('set-env-vars', setEnvVars.join(',')),
    booleanFlag('retry', retry),
    flag('ingress-settings', ingressSettings),
    flag('egress-settings', egressSettings),
    flag('vpc-connector', vpcConnector),
    timeout !== 0 && flag('timeout', timeout),

    flag('source', join(
      context.root,
      targets?.build?.options?.outputPath.toString()
    )),
    flag('max-instances', maxInstances),

    booleanFlag('allow-unauthenticated', allowUnauthenticated, { negatable: true }),
    flag('service-account', serviceAccount),

    flag('set-secrets', validSecrets.join(',')),

    flag('project', project),

    '--quiet'
  ]))

  if (success && cloudSqlInstance) {
    logger.info('Updating service with more configurations')

    const serviceUpdateCommand = execCommand(
      buildCommand([
        'gcloud run services update',
        functionName,

        flag('add-cloudsql-instances', cloudSqlInstance),

        flag('region', region),
        flag('project', project),

        '--quiet'
      ])
    )

    success = serviceUpdateCommand.success
  }

  return Promise.resolve({ success })
}

export default deployExecutor
