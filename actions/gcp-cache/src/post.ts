import { getState, warning } from '@actions/core'

import type { CacheConnection } from '@nx-extend/gcp-cache/cache-process'

async function stopCacheServer() {
  const state = getState('cacheServer')
  if (!state) {
    return
  }

  const { shutdownUrl, token } = JSON.parse(state) as CacheConnection
  const response = await fetch(shutdownUrl, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    redirect: 'error',
    signal: AbortSignal.timeout(5_000)
  })
  if (response.status !== 204) {
    warning(`The Nx cache server responded with HTTP ${response.status} during cleanup.`)
  }
}

stopCacheServer().catch((error: Error) => {
  if ((error.cause as NodeJS.ErrnoException)?.code !== 'ECONNREFUSED') {
    warning(`Could not stop the Nx cache server (${error.message}).`)
  }
})
