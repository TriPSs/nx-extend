import { execFile } from 'node:child_process'
import { lstat, readFile } from 'node:fs/promises'
import { isAbsolute, relative, sep } from 'node:path'
import { promisify } from 'node:util'

const execute = promisify(execFile)

export function gitClient(cwd: string) {
  return async (args: string[]): Promise<string> => {
    try {
      const { stdout } = await execute('git', args, {
        cwd,
        encoding: 'utf8',
        maxBuffer: 32 * 1024 * 1024,
        env: { ...process.env, GIT_LITERAL_PATHSPECS: '1' }
      })

      return stdout.replace(/\r?\n$/, '')
    } catch (error) {
      throw new Error(`git ${args[0]} failed: ${(error as Error).message}`, { cause: error })
    }
  }
}

export type GitClient = ReturnType<typeof gitClient>

export function repositoryPath(repositoryRoot: string, path: string): string {
  const result = relative(repositoryRoot, path).split(sep).join('/')

  if (result === '..' || result.startsWith('../') || isAbsolute(result)) {
    throw new Error(`Release path is outside the Git repository: ${path}`)
  }

  return result || '.'
}

export async function readReleaseFile(path: string, optional = false): Promise<string | undefined> {
  try {
    if (!(await lstat(path)).isFile()) {
      throw new Error(`Release file must be a regular file: ${path}`)
    }

    return await readFile(path, 'utf8')
  } catch (error) {
    if (optional && (error as NodeJS.ErrnoException).code === 'ENOENT') return undefined

    throw error
  }
}
