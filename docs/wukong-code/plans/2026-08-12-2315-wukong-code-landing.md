# Wukong Code Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在现有 waytoai-pro Vite 站新增三语 `/wukong-code/` 产品页，以已选第 2 版视觉稿为基准，呈现 Wukong Code 的可靠软件工程工作流，并完成安装与 GitHub 转化。

**Architecture:** 沿用现有产品页架构：locale 文案对象经 `getWukongCodeMessages(locale)` 注入 `buildWukongCodeLanding(locale)`，Vite 中间件负责开发路由，`closeBundle` 写出三语静态 HTML。页面加载现有 `/css/chronobee-doc.css` Token 基座与新的 Wukong Code 页面 CSS，交互放入独立 ES module，SEO 复用现有 head、hreflang、JSON-LD 与 sitemap 工具。

**Tech Stack:** Vanilla HTML/CSS/ES Modules、Vite 6、Vitest 4、jsdom、现有 AI之道 Design System

## Global Constraints

- 视觉基准：`docs/wukong-code/specs/assets/wukong-code-landing-option-2.png`
- 设计规格：`docs/wukong-code/specs/2026-08-12-2306-wukong-code-landing-design.md`
- 文案源：`docs/wukong code/landing-zh.md`
- 路由：`/wukong-code/`、`/zh-TW/wukong-code/`、`/en/wukong-code/`
- 主 CTA：`https://github.com/wukongnotnull/wukong-code#支持的智能体与安装方法`
- 次 CTA：`https://github.com/wukongnotnull/wukong-code`
- 页面 CSS 只消费 `/css/chronobee-doc.css` 已有 L2/L3 Token；不得直接引用 `--swatch-*`
- 只使用 Sans / Serif / Mono 三种字体角色；不得新增字体
- 不使用渐变、阴影、玻璃拟态、吉祥物或 Wukong Code 新 Logo
- 关闭 JavaScript 后，主要内容、链接、流程阶段与对比信息仍可阅读
- 不修改 Vole、Vole for macOS 或 Chrono Bee 的视觉与行为
- 不新增运行时依赖

---

## File map

| File | Responsibility |
|---|---|
| `src/i18n/zh-CN/wukong-code-landing.js` | 简中事实源文案与流程数据 |
| `src/i18n/zh-TW/wukong-code-landing.js` | 繁中语义等价文案 |
| `src/i18n/en/wukong-code-landing.js` | 英文语义等价文案 |
| `src/i18n/get-wukong-code-messages.js` | locale catalog 选择器 |
| `src/pages/wukong-code/chrome.js` | 产品页顶栏与页脚 |
| `src/pages/wukong-code/build-landing.js` | 语义化静态 HTML 构建器 |
| `src/pages/wukong-code/interactions.js` | 流程展开与 Product Design 对比切换 |
| `src/pages/wukong-code/build-landing.test.js` | 文案、结构、locale、SEO 与无 JS 基线测试 |
| `src/pages/wukong-code/interactions.test.js` | jsdom 键盘与切换交互测试 |
| `public/css/wukong-code-landing.css` | 第 2 版视觉与响应式实现 |
| `src/pages/wukong-code/styles.test.js` | Token、禁用效果与响应式结构测试 |
| `vite.config.js` | 开发路由与三语静态产出 |
| `src/seo/sitemap.js` | 新增可索引路径 |
| `src/seo/sitemap.test.js` | 21 条 URL 与 Wukong Code 断言 |
| `scripts/assert-i18n-dist.mjs` | 三语构建产物与 sitemap 断言 |

---

### Task 1: Three-locale message catalogs

**Files:**
- Create: `src/i18n/zh-CN/wukong-code-landing.js`
- Create: `src/i18n/zh-TW/wukong-code-landing.js`
- Create: `src/i18n/en/wukong-code-landing.js`
- Create: `src/i18n/get-wukong-code-messages.js`
- Create: `src/pages/wukong-code/build-landing.test.js`

**Interfaces:**
- Produces: `getWukongCodeMessages(locale) => { common, wukongCodeLanding }`
- Produces: locale objects with stable keys `meta`, `actions`, `links`, `hero`, `pipeline`, `pain`, `capabilities`, `evidence`, `productDesign`, `compare`, `environments`, `close`, `footer`
- Consumes: existing `common` catalogs and `DEFAULT_LOCALE`

- [ ] **Step 1: Write the failing catalog tests**

Create `src/pages/wukong-code/build-landing.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { getWukongCodeMessages } from '../../i18n/get-wukong-code-messages.js'

describe('getWukongCodeMessages', () => {
  it('returns complete localized Wukong Code catalogs', () => {
    const zh = getWukongCodeMessages('zh-CN').wukongCodeLanding
    const tw = getWukongCodeMessages('zh-TW').wukongCodeLanding
    const en = getWukongCodeMessages('en').wukongCodeLanding

    expect(zh.hero.title).toBe('让编程智能体像工程师一样工作')
    expect(tw.hero.title).toBe('讓程式設計智能體像工程師一樣工作')
    expect(en.hero.title).toBe('Make coding agents work like engineers')
    expect(zh.pipeline.stages).toHaveLength(7)
    expect(tw.pipeline.stages).toHaveLength(7)
    expect(en.pipeline.stages).toHaveLength(7)
    expect(zh.capabilities.items).toHaveLength(6)
    expect(zh.environments.items).toHaveLength(10)
  })

  it('falls back to zh-CN for an unknown locale', () => {
    const { wukongCodeLanding } = getWukongCodeMessages('fr')
    expect(wukongCodeLanding.hero.title).toBe('让编程智能体像工程师一样工作')
  })
})
```

- [ ] **Step 2: Run the test to verify RED**

Run: `npx vitest run src/pages/wukong-code/build-landing.test.js`

Expected: FAIL with `Cannot find module '../../i18n/get-wukong-code-messages.js'`.

- [ ] **Step 3: Add the simplified Chinese catalog**

Create `src/i18n/zh-CN/wukong-code-landing.js` with this complete object shape and literal content:

```js
export const wukongCodeLanding = {
  meta: {
    title: 'Wukong Code｜让编程智能体像工程师一样工作',
    description: '面向编程智能体的软件开发方法论，从需求探索、设计规划到TDD、代码评审与最终验证。',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Wukong Code',
  actions: {
    install: '立即安装',
    github: '查看GitHub',
    installFull: '立即安装Wukong Code',
  },
  links: {
    install: 'https://github.com/wukongnotnull/wukong-code#支持的智能体与安装方法',
    github: 'https://github.com/wukongnotnull/wukong-code',
    docs: 'https://github.com/wukongnotnull/wukong-code/blob/main/README.zh-CN.md',
  },
  hero: {
    eyebrow: 'Wukong Code',
    title: '让编程智能体像工程师一样工作',
    lead: '面向编程智能体的软件开发方法论。',
    detail: '从需求探索、设计规划到TDD、代码评审与最终验证，让AI不只会生成代码，更能完成可靠的软件工程。',
    trust: '26个顶层技能 · 10种开发环境 · 核心零依赖 · MIT开源',
  },
  pipeline: {
    aria: '从需求探索到可靠交付的工程流水线',
    fallback: '未通过则回到对应阶段补充证据',
    stages: [
      { key: 'discover', title: '需求探索', detail: '澄清目标、边界与验收标准', output: '需求说明' },
      { key: 'design', title: '设计确认', detail: '比较方案并获得确认', output: '设计规格' },
      { key: 'plan', title: '实施计划', detail: '拆分任务、风险与验证命令', output: '实施计划' },
      { key: 'tdd', title: 'TDD', detail: 'RED → GREEN → REFACTOR', output: '通过测试', states: ['RED', 'GREEN', 'REFACTOR'] },
      { key: 'review', title: '代码评审', detail: '检查需求符合度与代码质量', output: '评审记录', status: 'evidence attached' },
      { key: 'verify', title: '最终验证', detail: '运行最新测试、构建与复现', output: '验证记录', status: 'PASS' },
      { key: 'integrate', title: '合并 / PR / 保留分支', detail: '由你决定最终集成方式', output: '可靠交付' },
    ],
  },
  pain: {
    kicker: '痛点',
    title: 'AI写得很快，交付却未必可靠',
    items: ['需求还没说清，代码已经生成。', 'Bug没有定位，修改全靠猜测。', '测试还没运行，智能体已经宣布完成。'],
    close: 'Wukong Code为编程智能体补上缺失的工程流程，让每一次实现都有设计、测试与验证依据。',
  },
  capabilities: {
    kicker: '核心能力',
    title: '把可靠的软件工程变成默认工作方式',
    items: [
      { title: '先设计，再编码', body: '先澄清目标、比较方案并获得确认，减少方向错误带来的返工。' },
      { title: '真正的测试驱动开发', body: '遵循RED–GREEN–REFACTOR，先看到失败，再完成最小实现。' },
      { title: '系统化调试', body: '先复现问题、收集证据、追踪根因，再提出修复方案。' },
      { title: '全程评审', body: '持续检查需求符合度与代码质量，及时发现实现偏差。' },
      { title: '验证后再宣布完成', body: '没有最新的测试、构建或复现结果，就不把判断当成结论。' },
      { title: '按任务自动触发', body: '无需反复输入特殊提示词，技能会根据上下文选择合适的工作流。' },
    ],
  },
  evidence: {
    kicker: '交付证据',
    title: '从想法到可靠交付',
    lead: '简单任务保持简单，复杂任务获得足够的工程约束。',
    command: '$ wukong run --task feature',
    lines: ['需求探索 ........ ✓', '设计确认 ........ ✓', '实施计划 ........ ✓', 'TDD（RED）....... ✓', 'TDD（GREEN）..... ✓', '代码评审 ........ ✓  evidence attached', '最终验证 ........ ✓  PASS', '合并 / PR ........ ready'],
    checks: [
      { label: '单元测试', value: '通过' },
      { label: '集成测试', value: '通过' },
      { label: '代码评审', value: '已完成' },
      { label: '最新构建', value: '通过' },
    ],
  },
  productDesign: {
    kicker: '产品设计',
    title: 'Product Design，也在同一条工作流里',
    lead: '从产品研究、体验审计和视觉探索，到URL或视觉稿转前端，再到Design QA。',
    stages: [
      { label: 'VISUAL EXPLORE', title: '选择设计方向' },
      { label: 'BUILD', title: '实现真实界面' },
      { label: 'DESIGN QA', title: '对比真实渲染' },
    ],
    mockLabel: '视觉稿',
    renderLabel: '真实渲染',
    toggleLabel: '切换对比视图',
  },
  compare: {
    kicker: '方法对比',
    title: '不只是提示词模板',
    caption: '普通提示词与Wukong Code的工作方式对比',
    headers: { dimension: '维度', prompt: '普通提示词', wukong: 'Wukong Code' },
    rows: [
      { dimension: '触发方式', prompt: '依赖手动提醒', wukong: '根据任务自动触发' },
      { dimension: '关注范围', prompt: '关注代码生成', wukong: '覆盖完整交付流程' },
      { dimension: '调试方式', prompt: '调试依赖猜测', wukong: '先调查根因' },
      { dimension: '完成标准', prompt: '完成依赖判断', wukong: '完成需要验证证据' },
    ],
  },
  environments: {
    kicker: '支持环境',
    title: '在你熟悉的环境中使用',
    lead: '核心零依赖，不替项目安装工具，不覆盖仓库已有命令。',
    items: ['Antigravity', 'Claude Code', 'Codex App', 'Codex CLI', 'Cursor', 'Factory Droid', 'GitHub Copilot CLI', 'Kimi Code', 'OpenCode', 'Pi'],
  },
  close: {
    kicker: '下一步',
    title: '代码可以快速生成，工程质量不能依靠运气',
    lead: '让智能体在正确的时间做正确的事，让你的判断出现在关键节点。',
    statement: 'Wukong Code，让AI生成的不只是代码，而是更值得信任的交付。',
  },
  footer: {
    backHome: '返回官网',
    tagline: 'WUKONG CODE · MIT · © 悟空非空也',
  },
}
```

- [ ] **Step 4: Add semantically equivalent zh-TW and English catalogs**

Create the two files with the identical key structure. Use these literal translations for every visible heading and preserve the arrays, links, stage keys, status tokens, environment names, and counts from zh-CN:

```js
// src/i18n/zh-TW/wukong-code-landing.js — visible-string map
const text = {
  heroTitle: '讓程式設計智能體像工程師一樣工作',
  heroLead: '面向程式設計智能體的軟體開發方法論。',
  painTitle: 'AI寫得很快，交付卻未必可靠',
  capabilityTitle: '把可靠的軟體工程變成預設工作方式',
  evidenceTitle: '從想法到可靠交付',
  productDesignTitle: 'Product Design，也在同一條工作流程裡',
  compareTitle: '不只是提示詞範本',
  environmentsTitle: '在你熟悉的環境中使用',
  closeTitle: '程式碼可以快速生成，工程品質不能依靠運氣',
}

// src/i18n/en/wukong-code-landing.js — visible-string map
const text = {
  heroTitle: 'Make coding agents work like engineers',
  heroLead: 'A software development methodology for coding agents.',
  painTitle: 'AI writes fast. Reliable delivery is another matter.',
  capabilityTitle: 'Make reliable software engineering the default',
  evidenceTitle: 'From idea to reliable delivery',
  productDesignTitle: 'Product Design belongs in the same workflow',
  compareTitle: 'More than a prompt template',
  environmentsTitle: 'Use it in the environments you already know',
  closeTitle: 'Code can be generated quickly. Engineering quality cannot depend on luck.',
}
```

The final exported objects must not import or re-export the zh-CN catalog. Translate all prose fields, while keeping `RED`, `GREEN`, `REFACTOR`, `PASS`, URLs, environment names, and the seven stage `key` values unchanged.

- [ ] **Step 5: Implement the catalog selector**

Create `src/i18n/get-wukong-code-messages.js`:

```js
import { common as commonZhCN } from './zh-CN/common.js'
import { wukongCodeLanding as landingZhCN } from './zh-CN/wukong-code-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { wukongCodeLanding as landingZhTW } from './zh-TW/wukong-code-landing.js'
import { common as commonEn } from './en/common.js'
import { wukongCodeLanding as landingEn } from './en/wukong-code-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, wukongCodeLanding: landingZhCN },
  'zh-TW': { common: commonZhTW, wukongCodeLanding: landingZhTW },
  en: { common: commonEn, wukongCodeLanding: landingEn },
}

export function getWukongCodeMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
```

- [ ] **Step 6: Run the focused test and commit**

Run: `npx vitest run src/pages/wukong-code/build-landing.test.js`

Expected: 2 tests PASS.

```bash
git add src/i18n/zh-CN/wukong-code-landing.js src/i18n/zh-TW/wukong-code-landing.js src/i18n/en/wukong-code-landing.js src/i18n/get-wukong-code-messages.js src/pages/wukong-code/build-landing.test.js
git commit -m "feat: add Wukong Code landing copy"
```

---

### Task 2: Semantic landing builder and product chrome

**Files:**
- Create: `src/pages/wukong-code/chrome.js`
- Create: `src/pages/wukong-code/build-landing.js`
- Modify: `src/pages/wukong-code/build-landing.test.js`

**Interfaces:**
- Consumes: `getWukongCodeMessages`, `localePath`, `fontLinksHtml`, `renderSeoHead`, `buildSoftwareApplicationLd`
- Produces: `buildWukongCodeLanding(locale = DEFAULT_LOCALE) => string`
- Produces: `renderWukongCodeTopbar(...) => string`, `renderWukongCodeFooter(...) => string`

- [ ] **Step 1: Add failing builder assertions**

Append to `src/pages/wukong-code/build-landing.test.js`:

```js
import { buildWukongCodeLanding } from './build-landing.js'

describe('buildWukongCodeLanding', () => {
  it('renders semantic zh-CN content and external CTAs', () => {
    const html = buildWukongCodeLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('<h1>让编程智能体像工程师一样工作</h1>')
    expect(html).toContain('<ol class="wc-pipeline"')
    expect(html).toContain('data-stage="tdd"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('<table class="wc-compare-table">')
    expect(html).toContain('github.com/wukongnotnull/wukong-code')
    expect(html).toContain('rel="noopener noreferrer"')
  })

  it('renders locale-prefixed product links and localized copy', () => {
    const en = buildWukongCodeLanding('en')
    const tw = buildWukongCodeLanding('zh-TW')
    expect(en).toContain('href="/en/wukong-code/"')
    expect(en).toContain('Make coding agents work like engineers')
    expect(tw).toContain('href="/zh-TW/wukong-code/"')
    expect(tw).toContain('讓程式設計智能體像工程師一樣工作')
  })

  it('includes canonical, hreflang and DeveloperApplication JSON-LD', () => {
    const html = buildWukongCodeLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/wukong-code/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/wukong-code/"')
    expect(html).toContain('"name":"Wukong Code"')
    expect(html).toContain('"applicationCategory":"DeveloperApplication"')
    expect(html).toContain('"operatingSystem":"Cross-platform"')
  })

  it('keeps all core information readable before JavaScript runs', () => {
    const html = buildWukongCodeLanding('zh-CN')
    expect(html).toContain('需求探索')
    expect(html).toContain('RED → GREEN → REFACTOR')
    expect(html).toContain('视觉稿')
    expect(html).toContain('真实渲染')
  })
})
```

- [ ] **Step 2: Run the test to verify RED**

Run: `npx vitest run src/pages/wukong-code/build-landing.test.js`

Expected: FAIL because `build-landing.js` is missing.

- [ ] **Step 3: Implement product chrome**

Create `src/pages/wukong-code/chrome.js`:

```js
import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderLangSwitcher } from '../../i18n/lang-switcher.js'

export function renderWukongCodeTopbar({ locale, brandHomeLabel, productLabel, langSwitcher }) {
  const pathname = localePath(locale, '/wukong-code/')
  return `<header class="doc-topbar">
    <div class="doc-topbar-inner wc-shell">
      <div class="doc-brand-group">
        <a class="doc-brand" href="${escapeAttr(localePath(locale, '/'))}">
          <img class="doc-brand-mark" src="/favicon.svg" width="28" height="28" alt="" aria-hidden="true">
          ${escapeHtml(brandHomeLabel)}
        </a>
        <a class="doc-product" href="${escapeAttr(pathname)}">${escapeHtml(productLabel)}</a>
      </div>
      ${renderLangSwitcher({ locale, pathname, labels: langSwitcher })}
    </div>
  </header>`
}

export function renderWukongCodeFooter({ locale, labels }) {
  return `<footer class="wc-footer">
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
```

- [ ] **Step 4: Implement the builder with semantic renderer helpers**

Create `src/pages/wukong-code/build-landing.js`. Export only `buildWukongCodeLanding`; keep these internal helpers in the same file:

```js
function renderPipeline(stages) {
  return stages.map((stage) => {
    const detailId = `wc-stage-${stage.key}`
    const states = stage.states
      ? `<ul class="wc-tdd-states">${stage.states.map((state) => `<li>${escapeHtml(state)}</li>`).join('')}</ul>`
      : ''
    const status = stage.status
      ? `<span class="wc-stage-status">${escapeHtml(stage.status)}</span>`
      : ''
    return `<li class="wc-stage" data-stage="${escapeAttr(stage.key)}" data-expanded="false">
      <button class="wc-stage-trigger" type="button" aria-expanded="false" aria-controls="${escapeAttr(detailId)}">
        <span class="wc-stage-title">${escapeHtml(stage.title)}</span>
        <span class="wc-stage-output">${escapeHtml(stage.output)}</span>
      </button>
      <div class="wc-stage-detail" id="${escapeAttr(detailId)}">
        <div><p>${escapeHtml(stage.detail)}</p>${states}${status}</div>
      </div>
    </li>`
  }).join('\n')
}

function renderCapabilities(items) {
  return items.map((item, index) => `<li>
    <span class="wc-capability-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
    <div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></div>
  </li>`).join('\n')
}

function renderEvidenceLines(lines) {
  return lines.map((line) => `<li><code>${escapeHtml(line)}</code></li>`).join('\n')
}

function renderCompareRows(rows) {
  return rows.map((row) => `<tr>
    <th scope="row">${escapeHtml(row.dimension)}</th>
    <td data-label="prompt">${escapeHtml(row.prompt)}</td>
    <td data-label="wukong">${escapeHtml(row.wukong)}</td>
  </tr>`).join('\n')
}
```

The returned document must use this exact section order and IDs:

```html
<main>
  <section class="wc-hero" id="top">...</section>
  <section class="wc-section wc-pain" id="pain">...</section>
  <section class="wc-section" id="capabilities">...</section>
  <section class="wc-evidence theme-dark" id="delivery">...</section>
  <section class="wc-section" id="product-design">...</section>
  <section class="wc-section" id="compare">...</section>
  <section class="wc-section wc-environments" id="environments">...</section>
  <section class="wc-close theme-dark" id="cta">...</section>
</main>
```

Use `escapeHtml` for all text nodes and `escapeAttr` for all attributes. Pipeline items must follow this literal pattern so interaction and accessibility tests have a stable contract:

```js
const detailId = `wc-stage-${escapeAttr(stage.key)}`
return `<li class="wc-stage" data-stage="${escapeAttr(stage.key)}">
  <button class="wc-stage-trigger" type="button" aria-expanded="false" aria-controls="${detailId}">
    <span class="wc-stage-title">${escapeHtml(stage.title)}</span>
    <span class="wc-stage-output">${escapeHtml(stage.output)}</span>
  </button>
  <div class="wc-stage-detail" id="${detailId}">
    <p>${escapeHtml(stage.detail)}</p>
    ${stage.states ? `<ul class="wc-tdd-states">${stage.states.map((state) => `<li>${escapeHtml(state)}</li>`).join('')}</ul>` : ''}
    ${stage.status ? `<span class="wc-stage-status">${escapeHtml(stage.status)}</span>` : ''}
  </div>
</li>`
```

Product Design comparison must render both panels in HTML and mark the default state on the wrapper:

```html
<div class="wc-design-compare" data-compare-state="split">
  <button type="button" class="wc-compare-toggle" aria-pressed="false">...</button>
  <div class="wc-design-panel" data-view="mock">...</div>
  <div class="wc-design-panel" data-view="render">...</div>
</div>
```

Head and scripts:

```html
<link href="/css/chronobee-doc.css" rel="stylesheet">
<link href="/css/wukong-code-landing.css" rel="stylesheet">
...
<script type="module" src="/pages/wukong-code/interactions.js"></script>
```

SEO call:

```js
const path = '/wukong-code/'
const seo = renderSeoHead({
  locale,
  path,
  title: t.meta.title,
  description: t.meta.description,
  jsonLd: buildSoftwareApplicationLd({
    locale,
    path,
    name: 'Wukong Code',
    description: t.meta.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Cross-platform',
  }),
  extraHead: SEO_VERIFICATION_COMMENT,
})
```

- [ ] **Step 5: Run the focused test and commit**

Run: `npx vitest run src/pages/wukong-code/build-landing.test.js`

Expected: 6 tests PASS.

```bash
git add src/pages/wukong-code/chrome.js src/pages/wukong-code/build-landing.js src/pages/wukong-code/build-landing.test.js
git commit -m "feat: build Wukong Code landing markup"
```

---

### Task 3: Pipeline interactions and progressive enhancement

**Files:**
- Create: `src/pages/wukong-code/interactions.js`
- Create: `src/pages/wukong-code/interactions.test.js`

**Interfaces:**
- Produces: `initWukongCodeInteractions(root = document) => () => void`
- Consumes: `.wc-stage-trigger`, `.wc-stage`, `.wc-compare-toggle`, `.wc-design-compare`

- [ ] **Step 1: Write failing jsdom tests**

Create `src/pages/wukong-code/interactions.test.js`:

```js
// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { initWukongCodeInteractions } from './interactions.js'

afterEach(() => { document.body.innerHTML = '' })

describe('initWukongCodeInteractions', () => {
  it('toggles one pipeline detail without hiding its fallback content', () => {
    document.body.innerHTML = `<li class="wc-stage" data-expanded="false">
      <button class="wc-stage-trigger" aria-expanded="false">TDD</button>
      <div class="wc-stage-detail">RED → GREEN → REFACTOR</div>
    </li>`
    initWukongCodeInteractions(document)
    document.querySelector('button').click()
    expect(document.querySelector('.wc-stage').dataset.expanded).toBe('true')
    expect(document.querySelector('button').getAttribute('aria-expanded')).toBe('true')
    expect(document.querySelector('.wc-stage-detail').textContent).toContain('RED')
  })

  it('cycles the design comparison between split and render', () => {
    document.body.innerHTML = `<div class="wc-design-compare" data-compare-state="split">
      <button class="wc-compare-toggle" aria-pressed="false">toggle</button>
    </div>`
    initWukongCodeInteractions(document)
    document.querySelector('button').click()
    expect(document.querySelector('.wc-design-compare').dataset.compareState).toBe('render')
    expect(document.querySelector('button').getAttribute('aria-pressed')).toBe('true')
  })

  it('returns cleanup that removes event listeners', () => {
    document.body.innerHTML = `<button class="wc-stage-trigger" aria-expanded="false">TDD</button>`
    const cleanup = initWukongCodeInteractions(document)
    cleanup()
    document.querySelector('button').click()
    expect(document.querySelector('button').getAttribute('aria-expanded')).toBe('false')
  })
})
```

- [ ] **Step 2: Run the test to verify RED**

Run: `npx vitest run src/pages/wukong-code/interactions.test.js`

Expected: FAIL because `interactions.js` is missing.

- [ ] **Step 3: Implement delegated interactions**

Create `src/pages/wukong-code/interactions.js`:

```js
export function initWukongCodeInteractions(root = document) {
  const onClick = (event) => {
    const stageButton = event.target.closest?.('.wc-stage-trigger')
    if (stageButton && root.contains(stageButton)) {
      const stage = stageButton.closest('.wc-stage')
      const expanded = stageButton.getAttribute('aria-expanded') === 'true'
      stageButton.setAttribute('aria-expanded', String(!expanded))
      if (stage) stage.dataset.expanded = String(!expanded)
      return
    }

    const toggle = event.target.closest?.('.wc-compare-toggle')
    if (!toggle || !root.contains(toggle)) return
    const compare = toggle.closest('.wc-design-compare')
    if (!compare) return
    const showRender = compare.dataset.compareState !== 'render'
    compare.dataset.compareState = showRender ? 'render' : 'split'
    toggle.setAttribute('aria-pressed', String(showRender))
  }

  root.addEventListener('click', onClick)
  return () => root.removeEventListener('click', onClick)
}

if (typeof document !== 'undefined') {
  initWukongCodeInteractions(document)
}
```

- [ ] **Step 4: Run focused tests and commit**

Run: `npx vitest run src/pages/wukong-code/interactions.test.js`

Expected: 3 tests PASS.

```bash
git add src/pages/wukong-code/interactions.js src/pages/wukong-code/interactions.test.js
git commit -m "feat: add Wukong Code landing interactions"
```

---

### Task 4: Selected visual system and responsive behavior

**Files:**
- Create: `public/css/wukong-code-landing.css`
- Create: `src/pages/wukong-code/styles.test.js`

**Interfaces:**
- Consumes: semantic tokens from `/css/chronobee-doc.css`
- Produces: `.wc-*` desktop, tablet, mobile, reduced-motion, and enhanced-state rules

- [ ] **Step 1: Write failing CSS contract tests**

Create `src/pages/wukong-code/styles.test.js`:

```js
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(process.cwd(), 'public/css/wukong-code-landing.css'), 'utf8')

describe('Wukong Code landing CSS', () => {
  it('uses semantic tokens and avoids banned visual effects', () => {
    expect(css).not.toMatch(/--swatch-/)
    expect(css).not.toMatch(/box-shadow\s*:/)
    expect(css).not.toMatch(/(?:linear|radial)-gradient\(/)
    expect(css).toContain('var(--background)')
    expect(css).toContain('var(--accent)')
  })

  it('defines desktop pipeline, mobile timeline and reduced motion', () => {
    expect(css).toMatch(/\.wc-pipeline\s*\{[^}]*grid-template-columns/s)
    expect(css).toMatch(/@media\s*\(max-width:\s*760px\)/)
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/)
    expect(css).toMatch(/\.wc-stage\[data-expanded="true"\]/)
  })

  it('uses the three approved font roles', () => {
    expect(css).toContain('var(--font-sans)')
    expect(css).toContain('var(--font-serif)')
    expect(css).toContain('var(--font-mono)')
    expect(css).not.toMatch(/font-family:\s*['"][^v]/)
  })
})
```

- [ ] **Step 2: Run the test to verify RED**

Run: `npx vitest run src/pages/wukong-code/styles.test.js`

Expected: FAIL with `ENOENT` for `public/css/wukong-code-landing.css`.

- [ ] **Step 3: Implement the complete page stylesheet**

Create `public/css/wukong-code-landing.css` with these required contracts:

```css
body.wc-landing { color: var(--text); background: var(--background); }
.wc-shell { width: min(100% - 2rem, 64rem); margin-inline: auto; }
.wc-hero { padding: var(--space-10) 0 var(--space-8); border-bottom: var(--border-w) solid var(--border); }
.wc-hero-copy { max-width: 44rem; margin-inline: auto; text-align: center; }
.wc-hero h1 { margin: 0; font: var(--fw-bold) var(--fs-display-l)/var(--lh-tight) var(--font-sans); text-wrap: balance; }
.wc-hero p { font-family: var(--font-serif); text-wrap: pretty; }
.wc-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
.wc-button { min-height: 3rem; padding: var(--space-3) var(--space-6); border: var(--border-w) solid var(--btn-border); border-radius: var(--radius-md); background: var(--btn-bg); color: var(--btn-text); font-family: var(--font-sans); text-decoration: none; }
.wc-button-primary { --btn-bg: var(--button-primary-bg); --btn-border: var(--button-primary-border); --btn-text: var(--button-primary-text); }
.wc-button-secondary { --btn-bg: var(--button-secondary-bg); --btn-border: var(--button-secondary-border); --btn-text: var(--button-secondary-text); }
.wc-pipeline-wrap { margin-top: var(--space-8); padding: var(--space-4); border: var(--border-w) solid var(--border); border-radius: var(--radius-md); background: var(--card-faded); }
.wc-pipeline { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); list-style: none; margin: 0; padding: 0; }
.wc-stage { position: relative; min-width: 0; border-inline-end: var(--border-w) solid var(--border); }
.wc-stage:last-child { border-inline-end: 0; }
.wc-stage-trigger { width: 100%; min-height: 5rem; padding: var(--space-3); border: 0; background: transparent; color: var(--text); text-align: start; cursor: pointer; }
.wc-stage-title { display: block; font-family: var(--font-sans); font-weight: var(--fw-semibold); }
.wc-stage-output, .wc-stage-detail, .wc-stage-status { font-family: var(--font-mono); font-size: var(--fs-detail-xs); }
.wc-stage-detail { display: grid; grid-template-rows: 0fr; overflow: hidden; padding-inline: var(--space-3); transition: grid-template-rows var(--dur-slow) var(--ease); }
.wc-stage[data-expanded="true"] .wc-stage-detail { grid-template-rows: 1fr; padding-bottom: var(--space-3); }
.wc-tdd-states { display: flex; flex-wrap: wrap; gap: var(--space-1); list-style: none; margin: var(--space-2) 0 0; padding: 0; color: var(--accent-strong); }
.wc-section, .wc-evidence, .wc-close { padding: var(--section-md) 0; border-bottom: var(--border-w) solid var(--border); }
.wc-kicker { font-family: var(--font-mono); font-size: var(--fs-detail-xs); letter-spacing: var(--ls-caps); text-transform: uppercase; color: var(--accent-strong); }
.wc-section h2, .wc-evidence h2, .wc-close h2 { font: var(--fw-semibold) var(--fs-display-m)/var(--lh-tight) var(--font-sans); text-wrap: balance; }
.wc-pain-list, .wc-capability-list, .wc-environment-list { list-style: none; margin: 0; padding: 0; }
.wc-pain-list li { padding: var(--space-4) 0; border-bottom: var(--border-w) solid var(--border); font: var(--fw-regular) var(--fs-para-l)/var(--lh-normal) var(--font-serif); }
.wc-capability-layout { display: grid; grid-template-columns: minmax(14rem, .8fr) minmax(0, 1.4fr); gap: var(--space-8); align-items: start; }
.wc-capability-head { position: sticky; top: var(--space-6); }
.wc-capability-list li { display: grid; grid-template-columns: 3rem 1fr; gap: var(--space-4); padding: var(--space-5) 0; border-bottom: var(--border-w) solid var(--border); }
.wc-capability-number { font-family: var(--font-mono); color: var(--accent-strong); }
.wc-capability-list p, .wc-section-lead { font-family: var(--font-serif); color: var(--text-muted); }
.wc-evidence-grid { display: grid; grid-template-columns: .8fr 1.4fr .7fr; gap: var(--space-5); }
.wc-terminal, .wc-verification { border: var(--border-w) solid var(--border); border-radius: var(--radius-md); }
.wc-terminal code, .wc-verification { font-family: var(--font-mono); font-size: var(--fs-detail-xs); }
.wc-design-layout { display: grid; grid-template-columns: .7fr 1.3fr; gap: var(--space-7); align-items: center; }
.wc-design-stages { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); }
.wc-design-compare { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-3); }
.wc-design-panel { min-height: 14rem; padding: var(--space-4); border: var(--border-w) solid var(--border); background: var(--card); }
.wc-design-compare[data-compare-state="render"] [data-view="mock"] { opacity: .4; }
.wc-compare-table { width: 100%; border-collapse: collapse; font-family: var(--font-serif); }
.wc-compare-table th, .wc-compare-table td { padding: var(--space-3); border: var(--border-w) solid var(--border); text-align: start; }
.wc-environment-list { display: grid; grid-template-columns: repeat(5, 1fr); }
.wc-environment-list li { padding: var(--space-3); border-bottom: var(--border-w) solid var(--border); font-family: var(--font-mono); }
.wc-close-grid { display: grid; grid-template-columns: 1.3fr .7fr; gap: var(--space-7); align-items: end; }
.wc-footer { display: flex; justify-content: space-between; gap: var(--space-4); padding: var(--space-5) 0; border-top: var(--border-w) solid var(--border); font-family: var(--font-mono); font-size: var(--fs-detail-xs); }

@media (max-width: 900px) {
  .wc-pipeline { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .wc-evidence-grid { grid-template-columns: 1fr 1fr; }
  .wc-evidence-copy { grid-column: 1 / -1; }
  .wc-environment-list { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 760px) {
  .wc-shell { width: min(100% - 1.5rem, 64rem); }
  .wc-pipeline { display: block; }
  .wc-stage { border-inline-end: 0; border-bottom: var(--border-w) solid var(--border); }
  .wc-capability-layout, .wc-evidence-grid, .wc-design-layout, .wc-close-grid { grid-template-columns: 1fr; }
  .wc-capability-head { position: static; }
  .wc-design-stages, .wc-design-compare { grid-template-columns: 1fr; }
  .wc-compare-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .wc-compare-table tr, .wc-compare-table th, .wc-compare-table td { display: block; }
  .wc-compare-table tr { padding: var(--space-3) 0; border-bottom: var(--border-w) solid var(--border); }
  .wc-compare-table th, .wc-compare-table td { border: 0; padding: var(--space-1) 0; }
  .wc-footer { flex-direction: column; }
}

@media (prefers-reduced-motion: reduce) {
  .wc-stage-detail, .wc-design-panel { transition: none; }
}
```

Add these visual-detail rules immediately after the structural contract:

```css
.wc-hero-eyebrow, .wc-hero-trust { font-family: var(--font-mono); color: var(--text-muted); }
.wc-hero-eyebrow { letter-spacing: var(--ls-caps); text-transform: uppercase; }
.wc-hero-lead { margin: var(--space-3) auto 0; max-width: 32em; font-size: var(--fs-para-s); color: var(--text-muted); }
.wc-hero-detail { margin: var(--space-3) auto 0; max-width: 40em; font-size: var(--fs-para-xs); }
.wc-hero-trust { margin-top: var(--space-4); font-size: var(--fs-detail-xs); }
.wc-actions { margin-top: var(--space-5); }
.wc-button:hover, .wc-button:focus-visible { background: var(--btn-bg-hover); border-color: var(--btn-border-hover); color: var(--btn-text-hover); }
.wc-button-primary { --btn-bg-hover: var(--button-primary-bg-hover); --btn-border-hover: var(--button-primary-border-hover); --btn-text-hover: var(--button-primary-text-hover); }
.wc-button-secondary { --btn-bg-hover: var(--button-secondary-bg-hover); --btn-border-hover: var(--button-secondary-border-hover); --btn-text-hover: var(--button-secondary-text-hover); }
.wc-button:focus-visible, .wc-stage-trigger:focus-visible, .wc-compare-toggle:focus-visible { outline: var(--focus-w) solid var(--accent); outline-offset: var(--focus-offset); }
.wc-stage:not(:last-child)::after { content: '→'; position: absolute; inset-inline-end: -.55rem; top: 2.2rem; z-index: 1; padding: 0 .15rem; background: var(--card-faded); color: var(--accent-strong); font-family: var(--font-mono); }
.wc-stage-trigger:hover { background: var(--card-faded-hover); }
.wc-stage-status { display: inline-block; margin-top: var(--space-2); padding: var(--space-1) var(--space-2); border: var(--border-w) solid var(--accent); border-radius: var(--radius-sm); color: var(--accent-strong); }
.wc-evidence.theme-dark, .wc-close.theme-dark { color: var(--text); background: var(--background); }
.wc-terminal-head { padding: var(--space-2) var(--space-3); border-bottom: var(--border-w) solid var(--border); color: var(--accent-strong); font-family: var(--font-mono); }
.wc-terminal ol, .wc-verification ul { list-style: none; margin: 0; padding: var(--space-3); }
.wc-terminal li, .wc-verification li { padding: var(--space-1) 0; }
.wc-verification li { display: flex; justify-content: space-between; gap: var(--space-3); border-bottom: var(--border-w) solid var(--border); }
.wc-design-stage { padding-top: var(--space-3); border-top: var(--border-w) solid var(--accent); }
.wc-design-stage-label { font-family: var(--font-mono); color: var(--accent-strong); }
.wc-compare-toggle { grid-column: 1 / -1; justify-self: end; border: var(--border-w) solid var(--border); border-radius: var(--radius-md); padding: var(--space-2) var(--space-3); background: transparent; color: var(--text); font-family: var(--font-sans); cursor: pointer; }
.wc-design-panel-label { font-family: var(--font-mono); font-size: var(--fs-detail-xs); color: var(--text-muted); }
.wc-design-row { height: .6rem; margin-top: var(--space-3); border-bottom: var(--border-w) solid var(--border); }
.wc-design-row-accent { border-color: var(--accent); }
.wc-compare-table tbody tr:hover { background: var(--card-faded); }
.wc-environments { background: var(--surface); }
.wc-close-statement { padding-inline-start: var(--space-4); border-inline-start: var(--border-w) solid var(--accent); font-family: var(--font-serif); }

@media (max-width: 760px) {
  .wc-stage:not(:last-child)::after { content: '↓'; inset-inline-end: var(--space-3); top: auto; bottom: -.7rem; background: var(--card-faded); }
  .wc-actions { align-items: stretch; }
  .wc-button { flex: 1 1 12rem; }
  .wc-environment-list { grid-template-columns: 1fr; }
}
```

- [ ] **Step 4: Run focused tests and commit**

Run: `npx vitest run src/pages/wukong-code/styles.test.js src/pages/wukong-code/build-landing.test.js`

Expected: all tests PASS.

```bash
git add public/css/wukong-code-landing.css src/pages/wukong-code/styles.test.js
git commit -m "feat: style Wukong Code landing page"
```

---

### Task 5: Vite routing, sitemap and built output

**Files:**
- Modify: `vite.config.js`
- Modify: `src/seo/sitemap.js`
- Modify: `src/seo/sitemap.test.js`
- Modify: `scripts/assert-i18n-dist.mjs`

**Interfaces:**
- Consumes: `buildWukongCodeLanding(locale)` and `localePath(locale, '/wukong-code/')`
- Produces: dev responses and `dist/{locale-prefix}/wukong-code/index.html`
- Produces: sitemap with 7 indexable paths × 3 locales = 21 entries

- [ ] **Step 1: Write failing sitemap and dist assertions**

Update `src/seo/sitemap.test.js`:

```js
it('lists 21 indexable URLs including Wukong Code', () => {
  const entries = listIndexableEntries()
  expect(entries).toHaveLength(21)
  expect(entries.map((entry) => entry.url)).toContain('https://waytoai.cn/wukong-code/')
  expect(entries.map((entry) => entry.url)).toContain('https://waytoai.cn/en/wukong-code/')
  expect(entries.map((entry) => entry.url)).toContain('https://waytoai.cn/zh-TW/wukong-code/')
})
```

Add to `required` in `scripts/assert-i18n-dist.mjs`:

```js
'wukong-code/index.html',
'en/wukong-code/index.html',
'zh-TW/wukong-code/index.html',
```

Add to `sitemapLocs`:

```js
'https://waytoai.cn/wukong-code/',
'https://waytoai.cn/en/wukong-code/',
'https://waytoai.cn/zh-TW/wukong-code/',
```

Add to `checks`:

```js
{ file: 'wukong-code/index.html', include: ['让编程智能体像工程师一样工作', 'og:url" content="https://waytoai.cn/wukong-code/"'] },
{ file: 'en/wukong-code/index.html', include: ['Make coding agents work like engineers', 'og:url" content="https://waytoai.cn/en/wukong-code/"'] },
{ file: 'zh-TW/wukong-code/index.html', include: ['讓程式設計智能體像工程師一樣工作', 'og:url" content="https://waytoai.cn/zh-TW/wukong-code/"'] },
```

- [ ] **Step 2: Run tests to verify RED**

Run: `npx vitest run src/seo/sitemap.test.js`

Expected: FAIL because the entry count remains 18 and Wukong Code URLs are absent.

- [ ] **Step 3: Add the sitemap path**

Append to `INDEXABLE_PATHS` in `src/seo/sitemap.js`:

```js
'/wukong-code/',
```

- [ ] **Step 4: Add a Wukong Code emit plugin to Vite**

Import the builder in `vite.config.js`:

```js
import { buildWukongCodeLanding } from './src/pages/wukong-code/build-landing.js'
```

Add these functions before `prerenderHomePlugin()`:

```js
function wukongCodePagesForLocale(locale) {
  return [{ path: localePath(locale, '/wukong-code/'), html: buildWukongCodeLanding(locale) }]
}

function allWukongCodePages() {
  return LOCALES.flatMap(wukongCodePagesForLocale)
}

function matchWukongCodeRequest(urlPath) {
  const bare = urlPath.split('?')[0].split('#')[0]
  const normalized = bare.endsWith('/') || bare.endsWith('.html') ? bare : `${bare}/`
  return allWukongCodePages().find((page) =>
    normalized === page.path ||
    normalized === `${page.path}index.html` ||
    bare === page.path.slice(0, -1)
  )?.html ?? null
}

function emitWukongCodeI18nPlugin() {
  return {
    name: 'emit-wukong-code-i18n',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const html = matchWukongCodeRequest(req.url || '/')
        if (!html) return next()
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(html)
      })
    },
    closeBundle() {
      const outDir = resolve(__dirname, 'dist')
      for (const page of allWukongCodePages()) {
        const rel = page.path.replace(/^\//, '') + 'index.html'
        const full = resolve(outDir, rel)
        mkdirSync(resolve(full, '..'), { recursive: true })
        writeFileSync(full, page.html, 'utf8')
      }
    },
  }
}
```

Register `emitWukongCodeI18nPlugin()` after the Vole plugins in the `plugins` array.

- [ ] **Step 5: Run route, build and dist assertions**

Run:

```bash
npx vitest run src/seo/sitemap.test.js src/pages/wukong-code/build-landing.test.js
npm run test:i18n-dist
```

Expected: focused tests PASS, Vite build succeeds, and the script prints `i18n dist assertions passed`.

- [ ] **Step 6: Commit**

```bash
git add vite.config.js src/seo/sitemap.js src/seo/sitemap.test.js scripts/assert-i18n-dist.mjs
git commit -m "feat: emit Wukong Code locale routes"
```

---

### Task 6: Visual QA, responsive QA and completion verification

**Files:**
- Modify when differences are visible: `public/css/wukong-code-landing.css`
- Modify when semantic or copy differences are visible: `src/pages/wukong-code/build-landing.js`, `src/i18n/{zh-CN,zh-TW,en}/wukong-code-landing.js`
- Reference: `docs/wukong-code/specs/assets/wukong-code-landing-option-2.png`

**Interfaces:**
- Consumes: working local `/wukong-code/` page and selected visual target
- Produces: verified desktop and mobile render with no console errors or horizontal overflow

- [ ] **Step 1: Start the local preview**

Run: `npm run dev -- --host 127.0.0.1`

Expected: Vite reports the local URL and `/wukong-code/` responds with HTTP 200.

- [ ] **Step 2: Capture the same desktop viewport as the comparison target**

Use the in-app browser at `1440 × 1024`, open `/wukong-code/`, wait for fonts, and capture a full-page screenshot. Put the selected visual target and the real screenshot together in one visual comparison input.

Check and correct these visible relationships:

- Hero is centered and has comparable top/bottom breathing room.
- Pipeline is the dominant hero artifact and all seven stages are legible.
- The pain section is editorial, not three repetitive cards.
- The capability section uses a sticky left heading and numbered right rail.
- The evidence section is the strongest dark section and remains token-driven.
- Product Design shows mock and render states without device chrome.
- The comparison table and environment strip are compact and readable.
- Final CTA is visually strong without gradient or shadow.

Repeat capture and combined comparison once after fixes.

- [ ] **Step 3: Verify interaction and keyboard behavior**

In the in-app browser:

1. Tab to a pipeline stage, press Enter, and confirm `aria-expanded` changes to `true` and the detail expands.
2. Activate the Product Design comparison toggle and confirm the render state becomes dominant.
3. Tab through both CTA links and the locale switcher; every focus indicator must be visible.
4. Confirm external links open the expected GitHub URLs.

- [ ] **Step 4: Verify responsive layouts**

Check these viewports:

- `1440 × 1024`: seven-stage desktop pipeline.
- `834 × 1194`: four-column wrapped pipeline and two-column evidence region.
- `390 × 844`: vertical pipeline, single-column sections, stacked table rows.
- `320 × 700`: no horizontal overflow and all controls remain tappable.

At each viewport evaluate `document.documentElement.scrollWidth === document.documentElement.clientWidth`; expected result is `true`.

- [ ] **Step 5: Run complete automated verification**

Run:

```bash
npm test
npm run build
npm run test:i18n-dist
git diff --check
```

Expected:

- Vitest exits 0 with all tests passing.
- Vite build exits 0 and emits all three Wukong Code pages.
- i18n script prints `i18n dist assertions passed`.
- `git diff --check` emits no output.

- [ ] **Step 6: Final commit after visual corrections**

```bash
git add public/css/wukong-code-landing.css src/pages/wukong-code/build-landing.js src/i18n/zh-CN/wukong-code-landing.js src/i18n/zh-TW/wukong-code-landing.js src/i18n/en/wukong-code-landing.js
git commit -m "fix: align Wukong Code landing visual QA"
```

Skip this commit only when the visual comparison required no file changes; do not create an empty commit.
