import { exportVariable, getInput, saveState, setFailed, setSecret } from '@actions/core'
import { serveCacheProcess, startCacheProcess } from '@nx-extend/gcp-cache/cache-process'

async function main() {
  const [, , command, bucket, prefix] = process.argv
  if (command === 'serve' && process.send) {
    await serveCacheProcess(bucket, prefix)
    return
  }

  const bucketName = getInput('bucket', { required: true })
  const objectPrefix = getInput('prefix') || undefined
  await startCacheProcess(__filename, bucketName, objectPrefix, (connection) => {
    setSecret(connection.token)
    saveState('cacheServer', connection)
    exportVariable('NX_SELF_HOSTED_REMOTE_CACHE_SERVER', connection.url)
    exportVariable('NX_SELF_HOSTED_REMOTE_CACHE_ACCESS_TOKEN', connection.token)
  })
}

main().catch((error: Error) => setFailed(error))
