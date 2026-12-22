// Minimal static server for the built app (dist/).
// It serves the files and falls back to index.html, so client-side routes work.
// When API_URL is set, /api/* requests are forwarded to the backend, so the
// browser sees one domain and the session cookie stays same-site.
import { createServer, request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'dist')
const port = Number(process.env.PORT) || 4173
const apiUrl = process.env.API_URL?.trim()

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

async function fileAt(path) {
  try {
    const info = await stat(path)
    return info.isFile() ? path : null
  } catch {
    return null
  }
}

function forwardToApi(req, res) {
  const target = new URL(apiUrl)
  const send = target.protocol === 'https:' ? httpsRequest : httpRequest

  const headers = { ...req.headers }
  // Serverdan serverga so‘rov: host va origin API’niki bo‘lmaydi.
  delete headers.host
  delete headers.origin
  delete headers.referer
  headers['x-forwarded-for'] = req.socket.remoteAddress ?? ''
  headers['x-forwarded-proto'] = 'https'
  headers['x-forwarded-host'] = req.headers.host ?? ''

  const upstream = send(
    {
      protocol: target.protocol,
      hostname: target.hostname,
      port: target.port || (target.protocol === 'https:' ? 443 : 80),
      method: req.method,
      path: target.pathname.replace(/\/+$/, '') + (req.url ?? '/'),
      headers,
      timeout: 30_000,
    },
    (upstreamRes) => {
      res.writeHead(upstreamRes.statusCode ?? 502, upstreamRes.headers)
      upstreamRes.pipe(res)
    },
  )

  upstream.on('timeout', () => upstream.destroy(new Error('API timeout')))
  upstream.on('error', (error) => {
    console.error('[proxy] API error:', error.message)
    if (!res.headersSent) {
      res.writeHead(502, { 'content-type': 'application/json; charset=utf-8' })
    }
    res.end(JSON.stringify({ error: { message: 'API bilan aloqa yo‘q. Keyinroq urinib ko‘ring.' } }))
  })

  req.pipe(upstream)
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost')

  if (apiUrl && url.pathname.startsWith('/api/')) {
    forwardToApi(req, res)
    return
  }

  const clean = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '')
  if (clean.startsWith('..') || clean.split(sep).includes('..')) {
    res.writeHead(400).end('Bad request')
    return
  }

  const file = (await fileAt(join(root, clean))) ?? (await fileAt(join(root, 'index.html')))
  if (!file) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found')
    return
  }

  const isAsset = file.includes(`${sep}assets${sep}`)
  res.writeHead(200, {
    'content-type': types[extname(file)] ?? 'application/octet-stream',
    'cache-control': isAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
  })
  createReadStream(file).pipe(res)
})

server.listen(port, '0.0.0.0', () => {
  console.log(`UYRN is running on http://0.0.0.0:${port}${apiUrl ? ` (API: ${apiUrl})` : ''}`)
})
