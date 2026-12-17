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

export function createCacheServer(bucketName: string, prefix: string, token: string, shutdownPath: string) {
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
        await download(file, response)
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
      const code = typeof error === 'object' && error !== null && 'code' in error ? Number(error.code) : 0
      const status = storageErrors[request.method][code] ?? 502
      response.writeHead(
        status,
        { 'Content-Type': 'text/plain' }
      ).end(status === 502 ? 'Cloud Storage cache request failed.' : undefined)
    }
  })

  return server
}

async function download(file: File, response: ServerResponse) {
  const download = file.createReadStream({ decompress: false })
  response.once('close', () => download.destroy())
  response.setHeader('Content-Type', archiveType)

  // Keep the response open for a cache miss if Cloud Storage rejects the read.
  const complete = finished(download, { cleanup: true })
  download.pipe(response)

  await complete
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
