#!/usr/bin/env node
// Post-deploy smoke test against the live site.
//
// Guards the URL conventions the SEO layer depends on: src/i18n/paths.js emits
// slashless directory URLs (/vole, not /vole/) and every canonical, hreflang,
// og:url and sitemap entry uses that form. If the nginx trailing-slash block in
// deploy/nginx/waytoai-pro.conf goes missing — certbot has silently dropped it
// before — every one of those URLs starts answering 301 and Google drops the
// hreflang cluster. This script fails the deploy when that happens.
//
// URL list comes from the deployed sitemap.xml, which is generated from
// src/seo/sitemap.js at build time. Reading it back from the server means new
// pages are covered automatically and this script never has to be kept in sync
// with the page registry. CORE_PATHS below is only a floor, so a truncated or
// empty sitemap cannot make the run pass vacuously.
//
// Usage:
//   node scripts/smoke-deploy.mjs [--base https://waytoai.cn]
//   SMOKE_BASE_URL=https://staging.example.com node scripts/smoke-deploy.mjs

import { motionCspProbes, motionCspErrors } from './motion-csp.mjs'

const DEFAULT_BASE = 'https://waytoai.cn'
const REQUEST_TIMEOUT_MS = 15_000
const MAX_ATTEMPTS = 3
const CONCURRENCY = 6

// Floor, not the full list. Mirrors INDEXABLE_PATHS in src/seo/sitemap.js
// crossed with LOCALES in src/i18n/locales.js. If a page is intentionally
// removed from the registry, delete it here too.
const CORE_PATHS = [
  '/',
  '/chronobee',
  '/chronobee/privacy',
  '/chronobee/support',
  '/vole',
  '/wukong-code',
  '/qnoto',
  '/image-inspirer',
  '/niukx',
  '/pangu-distill',
]
const LOCALE_PREFIXES = ['', '/zh-TW', '/en']
const MIN_SITEMAP_URLS = CORE_PATHS.length * LOCALE_PREFIXES.length

const failures = []
const warnings = []

function fail(message, detail) {
  failures.push({ message, detail })
  console.error(`FAIL  ${message}`)
  if (detail) console.error(`      ${detail}`)
}

function warn(message, detail) {
  warnings.push({ message, detail })
  console.warn(`WARN  ${message}`)
  if (detail) console.warn(`      ${detail}`)
}

function pass(message) {
  console.log(`ok    ${message}`)
}

function parseBase() {
  const argv = process.argv.slice(2)
  const flag = argv.indexOf('--base')
  const raw = (flag !== -1 ? argv[flag + 1] : process.env.SMOKE_BASE_URL) || DEFAULT_BASE
  return raw.replace(/\/+$/, '')
}

// Retries only transient faults (network errors, 429, 5xx). A wrong-but-stable
// status such as a 301 is the thing we are testing for and must not be retried.
async function request(url, method = 'HEAD') {
  let lastError
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const res = await fetch(url, {
        method,
        redirect: 'manual',
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        headers: { 'user-agent': 'waytoai-smoke-deploy/1' },
      })
      if (res.status === 405 || res.status === 501) {
        if (method === 'HEAD') return request(url, 'GET')
      }
      if (res.status === 429 || res.status >= 500) {
        await res.body?.cancel()
        lastError = new Error(`HTTP ${res.status}`)
      } else {
        return { status: res.status, location: res.headers.get('location'), res }
      }
    } catch (error) {
      lastError = error
    }
    if (attempt < MAX_ATTEMPTS) {
      await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** (attempt - 1)))
    }
  }
  return { status: 0, location: null, error: lastError }
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length)
  let cursor = 0
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      results[index] = await worker(items[index])
    }
  })
  await Promise.all(runners)
  return results
}

function describe({ status, location, error }) {
  if (status === 0) return `request failed: ${error?.message ?? 'unknown error'}`
  return location ? `${status} -> ${location}` : `${status}`
}

async function loadSitemapUrls(base) {
  const url = `${base}/sitemap.xml`
  const result = await request(url, 'GET')
  if (result.status !== 200) {
    fail(`${url} is not reachable`, `expected 200, got ${describe(result)}`)
    return []
  }
  const xml = await result.res.text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  if (urls.length < MIN_SITEMAP_URLS) {
    fail(
      `${url} lists only ${urls.length} URLs`,
      `expected at least ${MIN_SITEMAP_URLS}; a truncated sitemap would make this smoke test vacuous`
    )
    return urls
  }
  pass(`${url} lists ${urls.length} URLs`)
  return urls
}

function checkCoverage(base, urls) {
  const seen = new Set(urls)
  const missing = []
  for (const prefix of LOCALE_PREFIXES) {
    for (const path of CORE_PATHS) {
      const suffix = path === '/' ? prefix || '/' : `${prefix}${path}`
      if (!seen.has(`${base}${suffix}`)) missing.push(`${base}${suffix}`)
    }
  }
  if (missing.length) {
    fail(
      `sitemap.xml is missing ${missing.length} core URL(s)`,
      `not listed: ${missing.join(', ')}`
    )
  } else {
    pass(`sitemap.xml covers all ${MIN_SITEMAP_URLS} core URLs across zh-CN / zh-TW / en`)
  }
}

function checkSlashlessLocs(base, urls) {
  const offenders = urls.filter((u) => u !== `${base}/` && u.endsWith('/'))
  if (offenders.length) {
    fail(
      `sitemap.xml lists ${offenders.length} URL(s) with a trailing slash`,
      `src/i18n/paths.js emits slashless directory URLs; offenders: ${offenders.join(', ')}`
    )
  } else {
    pass('sitemap.xml URLs are all in the slashless canonical form')
  }
}

// These are the canonical URLs: every hreflang, og:url and sitemap entry points
// at them, so each one must answer 200 directly. Redirecting URLs are reported
// as one grouped failure — when the nginx block goes missing every page breaks
// at once, and 21 identical messages bury the signal.
async function checkReachable(urls) {
  const results = await mapLimit(urls, CONCURRENCY, async (url) => ({
    url,
    ...(await request(url)),
  }))
  const redirecting = results.filter((r) => r.status >= 300 && r.status < 400 && r.location)
  const broken = results.filter((r) => r.status !== 200 && !redirecting.includes(r))

  if (redirecting.length) {
    fail(
      `${redirecting.length} of ${results.length} canonical URLs answer a redirect instead of 200`,
      `A canonical URL behind a 301 makes Google drop the hreflang annotations and collapses ` +
        `the zh-CN / zh-TW / en cluster. The trailing-slash location block from ` +
        `deploy/nginx/waytoai-pro.conf is almost certainly missing from the live vhost.\n` +
        redirecting.map((r) => `        ${r.url} -> ${r.status} ${r.location}`).join('\n')
    )
  }
  for (const result of broken) {
    fail(`${result.url} is not serving the page`, `expected 200, got ${describe(result)}`)
  }
  if (!redirecting.length && !broken.length) {
    pass(`all ${results.length} canonical URLs return 200 with no redirect`)
  }
}

// The direct proof that the nginx trailing-slash block is installed: the
// slash-suffixed form of a directory page must 301 to the slashless canonical.
async function checkTrailingSlashRedirect(base, urls) {
  const samples = []
  for (const prefix of LOCALE_PREFIXES) {
    const canonical = `${base}${prefix}/chronobee`
    if (urls.includes(canonical)) samples.push(canonical)
  }
  if (!samples.length) {
    warn('no directory URL available to probe trailing-slash handling')
    return
  }
  for (const canonical of samples) {
    const result = await request(`${canonical}/`)
    const expected = new URL(canonical).pathname
    const actualPath = result.location ? new URL(result.location, base).pathname : null
    if (result.status === 301 && actualPath === expected) {
      pass(`${canonical}/ redirects 301 to ${expected}`)
      continue
    }
    fail(
      `${canonical}/ does not redirect to the slashless canonical`,
      `expected 301 -> ${expected}, got ${describe(result)}. Reapply ` +
        `deploy/nginx/waytoai-pro.conf on the server (see docs/deploy.md § Nginx 配置漂移).`
    )
  }
}

async function checkRobots(base) {
  const url = `${base}/robots.txt`
  const result = await request(url, 'GET')
  if (result.status !== 200) {
    fail(`${url} is not reachable`, `expected 200, got ${describe(result)}`)
    return
  }
  const body = await result.res.text()
  if (!body.includes(`${base}/sitemap.xml`)) {
    fail(`${url} does not advertise the sitemap`, `expected a "Sitemap: ${base}/sitemap.xml" line`)
    return
  }
  pass(`${url} advertises ${base}/sitemap.xml`)
}

// Non-fatal: apex-vs-www consolidation is a policy choice, and the canonical
// tags already point at the apex host, so duplicate content here is a
// degradation rather than a broken deploy.
async function checkWwwRedirect(base) {
  const { host, protocol } = new URL(base)
  if (host.startsWith('www.')) return
  const wwwUrl = `${protocol}//www.${host}/chronobee`
  const result = await request(wwwUrl)
  if (result.status === 301 && result.location?.startsWith(base)) {
    pass(`${wwwUrl} redirects 301 to the apex host`)
    return
  }
  warn(
    `${wwwUrl} does not redirect to the apex host`,
    `expected 301 -> ${base}/chronobee, got ${describe(result)}. The www vhost is serving ` +
      `duplicate content; apply the www server block from deploy/nginx/waytoai-pro.conf.`
  )
}

// A missing file and an explicit deny are both safe. Redirects (including a
// redirect to a login page) are not proof that the resource is inaccessible.
async function checkPrivatePaths(base) {
  const paths = [
    '/.git/config', '/.git/HEAD', '/.env', '/.env.production', '/.DS_Store',
    '/assets/.env', '/package.json', '/package-lock.json', '/astro.config.mjs',
    '/src/pages/index.astro', '/backup.zip', '/assets/source-probe.js.map',
    '/design-system.html', '/design-system.html/', '/design-system.html/index.html',
  ]
  const results = await mapLimit(paths, CONCURRENCY, async path => ({
    path, ...(await request(`${base}${path}`)),
  }))
  for (const result of results) {
    if (result.status !== 403 && result.status !== 404) {
      fail(`${result.path} is not denied`, `expected 403/404, got ${describe(result)}`)
    }
  }
  if (results.every(result => result.status === 403 || result.status === 404)) {
    pass(`all ${paths.length} private/development paths return 403/404`)
  }
  const download = await request(`${base}/downloads/qnoto.dmg`)
  if (download.status !== 200) {
    fail('Qnoto download is not available', `expected 200, got ${describe(download)}`)
  } else {
    pass('public Qnoto download still returns 200')
  }
}

async function checkMotionCsp(base) {
  for (const expected of motionCspProbes) {
    const result = await request(base + expected.path)
    const errors = motionCspErrors(result.res?.headers.get('content-security-policy'), expected)
    if (result.status !== 200 || errors.length) {
      fail(`Motion Prompt CSP mismatch: ${expected.path}`, `HTTP ${describe(result)}; directives: ${errors.join(', ')}. Apply the canonical Nginx configuration (docs/deploy.md §1.1).`)
    } else {
      pass(`scoped preview/font CSP: ${expected.path}`)
    }
  }
}

function report(base) {
  const summary = failures.length
    ? `${failures.length} smoke check(s) failed against ${base}`
    : `smoke checks passed against ${base}`

  console.log('')
  console.log(`----- ${summary} -----`)
  for (const { message } of failures) console.error(`  x ${message}`)
  for (const { message } of warnings) console.warn(`  ! ${message}`)

  if (process.env.GITHUB_ACTIONS) {
    // Workflow-command payloads are single-line; newlines must be escaped.
    const encode = (s) => s.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')
    const annotate = (kind, title, { message, detail }) =>
      console.log(`::${kind} title=${title}::${encode(detail ? `${message}\n${detail}` : message)}`)
    for (const entry of failures) annotate('error', 'Deploy smoke failed', entry)
    for (const entry of warnings) annotate('warning', 'Deploy smoke warning', entry)
  }

  if (failures.length) {
    console.error('')
    console.error('Live checks failed. Check the deployed artifact and nginx configuration.')
    console.error('See docs/deploy.md for the deployment and nginx drift procedures.')
    process.exitCode = 1
  }
}

async function main() {
  const base = parseBase()
  console.log(`smoke-deploy: ${base}`)
  console.log('')

  const urls = await loadSitemapUrls(base)
  if (urls.length) {
    checkCoverage(base, urls)
    checkSlashlessLocs(base, urls)
    await checkReachable(urls)
    await checkTrailingSlashRedirect(base, urls)
  }
  await checkRobots(base)
  await checkWwwRedirect(base)
  await checkPrivatePaths(base)
  await checkMotionCsp(base)

  report(base)
}

await main()
