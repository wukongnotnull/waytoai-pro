// Exercise the real vhost's locations with planted files on a loopback port.
// Usage: node scripts/test-nginx-safety.mjs /absolute/path/to/nginx
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'
import { createServer } from 'node:net'
import { spawn, spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { motionCspProbes, motionCspErrors } from './motion-csp.mjs'

const binary = process.argv[2] || 'nginx'
const root = mkdtempSync(join(tmpdir(), 'waytoai-nginx-test-'))
const put = (path, body = 'fixture') => {
  const full = join(root, path)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, body)
}
const listener = createServer()
await new Promise(resolve => listener.listen(0, '127.0.0.1', resolve))
const port = listener.address().port
await new Promise(resolve => listener.close(resolve))
const source = readFileSync(new URL('../deploy/nginx/waytoai-pro.conf', import.meta.url), 'utf8')
const start = source.indexOf('server {', source.indexOf('# :443 apex'))
const end = source.lastIndexOf('# ---------------------------------------------------------------------------', source.indexOf('# :443 www'))
let server = source.slice(start, end)
  .replace(/^\s*listen .*;$/gm, '')
  .replace(/^\s*(?:ssl_\w+|include) .*;$/gm, '')
  .replace('server {', `server {\nlisten 127.0.0.1:${port};`)
  .replaceAll('root /var/www/waytoai-pro;', `root "${root}/public";`)
  .replace('root /var/lib;', `root "${root}/runtime";`)
  .replace('root /var/www/html;', `root "${root}/acme";`)

const blocked = [
  '.git/config', '.git/HEAD', '.env', '.env.production', '.DS_Store', 'assets/.env',
  'assets/main.js.map', 'assets/component.ts', 'package.json', 'package-lock.json',
  'astro.config.mjs', 'src/index.js', 'docs/plan.md', 'node_modules/lib/index.js',
  'backup.zip', 'index.html.bak', 'server.key', 'design-system.html/index.html',
]
for (const path of blocked) put(`public/${path}`)
const publicPaths = ['index.html', 'en/index.html', 'zh-TW/index.html', 'assets/main.js',
  'assets/site.css', 'assets/font.woff2', 'images/photo.webp', 'downloads/qnoto.dmg',
  '.well-known/security.txt']
for (const path of publicPaths) put(`public/${path}`)
for (const {path} of motionCspProbes) {
  const pathname = new URL(path, 'http://fixture').pathname
  put('public'+pathname+(pathname.split('/').at(-1).includes('.')?'':'/index.html'))
}
put('public/404.html', 'not found')
put('acme/.well-known/acme-challenge/test-token', 'challenge')
put('public/motion-prompt/popularity.json', '{"bootstrap":true}')
put('runtime/motion-popularity/.private', 'must stay private')
put('runtime/motion-popularity/private.json', 'must stay private')
const frameMap = source.match(/map \$request_uri \$motion_prompt_frames\s*\{[\s\S]*?\}/)?.[0] || ''
const fontMap = source.match(/map \$request_uri \$motion_prompt_fonts\s*\{[\s\S]*?\}/)?.[0] || ''
const config = join(root, 'nginx.conf')
writeFileSync(config, `pid "${root}/nginx.pid";\nerror_log stderr;\nevents {}\nhttp {
access_log off;
map $sent_http_content_type $cache_control { default ""; }
${frameMap}
${fontMap}
${server}
}`)
let child
try {
  const check = spawnSync(binary, ['-t', '-p', `${root}/`, '-c', config], { encoding: 'utf8' })
  assert.equal(check.status, 0, check.stderr || check.error?.message)
  child = spawn(binary, ['-p', `${root}/`, '-c', config, '-g', 'daemon off;'], { stdio: 'ignore' })
  const base = `http://127.0.0.1:${port}`
  for (let attempt = 0; ; attempt += 1) {
    try { await fetch(base, { signal: AbortSignal.timeout(1000) }); break } catch (error) {
      if (attempt >= 30) throw error
      await new Promise(resolve => setTimeout(resolve, 100))
    }
  }
  let count = 0
  for (const path of [...blocked, 'design-system.html', 'design-system.html/', '.git/']) {
    const response = await fetch(`${base}/${path}`, { redirect: 'manual' })
    assert.equal(response.status, 404, `must deny existing file: ${path}`)
    count += 1
  }
  // Repeat with the legacy gallery as a flat file instead of a directory.
  rmSync(join(root, 'public/design-system.html'), { recursive: true })
  put('public/design-system.html', 'legacy gallery')
  assert.equal((await fetch(`${base}/design-system.html`)).status, 404)
  count += 1
  for (const path of ['/', '/en', '/zh-TW', '/assets/main.js', '/assets/site.css',
    '/assets/font.woff2', '/images/photo.webp', '/downloads/qnoto.dmg',
    '/.well-known/security.txt', '/.well-known/acme-challenge/test-token']) {
    const response = await fetch(`${base}${path}`, { redirect: 'manual' })
    assert.equal(response.status, 200, `must preserve public resource: ${path}`)
    count += 1
  }
  // Exercise both sides of the actual exact location. Runtime data must survive
  // replacing the static release, and unrelated runtime files remain unreachable.
  const popularity = () => fetch(`${base}/motion-prompt/popularity.json`, { redirect: 'manual' })
  let response = await popularity()
  assert.equal(response.status, 200)
  assert.equal(await response.text(), '{"bootstrap":true}')
  assert.equal(response.headers.get('cache-control'), 'no-cache')
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  assert.match(response.headers.get('content-type'), /^application\/json/)
  count += 1
  put('runtime/motion-popularity/popularity.json', '{"runtime":true}')
  put('public/motion-prompt/popularity.json', '{"newRelease":true}')
  response = await popularity()
  assert.equal(response.status, 200)
  assert.equal(await response.text(), '{"runtime":true}')
  assert.equal(response.headers.get('cache-control'), 'no-cache')
  count += 1
  for (const path of ['/motion-popularity/popularity.json', '/motion-popularity/private.json', '/motion-prompt/private.json', '/motion-prompt/popularity.json/private.json']) {
    assert.equal((await fetch(`${base}${path}`, { redirect: 'manual' })).status, 404, `must not expose runtime siblings: ${path}`)
    count += 1;
  }
  for (const expected of motionCspProbes) {
    const response = await fetch(base+expected.path)
    assert.equal(response.status, 200, expected.path)
    assert.deepEqual(motionCspErrors(response.headers.get('content-security-policy'), expected), [], expected.path)
    count += 1
  }
  console.log(`nginx safety: ${count} real HTTP checks passed; planted files denied`)
} finally {
  if (child && child.exitCode === null) {
    child.kill('SIGQUIT')
    await new Promise(resolve => child.once('exit', resolve))
  }
  rmSync(root, { recursive: true, force: true })
}
