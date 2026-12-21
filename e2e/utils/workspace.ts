import { readJsonFile, workspaceRoot, writeJsonFile } from '@nx/devkit'
import { execSync } from 'child_process'
import { dirname, join } from 'path'
import { cleanup, tmpProjPath } from '@nx/plugin/testing'
import { cpSync, mkdirSync } from 'fs'

function runNxNewCommand(localTmpDir: string) {
  return execSync(
    `npx nx new proj --nx-workspace-root=${localTmpDir} --no-interactive --skip-install --collection=@nx/workspace --npmScope=proj --preset=apps`,
    {
      cwd: localTmpDir
    }
  )
}

/**
 * Ensures that a project has been setup in the e2e directory
 * It will also copy `@nx` packages to the e2e directory
 */
export function ensureNxProject(
  patchPlugins: string[] = [],
  devDependencies: Record<string, string> = {}
): void {
  cleanup()

  const tmpProjectPath = tmpProjPath()
  const tmpProjectDir = dirname(tmpProjectPath)
  mkdirSync(tmpProjectDir, {
    recursive: true
  })
  runNxNewCommand(tmpProjectDir)

  if (patchPlugins.length > 0 || Object.keys(devDependencies).length > 0) {
    const packageJsonPath = join(tmpProjectPath, 'package.json')
    const packageJson = readJsonFile(packageJsonPath)
    packageJson.workspaces ??= []
    packageJson.devDependencies = { ...packageJson.devDependencies, ...devDependencies }

    // A plugin's dependencies on other local builds must resolve to those builds too.
    for (const plugin of patchPlugins) {
      const [npmPackageName, pluginDistPath] = plugin.split(':')
      const fixturePath = `plugin-fixtures/${npmPackageName}`
      cpSync(join(workspaceRoot, pluginDistPath), join(tmpProjectPath, fixturePath), { recursive: true })
      packageJson.workspaces.push(fixturePath)
      packageJson.devDependencies[npmPackageName] = 'workspace:*'
    }
    writeJsonFile(packageJsonPath, packageJson)
  }

  execSync('rm -f yarn.lock package-lock.json && touch yarn.lock', {
    cwd: tmpProjectPath,
    stdio: 'inherit',
    env: process.env
  })

  execSync('yarn set version berry', {
    cwd: tmpProjectPath,
    stdio: 'inherit',
    env: process.env
  })

  // This fixes lock file changes in CI
  execSync('yarn install --mode=update-lockfile', {
    cwd: tmpProjectPath,
    stdio: 'inherit',
    env: process.env
  })

  installDeps()

  execSync('echo "enableHardenedMode: false" >> .yarnrc.yml', {
    cwd: tmpProjectPath,
    stdio: 'inherit',
    env: process.env
  })
}

export function installDeps() {
  const tmpProjectPath = tmpProjPath()

  execSync('yarn install --immutable', {
    cwd: tmpProjectPath,
    stdio: 'inherit',
    env: process.env
  })
}

export function addDepsToProject(deps: string[]) {
  const tmpProjectPath = tmpProjPath()

  execSync('yarn add ' + deps.join(' '), {
    cwd: tmpProjectPath,
    stdio: 'inherit',
    env: process.env
  })
}
