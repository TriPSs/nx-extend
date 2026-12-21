import { parseTargetString, runExecutor, targetToTargetString } from '@nx/devkit'
import { isDeepStrictEqual } from 'node:util'

import type { PostTarget, ReleaseValues } from './options'
import type { ExecutorContext, Target } from '@nx/devkit'

interface PreparedTarget {
  target: Target
  options: Record<string, unknown>
}

function interpolate(value: unknown, values: ReleaseValues): unknown {
  if (typeof value === 'string') {
    const field = /^\{(\w+)\}$/.exec(value)?.[1]

    if (field && Object.hasOwn(values, field)) return values[field as keyof ReleaseValues]

    return value.replace(/\{(\w+)\}/g, (token, key: keyof ReleaseValues) => Object.hasOwn(values, key) ? String(values[key]) : token)
  }

  if (Array.isArray(value)) return value.map(item => interpolate(item, values))

  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, interpolate(item, values)]))
  }

  return value
}

export function preparePostTargets(entries: (string | PostTarget)[], context: ExecutorContext, values: ReleaseValues): PreparedTarget[] {
  return entries.map(entry => {
    const specification = typeof entry === 'string' ? { target: entry } : entry
    const target = parseTargetString(specification.target, context)
    const config = context.projectsConfigurations.projects[target.project]?.targets?.[target.target]

    if (!config || (target.configuration && !config.configurations?.[target.configuration])) {
      throw new Error(`Invalid release post target: ${specification.target}`)
    }

    if (config.executor === '@nx-extend/semver:version'
      || (target.project === context.projectName && target.target === context.targetName)) {
      throw new Error('A release post target cannot start another version release.')
    }

    const configuration = target.configuration ?? config.defaultConfiguration
    const original = {
      ...config.options,
      ...config.configurations?.[configuration],
      ...specification.options
    }
    const options = { ...specification.options }

    for (const [key, value] of Object.entries(original)) {
      const expanded = interpolate(value, values)
      if (isDeepStrictEqual(value, expanded)) continue

      if ((config.command || config.executor === 'nx:run-commands' || config.executor === 'nx:run-script')
        && ['command', 'commands', 'args'].includes(key)) {
        throw new Error(`Use environment variables for release values in shell commands on ${specification.target}.`)
      }

      options[key] = expanded
    }

    return { target: { ...target, configuration }, options }
  })
}

export async function runPostTargets(targets: PreparedTarget[], context: ExecutorContext): Promise<void> {
  for (const { target, options } of targets) {
    for await (const result of await runExecutor(target, options, context)) {
      if (!result.success) throw new Error(`Release post target failed: ${targetToTargetString(target)}`)
    }
  }
}
