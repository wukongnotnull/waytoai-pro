# Vole Landing Layout Tighten Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tighten the combined `/vole/` page so visitors see unique CLI and App screenshots in the hero, read one shared story, then enter `#cli` and `#app`.

**Architecture:** Keep `buildVoleLanding(locale)` and `vole-landing.css`. Copy two product screenshots into `public/images/`. Expand catalogs (`heroShots`, two extra safety items, four App tiles, 13 FAQ items). Reorder the assembler: hero shots → pain → safety → privacy → audience → CLI → App. Drop the plan preview, badge row, and standalone value section.

**Tech Stack:** Vite 6 static emit, Vitest, existing `getVoleMessages` / `buildVoleLanding` / `vl-*` tokens. No new dependencies.

## Global Constraints

- Product URL stays `/vole/` (and `/en/vole/`, `/zh-TW/vole/`). Do not rename to `/vole-cli/`.
- Do not restore the independent `/vole-macos/` site.
- Topbar and JSON-LD `name` stay `Vole`.
- Stay on the cream paper look. No new brand colors, fonts, or mascot art.
- Each product image `src` appears exactly once in the landing HTML.
- CLI TUI shot only in the hero. App idle shot only in the hero. `candidates.png` and `mascot.png` only in `#app`.
- App chapter keeps only 清理 / 卸载 / 分析 / 历史 (EN: Clean / Uninstall / Analyze / History; zh-TW: 清理 / 解除安裝 / 分析 / 歷史).
- zh-TW must not contain Simplified residue tokens from `src/i18n/zh-tw-residue.test.js`.
- Work in the existing worktree `.worktrees/vole-macos-merge` on `feat/vole-macos-merge`. Do not implement on `main`.
- Local screenshot sources: `/Users/wukong/Documents/vole/images/tui/home.png` and `/Users/wukong/Documents/vole-macos/images/clean-idle.png`.

---

## File Structure

| File | Role after this work |
| --- | --- |
| `public/images/vole/tui-home.png` | CLI TUI screenshot (new) |
| `public/images/vole-macos/clean-idle.png` | App idle/scan screenshot (new) |
| `src/i18n/{zh-CN,zh-TW,en}/vole-landing.js` | `heroShots`, trimmed `app.items`, extra safety + FAQ; no `value` |
| `src/pages/vole/build-landing.js` | New section order + dual hero shots |
| `src/pages/vole/build-landing.test.js` | Layout, uniqueness, catalog shape |
| `public/css/vole-landing.css` | Hero shot grid; section padding `--section-sm` |
| `scripts/assert-i18n-dist.mjs` | Assert new image paths and no `clean.plan.json` |

---

### Task 1: Copy screenshots and reshape catalogs

**Files:**
- Create: `public/images/vole/tui-home.png`
- Create: `public/images/vole-macos/clean-idle.png`
- Modify: `src/i18n/zh-CN/vole-landing.js`
- Modify: `src/i18n/zh-TW/vole-landing.js`
- Modify: `src/i18n/en/vole-landing.js`
- Modify: `src/pages/vole/build-landing.test.js`
- Test: `src/pages/vole/build-landing.test.js`

**Interfaces:**
- Consumes: existing `getVoleMessages(locale)`
- Produces: `voleLanding.heroShots.cli.src === '/images/vole/tui-home.png'`; `voleLanding.heroShots.app.src === '/images/vole-macos/clean-idle.png'`; `voleLanding.app.items` length 4; `voleLanding.safety.items` length 9; `voleLanding.faq.items` length 13; `voleLanding.value` may still exist until Task 2

- [ ] **Step 1: Write the failing catalog test**

In `src/pages/vole/build-landing.test.js`, replace the catalog test with:

```js
it('zh-CN exposes tightened Vole catalog shape', () => {
  const { voleLanding } = getVoleMessages('zh-CN')
  expect(voleLanding.heroShots.cli.src).toBe('/images/vole/tui-home.png')
  expect(voleLanding.heroShots.app.src).toBe('/images/vole-macos/clean-idle.png')
  expect(voleLanding.app.items.map((i) => i.title)).toEqual(['清理', '卸载', '分析', '历史'])
  expect(voleLanding.safety.items).toHaveLength(9)
  expect(voleLanding.safety.items.map((i) => i.strong)).toEqual([
    '路径校验',
    'plan → apply',
    '默认可恢复',
    '口径诚实',
    '操作日志',
    '先展示再删',
    '勾选后执行',
    '单一 Rust 二进制',
    '协议可编排',
  ])
  expect(voleLanding.faq.items).toHaveLength(13)
  expect(voleLanding.faq.items.at(-4).q).toBe('App 的「优化」做什么？')
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run src/pages/vole/build-landing.test.js`

Expected: FAIL — `heroShots` is undefined.

- [ ] **Step 3: Copy images and update catalogs**

```bash
mkdir -p public/images/vole
cp /Users/wukong/Documents/vole/images/tui/home.png public/images/vole/tui-home.png
cp /Users/wukong/Documents/vole-macos/images/clean-idle.png public/images/vole-macos/clean-idle.png
```

In all three `vole-landing.js` files, add `heroShots` next to `heroH1`:

zh-CN:

```js
heroShots: {
  cli: {
    src: '/images/vole/tui-home.png',
    alt: 'Vole CLI 交互菜单：Clean、Uninstall、Optimize',
  },
  app: {
    src: '/images/vole-macos/clean-idle.png',
    alt: 'Vole App 清理页：开始扫描',
  },
},
```

en:

```js
heroShots: {
  cli: {
    src: '/images/vole/tui-home.png',
    alt: 'Vole CLI menu: Clean, Uninstall, Optimize',
  },
  app: {
    src: '/images/vole-macos/clean-idle.png',
    alt: 'Vole App Clean screen: start scan',
  },
},
```

zh-TW:

```js
heroShots: {
  cli: {
    src: '/images/vole/tui-home.png',
    alt: 'Vole CLI 互動選單：Clean、Uninstall、Optimize',
  },
  app: {
    src: '/images/vole-macos/clean-idle.png',
    alt: 'Vole App 清理頁：開始掃描',
  },
},
```

Append to `safety.items` (do not duplicate plan/recoverable):

zh-CN:

```js
{ strong: '单一 Rust 二进制', text: '无 bash 运行时依赖，装上就能跑' },
{ strong: '协议可编排', text: '冻结 Plan / Report · CLI 与桌面共用' },
```

en:

```js
{ strong: 'Single Rust binary', text: 'No bash runtime dependency — install and run' },
{ strong: 'Orchestratable protocol', text: 'Frozen Plan / Report · shared by CLI and desktop' },
```

zh-TW:

```js
{ strong: '單一 Rust 二進位', text: '無 bash 執行期依賴，裝上就能跑' },
{ strong: '協定可編排', text: '凍結 Plan / Report · CLI 與桌面共用' },
```

Replace `app.items` with exactly these four, keeping existing bodies:

zh-CN: 清理、卸载、分析、历史  
en: Clean, Uninstall, Analyze, History  
zh-TW: 清理、解除安裝、分析、歷史

Append four FAQ items:

zh-CN:

```js
{ q: 'App 的「优化」做什么？', a: '执行范围明确的系统维护任务，让 Mac 保持清爽状态。不勾选就不会做。' },
{ q: '「净化」是什么？', a: '定位陈旧的项目构建物，帮开发者找回被开发缓存吞掉的空间。' },
{ q: '能找出落灰的安装包吗？', a: '可以。App 能快速找出已经落灰的 .dmg、.pkg 等安装文件。' },
{ q: '怎么看整机状态？', a: 'App 的状态页一眼了解 CPU、内存、磁盘与整机健康情况。CLI 可用 vole status。' },
```

en:

```js
{ q: 'What does Optimize do in the app?', a: 'Bounded system maintenance, clearly scoped. Nothing runs unless you select it.' },
{ q: 'What is Purge?', a: 'It finds stale project build artifacts so developers can reclaim cache-eaten space.' },
{ q: 'Can it find leftover installers?', a: 'Yes. The app spots leftover .dmg and .pkg files.' },
{ q: 'How do I see machine status?', a: 'The app Status screen shows CPU, memory, disk, and health. On the CLI, run vole status.' },
```

zh-TW:

```js
{ q: 'App 的「優化」做什麼？', a: '執行範圍明確的系統維護任務，讓 Mac 保持清爽狀態。不勾選就不會做。' },
{ q: '「淨化」是什麼？', a: '定位陳舊的專案建置物，幫開發者找回被開發快取吞掉的空間。' },
{ q: '能找出落灰的安裝包嗎？', a: '可以。App 能快速找出已經落灰的 .dmg、.pkg 等安裝檔。' },
{ q: '怎麼看整機狀態？', a: 'App 的狀態頁一眼了解 CPU、記憶體、磁碟與整機健康情況。CLI 可用 vole status。' },
```

Keep `value` and `planPreview` in the catalogs until Task 2 so `buildVoleLanding` still runs.

- [ ] **Step 4: Run catalog-focused tests**

Run: `npx vitest run src/pages/vole/build-landing.test.js src/i18n/zh-tw-residue.test.js`

Expected: the new catalog test PASS. Existing `buildVoleLanding` cases may still mention `vl-plan-pane` / `clean.plan.json` and still PASS until Task 2.

- [ ] **Step 5: Commit**

```bash
git add public/images/vole/tui-home.png public/images/vole-macos/clean-idle.png \
  src/i18n/zh-CN/vole-landing.js src/i18n/zh-TW/vole-landing.js src/i18n/en/vole-landing.js \
  src/pages/vole/build-landing.test.js
git commit -m "$(cat <<'EOF'
Add unique Vole screenshots and tighten landing catalogs.

Keep CLI and App proof images distinct and shorten the App feature list.
EOF
)"
```

---

### Task 2: Reassemble the landing page

**Files:**
- Modify: `src/pages/vole/build-landing.js`
- Modify: `src/pages/vole/build-landing.test.js`
- Modify: `src/i18n/zh-CN/vole-landing.js`
- Modify: `src/i18n/zh-TW/vole-landing.js`
- Modify: `src/i18n/en/vole-landing.js`
- Test: `src/pages/vole/build-landing.test.js`

**Interfaces:**
- Consumes: `t.heroShots`, `t.safety.items`, `t.app.items`, `t.faq.items` from Task 1
- Produces: HTML with `id="pain"` before `id="safety"` before `id="cli"` before `id="app"`; `src="/images/vole/tui-home.png"` once; no `vl-plan-pane`, no `id="value"`, no `clean.plan.json`

- [ ] **Step 1: Replace landing HTML assertions**

In `src/pages/vole/build-landing.test.js`, change the zh-CN path test so it no longer requires the plan pane:

```js
it('zh-CN landing keeps unprefixed vole paths and copy', () => {
  const html = buildVoleLanding('zh-CN')
  expect(html).toContain('lang="zh-CN"')
  expect(html).toContain('先预览，再清理')
  expect(html).toContain('href="/vole/"')
  expect(html).toContain('brew install vole')
  expect(html).toContain('id="install"')
  expect(html).not.toContain('vl-plan-pane')
  expect(html).not.toContain('clean.plan.json')
})
```

Add:

```js
it('orders shared story before CLI and App with unique shots', () => {
  const html = buildVoleLanding('zh-CN')
  const idx = (id) => html.indexOf(`id="${id}"`)
  expect(idx('pain')).toBeGreaterThan(-1)
  expect(idx('pain')).toBeLessThan(idx('safety'))
  expect(idx('safety')).toBeLessThan(idx('privacy'))
  expect(idx('privacy')).toBeLessThan(idx('audience'))
  expect(idx('audience')).toBeLessThan(idx('cli'))
  expect(idx('cli')).toBeLessThan(idx('install'))
  expect(idx('install')).toBeLessThan(idx('app'))
  expect(html).not.toContain('id="value"')
  expect(html).not.toContain('单一 Rust 二进制</h3>')

  const countSrc = (src) => html.split(`src="${src}"`).length - 1
  expect(countSrc('/images/vole/tui-home.png')).toBe(1)
  expect(countSrc('/images/vole-macos/clean-idle.png')).toBe(1)
  expect(countSrc('/images/vole-macos/candidates.png')).toBe(1)
  expect(countSrc('/images/vole-macos/mascot.png')).toBe(1)
  expect(html).not.toContain('class="vl-badge-row"')
  expect(html).not.toContain('macOS 12+ · GPL-3.0 · Developer ID 公证 · Homebrew')
})
```

Keep the existing equal-entry-points test, but it must still pass after the hero no longer shows badges.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/pages/vole/build-landing.test.js`

Expected: FAIL — plan pane still present; `id="value"` still present; CLI section still before safety.

- [ ] **Step 3: Update the assembler**

In `src/pages/vole/build-landing.js`:

1. Delete `badges`, `valueItems`, and `const plan = t.planPreview`.
2. Replace the hero right column and meta block with:

```js
<div class="vl-actions">
  <a class="vl-btn vl-btn-lg vl-btn-primary" href="#cli">${escapeHtml(t.actions.installCli)}</a>
  <a class="vl-btn vl-btn-lg vl-btn-secondary" href="#app">${escapeHtml(t.actions.downloadApp)}</a>
</div>
<aside class="vl-hero-shots" aria-label="${escapeAttr(t.heroH1)}">
  <figure>
    <img src="${escapeAttr(t.heroShots.cli.src)}" alt="${escapeAttr(t.heroShots.cli.alt)}" width="1280" height="800">
  </figure>
  <figure>
    <img src="${escapeAttr(t.heroShots.app.src)}" alt="${escapeAttr(t.heroShots.app.alt)}" width="1280" height="800">
  </figure>
</aside>
```

Do not render `t.heroNote`, `t.heroBadges`, or `t.trustBar` in the hero. Keep `t.heroLead` as the single supporting line.

3. After `#pain`, emit `#safety`, then `#privacy`, then `#audience`. Delete the `#value` section.
4. Move the features / howto / install / compare block so it starts after `#audience`. Keep `id="cli"` on the features section and `id="install"` on Homebrew.
5. Keep `#app` after compare, before FAQ. Do not add TUI or idle images there.
6. Delete `value` and `planPreview` from the three catalogs after the assembler no longer reads them.

Hero copy block must still include `h1` and the two buttons. Do not add a third product image.

- [ ] **Step 4: Run landing tests**

Run: `npx vitest run src/pages/vole/build-landing.test.js src/i18n/zh-tw-residue.test.js src/pages/build-home.test.js`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/pages/vole/build-landing.js src/pages/vole/build-landing.test.js \
  src/i18n/zh-CN/vole-landing.js src/i18n/zh-TW/vole-landing.js src/i18n/en/vole-landing.js
git commit -m "$(cat <<'EOF'
Reorder /vole/ around unique hero shots and one shared story.

Drop the plan preview and standalone value grid.
EOF
)"
```

---

### Task 3: Tighten CSS and dist checks

**Files:**
- Modify: `public/css/vole-landing.css`
- Modify: `scripts/assert-i18n-dist.mjs`
- Test: `src/pages/vole/build-landing.test.js` (already covers uniqueness)

**Interfaces:**
- Consumes: `.vl-hero-shots` markup from Task 2
- Produces: section padding uses `--section-sm`; hero shots are a two-column grid that collapses to one column under 800px

- [ ] **Step 1: Write a CSS-class presence assertion**

Add to `src/pages/vole/build-landing.test.js`:

```js
it('hero uses the dual-shot frame instead of the plan pane', () => {
  const html = buildVoleLanding('zh-CN')
  expect(html).toContain('class="vl-hero-shots"')
  expect(html).not.toContain('class="vl-plan-pane"')
})
```

This should already PASS after Task 2. If it fails, fix the assembler class name before touching CSS.

- [ ] **Step 2: Update CSS**

In `public/css/vole-landing.css`:

Replace:

```css
.vl-hero {
  padding: var(--space-8) 0 var(--space-9);
```

with:

```css
.vl-hero {
  padding: var(--space-7) 0 var(--space-8);
```

Replace:

```css
.vl-section,
.vl-band {
  padding: var(--section-md) 0;
```

with:

```css
.vl-section,
.vl-band {
  padding: var(--section-sm) 0;
```

Add (tokens only):

```css
.vl-hero-shots {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-4);
  align-items: start;
  min-width: 0;
}

.vl-hero-shots figure {
  margin: 0;
}

.vl-hero-shots img {
  display: block;
  width: 100%;
  height: auto;
  border: var(--border-w) solid var(--border);
  background: var(--surface);
}

@media (max-width: 800px) {
  .vl-hero-shots {
    grid-template-columns: 1fr;
  }
}
```

Do not add new colors, radii, or shadows.

In `scripts/assert-i18n-dist.mjs`, change the `vole/index.html` include list to:

```js
{
  file: 'vole/index.html',
  include: [
    '先预览，再清理',
    'id="cli"',
    'id="app"',
    '/images/vole/tui-home.png',
    '/images/vole-macos/clean-idle.png',
    '/images/vole-macos/candidates.png',
    'og:url" content="https://waytoai.cn/vole/"',
  ],
},
```

After the sitemap checks, add:

```js
const voleHtml = resolve(dist, 'vole/index.html')
if (existsSync(voleHtml)) {
  const html = readFileSync(voleHtml, 'utf8')
  if (html.includes('clean.plan.json')) {
    console.error('dist/vole/index.html must not include clean.plan.json')
    failed = true
  }
  const once = ['/images/vole/tui-home.png', '/images/vole-macos/clean-idle.png', '/images/vole-macos/candidates.png', '/images/vole-macos/mascot.png']
  for (const src of once) {
    const n = html.split(src).length - 1
    if (n !== 1) {
      console.error(`dist/vole/index.html src count for ${src}: ${n}`)
      failed = true
    }
  }
}
```

- [ ] **Step 3: Run unit tests**

Run: `npx vitest run`

Expected: PASS.

- [ ] **Step 4: Build and assert dist**

Run: `npm run test:i18n-dist`

Expected: `i18n dist assertions passed`.

- [ ] **Step 5: Commit**

```bash
git add public/css/vole-landing.css scripts/assert-i18n-dist.mjs src/pages/vole/build-landing.test.js
git commit -m "$(cat <<'EOF'
Tighten Vole landing spacing and lock unique screenshot paths.

Use existing section tokens and fail dist if a product shot repeats.
EOF
)"
```

---

## Self-Review

**Spec coverage**

| Spec section | Task |
| --- | --- |
| Dual unique hero shots, no plan preview / badges | Task 1, 2 |
| Shared story order pain → safety → privacy → audience | Task 2 |
| Merge value titles into safety, drop value grid | Task 1, 2 |
| `#cli` after story, no TUI shot | Task 2 |
| `#app` four tiles + candidates + mascot once | Task 1, 2 |
| Copy screenshots from the two repos | Task 1 |
| Section padding one step tighter | Task 3 |
| Four new FAQ items | Task 1 |
| zh-TW residue | Task 1, 2 |
| Dist uniqueness | Task 3 |

**Placeholder scan:** no TBD / “similar to Task N” without inlined copy.

**Type consistency:** `heroShots.cli.src`, `heroShots.app.src`, `app.items` length 4, `safety.items` length 9, `faq.items` length 13 are the names Task 2 reads.
