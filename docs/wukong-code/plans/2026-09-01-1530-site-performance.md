# Site Performance Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cut unused Bootstrap, stop hitting a font CDN on first paint, and stop Qnoto from paying for Chrono Bee–only CSS — without visual regressions.

**Architecture:** Keep Bootstrap, but compile only the SCSS modules and JS plugins the home/design-system pages actually use. Replace `fontLinksHtml` with locale-split self-hosted `@font-face` CSS (latin + SC or TC) that Vite hashes like product stylesheets. Extract shared `.cb-*` chrome from `chronobee-landing.css` into `product-chrome.css` so Qnoto no longer links Chrono Bee’s day-tape/carousel rules.

**Tech Stack:** Vite 6, Sass (Bootstrap official modules), `@fontsource/*`, existing `product-css.js` rewrite, Vitest.

**Baseline (2026-09-01, `b276820`, `vite build`):**

| Asset | raw | gzip |
| --- | --- | --- |
| `social-*.css` (Bootstrap + home styles) | 275.62 kB | 38.43 kB |
| `social-*.js` (full Bootstrap JS) | 125.42 kB | 39.71 kB |
| `chronobee-landing-*.css` | 11.68 kB | 2.40 kB |
| `qnoto-landing-*.css` | 7.70 kB | 2.10 kB |
| Google Fonts CSS2 URL | every public HTML | render-blocking third party |

Qnoto currently also downloads all of `chronobee-landing-*.css`.

## Global Constraints

- Absolute URLs always use `https://waytoai.cn`.
- Image Inspirer stays at `/image-inspirer/` and stays indexable.
- Locked zh-CN home title/description (no 全网最强). Products: Qnoto, Chrono Bee, Vole, Wukong Code, 灵感绘.
- CJK: no half-width space between CJK and Latin in Chinese meta.
- Do not index design-system.
- Do not reintroduce `gzip on` in the nginx vhost.
- Leave `feat/chronobee-privacy-support` alone.
- Do not 301 `/image-inspirer` home.
- Visual look of home, Chrono Bee, Qnoto, Vole, Wukong Code, Image Inspirer, and design-system must hold.
- No language-guidance pack is installed for JavaScript; follow existing repo tests and builders.

---

### Task 1: Lock the three performance contracts (failing tests)

**Files:**
- Modify: `src/i18n/fonts.test.js`
- Modify: `src/vendor/vendor-css.test.js`
- Modify: `src/pages/home-bootstrap.test.js`
- Modify: `src/styles/product-css.test.js`
- Modify: `src/pages/qnoto/build-landing.test.js`
- Modify: `src/pages/chronobee/build-landing.test.js`
- Modify: `src/pages/emit-plugins.test.js`
- Modify: `scripts/assert-i18n-dist.mjs`

**Interfaces:**
- Consumes: current `fontLinksHtml`, `vendor.css`, `productCssLinks`, builders
- Produces: tests that fail until Google Fonts, full Bootstrap, and Qnoto→Chrono Bee CSS coupling are gone

- [ ] **Step 1: Rewrite font tests to forbid a font CDN**

Replace the Google URL / preconnect assertions in `src/i18n/fonts.test.js` with:

```js
const FONT_CDN = /fonts\.googleapis\.com|fonts\.gstatic\.com/

describe('fontsHref 按 locale 分流 CJK 字形', () => {
  it('简体与 en 用 SC 字族，不走字体 CDN', () => {
    for (const locale of ['zh-CN', 'en']) {
      const href = fontsHref(locale)
      expect(href, locale).toMatch(/fonts-sc\.css$/)
      expect(href, locale).not.toMatch(FONT_CDN)
    }
  })

  it('繁体用 TC 字族，不加载 SC，不走字体 CDN', () => {
    const href = fontsHref('zh-TW')
    expect(href).toMatch(/fonts-tc\.css$/)
    expect(href).not.toMatch(/fonts-sc\.css/)
    expect(href).not.toMatch(FONT_CDN)
  })

  it('fontLinksHtml 只链本站 stylesheet，不含 preconnect 到 Google', () => {
    const html = fontLinksHtml('zh-CN')
    expect(html).toContain(fontsHref('zh-CN'))
    expect(html).not.toMatch(FONT_CDN)
    expect(html).not.toContain('preconnect')
  })
})

describe('静态 HTML 的字体链接与 fontsHref 一致', () => {
  const pages = [
    ['index.html', 'zh-CN'],
    ['en/index.html', 'en'],
    ['zh-TW/index.html', 'zh-TW'],
    ['design-system.html', 'zh-CN'],
  ]

  for (const [page, locale] of pages) {
    it(`${page} → ${locale}`, () => {
      const html = read(page)
      expect(html).toContain(fontsHref(locale))
      expect(html).not.toMatch(FONT_CDN)
    })
  }
})
```

Keep the Playfair-absent checks.

- [ ] **Step 2: Rewrite vendor / home Bootstrap tests**

In `src/vendor/vendor-css.test.js`, change the Bootstrap import lock:

```js
  it('imports a slim Bootstrap entry, not the full min bundle', () => {
    expect(css).toContain("@import './bootstrap-used.scss'")
    expect(css).not.toContain('bootstrap.min.css')
    expect(css).not.toContain('bootstrap/dist/css/bootstrap')
  })
```

In `src/pages/home-bootstrap.test.js`:

```js
  it('imports only the Bootstrap plugins the homepage uses', () => {
    expect(read('pages/home.js')).toMatch(/import\s*\{[^}]*Collapse[^}]*\}\s*from\s*['"]bootstrap['"]/)
    expect(read('pages/home.js')).toMatch(/Dropdown/)
    expect(read('pages/home.js')).toMatch(/Modal/)
    expect(read('pages/home.js')).not.toMatch(/import ['"]bootstrap['"]/)
  })
```

Same named-import lock for `src/vendor/bootstrap-bundle.js` in `vendor-css.test.js`.

- [ ] **Step 3: Lock Qnoto off Chrono Bee–only CSS**

In `src/pages/qnoto/build-landing.test.js` add:

```js
  it('does not pay for Chrono Bee–only stylesheet', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('/styles/product/product-base.css')
    expect(html).toContain('/styles/product/product-chrome.css')
    expect(html).toContain('/styles/product/qnoto-landing.css')
    expect(html).not.toContain('chronobee-landing.css')
  })
```

In `src/pages/chronobee/build-landing.test.js` add:

```js
  it('loads shared chrome plus Chrono Bee–only rules, not Qnoto', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect(html).toContain('/styles/product/product-chrome.css')
    expect(html).toContain('/styles/product/chronobee-landing.css')
    expect(html).not.toContain('qnoto-landing.css')
  })
```

In `src/styles/product-css.test.js`, change the order example to `['product-base', 'product-chrome', 'qnoto-landing']` and add `product-chrome` to `PRODUCT_CSS_NAMES` expectations (the names test already walks the array).

In `scripts/assert-i18n-dist.mjs`, after the existing HTML checks, add a dist-wide ban:

```js
const FONT_CDN = /fonts\.googleapis\.com|fonts\.gstatic\.com/
for (const file of requiredPageFiles) {
  const html = readFileSync(resolve(dist, file), 'utf8')
  if (FONT_CDN.test(html)) {
    failures.push(`${file} still links a font CDN`)
  }
}
const qnoto = readFileSync(resolve(dist, 'qnoto/index.html'), 'utf8')
if (/chronobee-landing-[^"]+\.css/.test(qnoto)) {
  failures.push('qnoto/index.html still loads chronobee-landing CSS')
}
```

- [ ] **Step 4: Run tests to verify they fail**

Run: `npx vitest run src/i18n/fonts.test.js src/vendor/vendor-css.test.js src/pages/home-bootstrap.test.js src/pages/qnoto/build-landing.test.js src/pages/chronobee/build-landing.test.js src/styles/product-css.test.js`

Expected: FAIL — `fonts-sc.css` missing; `bootstrap.min.css` still imported; Qnoto still links `chronobee-landing.css`.

---

### Task 2: Slim Bootstrap CSS and JS

**Files:**
- Create: `src/vendor/bootstrap-used.scss`
- Modify: `src/vendor/vendor.css`
- Modify: `src/vendor/bootstrap-bundle.js`
- Modify: `src/pages/home.js`
- Modify: `package.json` / lockfile (`sass` as a Vite preprocessor)

**Interfaces:**
- Consumes: Bootstrap 5.3 SCSS modules; `Collapse`, `Dropdown`, `Modal`
- Produces: home/design-system CSS without carousel/accordion/offcanvas/forms/tooltip; JS without unused plugins

- [ ] **Step 1: Add `sass` so Vite can compile the slim entry**

```bash
npm install -D sass
```

- [ ] **Step 2: Write `src/vendor/bootstrap-used.scss`**

Only the modules the markup uses (navbar collapse, product dropdown, WeChat modal, grid, button classes the design system restyles):

```scss
@import 'bootstrap/scss/functions';
@import 'bootstrap/scss/variables';
@import 'bootstrap/scss/variables-dark';
@import 'bootstrap/scss/maps';
@import 'bootstrap/scss/mixins';
@import 'bootstrap/scss/root';
@import 'bootstrap/scss/reboot';
@import 'bootstrap/scss/containers';
@import 'bootstrap/scss/grid';
@import 'bootstrap/scss/transitions';
@import 'bootstrap/scss/nav';
@import 'bootstrap/scss/navbar';
@import 'bootstrap/scss/dropdown';
@import 'bootstrap/scss/modal';
@import 'bootstrap/scss/close';
@import 'bootstrap/scss/buttons';
@import 'bootstrap/scss/helpers/colored-links';
@import 'bootstrap/scss/utilities';
@import 'bootstrap/scss/utilities/api';
```

Do **not** import forms, tables, accordion, carousel, offcanvas, tooltip, popover, card, badge, alert, pagination, list-group, or type.

- [ ] **Step 3: Point vendor.css and JS entries at the slim surface**

`src/vendor/vendor.css`:

```css
@import './bootstrap-used.scss';
```

`src/pages/home.js` and `src/vendor/bootstrap-bundle.js`:

```js
import { Collapse, Dropdown, Modal } from 'bootstrap'
```

Keep `src/script.js` importing `{ Collapse }` only — it already does.

- [ ] **Step 4: Re-run the Bootstrap tests**

Run: `npx vitest run src/vendor/vendor-css.test.js src/pages/home-bootstrap.test.js src/script.test.js src/components/mount.test.js src/components/layout.test.js`

Expected: PASS. Navbar dropdown, collapse, and WeChat modal still have `data-bs-*` hooks and the JS plugins that bind them.

---

### Task 3: Self-host fonts

**Files:**
- Create: `src/styles/fonts/fonts-latin.css`
- Create: `src/styles/fonts/fonts-sc.css`
- Create: `src/styles/fonts/fonts-tc.css`
- Modify: `src/i18n/fonts.js`
- Modify: `src/index.html`, `src/en/index.html`, `src/zh-TW/index.html`, `src/design-system.html`
- Modify: `src/styles/product-css.js` (or a sibling `font-css.js`) and `vite.config.js` so font CSS is hashed like product CSS
- Modify: `package.json` — `@fontsource/inter`, `@fontsource/jetbrains-mono`, `@fontsource/source-serif-4`, `@fontsource/noto-sans-sc`, `@fontsource/noto-serif-sc`, `@fontsource/noto-sans-tc`, `@fontsource/noto-serif-tc`
- Modify: `docs/npm-registry.md` (Google Fonts row)

**Interfaces:**
- Consumes: locale (`zh-CN` / `en` → SC, `zh-TW` → TC)
- Produces: `fontsHref(locale)` → `/styles/fonts/fonts-sc.css` or `fonts-tc.css`; `fontLinksHtml` → a single local `<link rel="stylesheet">`; Vite emits hashed `/assets/fonts-*.css` plus woff2

- [ ] **Step 1: Install only the families and weights the site already asks Google for**

```bash
npm install @fontsource/inter @fontsource/jetbrains-mono @fontsource/source-serif-4 @fontsource/noto-sans-sc @fontsource/noto-serif-sc @fontsource/noto-sans-tc @fontsource/noto-serif-tc
```

Weights: Inter 400/500/600/700; JetBrains Mono 400/500; Source Serif 4 400/500/600 + italic 400; Noto Sans SC/TC 400/500/700; Noto Serif SC/TC 400/600.

Use each package’s unicode-range CSS (CJK `chinese-simplified-*` / `chinese-traditional-*` files, not the kitchen-sink `index.css`) so unused scripts stay off the wire.

- [ ] **Step 2: Write the three stylesheets**

`src/styles/fonts/fonts-latin.css` imports Inter / JetBrains Mono / Source Serif 4 at those weights with `font-display: swap` (fontsource default).

`src/styles/fonts/fonts-sc.css`:

```css
@import './fonts-latin.css';
@import '@fontsource/noto-sans-sc/chinese-simplified-400.css';
@import '@fontsource/noto-sans-sc/chinese-simplified-500.css';
@import '@fontsource/noto-sans-sc/chinese-simplified-700.css';
@import '@fontsource/noto-serif-sc/chinese-simplified-400.css';
@import '@fontsource/noto-serif-sc/chinese-simplified-600.css';
```

`fonts-tc.css` is the same with `noto-*-tc` / `chinese-traditional-*`.

- [ ] **Step 3: Point `fonts.js` and HTML shells at the local files**

```js
export function fontsHref(locale) {
  return locale === 'zh-TW' ? '/styles/fonts/fonts-tc.css' : '/styles/fonts/fonts-sc.css'
}

export function fontLinksHtml(locale) {
  return `<link href="${fontsHref(locale)}" rel="stylesheet">`
}
```

Replace the Google `<link>` blocks in the four static HTML files with `href` matching `fontsHref` for that page’s locale (relative path from the HTML file so Vite picks it up on home/design-system entries).

- [ ] **Step 4: Hash font CSS the same way as product CSS**

Add `fonts-sc` and `fonts-tc` to the Vite CSS input map (path `src/styles/fonts/${name}.css`). Extend `rewriteProductCssHrefs` (or a twin `rewriteFontCssHrefs`) so emitted product HTML swaps `/styles/fonts/fonts-sc.css` → `/assets/fonts-sc-*.css`. Home/design-system HTML is rewritten by Vite’s own CSS pipeline because those files are rollup inputs.

- [ ] **Step 5: Re-run font tests**

Run: `npx vitest run src/i18n/fonts.test.js src/styles/cjk-hygiene.test.js src/styles/product-tokens.test.js`

Expected: PASS. No `fonts.googleapis.com` in source HTML or `fontLinksHtml`.

---

### Task 4: Decouple Qnoto / Chrono Bee CSS

**Files:**
- Create: `src/styles/product/product-chrome.css`
- Modify: `src/styles/product/chronobee-landing.css` (remove moved rules)
- Modify: `src/styles/product-css.js` — add `'product-chrome'`
- Modify: `src/pages/qnoto/build-landing.js` — `productCssLinks(['product-base', 'product-chrome', 'qnoto-landing'])`
- Modify: `src/pages/chronobee/build-landing.js` — `productCssLinks(['product-base', 'product-chrome', 'chronobee-landing'])`
- Modify: `src/pages/qnoto/chrome.js` comment
- Modify: `src/styles/product-tokens.test.js` — include `product-chrome.css` in the flat-paper file list

**Interfaces:**
- Consumes: shared `.cb-shell` / `.cb-btn` / `.cb-section` / `.cb-faq` / `.cb-close` rules
- Produces: Chrono Bee–only `.cb-daytape`, `.cb-hero-shots`, `.cb-pro` stay in `chronobee-landing.css`; Qnoto never links that file

- [ ] **Step 1: Confirm the failing Qnoto/Chrono Bee tests from Task 1 still fail for the right reason**

Run: `npx vitest run src/pages/qnoto/build-landing.test.js src/pages/chronobee/build-landing.test.js src/styles/product-css.test.js`

Expected: FAIL on missing `product-chrome` / leftover `chronobee-landing` link.

- [ ] **Step 2: Move shared chrome, leave Chrono Bee–only rules**

Move into `product-chrome.css` (keep cascade comments):

- `body.cb-landing`, `.cb-shell`, `.doc-topbar-inner.cb-shell`, `.doc-brand`, `.doc-product`
- `.cb-hero`, `.cb-hero-copy`, `.cb-hero-brand-row`, `.cb-hero-logo`, `.cb-hero-brand`, `.text-gradient`
- `.cb-actions`, `.cb-btn`, `.cb-btn-primary`, `.cb-btn-ghost`
- `.cb-section`, `.cb-kicker`, `.cb-lede`, `.cb-card-grid*`
- `.cb-faq`, `.cb-close`, `.cb-close-tape`, `.cb-page-footer`
- Shared `cb-rise` animation and the shared responsive block (card grids, actions, FAQ size)

Keep in `chronobee-landing.css`:

- `.cb-hero-shots`, `.cb-hero-track`, `.cb-hero-dots` (carousel)
- `.cb-daytape`, `.cb-seg*`
- `.cb-pro`, `.cb-lead-strong`
- Day-tape / carousel-only animations

Do not extract a shared carousel module.

- [ ] **Step 3: Wire the new stylesheet name and builders**

```js
export const PRODUCT_CSS_NAMES = [
  'product-base',
  'product-chrome',
  'chronobee-landing',
  'qnoto-landing',
  'vole-landing',
  'wukong-code-landing',
  'image-inspirer-landing',
]
```

- [ ] **Step 4: Re-run product CSS and landing tests**

Run: `npx vitest run src/styles/product-css.test.js src/styles/product-tokens.test.js src/pages/qnoto/build-landing.test.js src/pages/chronobee/build-landing.test.js src/pages/emit-plugins.test.js`

Expected: PASS.

---

### Task 5: Full verification and PR

**Files:** none beyond fixes found by verification

- [ ] **Step 1: Full local suite**

```bash
npx vitest run
npm run test:i18n-dist
```

Claim pass only from the printed counts. Record after sizes from the `vite build` inside `test:i18n-dist`.

- [ ] **Step 2: Visual check**

Browser: home, Chrono Bee, Qnoto, Vole, Wukong Code, Image Inspirer, design-system. Exercise navbar dropdown + WeChat modal on home. Compare layout, type, and product chrome — not a single screenshot.

- [ ] **Step 3: Open PR, do not merge**

Push `feat/site-performance` and open a PR against `main` with before/after numbers. Do not merge.

## Self-review

- Bootstrap slim, font self-host, Qnoto/Chrono Bee CSS split each have a task and a failing-test first step.
- Safe subset if Sass unused-CSS purge looks risky: official module imports, not PurgeCSS.
- CJK stays SC/TC split; no Google Fonts URL on the critical path.
- Out of scope left out: carousel rewrite, hero SVG, OG copy, smoke:deploy headers, SSH_KNOWN_HOSTS, live nginx.
