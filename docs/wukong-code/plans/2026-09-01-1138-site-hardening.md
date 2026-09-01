# Site Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put the live Image Inspirer landing back in the repo, finish the approved SEO hardening (FAQ JSON-LD + sitemap xhtml + locked meta), apply homepage/README copy, and add gzip plus security headers to the versioned nginx vhost.

**Architecture:** Restore `/image-inspirer/` as a registry `builder` page using the live markup, `ii-*` CSS, and catalogs. Keep `renderSeoHead` as the only head builder. Add `buildFaqPageLd` and xhtml alternates without bringing back `lastmod`. Home catalogs and README name every shipped product.

**Tech Stack:** Vite static site, Vitest, existing `src/seo/*`, `src/pages/registry.js`, `deploy/nginx/waytoai-pro.conf`.

**Spec:** Approved 2026-09-01 approach + `docs/wukong-code/specs/2026-08-20-1156-site-seo-hardening-design.md`. Image Inspirer copy is taken from the live pages on waytoai.cn, not invented.

## Global Constraints

- Absolute URLs always use `https://waytoai.cn`.
- Do not invent `offers`, `aggregateRating`, or SearchAction.
- Do not index `design-system`.
- Do not commit Search Console placeholder meta tags.
- Chinese meta must not contain a half-width space between CJK and Latin.
- Do not emit sitemap `lastmod` (CI shallow checkout still makes it a lie).
- Do not 301 `/image-inspirer` away; restore the page.
- Nginx apply to the live box is out of band (`docs/deploy.md` §1.1). This plan only changes the repo file.
- Do not slim Bootstrap, self-host fonts, or decouple Qnoto in this pass.
- No language-guidance pack is installed for JavaScript; follow existing repo tests and builders.
- Do not commit unless the human asks.

---

### Task 1: FAQ JSON-LD and sitemap xhtml

**Files:**
- Modify: `src/seo/json-ld.js`
- Modify: `src/seo/json-ld.test.js`
- Modify: `src/seo/head.test.js`
- Modify: `src/seo/sitemap.js`
- Modify: `src/seo/sitemap.test.js`

**Interfaces:**
- Consumes: `LOCALES`, `DEFAULT_LOCALE`, `htmlLang`, `absoluteUrl`, `listIndexableEntries`
- Produces: `buildFaqPageLd(items)` → FAQPage; `toSitemapXml()` includes `xmlns:xhtml` and four `xhtml:link` rows per URL; still no `lastmod`

- [x] **Step 1: Write the failing tests**

In `src/seo/json-ld.test.js` import `buildFaqPageLd` and add:

```js
  it('buildFaqPageLd maps q/a and rejects empty lists', () => {
    const data = buildFaqPageLd([
      { q: '适合谁？', a: '想知道一天去哪了的人' },
    ])
    expect(data['@type']).toBe('FAQPage')
    expect(data.mainEntity).toEqual([
      {
        '@type': 'Question',
        name: '适合谁？',
        acceptedAnswer: { '@type': 'Answer', text: '想知道一天去哪了的人' },
      },
    ])
    expect(data.aggregateRating).toBeUndefined()
    expect(data.offers).toBeUndefined()
    expect(() => buildFaqPageLd([])).toThrow(/non-empty/)
  })
```

In `src/seo/head.test.js`, extend `uses summary_large_image when ogImage set`:

```js
    expect(html).toContain('property="og:image:width" content="1200"')
    expect(html).toContain('property="og:image:height" content="630"')
```

In `src/seo/sitemap.test.js`, keep `emits no lastmod at all`. Replace `serializes loc and nothing else` with:

```js
  it('serializes loc and xhtml hreflang', () => {
    const xml = toSitemapXml()
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"')
    expect(xml).toContain('<loc>https://waytoai.cn/</loc>')
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="zh-CN" href="https://waytoai.cn/" />'
    )
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="zh-TW" href="https://waytoai.cn/zh-TW" />'
    )
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="en" href="https://waytoai.cn/en" />'
    )
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="x-default" href="https://waytoai.cn/" />'
    )
    expect(xml).not.toContain('changefreq')
    expect(xml).not.toContain('priority')
    expect(xml).not.toContain('lastmod')
  })
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/seo/json-ld.test.js src/seo/head.test.js src/seo/sitemap.test.js`

Expected: FAIL — `buildFaqPageLd` is not exported; sitemap missing `xmlns:xhtml`. Head width/height may already pass.

- [ ] **Step 3: Implement the helpers**

`src/seo/json-ld.js` — add `buildFaqPageLd` as in the 2026-08-20 plan.

`src/seo/sitemap.js` — add `xhtmlLinks(path)` and emit them under each `<loc>`. Do not add `lastmod`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/seo/json-ld.test.js src/seo/head.test.js src/seo/sitemap.test.js`

Expected: PASS

---

### Task 2: Restore Image Inspirer

**Files:**
- Create: `src/i18n/{zh-CN,zh-TW,en}/image-inspirer-landing.js`
- Create: `src/i18n/get-image-inspirer-messages.js`
- Create: `src/pages/image-inspirer/{chrome,build-landing,build-landing.test}.js`
- Create: `src/styles/product/image-inspirer-landing.css`
- Create: `public/og/image-inspirer.png` (copy from live)
- Modify: `src/pages/registry.js`, `src/pages/registry.test.js`
- Modify: `src/styles/product-css.js`
- Modify: `src/seo/og-image.js`, `src/seo/og-image.test.js`
- Modify: `scripts/assert-i18n-dist.mjs`, `scripts/smoke-deploy.mjs`
- Modify: `src/seo/sitemap.test.js` (24 URLs after this page exists)

**Interfaces:**
- Consumes: live HTML at `/image-inspirer` (zh-CN / zh-TW / en)
- Produces: `buildImageInspirerLanding(locale)` → full HTML; registry id `image-inspirer-landing`, path `/image-inspirer/`, `indexable: true`

- [ ] **Step 1: Write the failing registry and builder tests**

Add `['/image-inspirer/', true]` to `EXPECTED_INVENTORY` in `src/pages/registry.test.js`.

Create `src/pages/image-inspirer/build-landing.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { buildImageInspirerLanding } from './build-landing.js'

describe('image-inspirer landing', () => {
  it('zh-CN keeps the live title and install command', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('灵感绘｜1538个图片提示词案例')
    expect(html).toContain('npx skills add wukongnotnull/image-inspirer')
    expect(html).toContain('FAQPage')
    expect(html).toContain('og:url" content="https://waytoai.cn/image-inspirer"')
  })

  it('prefixes locale paths', () => {
    const html = buildImageInspirerLanding('en')
    expect(html).toContain('See it. Learn it. Adapt it.')
    expect(html).toContain('href="/en"')
    expect(html).toContain('og:url" content="https://waytoai.cn/en/image-inspirer"')
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/pages/registry.test.js src/pages/image-inspirer/build-landing.test.js`

Expected: FAIL — inventory mismatch; module not found.

- [ ] **Step 3: Implement catalogs, chrome, builder, CSS, OG image, registry**

Port the live page 1:1. FAQ JSON-LD via `buildFaqPageLd(t.faq.items)`. CSS from live `image-inspirer-landing-*.css`. OG PNG from `https://waytoai.cn/og/image-inspirer.png`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/pages/registry.test.js src/pages/image-inspirer/build-landing.test.js src/i18n/locale-parity.test.js src/seo/og-image.test.js src/styles/product-css.test.js`

Expected: PASS after sitemap count and OG key updates.

---

### Task 3: Wire FAQ JSON-LD and locked meta

**Files:**
- Modify: `src/pages/{chronobee,qnoto,vole,image-inspirer}/build-landing.js`
- Modify: corresponding landing catalogs' `meta` to the 2026-08-20 locked copy
- Modify: `src/i18n/{zh-CN,zh-TW,en}/home.js` meta/hero/product blurbs
- Modify: `src/i18n/home-meta.test.js`
- Modify: landing tests that lock old meta strings
- Modify: `scripts/assert-i18n-dist.mjs` include strings if they change

**Interfaces:**
- Produces: Chrono Bee / Qnoto / Vole / Image Inspirer landings emit `[SoftwareApplication, FAQPage]`. Home meta names all products. No 「全网最强 / 最牛」.

- [ ] **Step 1: Extend home-meta and landing tests so they fail**

`home-meta.test.js` must reject 全网最强/最牛 in title, subtitle, and product descriptions; expect the locked home title/description (plus 灵感绘).

- [ ] **Step 2: Run to verify fail**

Run: `npx vitest run src/i18n/home-meta.test.js`

- [ ] **Step 3: Update catalogs and builders**

Home zh-CN:

```js
title: 'AI之道｜悟空非空也粉丝专享的AI学习与产品',
description:
  '悟空非空也出品：AI学习与会员服务，以及Qnoto、Chrono Bee、Vole、Wukong Code与灵感绘',
```

Hero subtitle: `粉丝专享的AI学习与产品站` (no 全网最强).

Knowledge card: drop 全网最牛; add `href` to the existing Feishu wiki.

- [ ] **Step 4: Run tests**

Run: `npx vitest run src/i18n/home-meta.test.js src/pages/build-home.test.js src/pages/chronobee/build-landing.test.js src/pages/qnoto/build-landing.test.js src/pages/vole/build-landing.test.js`

Expected: PASS

---

### Task 4: Homepage links, README, nginx

**Files:**
- Modify: `src/components/product-card.js`, `src/components/cards.test.js`
- Modify: `src/pages/build-home.js`
- Modify: `README.md`
- Modify: `deploy/nginx/waytoai-pro.conf`
- Modify: `docs/deploy.md` (note gzip/headers; keep §1.1 as the apply step)

**Interfaces:**
- `renderProductCard` accepts optional `href`
- nginx `location /` and `location /assets/` both set `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Content-Security-Policy: frame-ancestors 'self'`
- http block: `gzip on` for text/css, JS, JSON, SVG, XML

- [ ] **Step 1: Failing product-card test for href**

```js
  it('turns the title into a link when href is set', () => {
    const html = renderProductCard({
      icon: 'book',
      title: '知识库',
      description: '说明',
      href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
    })
    expect(html).toContain('href="https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf"')
    expect(html).toContain('知识库')
  })
```

- [ ] **Step 2: Run to verify fail**

- [ ] **Step 3: Implement card href, home wiring, README, nginx**

- [ ] **Step 4: Run `npx vitest run` then `npm run test:i18n-dist`**

Expected: all tests pass; dist contains `/image-inspirer/index.html` and sitemap xhtml.

---

## Self-review

- Image Inspirer restore, SEO helpers, locked copy, homepage/README, nginx repo file each have a task.
- No `lastmod` revival. No fake Search Console tags. No live-server apply claimed as done.
- `buildFaqPageLd` name is stable across tasks.
