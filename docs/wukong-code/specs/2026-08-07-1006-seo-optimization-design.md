# SEO Optimization — Design Spec

**Date:** 2026-08-07  
**Project:** waytoai-pro (AI之道 / waytoai.cn)  
**Status:** Approved in brainstorming (full audit + shared SEO module)

## Goal

全面体检并落地：让主站与 Chrono Bee（三语）可正确被搜索引擎与社交平台抓取；清理无效/误导性 SEO 噪音；结构化数据与真实业务一致。

生产站：https://waytoai.cn

## Decisions (locked)

| Topic | Choice |
|-------|--------|
| Scope | 全面体检：技术基建 + 文案 + 多语言 + Chrono Bee |
| Implementation | 共享 `src/seo/` head 模块，首页与 Chrono Bee builders 共用 |
| Verification meta | 删除假 `*-placeholder`；保留注释/空位槽位供日后填真码 |
| Structured data | 按现状：`Organization` + `WebSite`；Chrono Bee 用 `SoftwareApplication`；不做虚构课程目录 |
| RSS | 删除指向不存在的 `rss.xml` 的 link（本轮不建 RSS） |
| OG image | 仓库无合适分享图（`logo-large.svg` 不存在；`gzh.png`/`qywx.png` 为二维码，不适合 OG）。本轮默认**不输出** `og:image` / `twitter:image`；头注释预留 `ogImage` 字段，有 1200×630 PNG 后再挂 |

## Current problems (baseline)

1. 首页 head 堆积过时标签：Dublin Core、keywords 堆砌、`revisit-after` 等无效 meta。  
2. 多站站长验证码为 `*-placeholder`，对爬虫/站长工具无益且可能被视作垃圾。  
3. 引用 `sitemap.xml` / `rss.xml`，仓库中不存在对应文件。  
4. OG/Twitter 文案多为英文，与 `zh-CN` / `zh-TW` 页面不一致；`theme-color` 为旧紫 `#6666ff`。  
5. Chrono Bee 页面仅有 title/description，缺 canonical、hreflang、OG/Twitter、JSON-LD。  
6. Structured data 声明 ChatGPT/绘画等「课程目录」，与当前产品（会员、知识库、Chrono Bee）不符。  
7. title/description 在静态 HTML 与 i18n/`home.js` 双源，易漂移。

## Architecture

```
src/
├── seo/                          # NEW — pure helpers
│   ├── site.js                   # SITE_ORIGIN, default brand constants
│   ├── head.js                   # renderSeoHead(options) → HTML string
│   ├── hreflang.js               # alternate links for a logical page
│   ├── json-ld.js                # Organization, WebSite, SoftwareApplication, WebPage
│   └── sitemap.js                # URL inventory / XML builder (optional if emit in plugin)
├── i18n/{zh-CN,zh-TW,en}/
│   ├── home.js                   # meta: title, description, ogTitle?, ogDescription?
│   └── chronobee-*.js            # meta extended similarly
├── index.html / en/ / zh-TW/     # slim shells; SEO injected at transform/build
├── pages/chronobee/build-*.js    # use renderSeoHead
└── pages/home.js                 # remove or minimize runtime meta duplication

public/
├── robots.txt                    # Allow /; Disallow design-system; Sitemap URL
└── (optional static assets for OG)

dist/ (build)
└── sitemap.xml                   # emitted in Vite closeBundle OR static in public/
```

**`renderSeoHead` inputs (conceptual):**

- `locale`, `path` (locale-prefixed canonical path)
- `title`, `description`, optional `ogTitle` / `ogDescription` / `ogImage`（缺省则不写 image 相关 meta）
- `robots` (default `index,follow`; design-system `noindex`)
- `jsonLd` (object or array → script tags)
- `hreflang` map for sibling locale URLs of the same logical page

## Page rules

### Global

- Keep: charset, viewport, lang, description, robots, canonical, hreflang (+ x-default → zh-CN home or same logical page default), OG, Twitter, favicon, theme-color（琥珀强调色，对齐 design tokens）。  
- Remove: Dublin Core、keywords 堆砌、distribution/rating/revisit-after、无效 GA dns-prefetch、假验证码内容、RSS link。  
- Verification: comment block or empty-ready slots only (no fake codes).

### Home (each locale)

- Canonical: `/`, `/zh-TW/`, `/en/` respectively.  
- JSON-LD: `Organization` + `WebSite`（无站内搜索则不加 `SearchAction`）。  
- Copy: 贴近「悟空非空也粉丝专享 AI 学习平台 + Chrono Bee」；去掉不实夸大堆砌；三语文案独立。

### Chrono Bee landing

- Full SEO head + `SoftwareApplication` JSON-LD。  
- Hreflang across `/chronobee/` locale variants.

### Chrono Bee privacy / support

- Full SEO head + light `WebPage` JSON-LD。  
- Hreflang for each document type.

### Design System Showcase

- Keep / ensure `noindex`；不进 sitemap。

## robots.txt & sitemap

**robots.txt**（`public/`，原样复制到 dist）:

```
User-agent: *
Allow: /
Disallow: /design-system.html

Sitemap: https://waytoai.cn/sitemap.xml
```

**sitemap.xml** 应索引 URL（至少）:

| Locale | Paths |
|--------|--------|
| zh-CN | `/`, `/chronobee/`, `/chronobee/privacy/`, `/chronobee/support/` |
| zh-TW | `/zh-TW/` + chronobee 同级路径 |
| en | `/en/` + chronobee 同级路径 |

实现：优先在 Vite `closeBundle`（与 Chrono Bee emit 并列）写出，避免手改漏页；或静态 `public/sitemap.xml` 若 URL 集合稳定。推荐构建时生成。

## Copy guidelines

- Title：品牌/产品名 + 一句真实价值，长度适中（避免关键词堆砌）。  
- Description：1–2 句，说明受众与核心内容，含真实产品名。  
- OG/Twitter 与页面 locale 一致；可不与 title 完全相同，但不得跨语言串台。

## Testing & acceptance

1. Vitest：`renderSeoHead` / JSON-LD / hreflang 单元测试。  
2. Chrono Bee / home build 测试：输出 HTML 含 canonical、hreflang、`application/ld+json`。  
3. `npm test` 与 `npm run test:i18n-dist` 通过；后者可断言 `dist/sitemap.xml` 与 `dist/robots.txt` 存在，并含关键 URL。  
4. 无 `*-placeholder` 验证码字符串。  
5. design-system 仍为 noindex 且不在 sitemap。

## Out of scope

- 向 Search Console / 站长平台实际提交或填入真实验证码  
- 新建博客、额外营销落地页  
- 性能全面改版（Lighthouse 专项）  
- 制作专用 1200×630 OG PNG（仅预留配置位）  
- RSS feed

## Implementation sequence (for writing-plans)

1. Add `src/seo/` helpers + tests.  
2. Extend i18n `meta` fields; rewrite titles/descriptions.  
3. Wire Chrono Bee builders.  
4. Slim home HTML shells + transform/injection; drop dual-source meta in `home.js` where possible.  
5. Add `robots.txt` + emit `sitemap.xml`.  
6. Clean leftover cruft; verify dist assertions.
