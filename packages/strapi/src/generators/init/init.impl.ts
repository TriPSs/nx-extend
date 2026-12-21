import {
  addProjectConfiguration,
  formatFiles,
  Tree,
  workspaceRoot
} from '@nx/devkit'
import { buildCommand, execPackageManagerCommand, normalizeOptions } from '@nx-extend/core'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

import type { StrapiGeneratorSchema } from './schema'

function generateStrapi(projectRoot: string) {
  const cwd = resolve(workspaceRoot, projectRoot)
  mkdirSync(cwd, { recursive: true })

  const { success } = execPackageManagerCommand(buildCommand([
    'create-strapi@5.66.0',
    '.',
    '--quickstart',
    '--no-run',
    '--ts',
    '--no-install',
    '--skip-cloud',
    '--non-interactive',
    '--no-git-init'
  ]), {
    cwd,
    packageManagerRoot: workspaceRoot,
    npxOptions: '--yes --workspaces=false'
  })

  if (!success) {
    throw new Error('Failed to generate the Strapi application')
  }
}

export default async function (host: Tree, options: StrapiGeneratorSchema) {
  const normalizedOptions = normalizeOptions(host, options)

  addProjectConfiguration(host, normalizedOptions.projectName, {
    root: normalizedOptions.projectRoot,
    projectType: 'application',
    sourceRoot: `${normalizedOptions.projectRoot}/src`,
    targets: {
      serve: {
        executor: '@nx-extend/strapi:serve',
        options: {}
      },
      build: {
        executor: '@nx-extend/strapi:build',
        outputs: ['{options.outputPath}'],
        options: {
          outputPath: `dist/${normalizedOptions.projectRoot}`,
          tsConfig: `${normalizedOptions.projectRoot}/tsConfig.json`
        },
        configurations: {
          production: {
            production: true
          }
        }
      }
    },
    tags: normalizedOptions.parsedTags
  })

  generateStrapi(normalizedOptions.projectRoot)

  await formatFiles(host)
}
