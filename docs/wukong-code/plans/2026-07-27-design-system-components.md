# Design System & Componentization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Document the existing AI之道 design system, ship a standalone Showcase page, and refactor the home page onto shared JS template-factory components.

**Architecture:** Keep vanilla Vite + CSS tokens. Add `src/components/*.js` factories (`renderXxx(props) → HTML string`), `src/data/*` content modules, and `src/pages/{home,design-system}.js` assemblers. Multi-page build: `index.html` + `design-system.html`. Bootstrap/FA CDN stay.

**Tech Stack:** Vite 6, vanilla ES modules, existing CSS in `src/styles/`, Vitest 4, Bootstrap 5 CDN, Font Awesome CDN.

**Spec:** `docs/wukong-code/specs/2026-07-27-design-system-components-design.md`

## Global Constraints

- Component model: JS template factories only — no React/Vue/Web Components.
- Showcase at `/design-system.html` only — do not add to main navbar.
- Do not remove Bootstrap or Font Awesome this round.
- Do not change marketing copy or destination URLs unless markup shape requires it.
- `contentHtml` / `titleHtml` are trusted site copy only.
- Preserve existing vitest button tests under `src/styles/`.
- Commits: frequent, one logical commit per task; do not push unless asked.

---

## File Structure

| Path | Responsibility |
|------|----------------|
| `docs/design-system.md` | Chinese Design System document (step 1) |
| `src/components/*.js` | `render*` factories |
| `src/components/*.test.js` | Factory smoke tests |
| `src/data/*.js` | Static content arrays/objects |
| `src/pages/home.js` | Assemble main site into `#app` |
| `src/pages/design-system.js` | Assemble Showcase into `#ds-root` |
| `src/design-system.html` | Showcase HTML shell |
| `src/index.html` | Slim home shell (meta/CDN/`#app`) |
| `src/script.js` | Export `initSite()`; call after mount |
| `src/styles/ds-showcase.css` | Showcase-only specimen layout (tokens stay shared) |
| `vite.config.js` | Multi-page `rollupOptions.input` |
| `package.json` | Add `"test": "vitest run"` |

---

### Task 1: Design System document

**Files:**
- Create: `docs/design-system.md`
- Read: `src/styles/_variables.css`, `src/styles/_components.css`, `src/styles/_base.css`, `src/styles/_responsive.css`, `src/styles/_animations.css`

**Interfaces:**
- Consumes: existing CSS tokens and class names
- Produces: `docs/design-system.md` covering brand, tokens, type, components, layout, motion, a11y, usage rules

- [ ] **Step 1: Write `docs/design-system.md`**

Create the file with this structure and fill values by copying from `_variables.css` / component classes (do not invent new colors):

```markdown
# AI之道 Design System

## 1. 品牌与气质
精致极简 + 暖色人文。强调色琥珀金。关键词：优雅、温暖、专业。

## 2. 设计 Token
### 色板
| Token | 值 | 用途 |
|-------|-----|------|
| `--bg-primary` | `#FAF8F5` | 主背景 |
| `--bg-secondary` | `#F0EBE3` | 次背景 |
| `--accent` | `#C9A87C` | 强调 |
| `--accent-hover` | `#B8976A` | 强调悬停 |
| `--accent-dark` | `#A68B5B` | 强调深色 |
| `--text-primary` | `#2D2A26` | 主文字 |
| `--text-secondary` | `#5A5650` | 次文字 |
| `--text-muted` | `#8A8580` | 弱化文字 |
| `--text-inverse` | `#FAF8F5` | 反色文字 |

（完整列出 `_variables.css` 中背景/表面/边框/阴影/glow/圆角/间距/缓动。）

### 字体
- Display: `--font-display`（Playfair Display + Noto Serif SC）
- Body: `--font-body`（Source Serif 4 + Noto Serif SC）
- Mono: `--font-mono`（JetBrains Mono）

### 字号 / 字重 / 行高 / 字距
照抄 `--fs-*`、`--fw-*`、`--lh-*`、`--ls-*`。

## 3. 排版规范
- Hero 标题：`.hero-title` + `.text-gradient`
- 区块标题：`.section-title` / `.section-subtitle` / `.section-divider`
- 正文：body 默认 `--text-secondary`

## 4. 组件清单
对每个组件写：用途、变体、关键 class、状态（default/hover）。
涵盖：Button、SectionHeader、ServiceCard、ProductCard、StepCard、StatItem、TechItem、Navbar、Hero、SectionShell、Footer。

## 5. 布局与断点
- Bootstrap `container` + `row` / `col-*`
- Section padding：`--space-2xl`（见 `_components.css` section）
- 断点摘要：1024 / 768 / 576（见 `_responsive.css`）

## 6. 动效
- Hero 入场：`fadeInUp` + `--ease-out-expo`
- 滚动显现：`.animate-on-scroll` → `.is-visible`
- 按钮 hover：上移 + 阴影 / `::before` 遮罩（primary 需 `z-index: -1`）

## 7. 无障碍与内容
- 图标链接保留 `title` / 可访问名称
- 外链 `target="_blank"`
- 主按钮文字保持 `--text-inverse` 对比度

## 8. 使用约定
- 新 UI 使用 CSS 变量 + `src/components` 工厂
- 禁止硬编码色值（历史内联色仅允许在迁移完成前存在于受信任 HTML 片段）
```

Fill every token table from the real CSS file — no `TBD`.

- [ ] **Step 2: Spot-check against `_variables.css`**

Run: `rg "^\s*--" src/styles/_variables.css | wc -l`  
Open `docs/design-system.md` and confirm every listed color/spacing token appears in the doc.

- [ ] **Step 3: Commit**

```bash
git add docs/design-system.md
git commit -m "$(cat <<'EOF'
docs: add AI之道 design system reference

Document tokens, typography, components, layout, and motion from the live CSS.
EOF
)"
```

---

### Task 2: Shared mount helper + Button + SectionHeader

**Files:**
- Create: `src/components/mount.js`
- Create: `src/components/button.js`
- Create: `src/components/section-header.js`
- Create: `src/components/button.test.js`
- Create: `src/components/section-header.test.js`
- Modify: `package.json` (add test script)

**Interfaces:**
- Consumes: none
- Produces:
  - `mount(selector: string, html: string): void`
  - `renderButton({ variant, href, label, size?, target?, className? }): string`
  - `renderSectionHeader({ title, subtitle, showDivider? }): string`

- [ ] **Step 1: Add test script**

In `package.json` scripts add:

```json
"test": "vitest run"
```

- [ ] **Step 2: Write failing button test**

Create `src/components/button.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { renderButton } from './button.js'

describe('renderButton', () => {
  it('renders primary link button with label and optional target', () => {
    const html = renderButton({
      variant: 'primary',
      href: 'https://example.com',
      label: '飞书端知识库',
      size: 'lg',
      target: '_blank',
    })
    expect(html).toContain('btn btn-primary btn-lg')
    expect(html).toContain('href="https://example.com"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('飞书端知识库')
  })

  it('renders outline variant', () => {
    const html = renderButton({
      variant: 'outline',
      href: '#contact',
      label: '成为会员',
      size: 'lg',
    })
    expect(html).toContain('btn btn-outline-light btn-lg')
    expect(html).toContain('成为会员')
    expect(html).not.toContain('target=')
  })
})
```

- [ ] **Step 3: Run test — expect FAIL**

Run: `npm test -- src/components/button.test.js`  
Expected: FAIL (module not found / export missing)

- [ ] **Step 4: Implement `button.js` and `mount.js`**

`src/components/mount.js`:

```js
export function mount(selector, html) {
  const el = document.querySelector(selector)
  if (!el) {
    throw new Error(`mount: no element for selector ${selector}`)
  }
  el.innerHTML = html
}
```

`src/components/button.js`:

```js
const VARIANT_CLASS = {
  primary: 'btn-primary',
  outline: 'btn-outline-light',
}

export function renderButton({
  variant = 'primary',
  href = '#',
  label,
  size,
  target,
  className = '',
}) {
  const variantClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.primary
  const sizeClass = size ? `btn-${size}` : ''
  const classes = ['btn', variantClass, sizeClass, className].filter(Boolean).join(' ')
  const targetAttr = target ? ` target="${target}"` : ''
  return `<a href="${href}" class="${classes}"${targetAttr}>${label}</a>`
}
```

- [ ] **Step 5: Run button tests — expect PASS**

Run: `npm test -- src/components/button.test.js`  
Expected: PASS

- [ ] **Step 6: Write failing section-header test**

Create `src/components/section-header.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { renderSectionHeader } from './section-header.js'

describe('renderSectionHeader', () => {
  it('renders title and subtitle without divider by default', () => {
    const html = renderSectionHeader({
      title: '关于AI之道',
      subtitle: '专注人工智能技术学习与应用',
    })
    expect(html).toContain('section-title')
    expect(html).toContain('关于AI之道')
    expect(html).toContain('section-subtitle')
    expect(html).toContain('专注人工智能技术学习与应用')
    expect(html).not.toContain('section-divider')
  })

  it('includes diamond divider when showDivider is true', () => {
    const html = renderSectionHeader({
      title: '我们的服务',
      subtitle: '全方位AI解决方案',
      showDivider: true,
    })
    expect(html).toContain('section-divider')
    expect(html).toContain('fa-diamond')
  })
})
```

- [ ] **Step 7: Run — expect FAIL; implement; PASS**

`src/components/section-header.js`:

```js
export function renderSectionHeader({ title, subtitle, showDivider = false }) {
  const divider = showDivider
    ? `<div class="section-divider">
        <i class="section-divider-icon fas fa-diamond"></i>
      </div>`
    : ''
  return `<div class="col-lg-12 text-center mb-5">
    <h2 class="section-title">${title}</h2>
    ${divider}
    <p class="section-subtitle">${subtitle}</p>
  </div>`
}
```

Run: `npm test -- src/components/section-header.test.js`  
Expected: PASS

- [ ] **Step 8: Commit**

```bash
git add package.json src/components/mount.js src/components/button.js src/components/button.test.js src/components/section-header.js src/components/section-header.test.js
git commit -m "$(cat <<'EOF'
feat: add button and section-header template factories

Introduce shared mount helper and TDD-covered render helpers for CTAs and section titles.
EOF
)"
```

---

### Task 3: Card factories + content data

**Files:**
- Create: `src/components/service-card.js`, `product-card.js`, `step-card.js`, `stat-item.js`, `tech-item.js`
- Create: `src/components/cards.test.js`
- Create: `src/data/services.js`, `products.js`, `membership-steps.js`, `stats.js`, `tech.js`

**Interfaces:**
- Consumes: none from Task 2 except shared patterns
- Produces:
  - `renderServiceCard({ icon, title, description }): string`
  - `renderProductCard({ icon, title, description, features: string[] }): string`
  - `renderStepCard({ step, title, contentHtml }): string`
  - `renderStatItem({ value, label }): string`
  - `renderTechItem({ label }): string`
  - data exports: `services`, `products`, `membershipSteps`, `stats`, `techItems`

- [ ] **Step 1: Write failing `cards.test.js`**

```js
import { describe, expect, it } from 'vitest'
import { renderServiceCard } from './service-card.js'
import { renderProductCard } from './product-card.js'
import { renderStepCard } from './step-card.js'
import { renderStatItem } from './stat-item.js'
import { renderTechItem } from './tech-item.js'

describe('card factories', () => {
  it('renderServiceCard', () => {
    const html = renderServiceCard({
      icon: 'fas fa-comments',
      title: '1v1 咨询答疑服务',
      description: '一对一交流',
    })
    expect(html).toContain('service-card')
    expect(html).toContain('fas fa-comments')
    expect(html).toContain('1v1 咨询答疑服务')
    expect(html).toContain('一对一交流')
  })

  it('renderProductCard lists features', () => {
    const html = renderProductCard({
      icon: 'fas fa-database fa-3x',
      title: 'AI之道知识库',
      description: '粉丝专享知识库。',
      features: ['游客专区', '会员专区'],
    })
    expect(html).toContain('product-card')
    expect(html).toContain('<li>游客专区</li>')
    expect(html).toContain('<li>会员专区</li>')
  })

  it('renderStepCard injects trusted contentHtml', () => {
    const html = renderStepCard({
      step: 1,
      title: '第 1 步',
      contentHtml: '<p>点击<a href="#">购买链接</a></p>',
    })
    expect(html).toContain('step-card')
    expect(html).toContain('第 1 步')
    expect(html).toContain('购买链接')
  })

  it('renderStatItem and renderTechItem', () => {
    expect(renderStatItem({ value: '100+', label: '成功项目' })).toContain('stat-item')
    expect(renderTechItem({ label: 'RAG' })).toContain('tech-item')
    expect(renderTechItem({ label: 'RAG' })).toContain('RAG')
  })
})
```

- [ ] **Step 2: Run — expect FAIL**

Run: `npm test -- src/components/cards.test.js`  
Expected: FAIL

- [ ] **Step 3: Implement card factories**

`service-card.js`:

```js
export function renderServiceCard({ icon, title, description }) {
  return `<div class="service-card">
    <div class="service-icon"><i class="${icon}"></i></div>
    <h4>${title}</h4>
    <p>${description}</p>
  </div>`
}
```

`product-card.js`:

```js
export function renderProductCard({ icon, title, description, features = [] }) {
  const items = features.map((f) => `<li>${f}</li>`).join('')
  return `<div class="product-card">
    <div class="product-image"><i class="${icon}"></i></div>
    <div class="product-content">
      <h4>${title}</h4>
      <p>${description}</p>
      <ul>${items}</ul>
    </div>
  </div>`
}
```

`step-card.js`:

```js
export function renderStepCard({ step, title, contentHtml }) {
  return `<div class="step-card mb-4" data-step="${step}">
    <div class="step-header"><h4 class="step-title">${title}</h4></div>
    <div class="step-content">${contentHtml}</div>
  </div>`
}
```

`stat-item.js`:

```js
export function renderStatItem({ value, label }) {
  return `<div class="stat-item"><h4>${value}</h4><p>${label}</p></div>`
}
```

`tech-item.js`:

```js
export function renderTechItem({ label }) {
  return `<div class="tech-item">${label}</div>`
}
```

- [ ] **Step 4: Run cards tests — PASS**

Run: `npm test -- src/components/cards.test.js`  
Expected: PASS

- [ ] **Step 5: Add data modules from current `index.html` copy**

`src/data/services.js` — export `services` array of 6 objects matching current service cards (`icon`, `title`, `description`).

`src/data/products.js` — export `products` array of 3 objects (`icon`, `title`, `description`, `features`).

`src/data/stats.js`:

```js
export const stats = [
  { value: '100+', label: '成功项目' },
  { value: '50+', label: '合作伙伴' },
  { value: '15+年', label: '行业经验' },
]
```

`src/data/tech.js`:

```js
export const techItems = ['AGI', 'LLM', '智能体', 'AI 编程', 'Coze', 'RAG']
```

`src/data/membership-steps.js` — export `membershipSteps` with 4 entries; `contentHtml` must be the **exact** inner HTML currently inside each `.step-content` in `src/index.html` (including QR block for step 2 and celebration for step 4). Titles: `第 1 步` … `第 4 步`. Include `step: 1..4`.

- [ ] **Step 6: Commit**

```bash
git add src/components/service-card.js src/components/product-card.js src/components/step-card.js src/components/stat-item.js src/components/tech-item.js src/components/cards.test.js src/data/
git commit -m "$(cat <<'EOF'
feat: add card factories and site content data modules

Extract services, products, stats, tech tags, and membership steps from the monolith HTML.
EOF
)"
```

---

### Task 4: Layout factories (Navbar, Hero, SectionShell, Footer)

**Files:**
- Create: `src/components/navbar.js`, `hero.js`, `section-shell.js`, `footer.js`
- Create: `src/components/layout.test.js`
- Create: `src/data/nav.js`, `src/data/social.js`

**Interfaces:**
- Consumes: `renderButton` from `./button.js` (inside Hero)
- Produces:
  - `renderNavbar({ brand, links: {href,label}[] }): string`
  - `renderHero({ titleHtml, subtitle, descriptionHtml, actions }): string`
  - `renderSectionShell({ id, innerHtml, className? }): string`
  - `renderFooter({ icpHtml, socialLinks }): string`  
    (`icpHtml` = trusted markup for the two beian links; keeps URLs unchanged)
  - `navLinks`, `socialLinks` data exports

- [ ] **Step 1: Write failing `layout.test.js`**

```js
import { describe, expect, it } from 'vitest'
import { renderNavbar } from './navbar.js'
import { renderHero } from './hero.js'
import { renderSectionShell } from './section-shell.js'
import { renderFooter } from './footer.js'

describe('layout factories', () => {
  it('renderNavbar', () => {
    const html = renderNavbar({
      brand: 'AI之道官网',
      links: [{ href: '#home', label: '首页' }],
    })
    expect(html).toContain('navbar')
    expect(html).toContain('AI之道官网')
    expect(html).toContain('href="#home"')
    expect(html).toContain('首页')
    expect(html).toContain('navbarNav')
  })

  it('renderHero uses buttons', () => {
    const html = renderHero({
      titleHtml: '探索<span class="text-gradient">AI之道</span>',
      subtitle: '副标题',
      descriptionHtml: '<strong>悟空非空也</strong>的粉丝专享网站',
      actions: [
        { variant: 'primary', href: 'https://example.com', label: '飞书端知识库', size: 'lg', target: '_blank' },
        { variant: 'outline', href: '#contact', label: '成为会员', size: 'lg' },
      ],
    })
    expect(html).toContain('hero-section')
    expect(html).toContain('text-gradient')
    expect(html).toContain('btn-primary')
    expect(html).toContain('成为会员')
  })

  it('renderSectionShell', () => {
    const html = renderSectionShell({ id: 'services', className: 'py-5', innerHtml: '<p>x</p>' })
    expect(html).toContain('id="services"')
    expect(html).toContain('class="py-5"')
    expect(html).toContain('<p>x</p>')
  })

  it('renderFooter', () => {
    const html = renderFooter({
      icpHtml: '<a href="https://beian.miit.gov.cn/#/Integrated/index">苏ICP备2021034291号-5</a>',
      socialLinks: [{ href: '#', icon: 'fab fa-weixin', title: '微信公众号', modalTarget: '#wechatModal' }],
    })
    expect(html).toContain('<footer')
    expect(html).toContain('苏ICP备')
    expect(html).toContain('fab fa-weixin')
    expect(html).toContain('data-bs-target="#wechatModal"')
  })
})
```

- [ ] **Step 2: Run — FAIL; implement layout components; PASS**

`navbar.js` — match current markup (`navbar navbar-expand-lg navbar-dark fixed-top`, toggler, `#navbarNav`, `ms-auto` links).

`hero.js` — include decoration divs (circle, triangle, dots×6, line), container/row, `hero-content`, map `actions` through `renderButton`.

`section-shell.js`:

```js
export function renderSectionShell({ id, innerHtml, className = '' }) {
  const cls = className ? ` class="${className}"` : ''
  return `<section id="${id}"${cls}>${innerHtml}</section>`
}
```

`footer.js` — footer row with `icpHtml` left, `social-links` right. For each social link: if `modalTarget` set, emit `data-bs-toggle="modal" data-bs-target="..."` and `href="#"`; else `target="_blank"` when href is absolute. Also append the existing `#wechatModal` markup (same as current `index.html`) so the WeChat QR still works.

`src/data/nav.js`:

```js
export const brand = 'AI之道官网'
export const navLinks = [
  { href: '#home', label: '首页' },
  { href: '#about', label: '关于我们' },
  { href: '#services', label: '服务' },
  { href: '#products', label: '产品' },
  { href: '#contact', label: '会员' },
]
```

`src/data/social.js` — array matching current footer social anchors (weixin modal + douyin/xhs/bilibili/github/youtube/zhihu/twitter URLs and titles exactly as today).

Export `icpHtml` string with both beian anchors exactly as in current footer.

- [ ] **Step 3: Commit**

```bash
git add src/components/navbar.js src/components/hero.js src/components/section-shell.js src/components/footer.js src/components/layout.test.js src/data/nav.js src/data/social.js
git commit -m "$(cat <<'EOF'
feat: add navbar, hero, section-shell, and footer factories

Layout-level template factories share markup between home and the design-system showcase.
EOF
)"
```

---

### Task 5: Vite MPA + Design System Showcase page

**Files:**
- Modify: `vite.config.js`
- Create: `src/design-system.html`
- Create: `src/pages/design-system.js`
- Create: `src/styles/ds-showcase.css`
- Modify: `src/styles/styles.css` (import ds-showcase only from design-system entry — prefer importing `ds-showcase.css` from `design-system.js` instead of global styles to avoid affecting home)

**Interfaces:**
- Consumes: all `render*` factories from Tasks 2–4
- Produces: working `/design-system.html` with TOC + specimen sections

- [ ] **Step 1: Update Vite for multi-page**

`vite.config.js`:

```js
import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: resolve(__dirname, 'public'),
  build: {
    outDir: resolve(__dirname, 'dist'),
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        designSystem: resolve(__dirname, 'src/design-system.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
```

- [ ] **Step 2: Create `design-system.html` shell**

Minimal head: charset, viewport, title `AI之道 Design System`, same Google Fonts + Bootstrap CSS + FA as home, `styles/styles.css`, body:

```html
<body>
  <header class="ds-topbar">
    <div class="container ds-topbar-inner">
      <strong>AI之道 Design System</strong>
      <a href="./index.html">← 返回官网</a>
    </div>
  </header>
  <div class="container ds-layout">
    <nav class="ds-toc" aria-label="目录">
      <!-- anchors filled or static links to #tokens #type #buttons #section-header #cards #layout #motion -->
    </nav>
    <main id="ds-root"></main>
  </div>
  <script src="https://cdn.bootcdn.net/ajax/libs/bootstrap/5.3.0/js/bootstrap.bundle.min.js"></script>
  <script type="module" src="pages/design-system.js"></script>
</body>
```

(Include static TOC links in the HTML nav.)

- [ ] **Step 3: Add `ds-showcase.css`**

Specimen gallery styles only: `.ds-topbar`, `.ds-layout` (sidebar + main), `.ds-section`, `.ds-swatch`, `.ds-type-sample`, spacing. Use existing tokens (`--bg-secondary`, `--border-default`, `--accent`, etc.). Do **not** restyle `.btn-primary` globally.

Import in `pages/design-system.js`: `import '../styles/ds-showcase.css'`

- [ ] **Step 4: Implement `pages/design-system.js`**

Mount into `#ds-root` a string that concatenates sections:

1. `#tokens` — color swatches for key tokens (inline style `background: var(--accent)` etc.)  
2. `#type` — sample headings using existing classes  
3. `#buttons` — `renderButton` primary + outline  
4. `#section-header` — `renderSectionHeader` with `showDivider: true`  
5. `#cards` — one of each card factory with demo props  
6. `#layout` — `renderNavbar` (demo links), compact `renderHero` (reuse real home props), `renderSectionShell`, `renderFooter`  
7. `#motion` — short paragraph describing fadeInUp / scroll reveal  

Use `mount('#ds-root', html)`.

- [ ] **Step 5: Verify Showcase loads**

Run: `npm run dev`  
Open: `http://localhost:5173/design-system.html`  
Expected: page renders tokens + live buttons/cards; “返回官网” works; **home navbar does not** list Design System.

Run: `npm run build`  
Expected: `dist/index.html` and `dist/design-system.html` exist.

- [ ] **Step 6: Commit**

```bash
git add vite.config.js src/design-system.html src/pages/design-system.js src/styles/ds-showcase.css
git commit -m "$(cat <<'EOF'
feat: add design-system showcase multi-page entry

Expose a developer-only specimen page that reuses the shared template factories.
EOF
)"
```

---

### Task 6: Refactor home page onto factories

**Files:**
- Modify: `src/index.html` (slim to shell + `#app` + wechat modal can move into footer output)
- Create: `src/pages/home.js`
- Modify: `src/script.js` (export `initSite()`, remove auto-`DOMContentLoaded` side effect — or guard so home calls it after mount)
- Keep: modal markup either inside `renderFooter` (preferred, already Task 4) or residual in shell

**Interfaces:**
- Consumes: all factories + all data modules + `initSite` from `script.js`
- Produces: home visually equivalent to pre-refactor site

- [ ] **Step 1: Export `initSite` from `script.js`**

Replace the bottom `DOMContentLoaded` block with:

```js
export function initSite() {
  initNavbar()
  initScrollAnimations()
  initBackToTop()
  initScrollProgress()
}
```

Remove automatic `document.addEventListener('DOMContentLoaded', ...)`.

- [ ] **Step 2: Write `pages/home.js`**

Assemble full page HTML string:

1. `renderNavbar({ brand, links: navLinks })`  
2. `renderHero({...})` with current title/subtitle/description and two CTAs (same hrefs as today)  
3. About section: `renderSectionShell({ id: 'about', className: 'py-5', innerHtml })` where innerHtml includes `renderSectionHeader` (no divider), about-content mission/vision copy (trusted HTML constants in `home.js` or `data/about.js`), `stats.map(renderStatItem)`, `techItems.map(renderTechItem)` in tech-grid  
4. Services: header with divider + `services.map` wrapped in `col-lg-4 col-md-6 mb-4`  
5. Products: similarly with `col-lg-4 mb-4`  
6. Contact/membership: header with divider + steps + contact info row (three columns — keep exact current copy as trusted HTML constant)  
7. `renderFooter({ icpHtml, socialLinks })`  

Then:

```js
import { mount } from '../components/mount.js'
import { initSite } from '../script.js'
// ...imports...

mount('#app', html)
initSite()
```

- [ ] **Step 3: Slim `index.html`**

Keep `<head>` (meta, fonts, Bootstrap, FA, styles). Body becomes:

```html
<body>
  <div class="scroll-progress" id="scrollProgress"></div>
  <div id="app"></div>
  <script src="https://cdn.bootcdn.net/ajax/libs/bootstrap/5.3.0/js/bootstrap.bundle.min.js"></script>
  <script type="module" src="pages/home.js"></script>
</body>
```

Remove duplicated modal if footer already emits it.

- [ ] **Step 4: Manual visual regression checklist**

With `npm run dev` on `/`:

- [ ] Navbar links smooth-scroll; mobile toggler works  
- [ ] Hero dual buttons equal width; primary hover text readable  
- [ ] About stats + tech grid  
- [ ] 6 service cards  
- [ ] 3 product cards  
- [ ] 4 membership steps + QR image loads (`/image/qywx.webp`)  
- [ ] Footer beian + social; WeChat modal opens with `/image/gzh.webp`  
- [ ] Scroll progress + back-to-top  

- [ ] **Step 5: Run all tests**

Run: `npm test`  
Expected: all PASS (styles tests + component tests)

- [ ] **Step 6: Commit**

```bash
git add src/index.html src/pages/home.js src/script.js src/data/
git commit -m "$(cat <<'EOF'
refactor: assemble home page from shared template factories

Replace monolith section markup with data-driven component mounts while preserving copy and behavior.
EOF
)"
```

---

### Task 7: Final verification

**Files:**
- Modify: none unless fixes required
- Verify: build + tests + both routes

- [ ] **Step 1: Full test run**

Run: `npm test`  
Expected: 0 failed

- [ ] **Step 2: Production build**

Run: `npm run build`  
Expected: success; `ls dist/index.html dist/design-system.html` both exist

- [ ] **Step 3: Preview smoke**

Run: `npm run preview`  
Open `/` and `/design-system.html`  
Expected: both load; Showcase still not in main nav

- [ ] **Step 4: Fix any regressions found; commit if needed**

```bash
git commit -m "fix: address post-refactor visual or test regressions"
```

(Only if there are fix files.)

---

## Self-Review (plan vs spec)

| Spec requirement | Task |
|------------------|------|
| `docs/design-system.md` | Task 1 |
| Showcase `/design-system.html`, not in nav | Task 5 |
| JS template factories for UI + layout | Tasks 2–4 |
| Data modules | Tasks 3–4 |
| Vite MPA | Task 5 |
| Home refactor + `script.js` after mount | Task 6 |
| Acceptance: dev/build/tests/visual | Tasks 5–7 |
| No React/Vue/WC; keep Bootstrap/FA; no copy changes | Global Constraints |

**Placeholder scan:** none intentional.  
**API consistency:** `renderButton` / `renderSectionHeader` / card / layout names match the spec table; footer uses `icpHtml` (trusted markup) to preserve exact beian anchors without inventing a brittle link schema.

---

## Execution Handoff

Plan complete and saved to `docs/wukong-code/plans/2026-07-27-design-system-components.md`.

**Two execution options:**

**1. Subagent-Driven (recommended)** — dispatch a fresh subagent per task, review between tasks, fast iteration  

**2. Inline Execution** — execute tasks in this session using executing-plans, batch execution with checkpoints  

**Which approach?**
