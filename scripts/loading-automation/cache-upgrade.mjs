// Cross-version cache test using a real HTTP cache. Do not add Playwright routes:
// routing disables that cache and would invalidate the upgrade being exercised.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'
import { chromium } from 'playwright'

const baseline = '3f8e9259ef653771cafcc23a11daec550b30716c'
const dist = resolve(process.env.CACHE_UPGRADE_DIST || 'dist')
const out = process.env.CACHE_UPGRADE_OUTPUT || '.audit/loading-release/cache-upgrade'
const critical = [
  '/motion-prompt/assets/site.js',
  '/motion-prompt/assets/lucian.js',
  '/motion-prompt/lucian/clock.js',
  '/motion-prompt/lucian/frame.js',
  '/motion-prompt/components/frame.js',
]
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const gitBlob = path => execFileSync('git', ['show', baseline + ':public' + path], { maxBuffer: 16 * 1024 * 1024 })
const old = new Map(critical.map(path => [path, gitBlob(path)]))
const current = new Map(critical.map(path => [path, readFileSync(join(dist, path))]))
const changed = critical.filter(path => digest(old.get(path)) !== digest(current.get(path)))
assert(changed.includes(critical[0]) && changed.includes(critical[1]) && changed.includes(critical[2]), 'The fixture must compare a pre-loading baseline with the new loading runtime')
const warmFrames = [
  '/motion-prompt/lucian/previews/201.html',
  '/motion-prompt/components/previews/fluid--dropdown.html',
]
const warmHtml = new Map(warmFrames.map(path => [path, gitBlob(path)]))
const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webp': 'image/webp', '.png': 'image/png', '.txt': 'text/plain' }
const startedAt = new Date().toISOString(), requests = [], results = [], observations = [], errors = []
const lastModified = new Date(Date.now() - 7 * 86400000).toUTCString()
let phase = 'warm', base, browser, context, page
mkdirSync(out, { recursive: true })

function persist() {
  const result = {
    baseline, implementation: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
    startedAt, checkedAt: new Date().toISOString(), base, lastModified,
    cacheModel: 'One origin and browser context; JavaScript has Last-Modified seven days ago and no Cache-Control, matching production heuristic caching. HTML revalidates. No request routing or cache disabling.',
    resources: critical.map(path => ({ path, changed: changed.includes(path), baselineSha256: digest(old.get(path)), currentSha256: digest(current.get(path)) })),
    command: `CACHE_UPGRADE_OUTPUT=${out} node scripts/loading-automation/cache-upgrade.mjs`,
    status: results.length === 8 && results.every(result => result.status === 'passed') ? 'passed' : 'failed',
    expectedCases: 8, actualCases: results.length,
    failed: results.filter(result => result.status === 'failed').length,
    requests: requests.filter(request => critical.includes(request.pathname) || request.pathname === '/__cache-upgrade/warm'),
    observations, errors, results,
  }
  writeFileSync(join(out, 'results.json'), JSON.stringify(result, null, 2) + '\n')
}

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  let body, type
  if (url.pathname === '/__cache-upgrade/warm') {
    type = 'text/html'
    body = Buffer.from(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Baseline cache warmup</title><script src="${critical[0]}"></script><script src="${critical[1]}"></script></head><body><p>Baseline cache warmup</p>${warmFrames.map(path => `<iframe sandbox="allow-scripts" src="${path}?cache-upgrade-warm=1"></iframe>`).join('')}</body></html>`)
  } else if (phase === 'warm' && old.has(url.pathname)) {
    type = 'application/javascript'; body = old.get(url.pathname)
  } else if (phase === 'warm' && warmHtml.has(url.pathname)) {
    type = 'text/html'; body = warmHtml.get(url.pathname)
  } else {
    let file = resolve(dist, '.' + decodeURIComponent(url.pathname))
    if (!file.startsWith(dist + sep)) { res.writeHead(403); res.end(); return }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
    if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end(); return }
    type = types[extname(file)] || 'application/octet-stream'; body = readFileSync(file)
  }
  requests.push({ phase, url: url.pathname + url.search, pathname: url.pathname, sha256: digest(body), cacheControl: type === 'text/html' ? 'no-cache' : null })
  res.setHeader('Content-Type', type + (['text/html', 'application/javascript', 'text/css', 'application/json', 'text/plain'].includes(type) ? '; charset=utf-8' : ''))
  res.setHeader('Content-Length', body.length)
  res.setHeader('Last-Modified', lastModified)
  if (type === 'text/html') res.setHeader('Cache-Control', 'no-cache')
  res.end(body)
})

async function run(name, callback) {
  const start = performance.now()
  try {
    await callback()
    results.push({ name, status: 'passed', durationMs: Math.round(performance.now() - start) })
    console.log('Cache upgrade passed: ' + name)
  } catch (error) {
    const screenshot = name + '-failed.png'
    await page?.screenshot({ path: join(out, screenshot) }).catch(() => {})
    results.push({ name, status: 'failed', error: String(error), screenshot, durationMs: Math.round(performance.now() - start) })
    console.error('Cache upgrade FAILED: ' + name + ' ' + error)
  }
  persist()
}

function versionedScripts(scripts, required) {
  for (const path of required.filter(path => changed.includes(path))) {
    const script = scripts.map(src => new URL(src, base)).find(url => url.pathname === path)
    assert(script, path + ': script is present')
    assert.equal(script.searchParams.get('v'), digest(current.get(path)).slice(0, 12), path + ': content digest is the cache key')
  }
}

async function detail(ref, expectedPath) {
  if (new URL(page.url()).hash !== '#' + ref) await page.evaluate(ref => { location.hash = ref }, ref)
  await page.waitForFunction(({ ref, expectedPath }) => {
    const host = document.querySelector('#d-preview'), iframe = host?.querySelector('iframe')
    return host?.dataset.preview === ref && iframe && new URL(iframe.src).pathname === expectedPath
  }, { ref, expectedPath })
  await page.waitForFunction(ref => {
    const host = document.querySelector('#d-preview')
    return host?.dataset.preview === ref && host.dataset.loadingState === 'ready' && window.__cacheUpgradeSignals.some(signal => signal.ref === ref && signal.status === 'ready')
  }, ref)
  const frameElement = page.locator('#d-preview iframe')
  assert.equal(await frameElement.getAttribute('sandbox'), 'allow-scripts', 'The upgrade keeps opaque-origin isolation')
  assert.equal(await page.locator('#d-preview [data-loading-feedback]').count(), 0, 'No preview skeleton remains after the current-frame render signal')
  const frame = await (await frameElement.elementHandle()).contentFrame()
  const data = await frame.evaluate(() => ({
    status: document.documentElement.dataset.previewStatus,
    scripts: [...document.scripts].filter(script => script.src).map(script => script.src),
    roots: [...document.querySelectorAll('#root main,.g-fit>*')].filter(el => !['STYLE', 'SCRIPT'].includes(el.tagName)).map(el => ({ width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height })),
    styles: [...document.querySelectorAll('link[rel=stylesheet]')].map(link => ({ href: link.href, loaded: Boolean(link.sheet) })),
  }))
  assert.equal(data.status, 'ready')
  assert(data.roots.some(root => root.width > 0 && root.height > 0), 'The rendered effect has dimensions')
  assert(data.styles.length > 0 && data.styles.every(style => style.loaded))
  observations.push({ ref, iframe: await frameElement.getAttribute('src'), ...data })
  return data
}

try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  base = 'http://127.0.0.1:' + server.address().port
  browser = await chromium.launch({ headless: true })
  context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  page = await context.newPage()
  page.setDefaultTimeout(7000)
  page.setDefaultNavigationTimeout(30_000)
  page.on('pageerror', error => errors.push({ phase, message: error.message }))
  await page.addInitScript(() => {
    window.__cacheUpgradeSignals = []
    window.addEventListener('message', event => {
      const host = document.querySelector('#d-preview'), frame = host?.querySelector('iframe')
      if (event.source === frame?.contentWindow && event.data?.type === 'mp-preview-status') window.__cacheUpgradeSignals.push({ ref: host.dataset.preview, status: event.data.status })
    })
  })

  await run('warm-all-baseline-bridge-assets', async () => {
    await page.goto(base + '/__cache-upgrade/warm', { waitUntil: 'load' })
    for (const path of critical) {
      const hits = requests.filter(request => request.phase === 'warm' && request.pathname === path)
      assert(hits.length > 0, path + ': baseline resource was actually fetched')
      assert(hits.every(request => request.sha256 === digest(old.get(path)) && request.cacheControl === null))
    }
    await page.screenshot({ path: join(out, 'baseline-warmed.png') })
  })

  phase = 'upgrade'
  await page.goto(base + '/motion-prompt#fluid--dropdown', { waitUntil: 'domcontentloaded' })
  await run('gallery-ready-after-cached-baseline', async () => {
    await page.waitForFunction(() => document.querySelector('#mp-grid-loading')?.hidden && document.querySelectorAll('.tile').length > 0)
    versionedScripts(await page.evaluate(() => [...document.scripts].filter(script => script.src).map(script => script.src)), critical.slice(0, 2))
    await page.screenshot({ path: join(out, 'gallery-upgraded.png') })
  })
  await run('component-frame-uses-fresh-render-bridge', async () => {
    const data = await detail('fluid--dropdown', '/motion-prompt/components/previews/fluid--dropdown.html')
    versionedScripts(data.scripts, ['/motion-prompt/lucian/clock.js', '/motion-prompt/components/frame.js'])
    await page.screenshot({ path: join(out, 'component-upgraded.png') })
  })
  await run('lucian-frame-uses-fresh-player-and-clock', async () => {
    const catalog = JSON.parse(readFileSync(join(dist, 'motion-prompt/lucian/catalog.json'), 'utf8'))
    const item = catalog.elements.find(item => Number(item.no) === 201)
    assert(item)
    const data = await detail('web-motion--' + item.slug, '/motion-prompt/lucian/previews/201.html')
    versionedScripts(data.scripts, ['/motion-prompt/lucian/clock.js', '/motion-prompt/lucian/frame.js'])
    await page.screenshot({ path: join(out, 'lucian-upgraded.png') })
  })
  await run('baseline-cache-was-reused-not-disabled', async () => {
    for (const path of critical.slice(0, 2)) assert.equal(requests.filter(request => request.phase === 'upgrade' && request.url === path).length, 0, path + ': old fresh cache entry is retained')
  })
  await run('content-version-remains-cacheable-on-next-page', async () => {
    const before = requests.length
    await page.goto(base + '/en/motion-prompt#fluid--dropdown', { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => document.querySelector('#mp-grid-loading')?.hidden && document.querySelector('#d-preview')?.dataset.loadingState === 'ready')
    for (const path of critical.slice(0, 2)) assert.equal(requests.slice(before).filter(request => request.pathname === path).length, 0, path + ': unchanged version is reused from the HTTP cache')
  })

  phase = 'compatibility'
  await run('legacy-unversioned-URLs-remain-available', async () => {
    for (const path of critical) {
      const response = await fetch(base + path)
      assert.equal(response.status, 200, path)
      assert.equal(digest(Buffer.from(await response.arrayBuffer())), digest(current.get(path)), path + ': legacy URL serves the current implementation')
    }
  })
  await run('no-uncaught-upgrade-errors', async () => {
    assert.deepEqual(errors.filter(error => error.phase !== 'warm'), [])
  })
} finally {
  persist()
  await context?.close()
  await browser?.close()
  await new Promise(resolve => server.close(resolve))
}
assert.equal(results.length, 8)
assert(results.every(result => result.status === 'passed'), 'Cache upgrade regression failed; see ' + join(out, 'results.json'))
