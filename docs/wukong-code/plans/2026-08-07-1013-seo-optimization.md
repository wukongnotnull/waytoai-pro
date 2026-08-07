# SEO Optimization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a shared SEO head/sitemap stack so all indexable locale pages have correct canonical, hreflang, OG/Twitter, and realistic JSON-LD, plus `robots.txt` / `sitemap.xml`.

**Architecture:** Pure helpers in `src/seo/` (built on existing `localePath` / `htmlLang` / `ogLocale`) feed Chrono Bee HTML builders and a Vite `transformIndexHtml` injection for homepage SEO markers. Sitemap XML is emitted in `closeBundle` from the same URL inventory. Absolute URLs always use `https://waytoai.cn`.

**Tech Stack:** Vanilla ES modules, Vite 6, Vitest, existing i18n catalogs.

**Spec:** `docs/wukong-code/specs/2026-08-07-1006-seo-optimization-design.md`

## Global Constraints

- Absolute origin: always `https://waytoai.cn` (even in local preview)
- Reuse `localePath`, `htmlLang`, `ogLocale`, `LOCALES`, `DEFAULT_LOCALE` from `src/i18n/` — do not duplicate locale URL rules
- Escape all interpolated head values via `escapeHtml` / `escapeAttr` from `src/components/html.js`
- No `og:image` / `twitter:image` this round; Twitter `card` = `summary` unless `ogImage` provided
- Twitter tags use `name="twitter:*"` (not `property=`)
- Verification: HTML comments only — never placeholder or empty verification meta
- JSON-LD: no fake courses, ratings, or offers; omit Organization.logo
- theme-color: `#C9A87C`
- design-system stays hand-authored `noindex`; not in sitemap; not required to use `src/seo/`
- Do **not** change favicon data-URIs this round
- Prefer TDD: failing test → implement → pass
- Do **not** commit unless the user explicitly asks (skip Commit steps otherwise)

---

## File map

| File | Responsibility |
|------|----------------|
| `src/seo/site.js` | `SITE_ORIGIN`, `THEME_COLOR`, brand strings |
| `src/seo/urls.js` | `absoluteUrl(locale, path)` |
| `src/seo/hreflang.js` | `renderHreflangLinks(logicalPath)` |
| `src/seo/json-ld.js` | Organization, WebSite, SoftwareApplication, WebPage (+ home graph helper) |
| `src/seo/head.js` | `renderSeoHead(options)` |
| `src/seo/home-seo.js` | `buildHomeSeo(locale)` for Vite + tests |
| `src/seo/sitemap.js` | `INDEXABLE_PATHS`, `listIndexableEntries`, `toSitemapXml` |
| `src/seo/*.test.js` | Unit tests |
| `src/pages/chronobee/build-*.js` | Call `renderSeoHead` |
| `src/i18n/*/home.js` (+ chronobee meta) | Rewritten meta copy |
| `src/index.html`, `en/`, `zh-TW/` | SEO marker block |
| `vite.config.js` | Inject home SEO; emit `sitemap.xml` |
| `public/robots.txt` | Crawl rules + Sitemap |
| `scripts/assert-i18n-dist.mjs` | Dist assertions for robots/sitemap/SEO |
| `README.md` | Fix privacy/support paths |
| `src/pages/home.js` | Remove runtime meta dual-write |

---

### Task 1: Site constants + absoluteUrl

**Files:**
- Create: `src/seo/site.js`
- Create: `src/seo/urls.js`
- Test: `src/seo/urls.test.js`

**Interfaces:**
- Consumes: `localePath` from `src/i18n/paths.js`
- Produces:
  - `SITE_ORIGIN = 'https://waytoai.cn'`
  - `THEME_COLOR = '#C9A87C'`
  - `SITE_NAME = 'AI之道 (WayToAI)'`
  - `absoluteUrl(locale, path = '/') → string`

- [ ] **Step 1: Write the failing test**

```js
import { describe, expect, it } from 'vitest'
import { absoluteUrl } from './urls.js'
import { SITE_ORIGIN } from './site.js'

describe('absoluteUrl', () => {
  it('builds production absolutes for default and prefixed locales', () => {
    expect(SITE_ORIGIN).toBe('https://waytoai.cn')
    expect(absoluteUrl('zh-CN', '/')).toBe('https://waytoai.cn/')
    expect(absoluteUrl('zh-CN', '/chronobee/')).toBe('https://waytoai.cn/chronobee/')
    expect(absoluteUrl('en', '/')).toBe('https://waytoai.cn/en/')
    expect(absoluteUrl('zh-TW', '/chronobee/privacy/')).toBe(
      'https://waytoai.cn/zh-TW/chronobee/privacy/'
    )
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/seo/urls.test.js`  
Expected: FAIL (module not found)

- [ ] **Step 3: Write minimal implementation**

```js
// src/seo/site.js
export const SITE_ORIGIN = 'https://waytoai.cn'
export const THEME_COLOR = '#C9A87C'
export const SITE_NAME = 'AI之道 (WayToAI)'

// src/seo/urls.js
import { localePath } from '../i18n/paths.js'
import { SITE_ORIGIN } from './site.js'

export function absoluteUrl(locale, path = '/') {
  const rel = localePath(locale, path)
  return `${SITE_ORIGIN}${rel}`
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- src/seo/urls.test.js`  
Expected: PASS

---

### Task 2: hreflang links

**Files:**
- Create: `src/seo/hreflang.js`
- Test: `src/seo/hreflang.test.js`

**Interfaces:**
- Consumes: `LOCALES`, `DEFAULT_LOCALE`, `htmlLang`; `absoluteUrl`
- Produces: `renderHreflangLinks(logicalPath) → string`  
  - One alternate per locale + `x-default` → zh-CN URL for that logical path

- [ ] **Step 1: Write the failing test**

```js
import { describe, expect, it } from 'vitest'
import { renderHreflangLinks } from './hreflang.js'

describe('renderHreflangLinks', () => {
  it('emits three locales plus x-default to zh-CN for chronobee', () => {
    const html = renderHreflangLinks('/chronobee/')
    expect(html).toContain('hreflang="zh-CN" href="https://waytoai.cn/chronobee/"')
    expect(html).toContain('hreflang="zh-TW" href="https://waytoai.cn/zh-TW/chronobee/"')
    expect(html).toContain('hreflang="en" href="https://waytoai.cn/en/chronobee/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/chronobee/"')
  })

  it('x-default for home is zh-CN root', () => {
    const html = renderHreflangLinks('/')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/"')
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

Run: `npm test -- src/seo/hreflang.test.js`

- [ ] **Step 3: Implement**

```js
import { LOCALES, htmlLang, DEFAULT_LOCALE } from '../i18n/locales.js'
import { absoluteUrl } from './urls.js'
import { escapeAttr } from '../components/html.js'

export function renderHreflangLinks(logicalPath = '/') {
  const links = LOCALES.map((locale) => {
    const href = absoluteUrl(locale, logicalPath)
    return `<link rel="alternate" hreflang="${escapeAttr(htmlLang(locale))}" href="${escapeAttr(href)}">`
  })
  const xDefault = absoluteUrl(DEFAULT_LOCALE, logicalPath)
  links.push(
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(xDefault)}">`
  )
  return links.join('\n    ')
}
```

- [ ] **Step 4: Run test — expect PASS**

Run: `npm test -- src/seo/hreflang.test.js`

---

### Task 3: JSON-LD builders

**Files:**
- Create: `src/seo/json-ld.js`
- Test: `src/seo/json-ld.test.js`

**Interfaces:**
- Consumes: `socialLinkDefs`; `SITE_ORIGIN`; `absoluteUrl`; `htmlLang`
- Produces:
  - `buildOrganizationLd() → object`
  - `buildWebSiteLd(locale) → object`
  - `buildHomeJsonLd(locale) → object` (`@context` + `@graph`)
  - `buildSoftwareApplicationLd({ locale, path, description }) → object`
  - `buildWebPageLd({ locale, path, title, description }) → object`
  - `renderJsonLdScript(data) → string`

Rules locked in spec: no logo; sameAs = http(s) social hrefs only; SoftwareApplication fields as listed; no offers/ratings.

- [ ] **Step 1: Write the failing test**

```js
import { describe, expect, it } from 'vitest'
import {
  buildHomeJsonLd,
  buildSoftwareApplicationLd,
  buildWebPageLd,
  renderJsonLdScript,
} from './json-ld.js'

describe('json-ld', () => {
  it('home graph has Organization without logo and real sameAs', () => {
    const data = buildHomeJsonLd('zh-CN')
    const org = data['@graph'].find((x) => x['@type'] === 'Organization')
    expect(org.logo).toBeUndefined()
    expect(org.sameAs).toContain('https://github.com/WuKongNotNull')
    expect(org.sameAs.every((u) => u.startsWith('http'))).toBe(true)
  })

  it('SoftwareApplication has locked fields', () => {
    const app = buildSoftwareApplicationLd({
      locale: 'en',
      path: '/chronobee/',
      description: 'Time tracking',
    })
    expect(app['@type']).toBe('SoftwareApplication')
    expect(app.applicationCategory).toBe('LifestyleApplication')
    expect(app.operatingSystem).toBe('iOS, iPadOS, macOS')
    expect(app.url).toBe('https://waytoai.cn/en/chronobee/')
    expect(app.aggregateRating).toBeUndefined()
    expect(app.offers).toBeUndefined()
  })

  it('WebPage links to site', () => {
    const page = buildWebPageLd({
      locale: 'zh-CN',
      path: '/chronobee/privacy/',
      title: 'Privacy',
      description: 'Desc',
    })
    expect(page.isPartOf.url).toBe('https://waytoai.cn/')
  })

  it('renderJsonLdScript escapes angle brackets', () => {
    const html = renderJsonLdScript({ '@type': 'WebPage', name: 'A</script>B' })
    expect(html).toContain('<script type="application/ld+json">')
    expect(html).not.toMatch(/<\/script>B/)
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

Run: `npm test -- src/seo/json-ld.test.js`

- [ ] **Step 3: Implement `src/seo/json-ld.js`**

```js
import { socialLinkDefs } from '../data/social.js'
import { htmlLang } from '../i18n/locales.js'
import { SITE_ORIGIN } from './site.js'
import { absoluteUrl } from './urls.js'

export function buildOrganizationLd() {
  return {
    '@type': 'Organization',
    name: 'AI之道',
    alternateName: 'WayToAI',
    url: `${SITE_ORIGIN}/`,
    sameAs: socialLinkDefs
      .map((d) => d.href)
      .filter((href) => typeof href === 'string' && href.startsWith('http')),
  }
}

export function buildWebSiteLd(locale) {
  return {
    '@type': 'WebSite',
    name: 'AI之道',
    url: `${SITE_ORIGIN}/`,
    inLanguage: htmlLang(locale),
  }
}

export function buildHomeJsonLd(locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationLd(), buildWebSiteLd(locale)],
  }
}

export function buildSoftwareApplicationLd({ locale, path, description }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Chrono Bee',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'iOS, iPadOS, macOS',
    description,
    url: absoluteUrl(locale, path),
  }
}

export function buildWebPageLd({ locale, path, title, description }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: absoluteUrl(locale, path),
    inLanguage: htmlLang(locale),
    isPartOf: { '@type': 'WebSite', url: `${SITE_ORIGIN}/` },
  }
}

export function renderJsonLdScript(data) {
  const items = Array.isArray(data) ? data : [data]
  return items
    .map((obj) => {
      const json = JSON.stringify(obj).replace(/</g, '\\u003c')
      return `<script type="application/ld+json">${json}</script>`
    })
    .join('\n    ')
}
```

- [ ] **Step 4: Run test — expect PASS**

Run: `npm test -- src/seo/json-ld.test.js`

---

### Task 4: renderSeoHead

**Files:**
- Create: `src/seo/head.js`
- Test: `src/seo/head.test.js`

**Interfaces:**
- Consumes: `renderHreflangLinks`, `renderJsonLdScript`, `absoluteUrl`, `ogLocale`, `LOCALES`, `THEME_COLOR`, `SITE_NAME`, escape helpers
- Produces: `renderSeoHead(options) → string`

Options:

```
{
  locale, path, title, description,
  ogTitle?, ogDescription?, ogImage?,
  robots? = 'index, follow',
  jsonLd?, extraHead?
}
```

**Important:** Do **not** emit charset/viewport inside `renderSeoHead` — document shells own those. Emit title, description, robots, canonical, hreflang, OG, Twitter (`name=`), theme-color, jsonLd, extraHead.

- [ ] **Step 1: Write the failing test**

```js
import { describe, expect, it } from 'vitest'
import { renderSeoHead } from './head.js'

describe('renderSeoHead', () => {
  it('renders core tags for en chronobee without image', () => {
    const html = renderSeoHead({
      locale: 'en',
      path: '/chronobee/',
      title: 'Chrono Bee',
      description: 'Track time',
      jsonLd: { '@type': 'SoftwareApplication', name: 'Chrono Bee' },
      extraHead: '<!-- Search console verification: paste real meta tags here when available -->',
    })
    expect(html).toContain('<title>Chrono Bee</title>')
    expect(html).toContain('name="description" content="Track time"')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/chronobee/"')
    expect(html).toContain('property="og:locale" content="en_US"')
    expect(html).toContain('name="twitter:card" content="summary"')
    expect(html).toContain('name="theme-color" content="#C9A87C"')
    expect(html).not.toContain('og:image')
    expect(html).not.toContain('property="twitter:')
    expect(html).toContain('application/ld+json')
    expect(html).toContain('Search console verification')
  })

  it('uses summary_large_image when ogImage set', () => {
    const html = renderSeoHead({
      locale: 'zh-CN',
      path: '/',
      title: 'AI之道',
      description: '平台',
      ogImage: 'https://waytoai.cn/og.png',
    })
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og.png"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('name="twitter:image" content="https://waytoai.cn/og.png"')
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

Run: `npm test -- src/seo/head.test.js`

- [ ] **Step 3: Implement `src/seo/head.js`**

```js
import { LOCALES, ogLocale } from '../i18n/locales.js'
import { escapeAttr, escapeHtml } from '../components/html.js'
import { renderHreflangLinks } from './hreflang.js'
import { renderJsonLdScript } from './json-ld.js'
import { SITE_NAME, THEME_COLOR } from './site.js'
import { absoluteUrl } from './urls.js'

export function renderSeoHead({
  locale,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage,
  robots = 'index, follow',
  jsonLd,
  extraHead = '',
}) {
  const canonical = absoluteUrl(locale, path)
  const ogT = ogTitle ?? title
  const ogD = ogDescription ?? description
  const card = ogImage ? 'summary_large_image' : 'summary'
  const alternates = LOCALES.filter((l) => l !== locale)
    .map(
      (l) =>
        `<meta property="og:locale:alternate" content="${escapeAttr(ogLocale(l))}">`
    )
    .join('\n    ')

  const imageBlock = ogImage
    ? `<meta property="og:image" content="${escapeAttr(ogImage)}">
    <meta name="twitter:image" content="${escapeAttr(ogImage)}">`
    : ''

  const ld = jsonLd ? renderJsonLdScript(jsonLd) : ''

  return `<title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeAttr(description)}">
    <meta name="robots" content="${escapeAttr(robots)}">
    <link rel="canonical" href="${escapeAttr(canonical)}">
    ${renderHreflangLinks(path)}
    <meta property="og:type" content="website">
    <meta property="og:url" content="${escapeAttr(canonical)}">
    <meta property="og:title" content="${escapeAttr(ogT)}">
    <meta property="og:description" content="${escapeAttr(ogD)}">
    <meta property="og:site_name" content="${escapeAttr(SITE_NAME)}">
    <meta property="og:locale" content="${escapeAttr(ogLocale(locale))}">
    ${alternates}
    ${imageBlock}
    <meta name="twitter:card" content="${escapeAttr(card)}">
    <meta name="twitter:title" content="${escapeAttr(ogT)}">
    <meta name="twitter:description" content="${escapeAttr(ogD)}">
    <meta name="theme-color" content="${escapeAttr(THEME_COLOR)}">
    ${ld}
    ${extraHead}`.replace(/\n\s*\n/g, '\n')
}
```

- [ ] **Step 4: Run test — expect PASS**

Run: `npm test -- src/seo/head.test.js`

---

### Task 5: Sitemap helpers

**Files:**
- Create: `src/seo/sitemap.js`
- Test: `src/seo/sitemap.test.js`

**Interfaces:**
- `INDEXABLE_PATHS = ['/', '/chronobee/', '/chronobee/privacy/', '/chronobee/support/']`
- `listIndexableEntries() → { locale, path, url }[]` (length 12)
- `toSitemapXml({ buildDate = new Date() } = {}) → string` with loc + lastmod only

- [ ] **Step 1: Write the failing test**

```js
import { describe, expect, it } from 'vitest'
import { listIndexableEntries, toSitemapXml } from './sitemap.js'

describe('sitemap', () => {
  it('lists 12 indexable URLs', () => {
    const entries = listIndexableEntries()
    expect(entries).toHaveLength(12)
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/')
    expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/en/chronobee/support/')
    expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/design-system.html')
  })

  it('serializes loc and lastmod only', () => {
    const xml = toSitemapXml({ buildDate: new Date('2026-08-07T12:00:00Z') })
    expect(xml).toContain('<loc>https://waytoai.cn/</loc>')
    expect(xml).toContain('<lastmod>2026-08-07</lastmod>')
    expect(xml).not.toContain('changefreq')
    expect(xml).not.toContain('priority')
  })
})
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement**

```js
import { LOCALES } from '../i18n/locales.js'
import { absoluteUrl } from './urls.js'

export const INDEXABLE_PATHS = [
  '/',
  '/chronobee/',
  '/chronobee/privacy/',
  '/chronobee/support/',
]

export function listIndexableEntries() {
  const out = []
  for (const path of INDEXABLE_PATHS) {
    for (const locale of LOCALES) {
      out.push({ locale, path, url: absoluteUrl(locale, path) })
    }
  }
  return out
}

export function toSitemapXml({ buildDate = new Date() } = {}) {
  const day = buildDate.toISOString().slice(0, 10)
  const body = listIndexableEntries()
    .map(
      (e) =>
        `  <url>\n    <loc>${e.url}</loc>\n    <lastmod>${day}</lastmod>\n  </url>`
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}
```

- [ ] **Step 4: Run — expect PASS**

Run: `npm test -- src/seo/sitemap.test.js`

---

### Task 6: Wire Chrono Bee builders

**Files:**
- Modify: `src/pages/chronobee/build-landing.js`
- Modify: `src/pages/chronobee/build-privacy.js`
- Modify: `src/pages/chronobee/build-support.js`
- Modify: `src/pages/chronobee/build-landing.test.js`
- Modify: `src/pages/chronobee/build-docs.test.js`

**Interfaces:**
- Consumes: `renderSeoHead`, `buildSoftwareApplicationLd` (landing), `buildWebPageLd` (docs)

Template pattern for each builder:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${seo}
  <!-- existing font/css links -->
</head>
```

Landing `path`: `/chronobee/` + SoftwareApplication LD.  
Privacy `path`: `/chronobee/privacy/` + WebPage LD.  
Support `path`: `/chronobee/support/` + WebPage LD.

`extraHead` verification comment (exact text from spec).

- [ ] **Step 1: Extend builder tests**

```js
it('includes canonical, hreflang, and SoftwareApplication', () => {
  const html = buildChronoBeeLanding('en')
  expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/chronobee/"')
  expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/chronobee/"')
  expect(html).toContain('LifestyleApplication')
  expect(html).toContain('name="twitter:card" content="summary"')
})
```

Add analogous WebPage assertions in `build-docs.test.js` for privacy/support.

- [ ] **Step 2: Run — expect FAIL**

Run: `npm test -- src/pages/chronobee/build-landing.test.js src/pages/chronobee/build-docs.test.js`

- [ ] **Step 3: Wire all three builders**

- [ ] **Step 4: Run — expect PASS**

Run: `npm test -- src/pages/chronobee`

---

### Task 7: Homepage meta copy (i18n)

**Files:**
- Modify: `src/i18n/zh-CN/home.js` (`meta` only)
- Modify: `src/i18n/zh-TW/home.js` (`meta` only)
- Modify: `src/i18n/en/home.js` (`meta` only)
- Create: `src/i18n/home-meta.test.js`

**Target strings:**

| Locale | title | description |
|--------|-------|-------------|
| zh-CN | `AI之道｜悟空非空也粉丝专享的 AI 学习平台` | `悟空非空也出品：AI 学习与会员服务，以及时间记录应用 Chrono Bee。` |
| zh-TW | `AI之道｜悟空非空也粉絲專享的 AI 學習平臺` | `悟空非空也出品：AI 學習與會員服務，以及時間記錄應用 Chrono Bee。` |
| en | `WayToAI — AI learning for fans \| by WuKongNotNull` | `Fan-focused AI learning and membership from WuKongNotNull, plus Chrono Bee for time tracking.` |

- [ ] **Step 1: Write home-meta.test.js**

```js
import { describe, expect, it } from 'vitest'
import { home as zh } from './zh-CN/home.js'
import { home as tw } from './zh-TW/home.js'
import { home as en } from './en/home.js'

describe('home meta', () => {
  it('drops hype and stays locale-specific', () => {
    expect(zh.meta.title).not.toMatch(/全网最强/)
    expect(zh.meta.title).toBe('AI之道｜悟空非空也粉丝专享的 AI 学习平台')
    expect(zh.meta.description).toContain('Chrono Bee')
    expect(tw.meta.title).toContain('粉絲')
    expect(en.meta.description).toMatch(/WuKongNotNull/)
  })
})
```

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Update the three `meta` blocks**

- [ ] **Step 4: Run — expect PASS**

Run: `npm test -- src/i18n/home-meta.test.js`

---

### Task 8: Homepage SEO injection + slim shells

**Files:**
- Create: `src/seo/home-seo.js`
- Test: `src/seo/home-seo.test.js`
- Modify: `src/index.html`, `src/en/index.html`, `src/zh-TW/index.html`
- Modify: `vite.config.js` (`transformIndexHtml`)
- Modify: `src/pages/home.js`

**`buildHomeSeo(locale)`:**

```js
import { getHomeMessages } from '../i18n/get-home-messages.js'
import { renderSeoHead } from './head.js'
import { buildHomeJsonLd } from './json-ld.js'

const VERIFICATION_SLOT = `<!-- Search console verification: paste real meta tags here when available
     (Google / Bing / Baidu / …). Do not commit placeholders. -->`

export function buildHomeSeo(locale) {
  const { home } = getHomeMessages(locale)
  return renderSeoHead({
    locale,
    path: '/',
    title: home.meta.title,
    description: home.meta.description,
    jsonLd: buildHomeJsonLd(locale),
    extraHead: VERIFICATION_SLOT,
  })
}
```

HTML shells: replace the entire obsolete SEO cluster with:

```html
<!--seo:start-->
<!--seo:end-->
```

Keep charset, viewport, favicon, fonts, Bootstrap, CSS, body.

Vite plugin (after locale detection for home):

```js
import { buildHomeSeo } from './src/seo/home-seo.js'
// ...
html = html.replace(
  /<!--seo:start-->[\s\S]*?<!--seo:end-->/,
  `<!--seo:start-->\n${buildHomeSeo(locale)}\n<!--seo:end-->`
)
```

Run this for home transforms (same `isHome` gate as prerender). Order: SEO replace then `#app` prerender (or either order if independent).

`home.js`: delete title/description meta updates; keep lang + mount + initSite.

- [ ] **Step 1: home-seo.test.js** asserts zh-CN title sample, Organization, no `placeholder`, twitter `name=`

- [ ] **Step 2: Run — expect FAIL**

- [ ] **Step 3: Implement helper, slim three HTML shells, wire vite, clean home.js**

- [ ] **Step 4: `npm test -- src/seo` and `npm run build` — spot-check `dist/index.html` has injected Chinese title and `#app` content**

---

### Task 9: robots.txt, emit sitemap, dist asserts, README

**Files:**
- Create: `public/robots.txt`
- Modify: `vite.config.js` (`closeBundle` write `sitemap.xml`)
- Modify: `scripts/assert-i18n-dist.mjs`
- Modify: `README.md`

**robots.txt exact:**

```
User-agent: *
Allow: /
Disallow: /design-system.html

Sitemap: https://waytoai.cn/sitemap.xml
```

**closeBundle addition:**

```js
import { toSitemapXml } from './src/seo/sitemap.js'
writeFileSync(resolve(outDir, 'sitemap.xml'), toSitemapXml(), 'utf8')
```

**assert-i18n-dist.mjs additions:**
- files exist: `robots.txt`, `sitemap.xml`
- sitemap contains all 12 locs from `listIndexableEntries()` (hardcode the 12 URL strings or import via dynamic import of built module — prefer hardcode the 12 strings for ESM simplicity in the assert script)
- sitemap does not contain `design-system`
- `index.html` has no `placeholder` and contains `粉丝专享`
- existing `og:url` checks remain valid

**README:** change Chrono Bee privacy/support paths to `/chronobee/privacy/` and `/chronobee/support/`.

- [ ] **Step 1: Update assert script first (will fail)**

- [ ] **Step 2: Add robots.txt + sitemap emit + README fix**

- [ ] **Step 3: Run `npm test` — PASS**

- [ ] **Step 4: Run `npm run test:i18n-dist` — PASS**

---

## Spec coverage self-check

| Spec requirement | Task |
|------------------|------|
| Shared `src/seo/` | 1–5, 8 |
| Reuse i18n helpers | 1–2 |
| Chrono Bee SEO + JSON-LD | 3, 6 |
| Home markers + transform | 8 |
| Remove home.js dual meta | 8 |
| robots + sitemap 12 URLs | 5, 9 |
| Verification comments only | 4, 6, 8 |
| Twitter name= + summary | 4 |
| theme-color `#C9A87C` | 4 |
| Realistic JSON-LD | 3 |
| Meta copy samples | 7 |
| design-system excluded | 9 |
| README path fix | 9 |
| Dist assertions | 9 |

## Placeholder / consistency scan

- No TBD interfaces; charset/viewport stay outside `renderSeoHead`.
- `buildHomeSeo` kept testable without Vite.
- Commits deferred per Global Constraints.
