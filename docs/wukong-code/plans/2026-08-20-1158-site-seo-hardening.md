# Site SEO Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give every indexable page a 1200×630 share image, emit FAQ JSON-LD where FAQs already exist, add xhtml hreflang to the sitemap, and ship the locked title/description copy.

**Architecture:** Keep `src/seo/renderSeoHead` as the only head builder. Add `buildFaqPageLd` and `OG_IMAGES` next to the existing helpers. Landings pass `ogImage` plus `[SoftwareApplication, FAQPage]` where the catalog already has `{q, a}` items. Vite already copies `public/og/` into `dist/og/` and writes `sitemap.xml` from `toSitemapXml()`.

**Tech Stack:** Vite static site, Vitest, existing `src/seo/*`, i18n catalogs under `src/i18n/{zh-CN,zh-TW,en}/`.

**Spec:** `docs/wukong-code/specs/2026-08-20-1156-site-seo-hardening-design.md`

## Global Constraints

- Absolute URLs always use `https://waytoai.cn`.
- Do not invent `offers`, `aggregateRating`, or SearchAction.
- Do not index `design-system`.
- Do not commit Search Console placeholder meta tags.
- Chinese meta must not contain a half-width space between CJK and Latin (`macOS清理CLI`, not `macOS清理 CLI`).
- Homepage Chinese catalogs stay without `。`; product-page body copy is out of scope.
- Twitter tags stay `name="twitter:*"`. No `changefreq` / `priority` in the sitemap.
- Commit messages: one or two sentences on why, sentence case, no `feat:` prefix (match `git log`).

## File structure

| File | Responsibility |
|------|----------------|
| `src/seo/site.js` | Add `OG_IMAGES` absolute URLs |
| `src/seo/json-ld.js` | Add `buildFaqPageLd(items)` |
| `src/seo/head.js` | When `ogImage` set, also emit width 1200 and height 630 |
| `src/seo/sitemap.js` | xhtml alternate links per URL |
| `src/seo/home-seo.js` | Pass `OG_IMAGES.home` |
| `src/pages/*/build-*.js` | Pass `ogImage` and FAQ JSON-LD |
| `src/i18n/{zh-CN,zh-TW,en}/*.js` | Locked `meta.title` / `meta.description` |
| `public/og/{home,chronobee,qnoto,wukong-code}.png` | New share cards; keep `vole.png` |
| Tests + `scripts/assert-i18n-dist.mjs` | Lock behavior and dist |

---

### Task 1: FAQ JSON-LD, OG dimensions, sitemap xhtml

**Files:**
- Modify: `src/seo/site.js`
- Modify: `src/seo/json-ld.js`
- Modify: `src/seo/json-ld.test.js`
- Modify: `src/seo/head.js`
- Modify: `src/seo/head.test.js`
- Modify: `src/seo/sitemap.js`
- Modify: `src/seo/sitemap.test.js`

**Interfaces:**
- Consumes: `SITE_ORIGIN`, `LOCALES`, `DEFAULT_LOCALE`, `htmlLang`, `absoluteUrl`, existing `renderJsonLdScript(array | object)`
- Produces: `OG_IMAGES` (`{ home, chronobee, qnoto, vole, wukongCode }` strings); `buildFaqPageLd(items: {q: string, a: string}[])` returns FAQPage object and throws if `items` is missing or empty; `toSitemapXml` includes `xmlns:xhtml` and four `xhtml:link` rows per `<url>`

- [ ] **Step 1: Write the failing tests**

Append to `src/seo/json-ld.test.js` imports: `buildFaqPageLd`.

Add:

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

In `src/seo/head.test.js`, extend the existing `uses summary_large_image when ogImage set` test:

```js
    expect(html).toContain('property="og:image:width" content="1200"')
    expect(html).toContain('property="og:image:height" content="630"')
```

In `src/seo/sitemap.test.js`, rename/replace `serializes loc and lastmod only` with:

```js
  it('serializes loc, lastmod, and xhtml hreflang', () => {
    const xml = toSitemapXml({ buildDate: new Date('2026-08-07T12:00:00Z') })
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"')
    expect(xml).toContain('<loc>https://waytoai.cn/</loc>')
    expect(xml).toContain('<lastmod>2026-08-07</lastmod>')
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
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="x-default" href="https://waytoai.cn/chronobee" />'
    )
    expect(xml).not.toContain('changefreq')
    expect(xml).not.toContain('priority')
  })
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/seo/json-ld.test.js src/seo/head.test.js src/seo/sitemap.test.js`

Expected: FAIL — `buildFaqPageLd` is not exported; head missing width/height; sitemap missing `xmlns:xhtml`.

- [ ] **Step 3: Implement the helpers**

`src/seo/site.js` — add after `SITE_NAME`:

```js
export const OG_IMAGES = {
  home: `${SITE_ORIGIN}/og/home.png`,
  chronobee: `${SITE_ORIGIN}/og/chronobee.png`,
  qnoto: `${SITE_ORIGIN}/og/qnoto.png`,
  vole: `${SITE_ORIGIN}/og/vole.png`,
  wukongCode: `${SITE_ORIGIN}/og/wukong-code.png`,
}
```

`src/seo/json-ld.js` — add:

```js
export function buildFaqPageLd(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('buildFaqPageLd requires a non-empty items array')
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}
```

`src/seo/head.js` — replace `imageBlock` with:

```js
  const imageBlock = ogImage
    ? `<meta property="og:image" content="${escapeAttr(ogImage)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:image" content="${escapeAttr(ogImage)}">`
    : ''
```

`src/seo/sitemap.js` — import `DEFAULT_LOCALE, LOCALES, htmlLang` from `../i18n/locales.js` (keep `absoluteUrl`). Replace `toSitemapXml`:

```js
function xhtmlLinks(path) {
  const rows = LOCALES.map(
    (locale) =>
      `    <xhtml:link rel="alternate" hreflang="${htmlLang(locale)}" href="${absoluteUrl(locale, path)}" />`
  )
  rows.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(DEFAULT_LOCALE, path)}" />`
  )
  return rows.join('\n')
}

export function toSitemapXml({ buildDate = new Date() } = {}) {
  const day = buildDate.toISOString().slice(0, 10)
  const body = listIndexableEntries()
    .map(
      (e) =>
        `  <url>\n    <loc>${e.url}</loc>\n    <lastmod>${day}</lastmod>\n${xhtmlLinks(e.path)}\n  </url>`
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/seo/json-ld.test.js src/seo/head.test.js src/seo/sitemap.test.js`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/seo/site.js src/seo/json-ld.js src/seo/json-ld.test.js src/seo/head.js src/seo/head.test.js src/seo/sitemap.js src/seo/sitemap.test.js
git commit -m "$(cat <<'EOF'
Add FAQ JSON-LD, OG image size tags, and sitemap hreflang.

EOF
)"
```

---

### Task 2: Locked meta copy

**Files:**
- Modify: `src/i18n/zh-CN/home.js` `meta`
- Modify: `src/i18n/zh-TW/home.js` `meta`
- Modify: `src/i18n/en/home.js` `meta`
- Modify: `src/i18n/zh-CN/qnoto-landing.js` `meta.description` (title already matches)
- Modify: `src/i18n/zh-TW/qnoto-landing.js` `meta.description`
- Modify: `src/i18n/en/qnoto-landing.js` `meta`
- Modify: `src/i18n/zh-CN/vole-landing.js` `meta`
- Modify: `src/i18n/zh-TW/vole-landing.js` `meta`
- Modify: `src/i18n/en/vole-landing.js` `meta.description` (title already matches)
- Modify: `src/i18n/zh-CN/wukong-code-landing.js` `meta.description` (title already matches)
- Modify: `src/i18n/zh-TW/wukong-code-landing.js` `meta.description`
- Modify: `src/i18n/en/wukong-code-landing.js` `meta.description`
- Modify: `src/i18n/zh-CN/chronobee-privacy.js` `meta`
- Modify: `src/i18n/zh-TW/chronobee-privacy.js` `meta`
- Modify: `src/i18n/en/chronobee-privacy.js` `meta.description` (drop trailing period)
- Modify: `src/i18n/zh-CN/chronobee-support.js` `meta`
- Modify: `src/i18n/zh-TW/chronobee-support.js` `meta`
- Modify: `src/i18n/en/chronobee-support.js` `meta.description` (drop trailing period)
- Modify: `src/i18n/cjk-autospace-copy.test.js`
- Modify: `src/seo/home-seo.test.js`

Chrono Bee landing meta is already the spec strings — do not change it.

**Interfaces:**
- Consumes: spec copy tables
- Produces: `*.meta.title` / `*.meta.description` exact strings below

- [ ] **Step 1: Write the failing copy tests**

Replace the title assertion in `src/seo/home-seo.test.js`:

```js
    expect(html).toContain('AI之道｜悟空非空也粉丝专享的AI学习与产品')
    expect(html).toContain('以及Qnoto、Chrono Bee、Vole与Wukong Code')
```

(Leave the `twitter:card` assertion until Task 3, when the home OG image is wired.)

In `src/i18n/cjk-autospace-copy.test.js`, add imports:

```js
import { qnotoLanding as zhQnoto } from './zh-CN/qnoto-landing.js'
import { qnotoLanding as twQnoto } from './zh-TW/qnoto-landing.js'
import { voleLanding as zhVole } from './zh-CN/vole-landing.js'
import { voleLanding as twVole } from './zh-TW/vole-landing.js'
import { wukongCodeLanding as zhWc } from './zh-CN/wukong-code-landing.js'
import { wukongCodeLanding as twWc } from './zh-TW/wukong-code-landing.js'
import { chronobeeLanding as zhCb } from './zh-CN/chronobee-landing.js'
import { chronobeeLanding as twCb } from './zh-TW/chronobee-landing.js'
import { chronobeePrivacy as zhPriv } from './zh-CN/chronobee-privacy.js'
import { chronobeePrivacy as twPriv } from './zh-TW/chronobee-privacy.js'
import { chronobeeSupport as zhSup } from './zh-CN/chronobee-support.js'
import { chronobeeSupport as twSup } from './zh-TW/chronobee-support.js'
```

Add:

```js
  it('中文产品与文档 meta 没有汉字与拉丁之间的半角空格', () => {
    const metas = [
      zh.meta,
      tw.meta,
      zhQnoto.meta,
      twQnoto.meta,
      zhVole.meta,
      twVole.meta,
      zhWc.meta,
      twWc.meta,
      zhCb.meta,
      twCb.meta,
      zhPriv.meta,
      twPriv.meta,
      zhSup.meta,
      twSup.meta,
    ]
    const offenders = metas.flatMap((meta) =>
      collectStrings(meta).filter(([, s]) => CJK_LATIN_GAP.test(s))
    )
    expect(offenders, JSON.stringify(offenders, null, 2)).toEqual([])
  })
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/seo/home-seo.test.js src/i18n/cjk-autospace-copy.test.js`

Expected: FAIL — home title still the old string; several landing/privacy meta strings still have CJK–Latin spaces (e.g. `macOS 清理`, `MacBook 刘海`, `Chrono Bee 隐私`).

- [ ] **Step 3: Apply the locked strings**

Set `meta` exactly (do not edit H1 or body copy in this task):

zh-CN home:

```js
    title: 'AI之道｜悟空非空也粉丝专享的AI学习与产品',
    description:
      '悟空非空也出品：AI学习与会员服务，以及Qnoto、Chrono Bee、Vole与Wukong Code',
```

zh-TW home:

```js
    title: 'AI之道｜悟空非空也粉絲專享的AI學習與產品',
    description:
      '悟空非空也出品：AI學習與會員服務，以及Qnoto、Chrono Bee、Vole與Wukong Code',
```

en home:

```js
    title: 'WayToAI — AI learning and products for fans | by WuKongNotNull',
    description:
      'Fan-focused AI learning and membership from WuKongNotNull, plus Qnoto, Chrono Bee, Vole, and Wukong Code',
```

qnoto zh-CN description: `'鼠标移到MacBook刘海，笔记立刻展开。本机Markdown，不必账号，不联网也能用'`

qnoto zh-TW description: `'滑鼠移到MacBook瀏海，筆記立刻展開。本機Markdown，不必帳號，不連網也能用'`

qnoto en:

```js
    title: 'Qnoto — Jot it down, Fast',
    description:
      'Hover the MacBook notch and the note drops in. Local Markdown, no account, works offline',
```

vole zh-CN:

```js
    title: 'Vole — macOS清理CLI与App',
    description: '先看清再动手。macOS清理命令行与App，预览候选，默认进废纸篓',
```

vole zh-TW:

```js
    title: 'Vole — macOS清理CLI與App',
    description: '先看清再動手。macOS清理命令列與App，預覽候選，預設進廢紙簍',
```

vole en description: `'See first, then act. macOS cleanup CLI and App — preview candidates, Trash by default'`

wukong-code zh-CN description: `'从需求、设计、TDD到评审与验证，让编程智能体按工程方式交付'`

wukong-code zh-TW description: `'從需求、設計、TDD到評審與驗證，讓程式設計智能體按工程方式交付'`

wukong-code en description: `'Discovery, design, TDD, review, and verification so coding agents deliver like engineers'`

privacy/support `meta` (keep the rest of each file):

- zh-CN privacy: `title: 'Chrono Bee隐私政策'`, `description: 'Chrono Bee隐私政策：说明本应用如何收集、使用、存储与保护你的信息'`
- zh-TW privacy: `title: 'Chrono Bee隱私政策'`, `description: 'Chrono Bee隱私政策：說明本應用如何收集、使用、儲存與保護你的資訊'`
- en privacy description: `'Chrono Bee Privacy Policy: how we collect, use, store, and protect your information'`
- zh-CN support: `title: 'Chrono Bee技术支持'`, `description: 'Chrono Bee技术支持：常见问题、排查步骤与联系方式'`
- zh-TW support: `title: 'Chrono Bee技術支援'`, `description: 'Chrono Bee技術支援：常見問題、排查步驟與聯繫方式'`
- en support description: `'Chrono Bee support: FAQ, troubleshooting, and contact details'`

If a file stores meta as one JSON line, replace that object in place.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/seo/home-seo.test.js src/i18n/cjk-autospace-copy.test.js src/pages/build-home.test.js`

Expected: PASS. If `build-home.test.js` or qnoto EN tests assert `Jot it down. Fast.` that string still exists in the Qnoto H1 — do not change H1. If a test asserts the old Vole/qnoto **meta** description, update that assertion to the new string.

- [ ] **Step 5: Commit**

```bash
git add src/i18n src/seo/home-seo.test.js
git commit -m "$(cat <<'EOF'
Rewrite indexable meta so titles name the product and the audience.

EOF
)"
```

---

### Task 3: Share images and wire builders

**Files:**
- Create: `public/og/home.png`
- Create: `public/og/chronobee.png`
- Create: `public/og/qnoto.png`
- Create: `public/og/wukong-code.png`
- Keep: `public/og/vole.png` (do not regenerate)
- Modify: `src/seo/home-seo.js`
- Modify: `src/seo/home-seo.test.js`
- Modify: `src/pages/chronobee/build-landing.js`
- Modify: `src/pages/chronobee/build-privacy.js`
- Modify: `src/pages/chronobee/build-support.js`
- Modify: `src/pages/qnoto/build-landing.js`
- Modify: `src/pages/vole/build-landing.js`
- Modify: `src/pages/wukong-code/build-landing.js`
- Modify: `src/pages/chronobee/build-landing.test.js`
- Modify: `src/pages/chronobee/build-docs.test.js`
- Modify: `src/pages/qnoto/build-landing.test.js`
- Modify: `src/pages/vole/build-landing.test.js`
- Modify: `src/pages/wukong-code/build-landing.test.js`

**Interfaces:**
- Consumes: `OG_IMAGES` from `src/seo/site.js`; `buildFaqPageLd`; `t.faq.items` on Chrono Bee / Qnoto / Vole
- Produces: HTML with `og:image` on all seven logical pages; `FAQPage` on the three FAQ landings only

- [ ] **Step 1: Write the failing wiring tests**

`src/seo/home-seo.test.js` — after OG is expected, change the card assertion:

```js
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/home.png"')
```

Remove the old `content="summary"` expectation in this file.

`src/pages/chronobee/build-landing.test.js` — in `includes canonical, hreflang, and SoftwareApplication` add:

```js
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/chronobee.png"')
    expect(html).toContain('"@type":"FAQPage"')
    expect(html).toContain('适合谁？')
```

(Use the EN landing for the canonical test; for FAQ Chinese questions, either call `buildChronoBeeLanding('zh-CN')` in the same test or add `Who is it for?` from the EN catalog.) Prefer:

```js
    const zh = buildChronoBeeLanding('zh-CN')
    expect(zh).toContain('"@type":"FAQPage"')
    expect(zh).toContain('适合谁？')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/chronobee.png"')
```

where `html` remains the EN page from that test.

`src/pages/chronobee/build-docs.test.js` — add to both privacy and support tests:

```js
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/chronobee.png"')
    expect(html).not.toContain('"@type":"FAQPage"')
```

`src/pages/qnoto/build-landing.test.js` — in the SoftwareApplication test:

```js
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/qnoto.png"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(buildQnotoLanding('zh-CN')).toContain('"@type":"FAQPage"')
```

Change `name="twitter:card" content="summary"` to `summary_large_image`.

`src/pages/vole/build-landing.test.js` — in the Open Graph test add:

```js
    expect(html).toContain('property="og:image:width" content="1200"')
    expect(html).toContain('"@type":"FAQPage"')
```

`src/pages/wukong-code/build-landing.test.js` — in the JSON-LD test add:

```js
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/wukong-code.png"')
    expect(html).not.toContain('"@type":"FAQPage"')
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/seo/home-seo.test.js src/pages/chronobee/build-landing.test.js src/pages/chronobee/build-docs.test.js src/pages/qnoto/build-landing.test.js src/pages/vole/build-landing.test.js src/pages/wukong-code/build-landing.test.js`

Expected: FAIL — builders do not yet pass `ogImage` / FAQPage (except Vole already has og:image; Vole FAQPage and width tags should still fail).

- [ ] **Step 3: Create four PNG cards**

Match `public/og/vole.png`: 1200×630, ivory paper background (`#f0eee6`), left visual / right type, no CSS gradient wash, no fake UI chrome.

Card copy:

| File | Kicker | Name | Line |
|------|--------|------|------|
| `home.png` | 悟空非空也 | AI之道 | 粉丝专享，学AI、用产品 |
| `chronobee.png` | 时间记录 | Chrono Bee | 一天过完，别只剩「好快啊」 |
| `qnoto.png` | Mac 速记 | Qnoto | 随手记，快速记 |
| `wukong-code.png` | 编程智能体 | Wukong Code | 像工程师一样工作 |

Generate 16:9 images then resize:

```bash
sips -z 630 1200 <src>.png --out public/og/home.png
# repeat for chronobee, qnoto, wukong-code
sips -g pixelWidth -g pixelHeight public/og/home.png public/og/chronobee.png public/og/qnoto.png public/og/wukong-code.png
```

Expected `sips` output: `pixelWidth: 1200`, `pixelHeight: 630` for each new file. Do not overwrite `public/og/vole.png`.

- [ ] **Step 4: Wire builders**

`src/seo/home-seo.js`:

```js
import { OG_IMAGES, SEO_VERIFICATION_COMMENT } from './site.js'

export function buildHomeSeo(locale) {
  const { home } = getHomeMessages(locale)
  return renderSeoHead({
    locale,
    path: '/',
    title: home.meta.title,
    description: home.meta.description,
    ogImage: OG_IMAGES.home,
    jsonLd: buildHomeJsonLd(locale),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}
```

Chrono Bee landing — import `buildFaqPageLd` and `OG_IMAGES`:

```js
    ogImage: OG_IMAGES.chronobee,
    jsonLd: [
      buildSoftwareApplicationLd({
        locale,
        path,
        description: t.meta.description,
        name: 'Chrono Bee',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'iOS, iPadOS, macOS',
      }),
      buildFaqPageLd(t.faq.items),
    ],
```

Qnoto landing — same pattern with `OG_IMAGES.qnoto`, `name: 'Qnoto'`, `UtilitiesApplication`, `macOS`, `buildFaqPageLd(t.faq.items)`.

Vole landing — keep SoftwareApplication fields; change `ogImage` to `OG_IMAGES.vole`; set `jsonLd` to `[buildSoftwareApplicationLd({...}), buildFaqPageLd(t.faq.items)]`.

Wukong Code — `ogImage: OG_IMAGES.wukongCode`; JSON-LD stays a single `buildSoftwareApplicationLd` (no FAQ).

Privacy and support — add `ogImage: OG_IMAGES.chronobee` only; JSON-LD stays `buildWebPageLd`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `npx vitest run src/seo/home-seo.test.js src/pages/chronobee/build-landing.test.js src/pages/chronobee/build-docs.test.js src/pages/qnoto/build-landing.test.js src/pages/vole/build-landing.test.js src/pages/wukong-code/build-landing.test.js`

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add public/og src/seo/home-seo.js src/seo/home-seo.test.js src/pages
git commit -m "$(cat <<'EOF'
Add share cards and FAQ structured data on the product landings.

EOF
)"
```

---

### Task 4: Dist assertions

**Files:**
- Modify: `scripts/assert-i18n-dist.mjs`

**Interfaces:**
- Consumes: built `dist/` from `npm run build`
- Produces: failure if OG PNGs, new titles, or sitemap xhtml are missing

- [ ] **Step 1: Extend the assert script first (it will fail until build picks up Task 3)**

Add to `required`:

```js
  'og/home.png',
  'og/chronobee.png',
  'og/qnoto.png',
  'og/wukong-code.png',
  'og/vole.png',
```

In the `index.html` check `include` array add:

```js
      'og:image" content="https://waytoai.cn/og/home.png',
      'AI之道｜悟空非空也粉丝专享的AI学习与产品',
```

In `en/qnoto/index.html` include, keep `'Jot it down. Fast.'` (H1) and add:

```js
      'og:image" content="https://waytoai.cn/og/qnoto.png',
```

In `chronobee/index.html` checks, if none exist, add a check object:

```js
  {
    file: 'chronobee/index.html',
    include: [
      'og:image" content="https://waytoai.cn/og/chronobee.png',
      '"@type":"FAQPage"',
    ],
  },
```

In `wukong-code/index.html` include add `'og:image" content="https://waytoai.cn/og/wukong-code.png'`.

After the existing sitemap loc loop, add:

```js
  if (!xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) {
    console.error('dist/sitemap.xml missing xhtml namespace')
    failed = true
  }
  if (!xml.includes('hreflang="x-default" href="https://waytoai.cn/"')) {
    console.error('dist/sitemap.xml missing x-default for home')
    failed = true
  }
```

- [ ] **Step 2: Run unit tests (should still pass) then build + dist assert**

Run: `npx vitest run src/seo src/i18n/cjk-autospace-copy.test.js src/pages/chronobee/build-landing.test.js src/pages/qnoto/build-landing.test.js src/pages/vole/build-landing.test.js src/pages/wukong-code/build-landing.test.js src/pages/build-home.test.js`

Expected: PASS

Then: `npm run build && node scripts/assert-i18n-dist.mjs`

Expected: PASS. If `prebuild` Qnoto DMG sync hangs, use the repo’s documented `npm run build` path (it already goes through that script in CI). Do not install new tools.

- [ ] **Step 3: Commit**

```bash
git add scripts/assert-i18n-dist.mjs
git commit -m "$(cat <<'EOF'
Assert built pages ship share images and sitemap hreflang.

EOF
)"
```

---

## Self-review

Spec coverage:

- OG cards + wiring → Task 3  
- FAQPage only on Chrono Bee / Qnoto / Vole landings → Task 3  
- Support/privacy WebPage only, reuse Chrono Bee image → Task 3  
- Sitemap xhtml → Task 1  
- Locked title/description + CJK meta → Task 2  
- Dist / head width-height / no offers → Tasks 1 and 4  
- Out of scope (verification meta, blog, favicon) — no task  

No TBD placeholders. `OG_IMAGES.wukongCode` is the only camelCase key; builders must use that name, not `OG_IMAGES['wukong-code']`.
