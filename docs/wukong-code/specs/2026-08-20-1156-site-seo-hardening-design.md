# Site SEO Hardening — Design Spec

**Date:** 2026-08-20  
**Project:** waytoai-pro (AI之道 / waytoai.cn)  
**Status:** Approved in design review — await file review before writing-plans  
**Follows:** `docs/wukong-code/specs/2026-08-07-1006-seo-optimization-design.md` (基建已上线；本轮补缺口)

## Goal

在现有 `src/seo/` 上补齐整站搜索与分享：每张可索引页有分享图；有 FAQ 的落地页输出 `FAQPage`；sitemap 带 xhtml 多语言；title / description 写清产品与受众。不新开博客，不重做 head 栈。

生产 origin 仍为 `https://waytoai.cn`。绝对 URL（canonical / OG / sitemap / 分享图）一律用该 origin。

## Decisions (locked)

| Topic | Choice |
|-------|--------|
| Scope | 技术补齐 + 搜索文案；7 条逻辑路径 × 三语 |
| Stack | 沿用 `renderSeoHead`、hreflang、JSON-LD、Vite 写出的 `sitemap.xml` |
| OG images | 1200×630 PNG，三语共用一张；Vole 已有图不重做 |
| OG wiring | 传入 `ogImage` 后输出 `og:image`、`twitter:image`、`og:image:width`/`height`（1200 / 630）、`twitter:card=summary_large_image` |
| FAQ JSON-LD | 仅 Chrono Bee / Qnoto / Vole 落地页；数据源为现有 `{q, a}` |
| Support / privacy | 继续 `WebPage`；支持页本轮不抽 `FAQPage` |
| Wukong Code | 无 FAQ，不加假问答 |
| Sitemap | 21 条 `loc` + 构建日 `lastmod` + 每个 URL 的 xhtml hreflang（含 x-default = 该页简中） |
| Copy | 见下文定稿；首页 meta 无句号；产品页 meta 不强制去句号 |
| CJK | 中文 meta 禁止汉字与拉丁之间的半角空格 |
| Verification | 仍只保留注释槽；不提交占位码 |
| Forbidden | 虚构 `offers` / 评分；索引 design-system；新博客；改 favicon；Lighthouse 专项 |

## Pages

| Logical path | OG | JSON-LD | Meta |
|--------------|----|---------|------|
| `/` | `og/home.png` | Organization + WebSite（不加 SearchAction） | 重写，列出四款产品 |
| `/chronobee/` | `og/chronobee.png` | SoftwareApplication + FAQPage | 保持现有 title / description |
| `/qnoto/` | `og/qnoto.png` | SoftwareApplication + FAQPage | 按定稿微调 description |
| `/vole/` | `og/vole.png`（已有） | SoftwareApplication + FAQPage | 按定稿微调 |
| `/wukong-code/` | `og/wukong-code.png` | SoftwareApplication only | 按定稿微调 description |
| `/chronobee/privacy/` | 复用 `og/chronobee.png` | WebPage | 去句号 |
| `/chronobee/support/` | 复用 `og/chronobee.png` | WebPage only | 去句号 |

design-system 维持手写 `noindex`，不进 sitemap。

## Sharing images

存放：`public/og/{home,chronobee,qnoto,wukong-code,vole}.png`。构建复制进 `dist/og/`。

规格：1200×630 PNG。构图对齐现有 Vole 卡：象牙底，左视觉 / 右文案（小标 + 大名称 + 一句承诺）。不为每个 locale 各做一张；不用产品截图拉伸当 OG。

卡上文案（不是 `<title>`）：

| 文件 | 小标 | 名称 | 承诺 |
|------|------|------|------|
| `home.png` | 悟空非空也 | AI之道 | 粉丝专享，学AI、用产品 |
| `chronobee.png` | 时间记录 | Chrono Bee | 一天过完，别只剩「好快啊」 |
| `qnoto.png` | Mac 速记 | Qnoto | 随手记，快速记 |
| `wukong-code.png` | 编程智能体 | Wukong Code | 像工程师一样工作 |
| `vole.png` | 已有英文卡 | — | 不重做 |

接入：首页 `buildHomeSeo`；各落地页 / 文档页 `renderSeoHead({ ogImage: 'https://waytoai.cn/og/….png' })`。无图页不得改现有「无图 → summary」行为。

## Structured data

在 `src/seo/json-ld.js` 新增 `buildFaqPageLd(items)`：`items` 为 `{q, a}[]`，输出 `@type: FAQPage` 与 `mainEntity` 问答。禁止空数组调用。

落地页 `renderSeoHead` 的 `jsonLd` 传数组：`[SoftwareApplication, FAQPage]`，`renderJsonLdScript` 已支持多条 `<script>`。

不新增：`SearchAction`、`aggregateRating`、`offers`、Organization.logo（资源仍缺则继续省略）。

## Sitemap

`toSitemapXml()` 的 `<urlset>` 增加 `xmlns:xhtml="http://www.w3.org/1999/xhtml"`。每个 `<url>` 在 `loc` / `lastmod` 之后输出四条 `xhtml:link rel="alternate"`：`zh-CN`、`zh-TW`、`en`、`x-default`。`x-default` href = 该逻辑页的简中绝对 URL，与 HTML hreflang 一致。

不写 `changefreq` / `priority`。条目数仍为 `INDEXABLE_PATHS.length × LOCALES.length`（现为 21）。

## Title / description（定稿）

约束：title 建议 ≤ 60 字；description 建议 ≤ 160 字；必须含品牌或产品名；禁止「全网最强 / 最牛」；OG title / description 与页面 meta 相同。

**zh-CN**

| Page | title | description |
|------|-------|-------------|
| home | `AI之道｜悟空非空也粉丝专享的AI学习与产品` | `悟空非空也出品：AI学习与会员服务，以及Qnoto、Chrono Bee、Vole与Wukong Code` |
| chronobee | `Chrono Bee — 一天过完，别只剩「好快啊」` | `把时间花在哪，看得清；iPhone、iPad与Mac，本地优先，AI可选` |
| qnoto | `Qnoto — 随手记，快速记` | `鼠标移到MacBook刘海，笔记立刻展开。本机Markdown，不必账号，不联网也能用` |
| vole | `Vole — macOS清理CLI与App` | `先看清再动手。macOS清理命令行与App，预览候选，默认进废纸篓` |
| wukong-code | `Wukong Code｜让编程智能体像工程师一样工作` | `从需求、设计、TDD到评审与验证，让编程智能体按工程方式交付` |
| privacy | `Chrono Bee隐私政策` | `Chrono Bee隐私政策：说明本应用如何收集、使用、存储与保护你的信息` |
| support | `Chrono Bee技术支持` | `Chrono Bee技术支持：常见问题、排查步骤与联系方式` |

**zh-TW**

| Page | title | description |
|------|-------|-------------|
| home | `AI之道｜悟空非空也粉絲專享的AI學習與產品` | `悟空非空也出品：AI學習與會員服務，以及Qnoto、Chrono Bee、Vole與Wukong Code` |
| chronobee | `Chrono Bee — 一天過完，別只剩「好快啊」` | `把時間花在哪，看得清；iPhone、iPad與Mac，本地優先，AI可選` |
| qnoto | `Qnoto — 隨手記，快速記` | `滑鼠移到MacBook瀏海，筆記立刻展開。本機Markdown，不必帳號，不連網也能用` |
| vole | `Vole — macOS清理CLI與App` | `先看清再動手。macOS清理命令列與App，預覽候選，預設進廢紙簍` |
| wukong-code | `Wukong Code｜讓程式設計智能體像工程師一樣工作` | `從需求、設計、TDD到評審與驗證，讓程式設計智能體按工程方式交付` |
| privacy | `Chrono Bee隱私政策` | `Chrono Bee隱私政策：說明本應用如何收集、使用、儲存與保護你的資訊` |
| support | `Chrono Bee技術支援` | `Chrono Bee技術支援：常見問題、排查步驟與聯繫方式` |

**en**

| Page | title | description |
|------|-------|-------------|
| home | `WayToAI — AI learning and products for fans \| by WuKongNotNull` | `Fan-focused AI learning and membership from WuKongNotNull, plus Qnoto, Chrono Bee, Vole, and Wukong Code` |
| chronobee | `Chrono Bee — Don’t let the day end as just “that was fast”` | `See where the hours went — iPhone, iPad, and Mac · local-first, AI if you want it` |
| qnoto | `Qnoto — Jot it down, Fast` | `Hover the MacBook notch and the note drops in. Local Markdown, no account, works offline` |
| vole | `Vole — macOS cleanup CLI and App` | `See first, then act. macOS cleanup CLI and App — preview candidates, Trash by default` |
| wukong-code | `Wukong Code \| Make coding agents work like engineers` | `Discovery, design, TDD, review, and verification so coding agents deliver like engineers` |
| privacy | `Chrono Bee Privacy Policy` | `Chrono Bee Privacy Policy: how we collect, use, store, and protect your information` |
| support | `Chrono Bee Support` | `Chrono Bee support: FAQ, troubleshooting, and contact details` |

中文 Vole title 写成 `macOS清理CLI`（无汉字–拉丁空格），不要写成 `macOS清理 CLI`。

## Testing & acceptance

先写失败测试再改实现。

- `src/seo/head.test.js`：有 `ogImage` 时含 `og:image`、`twitter:image`、`summary_large_image`、`og:image:width`/`height` 为 1200 / 630  
- `src/seo/json-ld.test.js`：`buildFaqPageLd` 映射 `q`/`a`；无 rating / offers  
- `src/seo/sitemap.test.js`：21 个 loc；每条含四条 xhtml alternate；无 `design-system`  
- 落地页测试：对应 og PNG；Chrono Bee / Qnoto / Vole 含 `FAQPage`；Wukong Code 不含  
- 文档页测试：privacy / support 的 `og:image` 指向 chronobee.png  
- `cjk-autospace-copy.test.js`（或等价）：中文 meta 无 CJK–Latin 手工空格  
- `scripts/assert-i18n-dist.mjs`：新 title、og 路径、sitemap xhtml 命名空间  

构建抽查：`dist/index.html` 与产品 `index.html` 含 canonical、hreflang、og:image；`dist/og/` 五张 PNG；`dist/sitemap.xml` 含 xhtml 命名空间。

## Out of scope

- 真实验证码与站长平台提交  
- 博客 / 关键词落地页 / `llms.txt`  
- 支持页 HTML FAQ 结构化抽取  
- favicon、Organization.logo 静态资源  
- Lighthouse 性能专项、RSS  

## Implementation sequence (for writing-plans)

1. `buildFaqPageLd` + head 的 image width/height + sitemap xhtml；配套单元测试。  
2. 制作四张新 OG PNG；接入 home 与各 builder（privacy/support 复用 chronobee）。  
3. 按定稿改三语 i18n meta。  
4. 落地页同时输出 SoftwareApplication + FAQPage。  
5. 更新 dist 断言；`npm test` 与 `test:i18n-dist`。
