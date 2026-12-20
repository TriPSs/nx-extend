import {
  ExecutorContext,
  getOutputsForTargetAndConfiguration,
  parseTargetString,
  readCachedProjectGraph,
  readTargetOptions,
  targetToTargetString
} from '@nx/devkit'

export function getOutputDirectoryFromBuildTarget(
  context: ExecutorContext,
  buildTarget: string,
  { useDeclaredOutputs = false }: { useDeclaredOutputs?: boolean } = {}
): string | undefined {
  const projectGraph = context.projectGraph ?? readCachedProjectGraph()
  const visited = new Set<string>()
  let projectName = context.projectName
  let configuration: string | undefined

  while (buildTarget) {
    const target = parseTargetString(buildTarget, { ...context, projectGraph, projectName })
    const node = projectGraph.nodes[target.project]
    const targetConfig = node?.data.targets?.[target.target]
    if (useDeclaredOutputs && !target.configuration && configuration && targetConfig?.configurations?.[configuration]) {
      target.configuration = configuration
    }
    target.configuration ??= targetConfig?.defaultConfiguration

    const name = targetToTargetString(target)
    if (visited.has(name)) {
      throw new Error(`Circular buildTarget reference: ${[...visited, name].join(' -> ')}`)
    }
    visited.add(name)

    const options = readTargetOptions<{ outputPath?: string, buildTarget?: string }>(target, context)
    if (options.outputPath) {
      return options.outputPath
    }

    if (useDeclaredOutputs && targetConfig?.outputs?.length) {
      const outputs = getOutputsForTargetAndConfiguration(target, options, node)
      if (outputs.length === 1 && !outputs[0].startsWith('!')) {
        return outputs[0]
      }
    }

    buildTarget = options.buildTarget
    projectName = target.project
    configuration = target.configuration
  }

  return undefined
}
