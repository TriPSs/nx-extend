import { fork, spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { once } from 'node:events'

import type { AddressInfo } from 'node:net'

import { createCacheServer } from './cache-server'

const host = '127.0.0.1'

export interface CacheConnection {
  url: string
  token: string
  shutdownUrl: string
}

export interface CachePrefixes {
  prefix?: string
  readFallbackPrefix?: string
}

type StartupMessage = CacheConnection | { error: string }

function getGitBranch() {
  const result = spawnSync('git', ['branch', '--show-current'], { encoding: 'utf8' })
  const branch = result.stdout?.trim()
  if (result.status !== 0 || !branch) {
    throw new Error('Provide a cache prefix when Git cannot determine the current branch.')
  }

  return branch
}

export async function startCacheProcess(
  entrypoint: string,
  bucket: string | undefined,
  prefixes: CachePrefixes,
  onReady: (connection: CacheConnection, pid: number) => void | Promise<void>
) {
  if (!bucket || !/^[a-z0-9][a-z0-9._-]{1,220}[a-z0-9]$/.test(bucket)) {
    throw new Error('Provide a Cloud Storage bucket name.')
  }

  const objectPrefix = (prefixes.prefix ?? getGitBranch()).replace(/^\/+|\/+$/g, '')
  if (!objectPrefix) {
    throw new Error('The cache object prefix must be nonempty.')
  }

  const args = ['serve', bucket, objectPrefix]
  const fallbackPrefix = prefixes.readFallbackPrefix?.replace(/^\/+|\/+$/g, '')
  if (fallbackPrefix && fallbackPrefix !== objectPrefix) {
    args.push(fallbackPrefix)
  }

  const child = fork(entrypoint, args, {
    detached: true,
    stdio: ['ignore', 'ignore', 'ignore', 'ipc']
  })

  try {
    const signal = AbortSignal.timeout(10_000)
    const [message] = await Promise.race([
      once(child, 'message', { signal }),
      once(child, 'exit', { signal }).then(([code, exitSignal]) => {
        throw new Error(`The cache server exited during startup (${exitSignal ?? code}).`)
      })
    ]) as [StartupMessage]

    if ('error' in message) {
      throw new Error(message.error)
    }

    await onReady(message, child.pid)
    child.disconnect()
    child.unref()
  } catch (error) {
    child.kill()
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Timed out waiting for the cache server to start.', { cause: error })
    }
    throw error
  }
}

export async function serveCacheProcess(bucket: string, prefix: string, readFallbackPrefix?: string) {
  try {
    const token = randomBytes(32).toString('hex')
    const shutdownPath = `/shutdown/${randomBytes(16).toString('hex')}`
    const server = createCacheServer(bucket, prefix, token, shutdownPath, readFallbackPrefix)
    server.listen(0, host)
    await once(server, 'listening')

    const { port } = server.address() as AddressInfo
    const url = `http://${host}:${port}`
    process.send({ url, token, shutdownUrl: `${url}${shutdownPath}` } satisfies CacheConnection)
  } catch (error) {
    process.send({ error: error instanceof Error ? error.message : String(error) } satisfies StartupMessage)
    process.exitCode = 1
  }
}
