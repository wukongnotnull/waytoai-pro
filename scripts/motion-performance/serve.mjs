// Local review server for the scoped Astro output and unchanged public assets.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import { createHash } from 'node:crypto'
import { gzipSync } from 'node:zlib'
const roots = [resolve('.audit/motion-loading/scoped-build/dist'), resolve('public')]
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.txt': 'text/plain', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' }
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost'), path = decodeURIComponent(url.pathname).replace(/^\/+/, '')
    for (const root of roots) {
      let file = resolve(root, path)
      if (!file.startsWith(root + sep)) continue
      try {
        if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html')
        const body = await readFile(file), type = mime[extname(file)] || 'application/octet-stream'
        const etag = '"' + createHash('sha256').update(body).digest('hex') + '"'
        res.setHeader('Content-Type', type + (/^(text\/|application\/json)/.test(type) ? '; charset=utf-8' : ''))
        res.setHeader('ETag', etag)
        res.setHeader('Cache-Control', type === 'text/html' ? 'no-cache' : 'public, max-age=3600')
        if (req.headers['if-none-match'] === etag) { res.writeHead(304); res.end(); return }
        const gzip = /gzip/.test(req.headers['accept-encoding'] || '') && /^(text\/|application\/json)/.test(type)
        const payload = gzip ? gzipSync(body) : body
        if (gzip) { res.setHeader('Content-Encoding', 'gzip'); res.setHeader('Vary', 'Accept-Encoding') }
        res.setHeader('Content-Length', payload.length)
        res.end(req.method === 'HEAD' ? undefined : payload)
        return
      } catch (error) { if (!['ENOENT', 'ENOTDIR'].includes(error.code)) throw error }
    }
    res.writeHead(404); res.end('Not found')
  } catch { res.writeHead(500); res.end('Unable to serve artifact') }
})
server.listen(Number(process.env.PORT || 4330), '127.0.0.1', () => console.log('Scoped Motion Prompt preview: http://127.0.0.1:' + server.address().port + '/motion-prompt'))
