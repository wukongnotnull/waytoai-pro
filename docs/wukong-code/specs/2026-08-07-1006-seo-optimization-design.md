# SEO Optimization — Design Spec

**Date:** 2026-08-07  
**Revised:** 2026-08-07 (spec review)  
**Project:** waytoai-pro (AI之道 / waytoai.cn)  
**Status:** Revised after design review — await re-approval before writing-plans

## Goal

全面体检并落地：让主站与 Chrono Bee（三语）可正确被搜索引擎与社交平台抓取；清理无效/误导性 SEO 噪音；结构化数据与真实业务一致。

生产站：https://waytoai.cn  
规范绝对地址一律用该 origin（本地 `preview` 也写生产 URL，保证 canonical / OG / sitemap 正确）。

## Spec review findings（本次修订动机）

审查原 spec 时发现的不足与问题：

| # | 问题 | 修订 |
|---|------|------|
| 1 | 首页如何接入 `renderSeoHead` 含糊（transform 整段 head？还是保留三份胖 HTML？） | 锁定：**构建时由 `transformIndexHtml` 用标记替换整段 SEO 区**；三语壳保留 CDN/字体/`#app`，SEO 区单一来源 |
| 2 | `x-default` 写「首页或同逻辑页」自相矛盾 | 锁定：每个逻辑页的 `x-default` = **该页 zh-CN URL** |
| 3 | 验证码「注释或空 content」两可；空 `content=""` 仍是噪音 | 锁定：**仅 HTML 注释槽位**，不输出空 verification meta |
| 4 | `og:image` 省略后仍写 `twitter:card=summary_large_image` 不合适 | 无图时用 `summary`；有 `ogImage` 时再用 `summary_large_image` |
| 5 | 现有代码误用 `property="twitter:*"` | 输出改为标准 `name="twitter:*"` |
| 6 | 未复用已有 `htmlLang` / `ogLocale` / `localePath` | SEO 模块必须基于 `src/i18n/*`，不另造 locale 规则 |
| 7 | JSON-LD 字段未定义，易写出残缺 `SoftwareApplication` | 下文锁定必填属性；禁止虚构 `offers`/评分 |
| 8 | `theme-color` 未给具体值 | 锁定 `--accent`: `#C9A87C` |
| 9 | 是否保留百度 `applicable-device` / `mobile-agent` 未决 | 锁定：**删除**（站点已是响应式；`mobile-agent` 原 URL 还不正确） |
| 10 | `link rel="sitemap"` 非标准且已指向缺失文件 | 删除该 link；只靠 `robots.txt` 的 Sitemap |
| 11 | sitemap 的 `lastmod` / `changefreq` / `priority` 未定 | 锁定：只输出 `loc` + 可选 `lastmod`（构建日 ISO）；**不写** changefreq/priority |
| 12 | design-system 是否走 SEO 模块未说清 | **不强制**；保持现有 noindex 壳即可 |
| 13 | 「全面体检」含文案，但无样例 title/description，验收难 | 增加推荐样例与长度约束 |
| 14 | README 写 `/privacy/`、`/support/`，实际路径为 `/chronobee/privacy/` 等 | SEO/sitemap **以代码真实路径为准**；本轮附带 README 纠偏 |
| 15 | `assert-i18n-dist` 已断言 `og:url`；文案/Twitter 属性变更会牵扯现有检查 | acceptance 显式要求同步更新 dist 断言 |
| 16 | Favicon 仍是旧紫渐变 data-URI，与品牌不符 | **本轮不改 favicon**；记入 follow-up |
| 17 | Chrono Bee builder 与 SEO 模块边界不清 | SEO 段走 `renderSeoHead`；字体/CSS 可由 `extraHead` 或 builder 外层保留 |
| 18 | Organization `sameAs` / logo 未定；现 logo URL 404 | `sameAs` 取 `social.js` 真实外链；**省略**不存在的 logo |

## Decisions (locked)

| Topic | Choice |
|-------|--------|
| Scope | 全面体检：技术基建 + 文案 + 多语言 + Chrono Bee + README 路径纠偏 |
| Implementation | 共享 `src/seo/`；复用 `localePath` / `htmlLang` / `ogLocale` |
| Home wiring | `transformIndexHtml` 替换 `<!--seo:start-->…<!--seo:end-->` |
| Chrono Bee wiring | `build-landing/privacy/support` 调用同一 `renderSeoHead` |
| Verification meta | **仅注释槽位**，无假码、无空 meta |
| Structured data | `Organization` + `WebSite`；落地页 `SoftwareApplication`；文档页 `WebPage`；无虚构课程 |
| Baidu mobile metas | 删除 |
| RSS / `link[rel=sitemap]` | 删除 |
| OG image | 本轮不输出 image meta；API 预留 `ogImage` |
| Twitter card | 无图 → `summary`；有图 → `summary_large_image`；属性用 `name=` |
| Absolute URLs | 恒为 `https://waytoai.cn` |
| theme-color | `#C9A87C` |
| design-system | 手写 noindex；不进 sitemap；可不经 `src/seo/` |
| Favicon | 本轮不动 |

## Current problems (baseline)

1. 首页 head 堆积过时标签：Dublin Core、keywords 堆砌、`revisit-after` 等。  
2. 站长验证码为 `*-placeholder`。  
3. 引用不存在的 `sitemap.xml` / `rss.xml`；且 HTML `rel=sitemap` 非标准。  
4. OG/Twitter 多为英文；`twitter` 用错 `property`；`theme-color` 为旧紫 `#6666ff`。  
5. Chrono Bee 仅有 title/description，缺 canonical / hreflang / OG / JSON-LD。  
6. JSON-LD 虚构课程目录；`logo` 指向不存在的资源。  
7. title/description 在静态 HTML 与 i18n / `home.js` 双源。  
8. 无 `robots.txt`、无真实 sitemap。  
9. README 法律页路径与实现不一致。

## Architecture

```
src/
├── seo/
│   ├── site.js           # SITE_ORIGIN = 'https://waytoai.cn'
│   ├── urls.js           # absoluteUrl(locale, path) via localePath
│   ├── head.js           # renderSeoHead(options) → HTML string
│   ├── hreflang.js       # alternates for logical page across LOCALES + x-default
│   ├── json-ld.js        # Organization, WebSite, SoftwareApplication, WebPage
│   └── sitemap.js        # listIndexableEntries() + toSitemapXml()
├── i18n/{zh-CN,zh-TW,en}/
│   ├── home.js           # meta.title / description / ogTitle? / ogDescription?
│   └── chronobee-*.js    # same meta shape
├── index.html, en/, zh-TW/
│   └── <!--seo:start-->…<!--seo:end-->  injection markers
├── pages/chronobee/build-*.js
└── pages/home.js         # remove runtime title/description writes

public/
└── robots.txt

vite closeBundle
└── dist/sitemap.xml
```

**`renderSeoHead(options)` 契约：**

| 字段 | 要求 |
|------|------|
| `locale` | `zh-CN` \| `zh-TW` \| `en` |
| `path` | 逻辑路径（不含 locale 前缀），经 `localePath` 算 canonical |
| `title`, `description` | 必填；escape |
| `ogTitle`, `ogDescription` | 可选，默认回退 title/description |
| `ogImage` | 可选绝对 URL；缺省则不输出任何 image meta |
| `robots` | 默认 `index, follow` |
| `jsonLd` | object 或 object[] |
| `extraHead` | 可选（验证注释、页面专属 link 等） |

自动输出：description、robots、canonical、hreflang、OG（type=website、url、title、description、site_name、locale、locale:alternate）、Twitter（`name=`）、theme-color。  
文档壳负责 `<html lang>`。  
**不输出：** keywords、Dublin Core、假验证码、无配置时的 og:image、过时 geo/distribution。

验证槽位（注释，非 meta）：

```html
<!-- Search console verification: paste real meta tags here when available
     (Google / Bing / Baidu / …). Do not commit placeholders. -->
```

## JSON-LD field rules

### Organization（首页）

- `@type`: `Organization`  
- `name`: `AI之道`；`alternateName`: `WayToAI`  
- `url`: `https://waytoai.cn/`  
- `sameAs`: `social.js` 中真实外链（跳过 `#` / modal 微信项）  
- **省略** `logo`，直到仓库有可访问文件  

### WebSite（首页）

- `@type`: `WebSite`  
- `name`, `url`, `inLanguage`  
- **不加** `SearchAction`  

`@graph` 或双 script 均可；测试断言相关 `@type` 存在即可。

### SoftwareApplication（Chrono Bee 落地页）

- `name`: `Chrono Bee`  
- `applicationCategory`: `LifestyleApplication`  
- `operatingSystem`: `iOS, iPadOS, macOS`  
- `description`: 当前 locale meta.description  
- `url`: 当前页绝对 URL  
- **不加** 虚构 `aggregateRating` / `offers`  

### WebPage（privacy / support）

- `name` ← title；`description`；`url`；`inLanguage`  
- `isPartOf`: `{ "@type": "WebSite", "url": "https://waytoai.cn/" }`

## Page rules

### Home

- 三语壳 SEO 标记区间由插件按 locale 注入。  
- Hreflang：三语首页 + `x-default` → `https://waytoai.cn/`。  
- Copy：meta 去掉「全网最强」类夸大（见样例）。

### Chrono Bee landing / privacy / support

- Full `renderSeoHead`；hreflang 指向同文档类型三语 URL。  
- `x-default` → 该文档 zh-CN URL。

### Design System

- 维持 `noindex, nofollow`；不进 sitemap；不必接入 `src/seo/`。

## robots.txt & sitemap

**`public/robots.txt`:**

```
User-agent: *
Allow: /
Disallow: /design-system.html

Sitemap: https://waytoai.cn/sitemap.xml
```

**索引 URL（共 12 条）：** 三语 ×（`/`、`/chronobee/`、`/chronobee/privacy/`、`/chronobee/support/`）。

XML：`<url><loc>…</loc><lastmod>YYYY-MM-DD</lastmod></url>`。  
`lastmod` 经可注入 `buildDate` 生成，避免测试 flaky。  
**不写** changefreq / priority。

**单一来源：** `seo/sitemap.js` 与 `hreflang` / `absoluteUrl` 共用 URL 规则；Vite plugin 写 `dist/sitemap.xml`。禁止第二份手写 URL 表。

## Copy guidelines + samples

**约束：** Title 建议 ≤ 60 字；Description 建议 ≤ 160 字；OG 与页面 locale 一致；meta 禁止「全网最强」等不实堆砌。

**推荐样例（允许同级微调动）：**

| Locale | Page | title | description |
|--------|------|-------|-------------|
| zh-CN | home | `AI之道｜悟空非空也粉丝专享的 AI 学习平台` | `悟空非空也出品：AI 学习与会员服务，以及时间记录应用 Chrono Bee。` |
| zh-TW | home | `AI之道｜悟空非空也粉絲專享的 AI 學習平臺` | `悟空非空也出品：AI 學習與會員服務，以及時間記錄應用 Chrono Bee。` |
| en | home | `WayToAI — AI learning for fans \| by WuKongNotNull` | `Fan-focused AI learning and membership from WuKongNotNull, plus Chrono Bee for time tracking.` |
| * | chronobee / legal | 保持品牌调性；含产品名；技术标签优先于大改文案 | |

## Testing & acceptance

1. Vitest：urls / hreflang（含 x-default）/ head（无图、twitter `name`、card=`summary`）/ JSON-LD / sitemap。  
2. 构建产物：三语 home + chronobee 文档含 canonical、hreflang、ld+json。  
3. `npm test` + `test:i18n-dist`：`robots.txt` + `sitemap.xml`；12 个 loc；无 placeholder；design-system 不在 sitemap。  
4. 同步更新 `assert-i18n-dist.mjs` 旧针。  
5. README 法律页路径改为 `/chronobee/privacy/`、`/chronobee/support/`。

## Out of scope

- 真实验证码与站长平台提交  
- 新博客 / 额外营销页  
- Lighthouse 性能专项  
- OG PNG / 更换 favicon  
- RSS  
- design-system 的 SEO 模块封装  

## Follow-ups（本轮不做）

- 挂载专用 `ogImage`  
- 品牌 favicon 替换紫系 data-URI  
- Organization.logo 静态资源  

## Implementation sequence (for writing-plans)

1. `src/seo/` + unit tests。  
2. i18n meta 按样例改写；Chrono Bee meta 轻润色。  
3. 接入 Chrono Bee builders。  
4. 首页 SEO 标记 + `transformIndexHtml`；移除 `home.js` 双源。  
5. `robots.txt` + emit sitemap。  
6. 清旧噪音；更新 dist 断言与 README；跑测试。
