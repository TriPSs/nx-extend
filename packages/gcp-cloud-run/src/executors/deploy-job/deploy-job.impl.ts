import { ExecutorContext, logger } from '@nx/devkit'
import { booleanFlag, commandArgs, flag, getOutputDirectoryFromBuildTarget } from '@nx-extend/core'
import { spawnSync } from 'node:child_process'
import { copyFile, cp, mkdtemp, realpath, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

import { getValidSecrets } from '../../utils/get-valid-secrets'

type Assignments = Record<string, string> | string[]

interface JobContainerOptions {
  container?: string
  image?: string
  args?: string | string[]
  command?: string | string[]
  cpu?: string | number
  dependsOn?: string[]
  memory?: string
  clearEnvVars?: boolean
  envVarsFile?: string
  envVars?: Record<string, string>
  secrets?: Assignments
  volumeMount?: string
}

interface JobSidecarOptions extends JobContainerOptions {
  container: string
  image: string
}

export interface DeployJobOptions extends JobContainerOptions {
  project: string
  region: string
  name?: string
  source?: string
  buildTarget?: string
  dockerFile?: string
  tasks?: number
  parallelism?: number
  maxRetries?: number
  taskTimeout?: number | string
  executeNow?: boolean
  wait?: boolean
  cloudSqlInstance?: string
  serviceAccount?: string
  vpcConnector?: string
  vpcEgress?: 'all-traffic' | 'private-ranges-only'
  volumeName?: string
  labels?: Assignments
  sidecars?: JobSidecarOptions[]
  dryRun?: boolean
}

function listValue(values: string | string[] | undefined): string | undefined {
  if (!Array.isArray(values)) {
    return values
  }

  if (values[0]?.startsWith('^') || values.some(value => value.includes(','))) {
    let separator = '|!'
    while (values.some(value => value.includes(separator))) {
      separator = `|${separator}`
    }
    return `^${separator}^${values.join(separator)}`
  }

  return values.length ? values.join(',') : undefined
}

function assignments(values: Assignments = {}): string | undefined {
  return listValue(Array.isArray(values) ? values : Object.entries(values).map(([key, value]) => `${key}=${value}`))
}

function volumeValue(value: string | undefined, key: 'name' | 'volume'): string | undefined {
  if (!value || value.split(',', 1)[0].includes('=')) {
    return value
  }

  return `${key}=${value}`
}

function containerFlags(options: JobContainerOptions, workspaceRoot: string): string[] {
  const envFile = options.envVarsFile ? resolve(workspaceRoot, options.envVarsFile) : undefined
  const envFlags = commandArgs(
    booleanFlag('clear-env-vars', options.clearEnvVars),
    flag('env-vars-file', envFile),
    flag('set-env-vars', assignments(options.envVars))
  )
  if (envFlags.length > 1) {
    throw new Error('Use only one of envVars, envVarsFile, and clearEnvVars per container.')
  }

  return commandArgs(
    flag('container', options.container),
    flag('image', options.image),
    flag('args', listValue(options.args), { allowEmpty: true }),
    flag('command', listValue(options.command), { allowEmpty: true }),
    flag('cpu', options.cpu),
    flag('depends-on', listValue(options.dependsOn)),
    flag('memory', options.memory),
    ...envFlags,
    flag('set-secrets', listValue(getValidSecrets(options.secrets))),
    flag('add-volume-mount', volumeValue(options.volumeMount, 'volume'))
  )
}

function deploymentSource(options: DeployJobOptions, context: ExecutorContext): string | undefined {
  if ([options.image, options.source, options.buildTarget].filter(Boolean).length > 1) {
    throw new Error('Use only one of image, source, and buildTarget.')
  }
  if (options.image) {
    return undefined
  }

  const source = options.source ?? getOutputDirectoryFromBuildTarget(
    context,
    options.buildTarget ?? 'build',
    { useDeclaredOutputs: true }
  )
  if (!source) {
    throw new Error('The build target needs an outputPath or a single output directory. Set source to choose a directory.')
  }

  return source.startsWith('gs://') ? source : resolve(context.root, source)
}

export async function deployJobExecutor(options: DeployJobOptions, context: ExecutorContext): Promise<{ success: boolean }> {
  const name = options.name ?? context.projectName
  if (!name || name.length > 49 || !/^[a-z](?:[a-z0-9-]*[a-z0-9])?$/.test(name)) {
    throw new Error('Set a Cloud Run job name with at most 49 lowercase letters, digits, or hyphens, starting with a letter and ending with a letter or digit.')
  }

  const sidecars = options.sidecars ?? []
  if (sidecars.length) {
    const names = [options.container, ...sidecars.map(sidecar => sidecar.container)]
    if (!names.every(Boolean) || new Set(names).size !== names.length || sidecars.some(sidecar => !sidecar.image)) {
      throw new Error('Give the primary container and each sidecar a unique name, and give every sidecar an image.')
    }
  }

  const source = deploymentSource(options, context)
  const dockerFile = options.dockerFile ? resolve(context.root, options.dockerFile) : undefined
  if (dockerFile && (!source || source.startsWith('gs://'))) {
    throw new Error('Cloud Run dockerFile requires a local source directory.')
  }

  const jobFlags = commandArgs(
    'run', 'jobs', 'deploy', name,
    flag('project', options.project),
    flag('region', options.region),
    '--quiet',
    flag('tasks', options.tasks),
    flag('parallelism', options.parallelism),
    flag('max-retries', options.maxRetries),
    flag('task-timeout', options.taskTimeout),
    booleanFlag('execute-now', options.executeNow),
    booleanFlag('wait', options.wait),
    flag('set-cloudsql-instances', options.cloudSqlInstance),
    flag('service-account', options.serviceAccount),
    flag('vpc-connector', options.vpcConnector),
    flag('vpc-egress', options.vpcEgress),
    flag('add-volume', volumeValue(options.volumeName, 'name')),
    flag('labels', assignments(options.labels))
  )
  const primaryFlags = containerFlags(options, context.root)
  const sidecarFlags = sidecars.flatMap(sidecar => containerFlags(sidecar, context.root))

  const deploy = (sourcePath: string | undefined) => {
    const args = commandArgs(...jobFlags, ...primaryFlags, flag('source', sourcePath), ...sidecarFlags)
    if (options.dryRun) {
      const preview = args.map(arg => arg.replace(/^(--set-(?:env-vars|secrets)=)[\s\S]*/, '$1[redacted]'))
      logger.info(`gcloud ${JSON.stringify(preview)}`)
      return { success: true }
    }

    const result = spawnSync('gcloud', args, { cwd: context.root, stdio: 'inherit' })
    if (result.error) {
      logger.error(result.error.message)
    }
    return { success: result.status === 0 }
  }

  if (options.dryRun || !source || source.startsWith('gs://')) {
    return deploy(source)
  }
  if (!(await stat(source)).isDirectory()) {
    throw new Error(`Cloud Run source must be a directory: ${source}`)
  }
  if (!dockerFile || dockerFile === join(source, 'Dockerfile')) {
    return deploy(source)
  }

  const stagingDirectory = await mkdtemp(join(tmpdir(), 'nx-extend-cloud-run-job-'))
  try {
    const stagedSource = join(stagingDirectory, 'source')
    await cp(await realpath(source), stagedSource, { recursive: true, verbatimSymlinks: true })
    const stagedDockerfile = join(stagedSource, 'Dockerfile')
    await rm(stagedDockerfile, { force: true })
    await copyFile(dockerFile, stagedDockerfile)
    return deploy(stagedSource)
  } finally {
    await rm(stagingDirectory, { recursive: true, force: true })
  }
}

export default deployJobExecutor
