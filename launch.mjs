import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import { extname } from 'node:path'

const site = new URL('./dist/', import.meta.url)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain',
}
const staticAsset = /^assets\/[A-Za-z0-9_-]+\.(?:js|css|woff2|svg|txt)$/
const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0].slice(1) || 'index.html'
  if (path !== 'index.html' && !staticAsset.test(path)) {
    res.writeHead(404)
    res.end()
    return
  }
  try {
    const data = await readFile(fileURLToPath(new URL(path, site)))
    res.writeHead(200, {
      'Content-Type': types[extname(path)],
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    })
    res.end(data)
  } catch (e) {
    res.writeHead(e.code === 'ENOENT' ? 404 : 500)
    res.end()
  }
})
const host = '127.0.0.1'
server.once('error', (e) => {
  if (e.code !== 'EADDRINUSE') throw e
  server.listen(0, host)
})
server.on('listening', () => {
  const url = 'http://' + host + ':' + server.address().port + '/'
  console.log(
    'VR Museum of Quantum Computing for Dumbbells is open at ' +
      url +
      '\nKeep this window open to run the museum. Press Control-C to stop.',
  )
  if (process.platform === 'darwin' && !process.argv.includes('--no-open')) spawn('/usr/bin/open', [url])
})
server.listen(4173, host)
