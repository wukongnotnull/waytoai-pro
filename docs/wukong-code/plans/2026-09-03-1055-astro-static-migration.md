# Astro Static Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Vite MPA + string-document emit pipeline with Astro static output, without changing public URLs, copy, CSS, nginx, or CI.

**Architecture:** Keep `localePath`, `PAGES` in the registry, i18n catalogs, and `renderSeoHead` as the URL/SEO source of truth. Do not enable Astro `i18n.routing` (it has fought `trailingSlash: 'never'` and would duplicate `localePath`). Relocate today’s JS builders out of `src/pages/` so Astro can own that directory. Astro layouts own the HTML document and hashed `/assets/` CSS; existing landing functions keep emitting the `<body>` markup. Home is built as HTML at compile time and no longer client-fills `#app`.

**Tech Stack:** Astro 5.x or 6.x current stable (pin the exact version you install), `output: 'static'`, existing Vitest, `scripts/assert-i18n-dist.mjs`, nginx vhost unchanged.

## Global Constraints

- Absolute URLs always use `https://waytoai.cn`.
- Public paths stay slashless: `/qnoto` 200, `/qnoto/` 301 (nginx already does this). Dist files stay `qnoto/index.html`.
- Default locale `zh-CN` has no prefix; `en` and `zh-TW` are prefixed. Use `localePath` / `detectLocaleFromPath` / `stripLocalePrefix` for every internal URL. Do not call `getRelativeLocaleUrl`.
- Do not add Next.js, React, Vue, or an Astro SSR adapter.
- Do not invent a member/login app.
- Do not change `deploy/nginx/waytoai-pro.conf` in this plan. Hashed files must keep living under `/assets/` (not `/_astro/`).
- Do not emit sitemap `lastmod`. Keep `toSitemapXml()`; do not add `@astrojs/sitemap`.
- Do not index `design-system`. Keep `/design-system.html` (not `/design-system`).
- Do not commit Search Console placeholder meta tags.
- Chinese meta must not contain a half-width space between CJK and Latin.
- Qnoto pages must not load `chronobee-landing` CSS.
- zh-TW pages load hashed `fonts-tc`; zh-CN and en load hashed `fonts-sc`. No Google Fonts CDN.
- `npm run test:i18n-dist` remains the release contract. Update needles only when a filename prefix truly changes (for example `home-*.js`).
- No language-guidance pack is installed for JavaScript; follow existing repo tests.
- Do not commit unless the human asks.

---

## File structure

| Path | Role |
| --- | --- |
| `astro.config.mjs` | Static site, slashless URLs, `dist/`, `/assets/` |
| `vitest.config.js` | Unit tests after `vite.config.js` is deleted |
| `src/site/registry.js` | Page inventory (moved from `src/pages/registry.js`) |
| `src/site/document.js` | Shared HTML document for unit-test builders |
| `src/site/routes.js` | Slug ↔ registry matching for Astro `getStaticPaths` |
| `src/site/asset-urls.js` | `?url` map so each page imports only its CSS |
| `src/site/build-home.js` | Home body HTML (moved) |
| `src/site/home-client.js` | Bootstrap plugins + `initSite` (moved from `src/pages/home.js`) |
| `src/site/{qnoto,chronobee,vole,wukong-code,image-inspirer}/` | Existing builders, chrome, product scripts |
| `src/layouts/BaseLayout.astro` | doctype, seo, fonts, favicons |
| `src/layouts/HomeLayout.astro` | Home CSS + client island |
| `src/layouts/ProductLayout.astro` | Product CSS by name |
| `src/pages/index.astro` | `/` (zh-CN home) |
| `src/pages/[...slug].astro` | Every other registry HTML page except design-system |
| `src/pages/design-system.html.astro` | `/design-system.html` |
| `src/pages/sitemap.xml.js` | `GET` → `toSitemapXml()` |
| `src/i18n/**`, `src/seo/**`, `src/components/**`, `src/styles/**` | Unchanged catalogs / helpers / CSS |
| `public/robots.txt` | Unchanged; Astro copies `public/` |

Delete at the end: `vite.config.js` emit plugins, `src/index.html`, `src/en/index.html`, `src/zh-TW/index.html`, `src/design-system.html`, `src/pages/emit-plugins.test.js`.

---

### Task 1: Relocate JS page modules to `src/site`

**Files:**
- Move: `src/pages/registry.js` → `src/site/registry.js`
- Move: `src/pages/registry.test.js` → `src/site/registry.test.js`
- Move: `src/pages/build-home.js` → `src/site/build-home.js`
- Move: `src/pages/build-home.test.js` → `src/site/build-home.test.js`
- Move: `src/pages/home.js` → `src/site/home-client.js`
- Move: `src/pages/home-bootstrap.test.js` → `src/site/home-bootstrap.test.js`
- Move: `src/pages/design-system.js` → `src/site/design-system.js`
- Move: `src/pages/design-system.test.js` → `src/site/design-system.test.js`
- Move: `src/pages/product-topbar.js` → `src/site/product-topbar.js`
- Move: `src/pages/emit-plugins.test.js` → `src/site/emit-plugins.test.js`
- Move: `src/pages/chronobee/**` → `src/site/chronobee/**`
- Move: `src/pages/qnoto/**` → `src/site/qnoto/**`
- Move: `src/pages/vole/**` → `src/site/vole/**`
- Move: `src/pages/wukong-code/**` → `src/site/wukong-code/**`
- Move: `src/pages/image-inspirer/**` → `src/site/image-inspirer/**`
- Modify: `vite.config.js` (import paths)
- Modify: `src/seo/sitemap.js`
- Modify: `scripts/assert-i18n-dist.mjs`
- Modify: `src/nginx-headers.test.js`
- Modify: `src/seo/og-image.test.js`
- Modify: `src/styles/hero-buttons-size.test.js`
- Modify: `src/index.html`, `src/en/index.html`, `src/zh-TW/index.html`, `src/design-system.html` (script `src`)
- Modify: `src/site/home-bootstrap.test.js` (read paths)
- Modify: `src/site/chronobee/chrome.js`, `src/site/qnoto/chrome.js`, and the other product `chrome.js` files if they imported `../product-topbar.js`

**Interfaces:**
- Consumes: existing `PAGES`, `build*`, `buildHomeHtml`
- Produces: the same exports, from `src/site/**`. `src/pages/` is empty after this task.

- [ ] **Step 1: Move the files with git so history is preserved**

```bash
mkdir -p src/site
git mv src/pages/registry.js src/pages/registry.test.js src/site/
git mv src/pages/build-home.js src/pages/build-home.test.js src/site/
git mv src/pages/home.js src/site/home-client.js
git mv src/pages/home-bootstrap.test.js src/site/
git mv src/pages/design-system.js src/pages/design-system.test.js src/site/
git mv src/pages/product-topbar.js src/site/
git mv src/pages/emit-plugins.test.js src/site/
git mv src/pages/chronobee src/site/chronobee
git mv src/pages/qnoto src/site/qnoto
git mv src/pages/vole src/site/vole
git mv src/pages/wukong-code src/site/wukong-code
git mv src/pages/image-inspirer src/site/image-inspirer
```

- [ ] **Step 2: Rewrite imports that pointed at `src/pages`**

`vite.config.js`:

```js
import { buildHomeHtml } from './src/site/build-home.js'
import {
  listEmittedPageInstances,
  redirectTargetFor,
  renderPage,
} from './src/site/registry.js'
```

`src/seo/sitemap.js`:

```js
import { indexablePagePaths } from '../site/registry.js'
```

`scripts/assert-i18n-dist.mjs`:

```js
import { listPageInstances } from '../src/site/registry.js'
```

`src/nginx-headers.test.js` — change each `./pages/...` to `./site/...`.

`src/seo/og-image.test.js`:

```js
import { PAGES, pageLocales, renderPage } from '../site/registry.js'
```

`src/styles/hero-buttons-size.test.js`:

```js
import { buildHomeHtml } from '../site/build-home.js'
```

`src/site/home-client.js` — keep the same imports, only fix relative depth (`../components` stays valid).

`src/site/qnoto/chrome.js` and the other product chrome files that imported `../product-topbar.js` become:

```js
import { renderProductTopbar } from '../product-topbar.js'
```

In `src/index.html`, `src/en/index.html`, `src/zh-TW/index.html` change the module to `src="site/home-client.js"`.

In `src/design-system.html` change `pages/design-system.js` to `site/design-system.js`.

In `src/site/home-bootstrap.test.js` replace `pages/home.js` with `site/home-client.js`. The test still reads `src/index.html` / `src/en/index.html` / `src/zh-TW/index.html`.

In `src/nginx-headers.test.js` the `design-system.js` style-attribute assertion becomes `src/site/design-system.js`.

- [ ] **Step 3: Run the existing tests**

Run: `npm test`

Expected: PASS. If anything still imports `src/pages/`, fix that import. Do not add Astro yet.

- [ ] **Step 4: Confirm Vite still builds**

Run: `npm run build`

Expected: `dist/` still has `index.html`, `qnoto/index.html`, `sitemap.xml`. Then `node scripts/assert-i18n-dist.mjs` passes.

---

### Task 2: Shared document helper and body/seo split

**Files:**
- Create: `src/site/document.js`
- Create: `src/site/document.test.js`
- Modify: every `src/site/**/build-*.js` that currently returns a full HTML document
- Test: existing `src/site/**/build-*.test.js` stay green without loosening assertions

**Interfaces:**
- Consumes: `htmlLang`, `escapeAttr`, `fontLinksHtml`, `productCssLinks`
- Produces:
  - `renderDocument({ locale, seo, cssNames, bodyClass, body })` → full HTML string
  - `renderXBody(locale)` → `{ bodyClass: string, html: string }`
  - `xSeo(locale)` → string from `renderSeoHead`
  - `buildX(locale)` → `renderDocument({ ...renderXBody(locale), seo: xSeo(locale), cssNames })` (same public HTML as today, so current tests keep passing)

- [ ] **Step 1: Write the failing document tests**

Create `src/site/document.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { renderDocument } from './document.js'

describe('renderDocument', () => {
  it('emits a full page with locale fonts and product CSS in order', () => {
    const html = renderDocument({
      locale: 'zh-CN',
      seo: '<title>T</title>',
      cssNames: ['product-base', 'product-chrome', 'qnoto-landing'],
      bodyClass: 'cb-landing qnoto-landing',
      body: '<main>body</main>',
    })
    expect(html.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('<title>T</title>')
    expect(html).toContain('/styles/fonts/fonts-sc.css')
    expect(html).toContain('/styles/product/product-base.css')
    expect(html).toContain('/styles/product/qnoto-landing.css')
    expect(html).toContain('class="cb-landing qnoto-landing"')
    expect(html).toContain('<main>body</main>')
    expect(html).not.toContain('chronobee-landing')
  })

  it('zh-TW document links fonts-tc only', () => {
    const html = renderDocument({
      locale: 'zh-TW',
      seo: '<title>T</title>',
      cssNames: ['product-base'],
      bodyClass: 'cb-page',
      body: '<p>x</p>',
    })
    expect(html).toContain('/styles/fonts/fonts-tc.css')
    expect(html).not.toContain('fonts-sc.css')
  })
})
```

- [ ] **Step 2: Run the new test and confirm it fails**

Run: `npx vitest run src/site/document.test.js`

Expected: FAIL with `Cannot find module './document.js'` or `renderDocument is not a function`.

- [ ] **Step 3: Implement `renderDocument`**

Create `src/site/document.js`:

```js
import { escapeAttr } from '../components/html.js'
import { fontLinksHtml } from '../i18n/fonts.js'
import { htmlLang } from '../i18n/locales.js'
import { productCssLinks } from '../styles/product-css.js'

export function renderDocument({ locale, seo, cssNames, bodyClass, body }) {
  return `<!DOCTYPE html>
<html lang="${escapeAttr(htmlLang(locale))}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.svg">
  ${seo}
  ${fontLinksHtml(locale)}
  ${productCssLinks(cssNames)}
</head>
<body class="${escapeAttr(bodyClass)}">
  ${body}
</body>
</html>
`
}
```

- [ ] **Step 4: Split Qnoto, then the other product documents**

In `src/site/qnoto/build-landing.js`, keep every catalog/padTo/demo construction. Move the current `renderSeoHead({...})` block into `export function qnotoSeo(locale)` (same arguments as today). Move everything that is now inside `<body>...</body>` (topbar through the hero-demo `<script>`) into:

```js
export function renderQnotoBody(locale = DEFAULT_LOCALE) {
  // existing local construction stays here
  return {
    bodyClass: 'cb-landing qnoto-landing',
    html: `${topbar}...${footer}<script>\n${renderQnotoHeroDemoScript()}\n  </script>`,
  }
}

export function buildQnotoLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderQnotoBody(locale)
  return renderDocument({
    locale,
    seo: qnotoSeo(locale),
    cssNames: ['product-base', 'product-chrome', 'qnoto-landing'],
    bodyClass,
    body: html,
  })
}
```

Do the same for the other builders. Do not rewrite body markup. Specs:

| `build*` | body export | seo export | `cssNames` | `bodyClass` |
| --- | --- | --- | --- | --- |
| `buildQnotoLanding` | `renderQnotoBody` | `qnotoSeo` | `product-base`, `product-chrome`, `qnoto-landing` | `cb-landing qnoto-landing` |
| `buildChronoBeeLanding` | `renderChronoBeeBody` | `chronobeeSeo` | `product-base`, `product-chrome`, `chronobee-landing` | `cb-landing` |
| `buildChronoBeePrivacy` | `renderChronoBeePrivacyBody` | `chronobeePrivacySeo` | `product-base` | `cb-page` |
| `buildChronoBeeSupport` | `renderChronoBeeSupportBody` | `chronobeeSupportSeo` | `product-base` | `cb-page` |
| `buildVoleLanding` | `renderVoleBody` | `voleSeo` | `product-base`, `vole-landing` | `vl-landing theme-light` |
| `buildWukongCodeLanding` | `renderWukongCodeBody` | `wukongCodeSeo` | `product-base`, `wukong-code-landing` | `wc-landing theme-light` |
| `buildImageInspirerLanding` | `renderImageInspirerBody` | `imageInspirerSeo` | `product-base`, `image-inspirer-landing` | `ii-landing theme-light` |

`build*` remains the function `registry.renderPage` and the landing tests call.

- [ ] **Step 5: Run unit tests**

Run: `npm test`

Expected: PASS, including `src/site/qnoto/build-landing.test.js` (it still looks for `/styles/product/qnoto-landing.css` on `buildQnotoLanding`).

---

### Task 3: Astro static shell and registry-driven routes

**Files:**
- Create: `astro.config.mjs`
- Create: `src/astro-config.test.js`
- Create: `src/site/routes.js`
- Create: `src/site/routes.test.js`
- Create: `src/site/asset-urls.js`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/layouts/HomeLayout.astro`
- Create: `src/layouts/ProductLayout.astro`
- Create: `src/pages/index.astro`
- Create: `src/pages/[...slug].astro`
- Create: `src/pages/design-system.html.astro`
- Create: `src/pages/sitemap.xml.js`
- Modify: `package.json` scripts (`dev`, `build`, `preview`)
- Modify: `src/seo/sitemap.js` only if its registry import is already `../site/registry.js`

**Interfaces:**
- Consumes: `PAGES`, `listPageInstances`, `localePath`, `detectLocaleFromPath`, `stripLocalePrefix`, `toSitemapXml`, `buildHomeHtml`, `buildHomeSeo`, `render*Body`, `*Seo`, `redirectTargetFor`
- Produces:
  - `pathFromSlug(slug: string | undefined): string`
  - `matchPage(pathname: string): { page, locale } | null`
  - `astroStaticPaths(): { params: { slug: string }, props: { pageId: string, locale: string } }[]`
  - `assetUrl(name: string): string` — hashed `/assets/...` URL
  - `npm run build` → `astro build` → same `dist/` inventory as today

- [ ] **Step 1: Write failing route and config tests**

Create `src/site/routes.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { DEFAULT_LOCALE, LOCALES } from '../i18n/locales.js'
import { localePath } from '../i18n/paths.js'
import { PAGES, listPageInstances } from './registry.js'
import { astroStaticPaths, matchPage, pathFromSlug } from './routes.js'

describe('pathFromSlug', () => {
  it('joins rest params the way Astro [...slug] provides them', () => {
    expect(pathFromSlug(undefined)).toBe('/')
    expect(pathFromSlug('qnoto')).toBe('/qnoto')
    expect(pathFromSlug('en/qnoto')).toBe('/en/qnoto')
    expect(pathFromSlug('zh-TW/chronobee/privacy')).toBe('/zh-TW/chronobee/privacy')
  })
})

describe('matchPage', () => {
  it('maps slashless URLs onto registry pages', () => {
    expect(matchPage('/').page.id).toBe('home')
    expect(matchPage('/').locale).toBe(DEFAULT_LOCALE)
    expect(matchPage('/en').page.id).toBe('home')
    expect(matchPage('/en').locale).toBe('en')
    expect(matchPage('/qnoto').page.id).toBe('qnoto-landing')
    expect(matchPage('/zh-TW/qnoto').locale).toBe('zh-TW')
    expect(matchPage('/chronobee/privacy').page.id).toBe('chronobee-privacy')
    expect(matchPage('/en/vole-macos').page.id).toBe('vole-macos-redirect')
    expect(matchPage('/not-a-page')).toBeNull()
  })
})

describe('astroStaticPaths', () => {
  it('emits every registry HTML page except / and design-system', () => {
    const paths = astroStaticPaths()
    const slugs = paths.map((p) => p.params.slug).sort()
    const expected = listPageInstances()
      .filter((e) => e.page.id !== 'design-system' && e.path !== '/')
      .map((e) => e.path.replace(/^\//, ''))
      .sort()
    expect(slugs).toEqual(expected)
    expect(paths.some((p) => p.params.slug === 'en/qnoto')).toBe(true)
    expect(paths.some((p) => p.props.pageId === 'home' && p.props.locale === 'en')).toBe(true)
  })

  it('covers every locale the registry claims', () => {
    for (const page of PAGES.filter((p) => p.id !== 'design-system' && p.path !== '/')) {
      for (const locale of page.localized === false ? [DEFAULT_LOCALE] : LOCALES) {
        const slug = localePath(locale, page.path).replace(/^\//, '')
        expect(astroStaticPaths().some((p) => p.params.slug === slug)).toBe(true)
      }
    }
  })
})
```

Create `src/astro-config.test.js`:

```js
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const src = readFileSync(new URL('../astro.config.mjs', import.meta.url), 'utf8')

describe('astro.config.mjs', () => {
  it('is a static slashless site that hashes into /assets/', () => {
    expect(src).toContain("output: 'static'")
    expect(src).toContain("trailingSlash: 'never'")
    expect(src).toContain("format: 'directory'")
    expect(src).toContain("assets: 'assets'")
    expect(src).toContain("site: 'https://waytoai.cn'")
    expect(src).not.toContain('i18n:')
    expect(src).not.toContain("assets: '_astro'")
  })
})
```

- [ ] **Step 2: Run the new tests and confirm they fail**

Run: `npx vitest run src/site/routes.test.js src/astro-config.test.js`

Expected: FAIL — modules / `astro.config.mjs` missing.

- [ ] **Step 3: Implement `src/site/routes.js`**

```js
import { detectLocaleFromPath, localePath, stripLocalePrefix } from '../i18n/paths.js'
import { PAGES, listPageInstances, pageLocales } from './registry.js'

export function pathFromSlug(slug) {
  if (slug == null || slug === '') return '/'
  const joined = Array.isArray(slug) ? slug.join('/') : String(slug)
  return `/${joined.replace(/^\/+|\/+$/g, '')}`
}

function registryBare(path) {
  if (path === '/design-system.html') return '/design-system.html'
  return path.replace(/\/+$/, '') || '/'
}

export function matchPage(pathname) {
  const locale = detectLocaleFromPath(pathname)
  const bare = stripLocalePrefix(pathname)
  const page = PAGES.find((p) => registryBare(p.path) === bare)
  if (!page) return null
  if (!pageLocales(page).includes(locale)) return null
  return { page, locale }
}

export function astroStaticPaths() {
  return listPageInstances()
    .filter((e) => e.page.id !== 'design-system' && e.path !== '/')
    .map((e) => ({
      params: { slug: e.path.replace(/^\//, '') },
      props: { pageId: e.page.id, locale: e.locale },
    }))
}

export function redirectStubHtml(to) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="https://waytoai.cn${to}"><title>Redirecting</title></head><body><p><a href="${to}">Vole</a></p></body></html>`
}
```

If `registry.js` already exports `redirectStubHtml`, delete that copy and import this one from `routes.js` (or keep the registry helper and re-export it). Do not have two different stubs.

- [ ] **Step 4: Implement hashed asset URLs**

Create `src/site/asset-urls.js`. These `?url` imports are the replacement for `rewriteProductCssHrefs`:

```js
import fontsSc from '../styles/fonts/fonts-sc.css?url'
import fontsTc from '../styles/fonts/fonts-tc.css?url'
import productBase from '../styles/product/product-base.css?url'
import productChrome from '../styles/product/product-chrome.css?url'
import chronobeeLanding from '../styles/product/chronobee-landing.css?url'
import qnotoLanding from '../styles/product/qnoto-landing.css?url'
import voleLanding from '../styles/product/vole-landing.css?url'
import wukongCodeLanding from '../styles/product/wukong-code-landing.css?url'
import imageInspirerLanding from '../styles/product/image-inspirer-landing.css?url'
import vendorCss from '../vendor/vendor.css?url'
import stylesCss from '../styles/styles.css?url'

const TABLE = {
  'fonts-sc': fontsSc,
  'fonts-tc': fontsTc,
  'product-base': productBase,
  'product-chrome': productChrome,
  'chronobee-landing': chronobeeLanding,
  'qnoto-landing': qnotoLanding,
  'vole-landing': voleLanding,
  'wukong-code-landing': wukongCodeLanding,
  'image-inspirer-landing': imageInspirerLanding,
  vendor: vendorCss,
  styles: stylesCss,
}

export function assetUrl(name) {
  const href = TABLE[name]
  if (!href) throw new Error(`unknown stylesheet: ${name}`)
  return href
}

export function fontAssetName(locale) {
  return locale === 'zh-TW' ? 'fonts-tc' : 'fonts-sc'
}
```

- [ ] **Step 5: Implement layouts and pages**

`astro.config.mjs`:

```js
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://waytoai.cn',
  output: 'static',
  trailingSlash: 'never',
  outDir: 'dist',
  publicDir: 'public',
  srcDir: 'src',
  build: {
    format: 'directory',
    assets: 'assets',
    inlineStylesheets: 'never',
  },
})
```

Do not add an `i18n` key.

`src/layouts/BaseLayout.astro`:

```astro
---
import { htmlLang } from '../i18n/locales.js'
import { assetUrl, fontAssetName } from '../site/asset-urls.js'

const { locale, seoHtml, bodyClass } = Astro.props
---
<!DOCTYPE html>
<html lang={htmlLang(locale)}>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.svg">
  <Fragment set:html={seoHtml} />
  <link rel="stylesheet" href={assetUrl(fontAssetName(locale))}>
  <slot name="head" />
</head>
<body class={bodyClass}>
  <slot />
</body>
</html>
```

`renderSeoHead` already emits `theme-color`. Do not add another one here.

`src/layouts/HomeLayout.astro`:

```astro
---
import BaseLayout from './BaseLayout.astro'
import { assetUrl } from '../site/asset-urls.js'

const { locale, seoHtml } = Astro.props
---
<BaseLayout locale={locale} seoHtml={seoHtml} bodyClass="theme-light">
  <link slot="head" rel="stylesheet" href={assetUrl('vendor')}>
  <link slot="head" rel="stylesheet" href={assetUrl('styles')}>
  <div class="scroll-progress" id="scrollProgress"></div>
  <slot />
  <script>
    import { initHome } from '../site/home-client.js'
    initHome()
  </script>
</BaseLayout>
```

Named slots plus a client script: set `data-back-to-top` on `<body>`. Easiest fix — put the attribute on a wrapper and read it in `initHome`:

Update `src/site/home-client.js` from the current file to:

```js
import Collapse from 'bootstrap/js/dist/collapse'
import Dropdown from 'bootstrap/js/dist/dropdown'
import Modal from 'bootstrap/js/dist/modal'
void [Collapse, Dropdown, Modal]
import { initSite } from '../script.js'

export function initHome(backToTopLabel) {
  const label =
    backToTopLabel ?? document.getElementById('home-root')?.dataset.backToTop
  initSite({ backToTopLabel: label })
}
```

Remove `mountIfNeeded` and `buildHomeHtml` from this file. `detectLocaleFromPath` is no longer needed here.

`src/layouts/ProductLayout.astro`:

```astro
---
import BaseLayout from './BaseLayout.astro'
import { assetUrl } from '../site/asset-urls.js'

const { locale, seoHtml, bodyClass, cssNames } = Astro.props
---
<BaseLayout locale={locale} seoHtml={seoHtml} bodyClass={bodyClass}>
  {cssNames.map((name) => (
    <link slot="head" rel="stylesheet" href={assetUrl(name)} />
  ))}
  <slot />
</BaseLayout>
```

`src/pages/index.astro`:

```astro
---
import HomeLayout from '../layouts/HomeLayout.astro'
import { buildHomeSeo } from '../seo/home-seo.js'
import { buildHomeHtml } from '../site/build-home.js'
import { DEFAULT_LOCALE } from '../i18n/locales.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'

const locale = DEFAULT_LOCALE
const { common } = getHomeMessages(locale)
---
<HomeLayout locale={locale} seoHtml={buildHomeSeo(locale)}>
  <div id="home-root" data-back-to-top={common.backToTop} set:html={buildHomeHtml(locale)} />
</HomeLayout>
```

`src/pages/[...slug].astro`:

```astro
---
import HomeLayout from '../layouts/HomeLayout.astro'
import ProductLayout from '../layouts/ProductLayout.astro'
import { buildHomeSeo } from '../seo/home-seo.js'
import { buildHomeHtml } from '../site/build-home.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'
import { astroStaticPaths, matchPage, pathFromSlug, redirectStubHtml } from '../site/routes.js'
import { redirectTargetFor } from '../site/registry.js'
import { renderChronoBeeBody, chronobeeSeo } from '../site/chronobee/build-landing.js'
import { renderChronoBeePrivacyBody, chronobeePrivacySeo } from '../site/chronobee/build-privacy.js'
import { renderChronoBeeSupportBody, chronobeeSupportSeo } from '../site/chronobee/build-support.js'
import { renderQnotoBody, qnotoSeo } from '../site/qnoto/build-landing.js'
import { renderVoleBody, voleSeo } from '../site/vole/build-landing.js'
import { renderWukongCodeBody, wukongCodeSeo } from '../site/wukong-code/build-landing.js'
import { renderImageInspirerBody, imageInspirerSeo } from '../site/image-inspirer/build-landing.js'

export function getStaticPaths() {
  return astroStaticPaths()
}

const pathname = pathFromSlug(Astro.params.slug)
const hit = matchPage(pathname)
if (!hit) throw new Error(`no registry page for ${pathname}`)
const { page, locale } = hit

const PRODUCT = {
  'chronobee-landing': {
    seo: chronobeeSeo,
    body: renderChronoBeeBody,
    cssNames: ['product-base', 'product-chrome', 'chronobee-landing'],
  },
  'chronobee-privacy': {
    seo: chronobeePrivacySeo,
    body: renderChronoBeePrivacyBody,
    cssNames: ['product-base'],
  },
  'chronobee-support': {
    seo: chronobeeSupportSeo,
    body: renderChronoBeeSupportBody,
    cssNames: ['product-base'],
  },
  'qnoto-landing': {
    seo: qnotoSeo,
    body: renderQnotoBody,
    cssNames: ['product-base', 'product-chrome', 'qnoto-landing'],
  },
  'vole-landing': {
    seo: voleSeo,
    body: renderVoleBody,
    cssNames: ['product-base', 'vole-landing'],
  },
  'wukong-code-landing': {
    seo: wukongCodeSeo,
    body: renderWukongCodeBody,
    cssNames: ['product-base', 'wukong-code-landing'],
  },
  'image-inspirer-landing': {
    seo: imageInspirerSeo,
    body: renderImageInspirerBody,
    cssNames: ['product-base', 'image-inspirer-landing'],
  },
}

const product = PRODUCT[page.id]
---
{page.id === 'home' ? (
  <HomeLayout locale={locale} seoHtml={buildHomeSeo(locale)}>
    <div id="home-root" data-back-to-top={getHomeMessages(locale).common.backToTop} set:html={buildHomeHtml(locale)} />
  </HomeLayout>
) : product ? (
  <ProductLayout
    locale={locale}
    seoHtml={product.seo(locale)}
    bodyClass={product.body(locale).bodyClass}
    cssNames={product.cssNames}
  >
    <Fragment set:html={product.body(locale).html} />
  </ProductLayout>
) : (
  <Fragment set:html={redirectStubHtml(redirectTargetFor(page, locale))} />
)}
```

vole-macos is the last branch: a meta-refresh stub, not an Astro endpoint `Response`.

`src/pages/design-system.html.astro`:

```astro
---
import { assetUrl } from '../site/asset-urls.js'
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>AI之道 Design System</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.svg">
  <link rel="stylesheet" href={assetUrl('fonts-sc')}>
  <link rel="stylesheet" href={assetUrl('vendor')}>
  <link rel="stylesheet" href={assetUrl('styles')}>
</head>
<body class="ds-body theme-light">
  <header class="ds-topbar">
    <div class="container ds-topbar-inner">
      <strong>AI之道 Design System</strong>
      <a href="/">← 返回首页</a>
    </div>
  </header>
  <div class="container ds-layout">
    <nav class="ds-toc" aria-label="目录">
      <a href="#tokens">Tokens</a>
      <a href="#themes">Themes</a>
      <a href="#type">Typography</a>
      <a href="#buttons">Buttons</a>
      <a href="#section-header">Section Header</a>
      <a href="#cards">Cards</a>
      <a href="#layout">Layout</a>
      <a href="#i18n">i18n</a>
      <a href="#motion">Motion</a>
    </nav>
    <main id="ds-root"></main>
  </div>
  <script>
    import '../vendor/bootstrap-bundle.js'
    import '../site/design-system.js'
  </script>
</body>
</html>
```

The back-home link is `/`, not `./index.html`.

`src/pages/sitemap.xml.js`:

```js
import { toSitemapXml } from '../seo/sitemap.js'

export function GET() {
  return new Response(toSitemapXml(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
```

- [ ] **Step 6: Install Astro and switch npm scripts**

```bash
npm install -D astro@^5
```

If the current stable is 6.x and `output: 'static'`, `trailingSlash: 'never'`, `build.format`, and `build.assets` still exist, pin that version instead. Put the exact version into `package.json`.

`package.json` scripts become:

```json
{
  "dev": "astro dev",
  "build": "astro build",
  "preview": "astro preview"
}
```

Keep `predev` / `prebuild` (`sync-qnoto-dmg`). Keep `test` and `test:i18n-dist`.

Astro’s dev server port may not be 5173. That is fine. Do not change CI.

- [ ] **Step 7: Run unit tests, then the dist contract**

Run: `npm test`

Expected: PASS, including `src/site/routes.test.js` and `src/astro-config.test.js`.

Run: `npm run test:i18n-dist`

Expected: PASS. If hashed font filenames no longer contain `fonts-sc-` / `fonts-tc-`, fix `asset-urls.js` / Vite naming — do not weaken `assert-i18n-dist.mjs` unless the prefix truly changed, and then update the regex to the new hashed prefix (still first-party `/assets/`).

If `assert-i18n-dist.mjs` looks for `home-*.js` and Astro named the island `home-client-*.js`, change that find to:

```js
const homeJs = readdirSync(assetsDir).find(
  (f) => f.includes('home-client') && f.endsWith('.js'),
)
```

The privacy-string assertion stays.

---

### Task 4: Home is compile-time HTML, not a client remount

**Files:**
- Modify: `src/site/home-client.js` (already island-only after Task 3)
- Modify: `src/site/home-bootstrap.test.js`
- Modify: `src/components/mount.test.js` only if `mountIfNeeded` is now unused by production code
- Modify: `src/nginx-headers.test.js` (home fixture)

**Interfaces:**
- Consumes: `buildHomeHtml(locale)`, `initSite({ backToTopLabel })`
- Produces: dist home HTML contains `成为会员` / `Become a Member` / `成為會員` without a client `mountIfNeeded('#app')` path

- [ ] **Step 1: Replace the homepage bootstrap tests**

`src/site/home-bootstrap.test.js` currently reads `src/index.html` and `pages/home.js`. Replace the file with:

```js
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => readFileSync(resolve(root, p), 'utf8')

describe('homepage Bootstrap loads with the home island', () => {
  it('does not block first paint on bootcdn bootstrap JS', () => {
    expect(read('src/pages/index.astro')).not.toContain('bootstrap.bundle.min.js')
    expect(read('src/pages/[...slug].astro')).not.toContain('bootstrap.bundle.min.js')
  })

  it('imports only the Bootstrap plugins the homepage uses', () => {
    const home = read('src/site/home-client.js')
    expect(home).toMatch(
      /import Collapse from 'bootstrap\/js\/dist\/collapse'\nimport Dropdown from 'bootstrap\/js\/dist\/dropdown'\nimport Modal from 'bootstrap\/js\/dist\/modal'[\s\S]*void \[Collapse, Dropdown, Modal\]/,
    )
    expect(home).not.toMatch(/from ['"]bootstrap['"]/)
  })

  it('does not remount homepage HTML into #app', () => {
    const home = read('src/site/home-client.js')
    expect(home).not.toContain('mountIfNeeded')
    expect(home).not.toMatch(/mount\('#app'/)
    expect(home).not.toContain('buildHomeHtml')
  })
})
```

- [ ] **Step 2: Run the test**

Run: `npx vitest run src/site/home-bootstrap.test.js`

Expected: PASS if Task 3 already removed `mountIfNeeded`. FAIL if `home-client.js` still mounts.

- [ ] **Step 3: Point CSP markup tests at Astro home, not `src/index.html`**

In `src/nginx-headers.test.js` the `pages.home` fixture is `read('src/index.html')`. Change it to `read('src/pages/index.astro')`. The “no inline executable script” assertion on home still holds: the island is a module `src` after build; the `.astro` source has `<script>` with an import, not an inline classic script. Update that assertion to:

```js
expect(read('src/site/home-client.js')).not.toMatch(/<script(?![^>]*src=)[^>]*>/)
expect(read('src/pages/index.astro')).not.toContain('bootstrap.bundle.min.js')
```

and remove `expect(pages.home).not.toMatch(/<script(?![^>]*src=)[^>]*>/)`.

`pages.designSystem` becomes `read('src/pages/design-system.html.astro')`.

- [ ] **Step 4: Run tests**

Run: `npm test && npm run test:i18n-dist`

Expected: PASS. Dist `index.html` still contains `粉丝专享` and `og:url" content="https://waytoai.cn/"`.

---

### Task 5: Delete the Vite emit pipeline

**Files:**
- Create: `vitest.config.js`
- Delete: `vite.config.js`
- Delete: `src/site/emit-plugins.test.js`
- Delete: `src/index.html`, `src/en/index.html`, `src/zh-TW/index.html`, `src/design-system.html`
- Modify: `src/i18n/fonts.test.js` (drop the four static-HTML cases, or point them at Astro sources)
- Modify: `src/styles/product-css.test.js` — keep href helpers; they still back `renderDocument` for unit tests
- Modify: any remaining `vite.config.js` imports

**Interfaces:**
- Consumes: Astro build only
- Produces: `npm run build` does not load `vite.config.js`; Vitest still runs

- [ ] **Step 1: Write a failing test that the emit plugin is gone**

Add to `src/astro-config.test.js`:

```js
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

it('no longer ships a Vite MPA config', () => {
  expect(existsSync(resolve(process.cwd(), 'vite.config.js'))).toBe(false)
})
```

- [ ] **Step 2: Run it**

Run: `npx vitest run src/astro-config.test.js`

Expected: FAIL — `vite.config.js` still exists.

- [ ] **Step 3: Add `vitest.config.js` and delete Vite app config**

```js
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
  },
})
```

Do not set `root: 'src'`. Tests already use `import.meta.url`.

Delete `vite.config.js` and `src/site/emit-plugins.test.js`.

Delete `src/index.html`, `src/en/index.html`, `src/zh-TW/index.html`, `src/design-system.html`.

In `src/i18n/fonts.test.js` replace the “静态 HTML 的字体链接” describe with:

```js
describe('Astro layouts pick fonts through fontAssetName', () => {
  it('matches fontsHref', () => {
    expect(read('../site/asset-urls.js')).toContain("locale === 'zh-TW' ? 'fonts-tc'")
    expect(read('../site/asset-urls.js')).toContain("'fonts-sc'")
  })
})
```

`read` in that file is rooted at `src/`. Adjust the relative path so it opens `src/site/asset-urls.js`. Keep the `fontsHref` / `@fontsource` tests as they are.

- [ ] **Step 4: Run the full contract**

Run: `npm test`

Expected: PASS. No test imports `vite.config.js`.

Run: `npm run test:i18n-dist`

Expected: `i18n dist assertions passed`.

Run: `npx astro dev` and open `/`, `/qnoto`, `/en/qnoto`, `/zh-TW/vole`, `/chronobee/privacy`, `/design-system.html`, `/vole-macos`. Expected: same chrome and copy as before; `/vole-macos` meta-refresh to `/vole`.

---

## Out of scope

- Rewriting product `<body>` strings into `.astro` components (do that in a later plan, one product at a time).
- Next.js / a logged-in member area.
- Changing nginx, CSP, or slash rules.
- `@astrojs/sitemap`, View Transitions, React islands.

---

## Self-review

**1. Spec coverage**
- Astro static, not Next → Tasks 3–5
- URLs / `localePath` / no Astro i18n helpers → Task 3 `routes.js` + config test
- Keep catalogs, SEO, product scripts → Task 2 split, bodies unchanged
- Home not client-filled into `#app` → Task 4
- `/assets/` hashing, nginx untouched → `build.assets: 'assets'` + `?url`
- `assert-i18n-dist` / sitemap xhtml / no lastmod → Task 3 sitemap endpoint
- design-system not indexed, `.html` URL → `design-system.html.astro`
- Qnoto ≠ Chrono Bee CSS → ProductLayout `cssNames`

**2. Placeholder scan:** none.

**3. Type consistency:** `renderXBody` → `{ bodyClass, html }`; `astroStaticPaths` → `{ params.slug, props.pageId, props.locale }`; `matchPage` → `{ page, locale } | null`; `assetUrl(name)` → string.
