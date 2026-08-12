# Vole for macOS Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在现有 waytoai-pro Vite 站落地 `/vole-macos/` 产品页：文案来自 `docs/vole for macos/landing-zh.md`，架构与视觉家族对齐现有 `/vole/` CLI 页与 AI之道 Design System，标志性结构换成 GUI「预览 → 勾选 → 废纸篓」窗口示意 + 品牌 mascot。

**Architecture:** Chrono Bee / Vole 同构：i18n 文案对象 → `buildVoleMacosLanding(locale)` 拼静态 HTML → Vite 中间件开发服 + `closeBundle` 写出 `dist/**/vole-macos/index.html`。复用 `chronobee-doc.css` 的 L1/L2 token，新增 `vole-macos-landing.css` 与 `vole-macos` 页面 chrome。首版中文为正文；`en` / `zh-TW` 先 re-export 中文占位，保证 hreflang / sitemap / 语言切换不 404。

**Tech Stack:** Vanilla HTML/CSS、Vite 6 插件、Vitest、现有 `renderSeoHead` / `buildSoftwareApplicationLd`

## Global Constraints

- 路径：`/vole-macos/`（及 locale 前缀 `/en/vole-macos/`、`/zh-TW/vole-macos/`）
- 产品名对外展示：**Vole for macOS**（顶栏短标可用 `Vole`）
- 文案源：`docs/vole for macos/landing-zh.md`（只读引用；禁止「一键全删」类禁用措辞）
- 主 CTA：免费下载 → `https://github.com/wukongnotnull/vole-macos/releases`
- 次 CTA：查看源代码 / 在 GitHub 查看 → `https://github.com/wukongnotnull/vole-macos`
- CLI 姊妹页保留：`/vole/` 不删除；两端交叉链接
- Token：加载 `/css/chronobee-doc.css`；**不要**再复制完整 token 文件
- Mascot：`public/images/vole-macos/mascot.png`（从 Cursor assets 拷贝）
- 不擅自 `git commit`（除非用户明确要求）
- 首版不做 privacy/support 独立文档页

---

## File map

| File | Responsibility |
|------|----------------|
| `public/images/vole-macos/mascot.png` | 品牌吉祥物（透明底） |
| `src/i18n/zh-CN/vole-macos-landing.js` | 中文落地页文案（从 landing-zh.md 映射） |
| `src/i18n/en/vole-macos-landing.js` | 暂 re-export zh-CN（占位） |
| `src/i18n/zh-TW/vole-macos-landing.js` | 暂 re-export zh-CN（占位） |
| `src/i18n/get-vole-macos-messages.js` | `getVoleMacosMessages(locale)` |
| `src/pages/vole-macos/chrome.js` | topbar + footer |
| `src/pages/vole-macos/build-landing.js` | HTML 拼装 |
| `src/pages/vole-macos/build-landing.test.js` | SEO / 关键区块 / 路径断言 |
| `public/css/vole-macos-landing.css` | Hero / GUI pane / 各 section 样式 |
| `vite.config.js` | `emitVoleMacosI18nPlugin`（对齐 vole emit） |
| `src/seo/sitemap.js` | `INDEXABLE_PATHS` 加 `/vole-macos/` |
| `src/i18n/{zh-CN,zh-TW,en}/home.js` | 产品下拉加 Vole for macOS |
| `src/i18n/zh-CN/vole-landing.js`（及 en/zh-TW） | CLI 页 `links.voleMacos` / CTA 改链站内 `/vole-macos/` |
| `docs/vole for macos/landing-zh.md` | 已有文案源（只读） |

---

### Task 1: Mascot asset + i18n 文案 + getVoleMacosMessages

**Files:**
- Create: `public/images/vole-macos/mascot.png`
- Create: `src/i18n/zh-CN/vole-macos-landing.js`
- Create: `src/i18n/en/vole-macos-landing.js`
- Create: `src/i18n/zh-TW/vole-macos-landing.js`
- Create: `src/i18n/get-vole-macos-messages.js`
- Test: `src/pages/vole-macos/build-landing.test.js`（本 task 先写消息形状 smoke；Task 3 补全页面断言）

**Interfaces:**
- Produces: `export const voleMacosLanding`（zh-CN）；`getVoleMacosMessages(locale) => { voleMacosLanding, common }`
- Consumes: `./zh-CN/common.js` 等同 vole

- [ ] **Step 1: 拷贝 mascot**

```bash
mkdir -p public/images/vole-macos
cp "/Users/wukong/.cursor/projects/Users-wukong-Documents-waytoai-pro/assets/vole-phote-removebg-preview-bf9faf40-fb0d-451c-a0cc-5f4d6f1a9377.png" \
  public/images/vole-macos/mascot.png
```

- [ ] **Step 2: 写失败测试（消息形状）**

Create `src/pages/vole-macos/build-landing.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { getVoleMacosMessages } from '../../i18n/get-vole-macos-messages.js'

describe('getVoleMacosMessages', () => {
  it('zh-CN exposes heroH1 from landing copy', () => {
    const { voleMacosLanding } = getVoleMacosMessages('zh-CN')
    expect(voleMacosLanding.heroH1).toContain('让 Mac 轻一点')
    expect(voleMacosLanding.meta.title).toContain('Vole for macOS')
  })
})
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run src/pages/vole-macos/build-landing.test.js`
Expected: FAIL（模块不存在）

- [ ] **Step 4: 新建 `src/i18n/zh-CN/vole-macos-landing.js`**

按下列 shape 填入 `docs/vole for macos/landing-zh.md` 对应文案（字段名固定）：

```js
export const voleMacosLanding = {
  meta: {
    title: 'Vole for macOS｜先看再清，放心释放 Mac 空间',
    description:
      'Vole 帮你找出缓存、日志、卸载残留、安装包和构建垃圾。清理前先预览，勾选后再执行，默认移入废纸篓。安全、透明、开源。',
  },
  brandHomeLabel: 'AI之道官网',
  productLabel: 'Vole for macOS',
  mascotAlt: 'Vole 品牌吉祥物',
  guiPreview: {
    aria: '示例：预览勾选后再清理',
    title: 'Vole',
    badge: 'preview · trash',
    stage: 'Clean',
    metric: '47 项候选 · 5.32 GB',
    status: '已勾选 12 项 · 默认进废纸篓',
    rows: [
      { path: '~/Library/Caches/…', size: '4.28 GB', checked: true },
      { path: '~/Library/Logs/…', size: '812 MB', checked: true },
      { path: '~/Downloads/*.dmg', size: '1.1 GB', checked: false },
    ],
    action: '移入废纸篓',
    hint: '先预览，再勾选，最后清理',
  },
  heroH1: '让 Mac 轻一点，让每一次删除都放心一点。',
  heroLead:
    '缓存越积越多，卸载残留散落各处，磁盘空间总在不知不觉中消失。Vole 帮你找出来。先预览，再勾选，最后清理。',
  heroNote: '不替你擅自决定，不用“一键全删”制造焦虑。你的 Mac，清理什么，由你做主。',
  trustBar: '支持 Apple Silicon 与 Intel · Developer ID 签名 · Apple 公证',
  actions: {
    download: '免费下载',
    github: '查看源代码',
    downloadFull: '免费下载 Vole',
    browseSource: '在 GitHub 查看',
    meetCli: '了解 Vole CLI',
  },
  links: {
    github: 'https://github.com/wukongnotnull/vole-macos',
    releases: 'https://github.com/wukongnotnull/vole-macos/releases',
    cli: '/vole/',
  },
  pain: {
    kicker: '痛点',
    title: '空间满了，却不知道该删什么？',
    lede: '真正难清理的，往往不是桌面上的大文件。',
    body: '它们可能是悄悄膨胀的缓存、早已卸载的 App 残留、散落在磁盘里的安装包，或占据数十 GB 的项目构建文件。手动找，费时。随便删，怕出错。交给不透明的工具，又不放心。',
    close: 'Vole 给你第三种选择：看清楚，再清理。',
  },
  value: {
    kicker: '核心价值',
    title: '清理工具，不该让人提心吊胆。',
    items: [
      { title: '先预览，不盲删', body: '扫描完成后，所有候选项先列给你看。删什么、不删什么，你逐项决定。' },
      { title: '默认可恢复', body: '个人文件默认移入废纸篓。手滑删错，还有反悔的机会。' },
      { title: '权限有边界', body: '需要系统权限时，Vole 会明确说明。未授权的路径会跳过，不会假装清理成功。' },
      { title: '操作可追溯', body: '每次清理都有记录。做过什么、处理了什么，随时可以回看。' },
    ],
  },
  features: {
    kicker: '功能',
    title: '一只 Vole，理清 Mac 的每个角落。',
    items: [
      { title: '清理', body: '找出缓存、日志与常见残留，让日常清理简单、清楚。' },
      { title: '卸载', body: '不只移走 App，也尽可能找出散落在用户目录中的关联文件。' },
      { title: '优化', body: '执行范围明确的系统维护任务，让 Mac 保持清爽状态。' },
      { title: '净化', body: '定位陈旧的项目构建物，帮开发者找回被开发缓存吞掉的空间。' },
      { title: '安装包', body: '快速找出已经“落灰”的 .dmg、.pkg 等安装文件。' },
      { title: '分析', body: '看清哪个目录最占空间、大文件藏在哪里，不再靠猜。' },
      { title: '状态', body: '一眼了解 CPU、内存、磁盘与整机健康情况。' },
      { title: '历史', body: '回看清理与删除记录，让每一次操作都有迹可循。' },
    ],
  },
  howto: {
    kicker: '使用流程',
    title: '三步，找回你的磁盘空间。',
    steps: [
      { strong: '扫描', text: '让 Vole 找出值得关注的缓存、残留与大文件。' },
      { strong: '选择', text: '查看路径和大小，只勾选你确认不再需要的内容。' },
      { strong: '清理', text: '确认后执行。个人文件默认进入废纸篓。' },
    ],
    note: '你始终拥有最后决定权。',
  },
  safety: {
    kicker: '安全',
    title: '安全不是一句口号，而是默认行为。',
    items: [
      { strong: '先展示再删', text: '不会扫描完就直接删除' },
      { strong: '默认废纸篓', text: '不默认永久删除' },
      { strong: '危险路径保护', text: '不随意扩大删除范围' },
      { strong: '权限诚实', text: '不足时明确跳过，不给虚假成功' },
      { strong: '历史可回看', text: '清理结果有迹可循' },
    ],
    close: 'Vole 的目标不是“删得最多”，而是让你在释放空间时，依然清楚发生了什么。',
  },
  privacy: {
    kicker: '隐私与开源',
    title: '你的文件，不需要离开你的 Mac。',
    body: '日常扫描与清理在本地完成。Vole 不靠上传你的文件来判断什么该删。项目代码公开可查，清理逻辑与安全边界不必藏在黑盒里。',
    badges: ['本地运行', '开源透明', '无后台偷偷上传'],
  },
  audience: {
    kicker: '适用人群',
    title: '如果你也这样使用 Mac，Vole 正适合你。',
    items: [
      '磁盘经常告急，却不知道空间去了哪里',
      '卸载过很多 App，担心残留越积越多',
      '经常使用 Xcode、Rust、Node.js 等开发工具',
      '想清理 Mac，但拒绝把决定权交给“一键加速”',
      '在意隐私，希望清理过程尽量留在本地',
      '喜欢开源软件，也重视简单好用的图形界面',
    ],
  },
  compare: {
    kicker: '主张',
    title: '少一点黑盒，多一点掌控。',
    items: [
      { before: '不是扫描完直接删，', after: '而是先把候选交给你。' },
      { before: '不是默认永久清除，', after: '而是尽可能保留恢复机会。' },
      { before: '不是索要权限后沉默执行，', after: '而是把跳过与结果说清楚。' },
    ],
    close: '真正的干净，不只是腾出空间，也是心里有底。',
  },
  faq: {
    kicker: 'FAQ',
    title: '常见问题',
    items: [
      {
        q: 'Vole 会自动删除文件吗？',
        a: '不会。Vole 会先展示扫描结果，由你勾选并确认后再清理。',
      },
      {
        q: '删错了还能恢复吗？',
        a: '个人文件默认移入废纸篓，可从废纸篓恢复。只有主动选择永久删除时，文件才不会进入废纸篓。',
      },
      {
        q: '为什么需要“完全磁盘访问”？',
        a: 'macOS 会保护部分用户目录。授予完全磁盘访问后，Vole 才能更完整地扫描这些位置；不开启也可以使用，但结果可能较少。',
      },
      {
        q: '一定要启用 Root 特权助手吗？',
        a: '不需要。它只用于处理部分系统路径。不启用时，Vole 会跳过这些路径并明确提示。',
      },
      {
        q: 'Vole 会上传我的文件吗？',
        a: '日常扫描和清理在本地完成，不会在后台偷偷上传你的文件。',
      },
      {
        q: 'Vole 收费吗？',
        a: 'Vole 是遵循 GPL-3.0 许可证的开源项目，可免费下载和使用。',
      },
    ],
  },
  close: {
    title: '该轻装上阵了。',
    lead: '不用再猜空间去了哪里，也不用在“磁盘已满”和“不敢乱删”之间反复纠结。打开 Vole。看清楚，选明白，放心清。',
    note: '适用于 macOS · Universal 版本同时支持 Apple Silicon 与 Intel',
  },
  footer: {
    backHome: '返回官网',
    tagline: 'VOLE FOR MACOS · GPL-3.0 · © 悟空非空也 · Universal',
  },
}
```

- [ ] **Step 5: 占位 locale + getter**

`src/i18n/en/vole-macos-landing.js` 与 `src/i18n/zh-TW/vole-macos-landing.js`：

```js
export { voleMacosLanding } from '../zh-CN/vole-macos-landing.js'
```

`src/i18n/get-vole-macos-messages.js`（镜像 `get-vole-messages.js`，键名改为 `voleMacosLanding`）。

- [ ] **Step 6: Run test to verify it passes**

Run: `npx vitest run src/pages/vole-macos/build-landing.test.js`
Expected: PASS（至少 smoke）

---

### Task 2: chrome + build-landing + CSS

**Files:**
- Create: `src/pages/vole-macos/chrome.js`
- Create: `src/pages/vole-macos/build-landing.js`
- Create: `public/css/vole-macos-landing.css`
- Modify: `src/pages/vole-macos/build-landing.test.js`

**Interfaces:**
- Consumes: `getVoleMacosMessages`, `renderSeoHead`, `buildSoftwareApplicationLd`, `fontLinksHtml`
- Produces: `buildVoleMacosLanding(locale) => string`；`renderVoleMacosTopbar` / `renderVoleMacosFooter`

- [ ] **Step 1: 扩展失败测试**

在 `build-landing.test.js` 追加：

```js
import { buildVoleMacosLanding } from './build-landing.js'

describe('buildVoleMacosLanding', () => {
  it('zh-CN landing keeps unprefixed paths, mascot, and GUI preview', () => {
    const html = buildVoleMacosLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('让 Mac 轻一点')
    expect(html).toContain('href="/vole-macos/"')
    expect(html).toContain('/images/vole-macos/mascot.png')
    expect(html).toContain('vm-gui-pane')
    expect(html).toContain('id="download"')
    expect(html).toContain('github.com/wukongnotnull/vole-macos')
  })

  it('EN/zh-TW use locale-prefixed product links', () => {
    expect(buildVoleMacosLanding('en')).toContain('href="/en/vole-macos/"')
    expect(buildVoleMacosLanding('zh-TW')).toContain('href="/zh-TW/vole-macos/"')
  })

  it('includes canonical, hreflang, and SoftwareApplication', () => {
    const html = buildVoleMacosLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/vole-macos/"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/vole-macos/"')
    expect(html).toContain('"name":"Vole for macOS"')
    expect(html).toContain('"operatingSystem":"macOS"')
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

Run: `npx vitest run src/pages/vole-macos/build-landing.test.js`
Expected: FAIL（`build-landing.js` 不存在）

- [ ] **Step 3: 实现 chrome.js**

镜像 `src/pages/vole/chrome.js`：
- `productHref = localePath(locale, '/vole-macos/')`
- `page === '/vole-macos/'` 时 topbar shell class 用 `vm-shell`
- 品牌 mark 仍用 `/favicon.svg`（站点标）；产品 mascot 仅在 hero

- [ ] **Step 4: 实现 build-landing.js**

结构对齐 `src/pages/vole/build-landing.js`，差异：

1. CSS：`/css/chronobee-doc.css` + `/css/vole-macos-landing.css`
2. `body` class：`vm-landing theme-light`
3. SEO `path: '/vole-macos/'`；JSON-LD `name: 'Vole for macOS'`
4. Hero：左侧 **mascot 图 + 品牌名 + h1 + lead + CTAs + trust**；右侧 **`vm-gui-pane`**（仿 macOS 窗口：chrome + 可勾选候选列表 + 底部 action）
5. 主 CTA → `t.links.releases`（`#download` 锚到最终行动区亦可，但 Hero 主按钮直接外链 Releases）
6. 区块顺序：`pain` → `value` → `features` → `howto` → `safety` → `privacy` → `audience` → `compare` → `faq` → `close#download`
7. `close` 区含主/次 CTA + `close.note`；并链 `localePath(locale, t.links.cli)`「了解 Vole CLI」
8. 无 brew 复制脚本（无 `data-copy`）

Hero 品牌行示例：

```html
<div class="vm-hero-brand-row">
  <img class="vm-mascot" src="/images/vole-macos/mascot.png" width="72" height="72" alt="${escapeAttr(t.mascotAlt)}">
  <p class="vm-hero-brand" id="vm-brand">Vole for macOS</p>
</div>
```

GUI pane 行渲染：对 `guiPreview.rows` 输出 checkbox 视觉（`aria-hidden` 的静态示意，非真实表单）。

- [ ] **Step 5: 实现 CSS**

`public/css/vole-macos-landing.css`：
- 只消费 L2/L3（与 `vole-landing.css` 同规）；可复用同类布局节奏：`--shell: 60rem`、`.vm-shell`、`.vm-btn*`、`.vm-kicker`、`.vm-band` / `.vm-section`
- Hero 单屏一构图：左文案（含 mascot）+ 右 GUI pane
- GUI pane：暖纸感窗口框、`--border`、零阴影；候选行用等宽 path + 勾选态
- features：4×2 网格（窄屏 1 列）
- compare：三组 before/after 主张行（非 Mole 对比表）
- privacy badges：横排弱标签
- `@media` 与 `prefers-reduced-motion` 对齐 vole 页

- [ ] **Step 6: Run tests — expect PASS**

Run: `npx vitest run src/pages/vole-macos/build-landing.test.js`
Expected: PASS

---

### Task 3: Vite emit + sitemap + 首页导航 + CLI 交叉链接

**Files:**
- Modify: `vite.config.js`
- Modify: `src/seo/sitemap.js`
- Modify: `src/i18n/zh-CN/home.js`（及 `en/home.js`、`zh-TW/home.js`）
- Modify: `src/i18n/zh-CN/vole-landing.js`（及 en/zh-TW）：`links.voleMacos` → 站内 path 或新增 `actions` 文案指向 `/vole-macos/`
- Modify: `src/pages/vole/build-landing.js`（若桌面 CTA 仍外链 GitHub，改为 `localePath(locale, '/vole-macos/')`）
- Modify: `src/pages/build-home.test.js`（若已断言产品链接，补 `/vole-macos/`）

**Interfaces:**
- Produces: 开发服与 `dist` 可访问 `/vole-macos/`；sitemap 含该 path

- [ ] **Step 1: 写/扩失败测试**

若 `build-home.test.js` 有产品路径断言，追加：

```js
expect(html).toContain('href="/vole-macos/"')
```

同时可在 vole CLI 测试中断言桌面 CTA 含 `/vole-macos/`（locale 前缀规则与 CLI 页一致）。

- [ ] **Step 2: Run related tests — expect FAIL**

- [ ] **Step 3: 在 `vite.config.js` 增加 emit 插件**

镜像 `emitVoleI18nPlugin`：
- `voleMacosPagesForLocale` → path `/vole-macos/`
- `matchVoleMacosRequest` / `emitVoleMacosI18nPlugin`
- `plugins` 数组追加该插件

- [ ] **Step 4: sitemap**

`INDEXABLE_PATHS` 加入 `'/vole-macos/'`。

- [ ] **Step 5: home 产品下拉 + spotlight（可选一条）**

在三个 locale 的 `home.js` `nav` 产品 children 增加：

```js
{
  path: '/vole-macos/',
  label: 'Vole for macOS',
  description: '看得见的 Mac 清理',
  tone: 'vole',
},
```

`products.spotlights` 可追加一条（或把现有 Vole 描述区分为 CLI / macOS）；保持至少能从导航到达。

- [ ] **Step 6: CLI 页交叉链接**

将 `vole-landing` 的桌面区块 CTA 从外链 GitHub 改为站内：

```js
// build-landing.js desktop CTA
href="${escapeAttr(localePath(locale, '/vole-macos/'))}"
```

文案 `actions.voleMacos` 改为「了解 Vole for macOS」（三语文件同步；en/zh-TW 若已独立翻译则改对应句）。

- [ ] **Step 7: 跑测试**

```bash
npx vitest run src/pages/vole-macos/build-landing.test.js src/pages/vole/build-landing.test.js src/pages/build-home.test.js src/seo/
```

Expected: PASS

- [ ] **Step 8: 手动冒烟**

```bash
npm run dev
# 打开 http://localhost:5173/vole-macos/
# 确认：mascot、GUI pane、各区块、下载 CTA、语言切换、页脚
```

---

## Self-review

1. **Spec coverage:** 文案各区块（首屏/痛点/价值/功能/流程/安全/隐私/人群/主张/CTA/FAQ）均有 builder 映射；设计系统 token 复用；mascot 已纳入；姊妹 CLI 交叉链接已纳入。
2. **Placeholder scan:** 无 TBD；en/zh-TW re-export 是明确首版策略。
3. **Type consistency:** 统一 `voleMacosLanding` / `getVoleMacosMessages` / `buildVoleMacosLanding` / `/vole-macos/` 命名。

---

## Execution Handoff

Plan complete and saved to `docs/wukong-code/plans/2026-08-12-1307-vole-macos-landing.md`.

**Two execution options:**

1. **Subagent-Driven (recommended)** — 每任务派生子代理，任务间审查，迭代快
2. **Inline Execution** — 本会话按 executing-plans 批量执行并设检查点

Which approach?
