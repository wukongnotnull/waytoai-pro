import { readFile } from 'node:fs/promises'
import { open, rename, unlink } from 'node:fs/promises'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'
import { randomUUID } from 'node:crypto'

// Verified against Umami v3.3.1, commit ca661c7057984aa98ed4f7083d84dae2f65bfcb0.
// API and deployment details: deploy/motion-popularity/OPERATIONS.md.
const DAY = 86400000
const REF = /^[a-z0-9][a-z0-9-]*--[a-z0-9][a-z0-9-]*$/
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const integer = value => Number.isSafeInteger(value) && value >= 0
const fail = message => { throw new Error(message) }

export async function loadCatalogRefs(root) {
  const context = { window: {} }
  let assets = join(root, 'motion-prompt/assets')
  try { await readFile(join(assets, 'catalog.js'), 'utf8') } catch (error) {
    if (error.code !== 'ENOENT') throw error
    assets = join(root, 'public/motion-prompt/assets')
  }
  for (const name of ['catalog', 'lucian-catalog', 'components-catalog', 'shotcraft-catalog']) {
    runInNewContext(await readFile(join(assets, name + '.js'), 'utf8'), context, { timeout: 1000 })
  }
  return Array.from(context.window.MP_CATALOG.elements, entry => entry.ref || entry.pack + '--' + entry.slug)
}

function validateConfig(config) {
  let base
  try { base = new URL(config.baseUrl) } catch { fail('Invalid configuration: UMAMI_BASE_URL') }
  if (base.username || base.password || base.search || base.hash || base.pathname !== '/' ||
    !(base.protocol === 'https:' || (base.protocol === 'http:' && ['127.0.0.1', '[::1]', 'localhost'].includes(base.hostname)))) {
    fail('Invalid configuration: use an HTTPS origin or loopback HTTP origin')
  }
  if (!UUID.test(config.websiteId || '') || typeof config.username !== 'string' || !config.username.trim() ||
    typeof config.password !== 'string' || !config.password || !isAbsolute(config.outputPath || '') ||
    !Array.isArray(config.knownRefs) || !config.knownRefs.length || config.knownRefs.some(ref => typeof ref !== 'string' || !REF.test(ref)) ||
    new Set(config.knownRefs).size !== config.knownRefs.length || !integer(config.now) ||
    !integer(config.pageSize) || config.pageSize < 1 || config.pageSize > 500 ||
    !integer(config.requestTimeoutMs) || config.requestTimeoutMs < 1 || config.requestTimeoutMs > 15000) {
    fail('Invalid configuration: credentials, website, output, catalog or bounds')
  }
  return base
}

// A same-directory rename replaces the snapshot only after the complete file is
// durable. No API, parsing or write failure can truncate the public last-good file.
async function atomicWrite(path, snapshot) {
  const temp = join(dirname(path), '.popularity-' + randomUUID() + '.tmp')
  let handle
  try {
    handle = await open(temp, 'wx', 0o644)
    await handle.writeFile(JSON.stringify(snapshot) + '\n', 'utf8')
    await handle.sync()
    await handle.close(); handle = undefined
    await rename(temp, path)
  } finally {
    if (handle) await handle.close().catch(() => {})
    await unlink(temp).catch(error => { if (error.code !== 'ENOENT') throw error })
  }
}

export async function exportPopularity(options) {
  const config = { now: Date.now(), pageSize: 500, requestTimeoutMs: 15000, fetchImpl: fetch, ...options }
  const base = validateConfig(config)
  const { now, websiteId, knownRefs, pageSize, fetchImpl, requestTimeoutMs, outputPath } = config
  const startAt = now - 30 * DAY
  const deadline = AbortSignal.timeout(120000)
  async function request(path, options = {}) {
    try {
      const response = await fetchImpl(new URL(path, base), { ...options, redirect: 'error', signal: AbortSignal.any([deadline, AbortSignal.timeout(requestTimeoutMs)]) })
      if (!response.ok) fail('HTTP error')
      const text = await response.text()
      if (text.length > 5 * 1024 * 1024) fail('Response too large')
      return JSON.parse(text)
    } catch {
      // Never include credentials, tokens, API response bodies or visitor data.
      fail('Umami request failed (HTTP, timeout or invalid JSON); previous snapshot retained')
    }
  }
  const login = await request('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: config.username, password: config.password }) })
  if (!object(login) || typeof login.token !== 'string' || !login.token.trim() || login.requiresTwoFactor) fail('Umami authentication failed: expected server token')
  const scores = Object.fromEntries([...knownRefs].sort().map(ref => [ref, 0]))
  const seen = new Set()
  let count
  for (let page = 1; ; page++) {
    if (page > 1000 || deadline.aborted) fail('Umami export exceeded safe bounds')
    const params = new URLSearchParams({ startAt: String(startAt), endAt: String(now), event: 'motion-copy', page: String(page), pageSize: String(pageSize) })
    const result = await request(`/api/websites/${websiteId}/event-data?${params}`, { headers: { Authorization: 'Bearer ' + login.token } })
    if (!object(result) || !Array.isArray(result.data) || !integer(result.count) || result.count > 500000 || result.page !== page || result.pageSize !== pageSize ||
      (count !== undefined && result.count !== count)) fail('Invalid Umami pagination or changing event count')
    count = result.count
    if (result.data.length !== Math.min(pageSize, count - (page - 1) * pageSize)) fail('Incomplete Umami event page')
    for (const entry of result.data) {
      if (!object(entry) || entry.websiteId !== websiteId || entry.eventName !== 'motion-copy' || typeof entry.eventId !== 'string' || !entry.eventId ||
        seen.has(entry.eventId) || !Array.isArray(entry.eventProperties)) fail('Invalid or duplicate Umami event')
      seen.add(entry.eventId)
      const properties = new Map()
      let inWindow = true
      for (const property of entry.eventProperties) {
        if (!object(property) || typeof property.dataKey !== 'string' || properties.has(property.dataKey) || typeof property.createdAt !== 'string' ||
          !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(property.createdAt) || !Number.isFinite(Date.parse(property.createdAt)) ||
          new Date(property.createdAt).toISOString() !== property.createdAt) fail('Invalid Umami event property')
        properties.set(property.dataKey, property)
        const time = Date.parse(property.createdAt)
        if (time < startAt || time > now) inWindow = false
      }
      const ref = properties.get('ref'), kind = properties.get('kind')
      if (inWindow && ref?.dataType === 1 && kind?.dataType === 1 && typeof ref.stringValue === 'string' &&
        typeof kind.stringValue === 'string' && Object.hasOwn(scores, ref.stringValue) && ['prompt', 'code'].includes(kind.stringValue)) scores[ref.stringValue]++
    }
    if (seen.size === count) break
  }
  const snapshot = { version: 1, generatedAt: new Date(now).toISOString(), windowDays: 30, scores }
  if (!Object.values(scores).every(integer)) fail('Invalid popularity scores')
  await atomicWrite(outputPath, snapshot)
  return snapshot
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const root = process.env.MOTION_CATALOG_ROOT || fileURLToPath(new URL('../../', import.meta.url))
    await exportPopularity({ baseUrl: process.env.UMAMI_BASE_URL || 'http://127.0.0.1:3000', websiteId: process.env.UMAMI_WEBSITE_ID, username: process.env.UMAMI_USERNAME, password: process.env.UMAMI_PASSWORD,
      outputPath: process.env.MOTION_POPULARITY_OUTPUT || '/var/lib/motion-popularity/popularity.json', knownRefs: await loadCatalogRefs(root) })
    console.log('Motion popularity snapshot updated')
  } catch (error) {
    // Only this module's fixed messages are safe for the journal. Filesystem/VM
    // errors are deliberately reduced to a generic message.
    const message = /^(Invalid configuration|Umami |Invalid Umami|Incomplete Umami|Invalid or duplicate Umami|Invalid popularity)/.test(error.message) ? error.message : 'Motion popularity export failed; previous snapshot retained'
    console.error(message)
    process.exitCode = 1
  }
}
