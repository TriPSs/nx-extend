import { exportVariable, getInput, saveState, setFailed, setSecret } from '@actions/core'
import { context } from '@actions/github'
import { serveCacheProcess, startCacheProcess } from '@nx-extend/gcp-cache/cache-process'

import type { CachePrefixes } from '@nx-extend/gcp-cache/cache-process'

function getCachePrefixes(): CachePrefixes {
  const prefix = getInput('prefix')
  if (prefix) {
    return { prefix }
  }

  const { GITHUB_BASE_REF, GITHUB_HEAD_REF, GITHUB_REF_NAME } = process.env
  if (context.eventName === 'pull_request' || context.eventName === 'pull_request_target') {
    const number = context.payload.pull_request?.number
    if (!number || !GITHUB_HEAD_REF || !GITHUB_BASE_REF) {
      throw new Error('Provide a cache prefix when the pull request context is unavailable.')
    }

    return {
      prefix: `pull-requests/${number}/${GITHUB_HEAD_REF}`,
      readFallbackPrefix: GITHUB_BASE_REF
    }
  }

  return { prefix: GITHUB_REF_NAME || undefined }
}

async function main() {
  const [, , command, bucket, prefix, readFallbackPrefix] = process.argv
  if (command === 'serve' && process.send) {
    await serveCacheProcess(bucket, prefix, readFallbackPrefix)
    return
  }

  const bucketName = getInput('bucket', { required: true })
  await startCacheProcess(__filename, bucketName, getCachePrefixes(), (connection) => {
    setSecret(connection.token)
    saveState('cacheServer', connection)
    exportVariable('NX_SELF_HOSTED_REMOTE_CACHE_SERVER', connection.url)
    exportVariable('NX_SELF_HOSTED_REMOTE_CACHE_ACCESS_TOKEN', connection.token)
  })
}

main().catch((error: Error) => setFailed(error))
