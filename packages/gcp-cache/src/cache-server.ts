import { Storage } from '@google-cloud/storage'
import { timingSafeEqual } from 'node:crypto'
import { createServer } from 'node:http'
import { finished } from 'node:stream/promises'

import type { File } from '@google-cloud/storage'
import type { IncomingMessage, ServerResponse } from 'node:http'

const cachePath = /^\/v1\/cache\/([a-zA-Z0-9_-]{1,128})$/
const archiveType = 'application/octet-stream'
const storageErrors: Record<'GET' | 'PUT', Record<number, number>> = {
  GET: { 404: 404 },
  PUT: { 403: 403, 412: 409 }
}

export function createCacheServer(
  bucketName: string,
  prefix: string,
  token: string,
  shutdownPath: string,
  readFallbackPrefix?: string
) {
  const bucket = new Storage().bucket(bucketName)
  const expectedAuthorization = Buffer.from(`Bearer ${token}`)

  const server = createServer({ requestTimeout: 10 * 60_000 }, async (request, response) => {
    const authorization = Buffer.from(request.headers.authorization ?? '')
    if (authorization.length !== expectedAuthorization.length || !timingSafeEqual(authorization, expectedAuthorization)) {
      response.writeHead(401, { 'WWW-Authenticate': 'Bearer' }).end()
      return
    }

    if (request.method === 'POST' && request.url === shutdownPath) {
      response.writeHead(204, { Connection: 'close' }).end(() => {
        server.close()
        server.closeAllConnections()
      })
      return
    }

    const hash = cachePath.exec(request.url ?? '')?.[1]
    if (!hash) {
      response.writeHead(404).end()
      return
    }

    if (request.method !== 'GET' && request.method !== 'PUT') {
      response.writeHead(405, { Allow: 'GET, PUT' }).end()
      return
    }

    try {
      const file = bucket.file(`${prefix}/${hash}`)
      if (request.method === 'GET') {
        const fallbackFile = readFallbackPrefix ? bucket.file(`${readFallbackPrefix}/${hash}`) : undefined
        await downloadWithFallback(file, fallbackFile, response)
      } else {
        await upload(file, request, response)
        response.writeHead(200).end()
      }
    } catch (error) {
      if (response.destroyed) {
        return
      }

      if (response.headersSent) {
        response.destroy()
        return
      }

      // Resumable uploads can return a plain Cloud Storage error at finalization.
      const status = storageErrors[request.method][storageErrorCode(error)] ?? 502
      response.writeHead(
        status,
        { 'Content-Type': 'text/plain' }
      ).end(status === 502 ? 'Cloud Storage cache request failed.' : undefined)
    }
  })

  return server
}

function storageErrorCode(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error ? Number(error.code) : 0
}

async function downloadWithFallback(file: File, fallbackFile: File | undefined, response: ServerResponse) {
  try {
    await download(file, response)
  } catch (error) {
    if (!fallbackFile || storageErrorCode(error) !== 404 || response.headersSent || response.destroyed) {
      throw error
    }

    await download(fallbackFile, response)
  }
}

async function download(file: File, response: ServerResponse) {
  const download = file.createReadStream({ decompress: false })
  const onClose = () => download.destroy()
  response.once('close', onClose)
  response.setHeader('Content-Type', archiveType)

  // Keep the response open for a cache miss if Cloud Storage rejects the read.
  const complete = finished(download, { cleanup: true })
  download.pipe(response)

  try {
    await complete
  } finally {
    response.off('close', onClose)
  }
}

async function upload(file: File, request: IncomingMessage, response: ServerResponse) {
  const upload = file.createWriteStream({
    contentType: archiveType,
    preconditionOpts: { ifGenerationMatch: 0 },
    // Storage v9 buffers the entire archive for non-resumable uploads.
    resumable: true,
    chunkSize: 8 * 1024 * 1024
  })

  request.once('error', () => upload.destroy())
  response.once('close', () => upload.destroy())

  const complete = finished(upload, { cleanup: true })
  request.pipe(upload)
  try {
    await complete
  } finally {
    request.unpipe(upload)
    request.resume()
  }
}
