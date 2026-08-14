# Vole CLI + macOS App Site Merge Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merge the Vole macOS App product site into `/vole/` as an equal CLI + App page, then delete the independent `/vole-macos/` site.

**Architecture:** Keep `buildVoleLanding(locale)` and `vole-landing.css` as the page shell. Expand `src/i18n/{zh-CN,zh-TW,en}/vole-landing.js` with shared privacy/audience plus an `app` block. Replace the desktop teaser with `#app`. Collapse homepage nav/Spotlight to one Vole entry. Convert the vole-macos Vite plugin into a 302 / static-refresh redirect onto `/vole/`, then delete the old page module.

**Tech Stack:** Vite 6 static emit, Vitest, existing `localePath` / `renderSeoHead` / `buildSoftwareApplicationLd` helpers. No new dependencies.

## Global Constraints

- Product URL stays `/vole/` (and `/en/vole/`, `/zh-TW/vole/`). Do not rename to `/vole-cli/`.
- Topbar and JSON-LD `name` are `Vole`, not `Vole CLI` and not `Vole macOS App`.
- Hero has two equal CTAs: 安装 CLI → `#cli`, 下载 App → `#app`.
- Shared narrative (pain / safety / privacy / audience) appears once; CLI and App how-to are separate `#cli` and `#app` sections.
- Do not invent new brand colors, fonts, or mascots. Reuse `vl-*` tokens in `public/css/vole-landing.css`.
- Keep both GitHub repos: `wukongnotnull/vole` and `wukongnotnull/vole-macos`.
- Keep `/images/vole-macos/candidates.png` and `/images/vole-macos/mascot.png`.
- Do not rewrite historical docs under `docs/wukong-code/plans/` or `docs/wukong-code/specs/` except this plan.
- zh-TW copy must not contain Simplified residue tokens listed in `src/i18n/zh-tw-residue.test.js` (`默认`, `设置`, `信息`, etc.).
- No installed language-guidance pack; follow the existing `getVoleMessages` + HTML assembler pattern.

## File Structure

| File | Role after this work |
| --- | --- |
| `src/i18n/{zh-CN,zh-TW,en}/home.js` | One Vole nav child + one Vole Spotlight |
| `src/i18n/{zh-CN,zh-TW,en}/vole-landing.js` | Combined catalog: shared + `#cli` + `#app` |
| `src/pages/vole/build-landing.js` | Assemble the combined page |
| `src/pages/vole/chrome.js` | Unchanged except it already reads `productLabel` |
| `public/css/vole-landing.css` | Add `#app` / privacy / audience layout only |
| `vite.config.js` | Emit `/vole/`; redirect old `/vole-macos/` |
| `src/seo/sitemap.js` | Drop `/vole-macos/` |
| `scripts/assert-i18n-dist.mjs` | Assert combined `/vole/` + redirect stubs |
| Delete `src/pages/vole-macos/**` | Independent site gone |
| Delete `src/i18n/**/vole-macos-landing.js` | Catalogs folded into `vole-landing.js` |
| Delete `src/i18n/get-vole-macos-messages.js` | Unused |
| Delete `public/css/vole-macos-landing.css` | Unused |

---

### Task 1: Collapse homepage Vole entries

**Files:**
- Modify: `src/i18n/zh-CN/home.js`
- Modify: `src/i18n/zh-TW/home.js`
- Modify: `src/i18n/en/home.js`
- Test: `src/pages/build-home.test.js`
- Test: `src/styles/hero-buttons-size.test.js`

**Interfaces:**
- Consumes: `home.nav[].children[]` `{ path, label, description, tone }` and `home.products.spotlights[]` `{ kicker, title, description, cta, path, visual }`
- Produces: exactly one Vole child (`path: '/vole/'`, `label: 'Vole'`) and exactly one Vole Spotlight (`visual: 'plan-apply'`). No `/vole-macos/` product entry.

- [ ] **Step 1: Write the failing homepage assertions**

In `src/pages/build-home.test.js`, replace the three `/vole-macos/` href expects with absences, and assert the new labels:

```js
it('renders Simplified Chinese by default', () => {
  const html = buildHomeHtml('zh-CN')
  expect(html).toContain('成为会员')
  expect(html).toContain('关于')
  expect(html).toContain('href="/chronobee/"')
  expect(html).toContain('href="/vole/"')
  expect(html).toContain('macOS清理：CLI与App')
  expect(html).toContain('了解Vole →')
  expect(html).toContain('先看清再清理。命令行与图形界面，默认可恢复。')
  expect(html).not.toContain('href="/vole-macos/"')
  expect(html).not.toContain('Vole macOS App')
  expect(html).toContain('href="/wukong-code/"')
})

it('renders English', () => {
  const html = buildHomeHtml('en')
  expect(html).toContain('Become a Member')
  expect(html).toContain('About')
  expect(html).toContain('href="/en/chronobee/"')
  expect(html).toContain('href="/en/vole/"')
  expect(html).toContain('macOS cleanup: CLI and App')
  expect(html).toContain('Learn about Vole →')
  expect(html).not.toContain('href="/en/vole-macos/"')
  expect(html).not.toContain('Vole macOS App')
  expect(html).toContain('href="/en/wukong-code/"')
  expect(html).not.toContain('成为会员')
})

it('renders Traditional Chinese', () => {
  const html = buildHomeHtml('zh-TW')
  expect(html).toContain('成為會員')
  expect(html).toContain('href="/zh-TW/chronobee/"')
  expect(html).toContain('href="/zh-TW/vole/"')
  expect(html).toContain('macOS清理：CLI與App')
  expect(html).not.toContain('href="/zh-TW/vole-macos/"')
  expect(html).not.toContain('Vole macOS App')
  expect(html).toContain('href="/zh-TW/wukong-code/"')
})
```

In `src/styles/hero-buttons-size.test.js` home HTML test, change:

```js
expect((html.match(/chronobee-spotlight"/g) ?? []).length).toBe(3)
expect(html).toContain('href="/vole/"')
expect(html).not.toContain('href="/vole-macos/"')
expect(html).toContain('href="/wukong-code/"')
expect(html).toContain('Chrono Bee')
expect(html).toContain('Vole')
expect(html).not.toContain('Vole macOS App')
expect(html).toContain('Wukong Code')
```

Keep the `product-spotlight-preview` assertion: the component still exists even if homepage no longer uses that visual.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/pages/build-home.test.js src/styles/hero-buttons-size.test.js`

Expected: FAIL — homepage still contains `Vole macOS App` and `/vole-macos/`; spotlight count is still 4.

- [ ] **Step 3: Update the three home catalogs**

`src/i18n/zh-CN/home.js` nav child (delete the macOS App sibling):

```js
{
  path: '/vole/',
  label: 'Vole',
  description: 'macOS清理：CLI与App',
  tone: 'vole',
},
```

`src/i18n/zh-CN/home.js` Spotlight (delete the macOS App card):

```js
{
  kicker: '新品',
  title: 'Vole',
  description: '先看清再清理。命令行与图形界面，默认可恢复。',
  cta: '了解Vole →',
  path: '/vole/',
  visual: 'plan-apply',
},
```

`src/i18n/zh-TW/home.js`:

```js
{
  path: '/vole/',
  label: 'Vole',
  description: 'macOS清理：CLI與App',
  tone: 'vole',
},
```

```js
{
  kicker: '新品',
  title: 'Vole',
  description: '先看清再清理。命令列與圖形介面，預設可復原。',
  cta: '了解Vole →',
  path: '/vole/',
  visual: 'plan-apply',
},
```

`src/i18n/en/home.js`:

```js
{
  path: '/vole/',
  label: 'Vole',
  description: 'macOS cleanup: CLI and App',
  tone: 'vole',
},
```

```js
{
  kicker: 'New',
  title: 'Vole',
  description: 'See first, then clean. CLI and app, recoverable by default.',
  cta: 'Learn about Vole →',
  path: '/vole/',
  visual: 'plan-apply',
},
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/pages/build-home.test.js src/styles/hero-buttons-size.test.js src/i18n/cjk-autospace-copy.test.js src/i18n/zh-tw-residue.test.js`

Expected: PASS. If zh-TW residue fails, the offending token is in the new Spotlight/nav string — replace it (never use `默认` / `设置` / `信息` in zh-TW).

- [ ] **Step 5: Commit**

```bash
git add src/i18n/zh-CN/home.js src/i18n/zh-TW/home.js src/i18n/en/home.js \
  src/pages/build-home.test.js src/styles/hero-buttons-size.test.js
git commit -m "$(cat <<'EOF'
Collapse homepage Vole entries into one product.

Point nav and Spotlight at /vole/ so the macOS App no longer has a separate home card.
EOF
)"
```

---

### Task 2: Expand Vole landing catalogs

**Files:**
- Modify: `src/i18n/zh-CN/vole-landing.js`
- Modify: `src/i18n/zh-TW/vole-landing.js`
- Modify: `src/i18n/en/vole-landing.js`
- Test: `src/pages/vole/build-landing.test.js`

**Interfaces:**
- Consumes: existing `voleLanding` object consumed by `getVoleMessages(locale)`
- Produces: `voleLanding.productLabel === 'Vole'`; new `privacy`, `audience`, `app` objects; `actions.installCli`, `actions.downloadApp`, `actions.viewApp`; `links.appGithub`, `links.appReleases`; merged `faq.items`; no `desktop` key; no `actions.voleMacos` / `links.voleMacos`

- [ ] **Step 1: Write failing catalog tests**

Replace `src/pages/vole/build-landing.test.js` `getVoleMessages` describe with:

```js
describe('getVoleMessages', () => {
  it('zh-CN exposes combined Vole catalog shape', () => {
    const { voleLanding } = getVoleMessages('zh-CN')
    expect(voleLanding.productLabel).toBe('Vole')
    expect(voleLanding.meta.title).toBe('Vole — macOS 清理 CLI 与 App')
    expect(voleLanding.actions.installCli).toBe('安装 CLI')
    expect(voleLanding.actions.downloadApp).toBe('下载 App')
    expect(voleLanding.privacy.badges).toEqual(['本地运行', '开源透明', '无后台偷偷上传'])
    expect(voleLanding.audience.items).toHaveLength(6)
    expect(voleLanding.app.screenshot.src).toBe('/images/vole-macos/candidates.png')
    expect(voleLanding.links.appReleases).toBe(
      'https://github.com/wukongnotnull/vole-macos/releases'
    )
    expect(voleLanding.desktop).toBeUndefined()
    expect(voleLanding.actions.voleMacos).toBeUndefined()
    expect(voleLanding.faq.items).toHaveLength(9)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/pages/vole/build-landing.test.js`

Expected: FAIL — `productLabel` is still `Vole CLI`; `privacy` / `app` missing.

- [ ] **Step 3: Rewrite the three catalogs**

Apply these field changes to `src/i18n/zh-CN/vole-landing.js` (keep `planPreview`, `features`, `howto`, `install`, `compare`, `installCommands`, `firstCommand`, `footer` unless listed):

```js
meta: {
  title: 'Vole — macOS 清理 CLI 与 App',
  description:
    '先预览再清理。命令行与图形界面，默认可恢复。单一 Rust 二进制 · plan → apply · 默认废纸篓',
},
productLabel: 'Vole',
heroLead: 'CLI 与 macOS App · 先预览再清理 · 默认可恢复 · 协议可编排',
pain: {
  kicker: '痛点',
  title: '磁盘在胀，但你不敢乱删',
  lede: '空间满了，却不知道该删什么。缓存、日志、残留分散在 $HOME · 一键清理爽，误伤更疼',
  items: [
    { title: '看不清', body: '几十 GB 到底被谁占了' },
    { title: '不敢动', body: '删了什么、能不能回滚，心里没底' },
    { title: '难编排', body: '脚本和 CI 接不上交互式全家桶' },
  ],
  close: 'Vole：先出候选，你确认再执行 · 默认进废纸篓',
},
```

Add two safety items after the existing five (do not add a second safety section):

```js
{ strong: '先展示再删', text: '不会扫描完就直接删除' },
{ strong: '勾选后执行', text: '图形界面由你确认再清理，不擅自动手' },
```

Replace `actions` keys `install` / `voleMacos` / `installNow` usage as follows. Keep `github`, `docs`, `star`, `copyInstall`, `copied`, `openReleases`, `readProtocol`, `browseSource`. Set:

```js
installCli: '安装 CLI',
downloadApp: '下载 App',
viewApp: '查看 App',
installNow: '安装 CLI',
downloadNow: '下载 App',
```

Replace `links.voleMacos` with:

```js
appGithub: 'https://github.com/wukongnotnull/vole-macos',
appReleases: 'https://github.com/wukongnotnull/vole-macos/releases',
```

Delete the entire `desktop` object.

Insert after `safety` (before `howto`):

```js
privacy: {
  kicker: '隐私与开源',
  title: '你的文件，不需要离开你的 Mac',
  body: '日常扫描与清理在本地完成，Vole 不靠上传你的文件来判断什么该删，项目代码公开可查，清理逻辑与安全边界不必藏在黑盒里',
  badges: ['本地运行', '开源透明', '无后台偷偷上传'],
  badgesAria: '隐私特性',
},
audience: {
  kicker: '适用人群',
  title: '如果你也这样使用 Mac，Vole 正适合你',
  items: [
    '磁盘经常告急，却不知道空间去了哪里',
    '卸载过很多 App，担心残留越积越多',
    '经常使用 Xcode、Rust、Node.js 等开发工具',
    '想清理 Mac，但拒绝把决定权交给“一键加速”',
    '在意隐私，希望清理过程尽量留在本地',
    '喜欢开源软件，也想同时拥有命令行与图形界面',
  ],
},
app: {
  kicker: 'App',
  title: '同一套原则，图形界面',
  body: '先预览、再勾选、再清理。截图里的候选列表，就是你要确认的内容',
  mascotAlt: 'Vole 品牌吉祥物',
  screenshot: {
    src: '/images/vole-macos/candidates.png',
    alt: 'Vole 清理候选界面：勾选后再清理',
    caption: '先预览，再勾选，最后清理',
  },
  items: [
    { title: '清理', body: '找出缓存、日志与常见残留，让日常清理简单、清楚' },
    { title: '卸载', body: '不只移走 App，也尽可能找出散落在用户目录中的关联文件' },
    { title: '优化', body: '执行范围明确的系统维护任务，让 Mac 保持清爽状态' },
    { title: '净化', body: '定位陈旧的项目构建物，帮开发者找回被开发缓存吞掉的空间' },
    { title: '安装包', body: '快速找出已经“落灰”的 .dmg、.pkg 等安装文件' },
    { title: '分析', body: '看清哪个目录最占空间、大文件藏在哪里，不再靠猜' },
    { title: '状态', body: '一眼了解 CPU、内存、磁盘与整机健康情况' },
    { title: '历史', body: '回看清理与删除记录，让每一次操作都有迹可循' },
  ],
  download: '免费下载 App',
  browseSource: '查看 App 源码',
  trust: '支持 Apple Silicon 与 Intel · Developer ID 签名 · Apple 公证',
},
```

Replace `faq.items` with exactly these nine:

```js
[
  { q: '会自动删除文件吗？', a: '不会。先展示候选，由你确认后再执行。' },
  { q: '删错了还能恢复吗？', a: '默认进废纸篓。永久删除必须显式选择。' },
  { q: '会上传我的文件吗？', a: '日常扫描与清理在本地完成，不依赖云账号。' },
  { q: '收费吗？许可证是什么？', a: 'GPL-3.0。可免费下载和使用。Fork 请改名，并注明来源于 Mole / Vole。' },
  { q: '不确定该不该删时怎么办？', a: 'CLI 只跑 vole clean --plan。App 先看候选，不勾选就不删。' },
  { q: '规则能改吗？', a: '可以。TOML 规则可禁用，也可用 VOLE_RULES_DIR 自管。' },
  { q: '可以写脚本对接吗？', a: '可以。--json / --json-stream 对齐冻结协议。' },
  { q: '为什么需要“完全磁盘访问”？', a: 'macOS 会保护部分用户目录。授予后扫描更完整；不开启也可以用，但结果可能较少。' },
  { q: '一定要启用 Root 特权助手吗？', a: '不需要。它只处理部分系统路径。不启用时会跳过这些路径并明确提示。' },
]
```

Replace `close` with:

```js
close: {
  title: '少一点冲动，多一点把握',
  lead: '先看候选再决定。命令行或图形界面，都是同一套原则',
},
```

`src/i18n/en/vole-landing.js` matching fields:

```js
meta: {
  title: 'Vole — macOS cleanup CLI and App',
  description:
    'Preview first, then clean. CLI and app, recoverable by default. One Rust binary · plan → apply · Trash by default',
},
productLabel: 'Vole',
heroLead: 'CLI and macOS App · preview first · recoverable by default · protocol-ready',
pain: {
  kicker: 'Pain points',
  title: 'Disk grows. Blind deletes scare you.',
  lede: 'The disk is full, and you cannot tell what to delete. Caches, logs, and leftovers scatter under $HOME · one-click feels good until something breaks',
  items: [
    { title: 'Hard to see', body: 'Who is really using those dozens of GB?' },
    { title: 'Afraid to act', body: 'What got deleted — and can you roll it back?' },
    { title: 'Hard to automate', body: 'Scripts and CI do not fit interactive kitchen-sink tools' },
  ],
  close: 'Vole: candidates first, you confirm, then apply · Trash by default',
},
```

English actions / links / extra safety / privacy / audience / app / faq / close:

```js
installCli: 'Install CLI',
downloadApp: 'Download App',
viewApp: 'See the App',
installNow: 'Install CLI',
downloadNow: 'Download App',
appGithub: 'https://github.com/wukongnotnull/vole-macos',
appReleases: 'https://github.com/wukongnotnull/vole-macos/releases',
```

```js
{ strong: 'Show first', text: 'Never delete as soon as the scan ends' },
{ strong: 'Select, then act', text: 'The app waits for your confirmation' },
```

```js
privacy: {
  kicker: 'Privacy & open source',
  title: 'Your files do not need to leave your Mac',
  body: 'Everyday scans and cleanups stay local. Vole does not upload your files to decide what to remove. The code is public, so cleanup logic and safety boundaries are not a black box.',
  badges: ['Runs locally', 'Open & transparent', 'No silent uploads'],
  badgesAria: 'Privacy traits',
},
audience: {
  kicker: 'Who it is for',
  title: 'If this is how you use a Mac, Vole fits',
  items: [
    'Your disk keeps filling up and you cannot tell where space went',
    'You have uninstalled many apps and worry leftovers keep piling up',
    'You often use Xcode, Rust, Node.js, and other developer tools',
    'You want to clean your Mac without handing control to “one-click accelerate”',
    'You care about privacy and want cleanup to stay on-device',
    'You like open source and want both a CLI and a graphical app',
  ],
},
app: {
  kicker: 'App',
  title: 'Same principles, native UI',
  body: 'Preview, select, then clean. The candidate list in the screenshot is what you confirm.',
  mascotAlt: 'Vole brand mascot',
  screenshot: {
    src: '/images/vole-macos/candidates.png',
    alt: 'Vole cleanup candidates: select, then clean',
    caption: 'Preview, select, then clean',
  },
  items: [
    { title: 'Clean', body: 'Find caches, logs, and common leftovers' },
    { title: 'Uninstall', body: 'Remove the app and user-domain leftovers' },
    { title: 'Optimize', body: 'Bounded system maintenance, clearly scoped' },
    { title: 'Purge', body: 'Find stale project build artifacts' },
    { title: 'Installers', body: 'Spot leftover .dmg and .pkg files' },
    { title: 'Analyze', body: 'See which folders own the space' },
    { title: 'Status', body: 'CPU, memory, disk, and machine health at a glance' },
    { title: 'History', body: 'Review what was cleaned' },
  ],
  download: 'Download the App free',
  browseSource: 'View App source',
  trust: 'Apple Silicon and Intel · Developer ID signed · Apple notarized',
},
```

```js
faq: {
  kicker: 'FAQ',
  title: 'Frequently asked questions',
  items: [
    { q: 'Does it delete files automatically?', a: 'No. Candidates are shown first. You confirm before anything is cleaned.' },
    { q: 'Can I recover a mistaken delete?', a: 'Trash by default. Permanent delete must be explicit.' },
    { q: 'Does it upload my files?', a: 'Everyday scans and cleanups stay local. No cloud account.' },
    { q: 'Is it free? What is the license?', a: 'GPL-3.0. Free to download and use. Forks should rename and credit Mole / Vole.' },
    { q: 'What if I am unsure?', a: 'On the CLI, run vole clean --plan only. In the app, leave items unchecked.' },
    { q: 'Can I change the rules?', a: 'Yes. Disable TOML rules, or manage your own via VOLE_RULES_DIR.' },
    { q: 'Can I script against it?', a: 'Yes. --json / --json-stream align with the frozen protocol.' },
    { q: 'Why does the app need Full Disk Access?', a: 'macOS protects some user folders. With it, scans are more complete. You can use it without, but results may be thinner.' },
    { q: 'Do I have to enable the Root helper?', a: 'No. It is only for some system paths. Without it, those paths are skipped and explained.' },
  ],
},
close: {
  title: 'Less impulse. More control.',
  lead: 'See candidates, then decide. CLI or app — same principles.',
},
```

`src/i18n/zh-TW/vole-landing.js` matching fields (avoid Simplified residue):

```js
meta: {
  title: 'Vole — macOS 清理 CLI 與 App',
  description:
    '先預覽再清理。命令列與圖形介面，預設可復原。單一 Rust 二進位 · plan → apply · 預設廢紙簍',
},
productLabel: 'Vole',
heroLead: 'CLI 與 macOS App · 先預覽再清理 · 預設可復原 · 協定可編排',
pain: {
  kicker: '痛點',
  title: '磁碟在脹，但你不敢亂刪',
  lede: '空間滿了，卻不知道該刪什麼。快取、日誌、殘留分散在 $HOME · 一鍵清理爽，誤傷更疼',
  items: [
    { title: '看不清', body: '幾十 GB 到底被誰佔了' },
    { title: '不敢動', body: '刪了什麼、能不能回滾，心裡沒底' },
    { title: '難編排', body: '腳本和 CI 接不上互動式全家桶' },
  ],
  close: 'Vole：先出候選，你確認再執行 · 預設進廢紙簍',
},
installCli: '安裝 CLI',
downloadApp: '下載 App',
viewApp: '查看 App',
installNow: '安裝 CLI',
downloadNow: '下載 App',
```

```js
{ strong: '先展示再刪', text: '不會掃描完就直接刪除' },
{ strong: '勾選後執行', text: '圖形介面由你確認再清理，不擅自動手' },
```

```js
privacy: {
  kicker: '隱私與開源',
  title: '你的檔案，不需要離開你的 Mac',
  body: '日常掃描與清理在本機完成，Vole 不靠上傳你的檔案來判斷什麼該刪，專案程式碼公開可查，清理邏輯與安全邊界不必藏在黑盒裡',
  badges: ['本機執行', '開源透明', '無背景偷偷上傳'],
  badgesAria: '隱私特性',
},
audience: {
  kicker: '適用人群',
  title: '如果你也這樣使用 Mac，Vole 正適合你',
  items: [
    '磁碟經常告急，卻不知道空間去了哪裡',
    '解除安裝過很多 App，擔心殘留越積越多',
    '經常使用 Xcode、Rust、Node.js 等開發工具',
    '想清理 Mac，但拒絕把決定權交給「一鍵加速」',
    '在意隱私，希望清理過程盡量留在本機',
    '喜歡開源軟體，也想同時擁有命令列與圖形介面',
  ],
},
app: {
  kicker: 'App',
  title: '同一套原則，圖形介面',
  body: '先預覽、再勾選、再清理。截圖裡的候選列表，就是你要確認的內容',
  mascotAlt: 'Vole 品牌吉祥物',
  screenshot: {
    src: '/images/vole-macos/candidates.png',
    alt: 'Vole 清理候選介面：勾選後再清理',
    caption: '先預覽，再勾選，最後清理',
  },
  items: [
    { title: '清理', body: '找出快取、日誌與常見殘留，讓日常清理簡單、清楚' },
    { title: '解除安裝', body: '不只移走 App，也盡可能找出散落在使用者目錄中的關聯檔案' },
    { title: '優化', body: '執行範圍明確的系統維護任務，讓 Mac 保持清爽狀態' },
    { title: '淨化', body: '定位陳舊的專案建置物，幫開發者找回被開發快取吞掉的空間' },
    { title: '安裝包', body: '快速找出已經「落灰」的 .dmg、.pkg 等安裝檔' },
    { title: '分析', body: '看清哪個目錄最佔空間、大檔案藏在哪裡，不再靠猜' },
    { title: '狀態', body: '一眼了解 CPU、記憶體、磁碟與整機健康情況' },
    { title: '歷史', body: '回看清理與刪除紀錄，讓每一次操作都有跡可循' },
  ],
  download: '免費下載 App',
  browseSource: '查看 App 原始碼',
  trust: '支援 Apple Silicon 與 Intel · Developer ID 簽名 · Apple 公證',
},
```

```js
faq: {
  kicker: 'FAQ',
  title: '常見問題',
  items: [
    { q: '會自動刪除檔案嗎？', a: '不會。先展示候選，由你確認後再執行。' },
    { q: '刪錯了還能復原嗎？', a: '預設進廢紙簍。永久刪除必須顯式選擇。' },
    { q: '會上傳我的檔案嗎？', a: '日常掃描與清理在本機完成，不依賴雲帳號。' },
    { q: '收費嗎？授權條款是什麼？', a: 'GPL-3.0。可免費下載和使用。Fork 請改名，並註明來源於 Mole / Vole。' },
    { q: '不確定該不該刪時怎麼辦？', a: 'CLI 只跑 vole clean --plan。App 先看候選，不勾選就不刪。' },
    { q: '規則能改嗎？', a: '可以。TOML 規則可停用，也可用 VOLE_RULES_DIR 自管。' },
    { q: '可以寫腳本對接嗎？', a: '可以。--json / --json-stream 對齊凍結協定。' },
    { q: '為什麼需要「完全磁碟取用」？', a: 'macOS 會保護部分使用者目錄。授予後掃描更完整；不開啟也可以用，但結果可能較少。' },
    { q: '一定要啟用 Root 特權助手嗎？', a: '不需要。它只處理部分系統路徑。不啟用時會跳過這些路徑並明確提示。' },
  ],
},
close: {
  title: '少一點衝動，多一點把握',
  lead: '先看候選再決定。命令列或圖形介面，都是同一套原則',
},
```

`buildVoleLanding` still references `t.actions.install`, `t.desktop`, and `t.links.voleMacos` until Task 3. After this task, `npx vitest run src/pages/vole/build-landing.test.js` will fail on the remaining `buildVoleLanding` cases that throw. That is expected only if you delete `desktop` before Task 3. **Do Task 3 in the same working tree immediately; do not leave main broken.** Prefer doing Task 2 Step 4 as catalog-only by temporarily keeping a stub:

```js
desktop: undefined
```

is not a stub — if `build-landing.js` still reads `t.desktop.window`, the assembler throws. Implement Task 3 before considering Task 2 green.

Because of that coupling, treat Task 2 Step 4 as: catalog tests pass **and** you have started Task 3. If you must commit Task 2 alone, keep `desktop` as an unused leftover object until Task 3 deletes it, and assert `desktop` only after Task 3. **Preferred:** finish Task 2 catalogs + Task 3 assembler, then run the full landing test file once.

- [ ] **Step 4: Run catalog assertions**

Run: `npx vitest run src/pages/vole/build-landing.test.js -t "combined Vole catalog"`

Expected: PASS for the new `getVoleMessages` test. Other `buildVoleLanding` tests may still fail until Task 3.

- [ ] **Step 5: Commit catalogs only if Task 3 is not ready in the same session**

If continuing immediately to Task 3, skip this commit and make one commit at the end of Task 3. If stopping here, keep `desktop` in the catalogs so `buildVoleLanding` still runs, and do **not** yet assert `desktop` is undefined.

```bash
git add src/i18n/zh-CN/vole-landing.js src/i18n/zh-TW/vole-landing.js src/i18n/en/vole-landing.js src/pages/vole/build-landing.test.js
git commit -m "$(cat <<'EOF'
Add combined Vole landing copy for CLI and App.

Fold privacy, audience, and App download fields into the existing catalog.
EOF
)"
```

---

### Task 3: Assemble the combined `/vole/` page

**Files:**
- Modify: `src/pages/vole/build-landing.js`
- Modify: `src/pages/vole/build-landing.test.js`
- Modify: `public/css/vole-landing.css`
- Test: `src/pages/vole/build-landing.test.js`

**Interfaces:**
- Consumes: `voleLanding` fields from Task 2 (`actions.installCli`, `actions.downloadApp`, `privacy`, `audience`, `app`, `links.appGithub`, `links.appReleases`)
- Produces: HTML containing `id="cli"`, `id="app"`, `href="#cli"`, `href="#app"`, `/images/vole-macos/candidates.png`, `"name":"Vole"`, and no `id="desktop"` / `href="/vole-macos/"`

- [ ] **Step 1: Replace the desktop-link test and add combined-page tests**

In `src/pages/vole/build-landing.test.js`:

```js
it('includes canonical, hreflang, and Vole SoftwareApplication', () => {
  const html = buildVoleLanding('en')
  expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/vole/"')
  expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/vole/"')
  expect(html).toContain('"name":"Vole"')
  expect(html).not.toContain('"name":"Vole CLI"')
  expect(html).not.toContain('"name":"Vole macOS App"')
  expect(html).toContain('"operatingSystem":"macOS"')
  expect(html).toContain('UtilitiesApplication')
})

it('exposes equal CLI and App entry points', () => {
  const html = buildVoleLanding('zh-CN')
  expect(html).toContain('id="vl-brand">Vole<')
  expect(html).toContain('href="#cli"')
  expect(html).toContain('href="#app"')
  expect(html).toContain('id="cli"')
  expect(html).toContain('id="app"')
  expect(html).toContain('id="install"')
  expect(html).toContain('/images/vole-macos/candidates.png')
  expect(html).toContain('/images/vole-macos/mascot.png')
  expect(html).toContain('github.com/wukongnotnull/vole-macos/releases')
  expect(html).not.toContain('id="desktop"')
  expect(html).not.toContain('href="/vole-macos/"')
  expect(html).not.toContain('href="/en/vole-macos/"')
})
```

Delete the old `desktop CTA links to in-site vole-macos landing` test.

Keep the existing zh-CN / en / zh-TW path tests, but they must still contain `href="/vole/"` (topbar product link), `id="install"`, and `vl-plan-pane`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/pages/vole/build-landing.test.js`

Expected: FAIL — hero still links to `#install` and GitHub; `id="app"` missing; JSON-LD name still `Vole CLI` until `productLabel` is `Vole`.

- [ ] **Step 3: Update the assembler**

In `src/pages/vole/build-landing.js`:

1. After `safetyItems`, add:

```js
const privacyBadges = (t.privacy?.badges || [])
  .map((b) => `<li>${escapeHtml(b)}</li>`)
  .join('\n            ')

const audienceItems = (t.audience?.items || [])
  .map((item) => `<li>${escapeHtml(item)}</li>`)
  .join('\n          ')

const appItems = (t.app?.items || [])
  .map(
    (item) => `<li>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
  )
  .join('\n          ')
```

2. Hero actions (replace the current `#install` + GitHub pair):

```js
<div class="vl-actions">
  <a class="vl-btn vl-btn-lg vl-btn-primary" href="#cli">${escapeHtml(t.actions.installCli)}</a>
  <a class="vl-btn vl-btn-lg vl-btn-secondary" href="#app">${escapeHtml(t.actions.downloadApp)}</a>
</div>
```

3. After the pain section, keep `value` if it still exists in the catalog. After `safety`, insert privacy + audience:

```js
<section class="vl-section" id="privacy" aria-labelledby="privacy-title">
  <div class="vl-shell">
    <p class="vl-kicker">${escapeHtml(t.privacy.kicker)}</p>
    <h2 id="privacy-title">${escapeHtml(t.privacy.title)}</h2>
    <p class="vl-lede">${escapeHtml(t.privacy.body)}</p>
    <ul class="vl-badge-row" aria-label="${escapeAttr(t.privacy.badgesAria)}">
      ${privacyBadges}
    </ul>
  </div>
</section>

<section class="vl-band" id="audience" aria-labelledby="audience-title">
  <div class="vl-shell">
    <p class="vl-kicker">${escapeHtml(t.audience.kicker)}</p>
    <h2 id="audience-title">${escapeHtml(t.audience.title)}</h2>
    <ul class="vl-audience-list">
      ${audienceItems}
    </ul>
  </div>
</section>
```

4. Wrap the existing features + howto + install + compare block in a parent that starts with `id="cli"`. Put `id="cli"` on the features section (first CLI block) **and** keep `id="install"` on the Homebrew block so `#cli` and copy-install still work:

```js
<section class="vl-band vl-features" id="cli" aria-labelledby="features-title">
```

Leave `id="install"` on the Homebrew section. Add a CLI-to-App link under compare (or under features lede):

```js
<a class="vl-btn vl-btn-secondary" href="#app">${escapeHtml(t.actions.viewApp)}</a>
```

5. Delete the entire `id="desktop"` section.

6. Insert `#app` after compare and before FAQ:

```js
<section class="vl-section" id="app" aria-labelledby="app-title">
  <div class="vl-shell vl-app-split">
    <div>
      <p class="vl-kicker">${escapeHtml(t.app.kicker)}</p>
      <h2 id="app-title">${escapeHtml(t.app.title)}</h2>
      <p class="vl-lede">${escapeHtml(t.app.body)}</p>
      <ul class="vl-app-grid">
        ${appItems}
      </ul>
      <div class="vl-actions">
        <a class="vl-btn vl-btn-lg vl-btn-primary" href="${escapeAttr(t.links.appReleases)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.app.download)}</a>
        <a class="vl-btn vl-btn-lg vl-btn-secondary" href="${escapeAttr(t.links.appGithub)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.app.browseSource)}</a>
      </div>
      <p class="vl-trust">${escapeHtml(t.app.trust)}</p>
    </div>
    <figure class="vl-app-shot">
      <img class="vl-app-mascot" src="/images/vole-macos/mascot.png" width="72" height="72" alt="${escapeAttr(t.app.mascotAlt)}">
      <img src="${escapeAttr(t.app.screenshot.src)}" alt="${escapeAttr(t.app.screenshot.alt)}" width="1576" height="1160">
      <figcaption>${escapeHtml(t.app.screenshot.caption)}</figcaption>
    </figure>
  </div>
</section>
```

7. Close CTAs:

```js
<div class="vl-actions">
  <a class="vl-btn vl-btn-lg vl-btn-primary" href="#cli">${escapeHtml(t.actions.installNow)}</a>
  <a class="vl-btn vl-btn-lg vl-btn-secondary" href="#app">${escapeHtml(t.actions.downloadNow)}</a>
</div>
```

8. Remove unused `localePath` import if nothing else in this file needs it (topbar/footer already import it themselves).

Append to `public/css/vole-landing.css` (tokens only):

```css
.vl-audience-list {
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--space-3);
}

.vl-audience-list li {
  padding: var(--space-3) 0;
  border-bottom: var(--border-w) solid var(--border);
}

.vl-app-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 0.9fr);
  gap: var(--space-7);
  align-items: start;
}

.vl-app-grid {
  margin: var(--space-5) 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.vl-app-shot {
  margin: 0;
}

.vl-app-shot img:not(.vl-app-mascot) {
  width: 100%;
  height: auto;
  border: var(--border-w) solid var(--border);
}

.vl-app-mascot {
  display: block;
  margin-bottom: var(--space-3);
}

@media (max-width: 800px) {
  .vl-app-split,
  .vl-app-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Run landing tests**

Run: `npx vitest run src/pages/vole/build-landing.test.js src/i18n/zh-tw-residue.test.js`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/i18n/zh-CN/vole-landing.js src/i18n/zh-TW/vole-landing.js src/i18n/en/vole-landing.js \
  src/pages/vole/build-landing.js src/pages/vole/build-landing.test.js public/css/vole-landing.css
git commit -m "$(cat <<'EOF'
Merge App download and shared narrative into /vole/.

Give CLI and App equal hero entry points and drop the desktop teaser.
EOF
)"
```

---

### Task 4: Redirect `/vole-macos/` and delete the old site

**Files:**
- Modify: `vite.config.js`
- Modify: `src/seo/sitemap.js`
- Test: `src/seo/sitemap.test.js`
- Test: `src/components/product-spotlight.test.js`
- Delete: `src/pages/vole-macos/build-landing.js`
- Delete: `src/pages/vole-macos/build-landing.test.js`
- Delete: `src/pages/vole-macos/chrome.js`
- Delete: `src/i18n/zh-CN/vole-macos-landing.js`
- Delete: `src/i18n/zh-TW/vole-macos-landing.js`
- Delete: `src/i18n/en/vole-macos-landing.js`
- Delete: `src/i18n/get-vole-macos-messages.js`
- Delete: `public/css/vole-macos-landing.css`
- Modify: `scripts/assert-i18n-dist.mjs`

**Interfaces:**
- Consumes: `localePath(locale, '/vole-macos/')` and `localePath(locale, '/vole/')`
- Produces: `matchVoleMacosRedirect(urlPath)` returns the locale-prefixed `/vole/` path or `null`. `INDEXABLE_PATHS` no longer includes `/vole-macos/`. `listIndexableEntries()` length is 18.

- [ ] **Step 1: Write failing sitemap and spotlight leftover tests**

`src/seo/sitemap.test.js`:

```js
it('lists 18 indexable URLs', () => {
  const entries = listIndexableEntries()
  expect(entries).toHaveLength(18)
  expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/vole/')
  expect(entries.map((e) => e.url)).not.toContain('https://waytoai.cn/vole-macos/')
  expect(entries.map((e) => e.url)).toContain('https://waytoai.cn/wukong-code/')
})
```

In `src/components/product-spotlight.test.js`, change the preview-select fixture `href` from `/vole-macos/` to `/vole/#app` so no product test still advertises the deleted route:

```js
href: '/vole/#app',
```

```js
expect(html).toContain('href="/vole/#app"')
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/seo/sitemap.test.js src/components/product-spotlight.test.js`

Expected: FAIL — sitemap still has 21 entries and includes `/vole-macos/`.

- [ ] **Step 3: Implement redirects, drop sitemap path, delete old modules**

`src/seo/sitemap.js` — remove the `'/vole-macos/'` line from `INDEXABLE_PATHS`.

`vite.config.js`:

1. Delete `import { buildVoleMacosLanding } from './src/pages/vole-macos/build-landing.js'`.
2. Delete `voleMacosPagesForLocale`, `allVoleMacosPages`, `matchVoleMacosRequest`.
3. Replace `emitVoleMacosI18nPlugin` with:

```js
function matchesEmittedPath(urlPath, pagePath) {
  const bare = urlPath.split('?')[0].split('#')[0]
  const normalized = bare.endsWith('/') || bare.endsWith('.html') ? bare : `${bare}/`
  return (
    normalized === pagePath ||
    normalized === `${pagePath}index.html` ||
    bare === pagePath.slice(0, -1)
  )
}

function matchVoleMacosRedirect(urlPath) {
  for (const locale of LOCALES) {
    if (matchesEmittedPath(urlPath, localePath(locale, '/vole-macos/'))) {
      return localePath(locale, '/vole/')
    }
  }
  return null
}

function voleMacosRedirectHtml(to) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="https://waytoai.cn${to}"><title>Redirecting</title></head><body><p><a href="${to}">Vole</a></p></body></html>`
}

function emitVoleMacosRedirectPlugin() {
  return {
    name: 'emit-vole-macos-redirect',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const redirect = matchVoleMacosRedirect(req.url || '/')
        if (!redirect) return next()
        res.statusCode = 302
        res.setHeader('Location', redirect)
        res.end()
      })
    },
    closeBundle() {
      const outDir = resolve(__dirname, 'dist')
      for (const locale of LOCALES) {
        const from = localePath(locale, '/vole-macos/')
        const to = localePath(locale, '/vole/')
        const full = resolve(outDir, from.replace(/^\//, '') + 'index.html')
        mkdirSync(resolve(full, '..'), { recursive: true })
        writeFileSync(full, voleMacosRedirectHtml(to), 'utf8')
      }
    },
  }
}
```

If `matchesEmittedPath` would duplicate a helper already added to this file, keep one copy.

4. In `plugins`, replace `emitVoleMacosI18nPlugin()` with `emitVoleMacosRedirectPlugin()`.

5. Delete the files listed above. Do **not** delete `public/images/vole-macos/`.

`scripts/assert-i18n-dist.mjs`:

- Keep `vole/index.html` as a full landing check. Add:

```js
'vole-macos/index.html',
'en/vole-macos/index.html',
'zh-TW/vole-macos/index.html',
```

to `required` if not already present.

- Add content checks (redirect only):

```js
{ file: 'vole-macos/index.html', include: ['http-equiv="refresh"', 'url=/vole/'] },
{ file: 'en/vole-macos/index.html', include: ['http-equiv="refresh"', 'url=/en/vole/'] },
{ file: 'zh-TW/vole-macos/index.html', include: ['http-equiv="refresh"', 'url=/zh-TW/vole/'] },
```

- Ensure `sitemapLocs` does **not** include `https://waytoai.cn/vole-macos/` or locale variants.
- Ensure `vole/index.html` include list has `id="cli"`, `id="app"`, and `og:url" content="https://waytoai.cn/vole/"`.

- [ ] **Step 4: Run unit tests**

Run: `npx vitest run src/seo/sitemap.test.js src/components/product-spotlight.test.js src/pages/vole/build-landing.test.js src/pages/build-home.test.js src/pages/vole-macos/build-landing.test.js`

Expected: all listed files PASS except `src/pages/vole-macos/build-landing.test.js` must be gone (vitest reports no such file, exit 0 if you omit that path). Re-run:

`npx vitest run`

Expected: PASS for the whole suite. `src/pages/vole-macos/build-landing.test.js` must not exist.

- [ ] **Step 5: Commit**

```bash
git add -A src/pages/vole-macos src/i18n/get-vole-macos-messages.js \
  src/i18n/zh-CN/vole-macos-landing.js src/i18n/zh-TW/vole-macos-landing.js \
  src/i18n/en/vole-macos-landing.js public/css/vole-macos-landing.css \
  vite.config.js src/seo/sitemap.js src/seo/sitemap.test.js \
  src/components/product-spotlight.test.js scripts/assert-i18n-dist.mjs
git commit -m "$(cat <<'EOF'
Retire the /vole-macos/ site in favor of /vole/.

Redirect old locale URLs and drop the standalone App landing module.
EOF
)"
```

---

### Task 5: Verify the live page and dist redirects

**Files:**
- Test: `scripts/assert-i18n-dist.mjs` (already updated in Task 4)
- No new source files

**Interfaces:**
- Consumes: `npm run dev` on port 5173; `npm run build`
- Produces: `/vole/` 200 with `#cli` and `#app`; `/vole-macos/` 302 → `/vole/`

- [ ] **Step 1: Hit the dev server**

If Vite is not running: `npm run dev`.

```bash
curl -sI http://localhost:5173/vole/ | head -n 5
curl -sI http://localhost:5173/vole-macos/ | head -n 8
curl -s http://localhost:5173/vole/ | rg -o 'id="(cli|app|vl-brand)"|安装 CLI|下载 App|Vole macOS App' | head -20
```

Expected: `/vole/` is `200`; `/vole-macos/` is `302` with `Location: /vole/`; body contains `id="cli"`, `id="app"`, `安装 CLI`, `下载 App`; no leftover `Vole macOS App` product chrome.

- [ ] **Step 2: Build and run dist assertions**

Run: `npm run test:i18n-dist`

Expected: `i18n dist assertions passed`. `dist/vole-macos/index.html` is a refresh stub, not the old App landing.

- [ ] **Step 3: Full unit suite**

Run: `npx vitest run`

Expected: PASS.

- [ ] **Step 4: Commit only if Task 4 left assertion tweaks**

If Step 2 forced a small `assert-i18n-dist.mjs` fix, commit it:

```bash
git add scripts/assert-i18n-dist.mjs
git commit -m "$(cat <<'EOF'
Assert combined Vole dist output and macos redirect stubs.
EOF
)"
```

If nothing changed, skip.

---

## Self-Review

**Spec coverage**

| Spec section | Task |
| --- | --- |
| Dual hero CTAs, brand `Vole`, keep plan preview | Task 3 |
| Shared pain / safety / privacy / audience | Task 2 + 3 |
| `#cli` commands, howto, brew, Mole compare | Task 3 |
| `#app` screenshot, mascot, download, GUI FAQ | Task 2 + 3 |
| Delete desktop teaser | Task 3 |
| Homepage one Vole nav + Spotlight | Task 1 |
| `/vole-macos/` redirects, sitemap drop | Task 4 |
| Delete independent site modules, keep images | Task 4 |
| Dist / FAQ / JSON-LD name `Vole` | Task 2, 3, 4, 5 |

**Placeholder scan:** no TBD / “similar to Task N” without inlined copy. Task 2 and Task 3 are coupled; the plan states they must land together if `desktop` is removed.

**Type consistency:** `actions.installCli`, `actions.downloadApp`, `actions.viewApp`, `actions.downloadNow`, `links.appGithub`, `links.appReleases`, `t.app.screenshot.src` are the names Task 3 reads.
