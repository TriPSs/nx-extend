import { booleanFlag, commandArgs, flag } from '@nx-extend/core'

import { getValidSecrets } from '../../../utils/get-valid-secrets'

/**
 * The following flags apply to a single container.
 * If the '--container' flag is specified, these flags may only be specified after a --container flag.
 * Otherwise they will apply to the primary ingress container.
 */
export interface ContainerFlags {
  container?: string // Specifies a container by name. Flags following --container will apply to the specified container.
  args?: string // Comma-separated arguments passed to the command run by the container image.
  command?: string // Entrypoint for the container image.
  cpu?: string | number // CPU limit in Kubernetes cpu units.
  dependsOn?: string | string[] // List of container dependencies to add to the current container.
  memory?: string // Memory limit.
  port?: number | 'default' // Container port to receive requests at.
  http2?: boolean // "useHttp2" -> Whether to use HTTP/2 for connections to the service.
  clearEnvVars?: boolean // Remove all environment variables.
  envVarsFile?: string // Path to a local YAML file with definitions for all environment variables.
  envVars?: Record<string, string> // List of key-value pairs to set as environment variables.
  // updateEnvVars?: Record<string, string> // List of key-value pairs to set as environment variables.
  // removeEnvVars?: string[] // List of environment variables to be removed.
  secrets?: string[] | Record<string, string>
  // updateSecrets?: Record<string, string> // List of key-value pairs to set as secrets.
  // removeSecrets?: string[] // List of secrets to be removed.
  // clearSecrets?: boolean // Remove all secrets.
  image?: string // Name of the container image to deploy.
  source?: string // The location of the source to build.
  // clearLabels?: boolean // Remove all labels.
  // removeLabels?: string[] // List of label keys to remove.
  labels?: string[] // List of label KEY=VALUE pairs to add.
  // updateLabels?: Record<string, string> // List of label KEY=VALUE pairs to update.
  volumeMount?: string // VOLUME_NAME,mount-path=MOUNT_PATH
}

export function getContainerFlags(options: ContainerFlags, containerRequired: boolean): string[] {
  if (containerRequired && !options.container) {
    throw new Error('Option "container" is not set! This is required when using sidecars.')
  }

  const setEnvVars = Object.keys(options.envVars || {}).reduce((env, envVar) => {
    env.push(`${envVar}=${options.envVars[envVar]}`)

    return env
  }, [])

  const validSecrets = getValidSecrets(options.secrets)

  return commandArgs(
    flag('container', options.container),
    flag('image', options.image),
    !options.image && flag('source', options.source || './'),
    flag('args', options.args),
    flag('command', options.command),
    options.cpu !== 0 && flag('cpu', options.cpu),
    flag('depends-on', options.dependsOn?.toString(), { allowEmpty: Array.isArray(options.dependsOn) }),

    flag('memory', options.memory || '128Mi'),

    options.port !== 0 && flag('port', options.port),
    booleanFlag('use-http2', options.http2, { negatable: true }),
    booleanFlag('clear-env-vars', options.clearEnvVars),
    flag('env-vars-file', options.envVarsFile),
    !options.clearEnvVars && !options.envVarsFile && flag('set-env-vars', setEnvVars.join(','), { allowEmpty: true }),
    flag('set-secrets', validSecrets.join(',')),
    booleanFlag('clear-labels', Boolean(options.labels)),
    flag('labels', options.labels?.join(','), { allowEmpty: true }),
    flag('add-volume-mount', options.volumeMount ? `volume=${options.volumeMount}` : undefined)
  )
}
