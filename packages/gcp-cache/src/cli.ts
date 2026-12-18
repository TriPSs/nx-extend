#!/usr/bin/env node
import { appendFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'

import { serveCacheProcess, startCacheProcess } from './cache-process'

const usage = 'Usage: nx-gcp-cache start --bucket <bucket-name> [--prefix <object-prefix>]'

async function main() {
  const [command, ...args] = process.argv.slice(2)
  if (command === 'serve' && process.send) {
    await serveCacheProcess(args[0], args[1], args[2])
    return
  }

  const { values } = parseArgs({
    args,
    options: {
      bucket: { type: 'string' },
      prefix: { type: 'string' },
      help: { type: 'boolean', short: 'h' }
    }
  })

  if (command === '--help' || command === '-h' || values.help) {
    console.log(usage)
    return
  }

  if (command !== 'start') {
    throw new Error(usage)
  }

  await startCacheProcess(__filename, values.bucket, { prefix: values.prefix }, async ({ url, token }, pid) => {
    const entries = [
      `NX_SELF_HOSTED_REMOTE_CACHE_SERVER=${url}`,
      `NX_SELF_HOSTED_REMOTE_CACHE_ACCESS_TOKEN=${token}`,
      `NX_GCP_CACHE_PID=${pid}`
    ]

    if (process.env.GITHUB_ENV) {
      console.log(`::add-mask::${token}`)
      await appendFile(process.env.GITHUB_ENV, `${entries.join('\n')}\n`)
    } else {
      console.log(entries.map((entry) => `export ${entry}`).join('\n'))
    }
  })
}

if (require.main === module) {
  main().catch((error: Error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
