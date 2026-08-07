# Design System — Anthropic 对齐重构计划

**Goal:** 把 `src/styles/` 从单层 token + 硬编码视觉属性，重构为三层 token 架构（原语 / 语义主题 / 组件契约），并全面对齐 Anthropic 视觉语言：无衬线标题 + 衬线正文、ivory/slate 暖中性色板、零阴影零渐变、`clamp()` 流式尺寸。

**Spec:** `docs/design-system.md`（已按本次重构重写）
**Reference:** `docs/anthropic-design-system.md`（线上实测提取的参照系统）

**决策记录：** 用户明确选择了最激进路径 —— 全面对齐（连色板与字体一起换）+ 硬切（删除旧 token，一次性重写全部消费方）。

---

## Global Constraints

- **组件 CSS 禁止直接引用 `--swatch-*`**，只消费 L2 语义层与 L3 组件契约
- **禁止 `box-shadow`**：全部 9 个 `--shadow-*` token 删除，层级改由背景色差 + 1px 描边表达
- **禁止渐变填充**：`linear-gradient` / `radial-gradient` 全部移除
- **媒体查询里禁止出现 `font-size`**：字号缩放由 `clamp()` 接管
- 所有 `clamp()` 统一在视口 **375px → 1600px** 之间插值
- **类名兼容**：保留 `.btn-primary` / `.btn-outline-light` / `.text-gradient` / `.section-title` 等既有类名，避免改动 `src/components/*.js` 与 i18n 文案
- `.text-gradient` 保留类名但改为扁平 `--swatch-clay` 实色（被 i18n 文案与 `layout.test.js` 引用）
- 本地 `node` 因 Homebrew `llhttp` 软链损坏不可用，用 `/usr/local/bin/node`（v24.13.0）跑测试
- 不提交 git，除用户明确要求

---

## File map

| File | 动作 | 责任 |
|---|---|---|
| `docs/design-system.md` | 重写 | 规格书 |
| `src/styles/_variables.css` | 重写 | L1 原语 + L2 语义 + 4 主题类 |
| `src/styles/_base.css` | 重写 | 重置、字体栈、排印工具类、焦点环 |
| `src/styles/_components.css` | 重写 | 按钮变量重指、卡片零阴影、模态框 |
| `src/styles/_sections.css` | 重写 | 导航实底、Hero 去装饰、页脚、步骤卡 |
| `src/styles/_animations.css` | 重写 | 删浮动关键帧，加 `prefers-reduced-motion` |
| `src/styles/_responsive.css` | 收敛 | 只保留布局重排，删除全部字号覆写 |
| `src/styles/ds-showcase.css` | 改 token | Showcase 布局壳 |
| `src/styles/hero-buttons-size.test.js` | 改断言 | 等高保证从「border 宽度相同」改为「变体不覆写盒模型」 |
| `src/styles/btn-primary-hover.test.js` | 改断言 | 从「遮罩 z-index」改为「不存在遮罩伪元素」 |
| `src/components/hero.js` | 删装饰 | 移除浮动几何 DOM |
| `src/pages/design-system.js` | 改 | swatch 列表换新 token，文案同步 |
| `src/script.js` | 改 | 返回顶部按钮内联样式去渐变去阴影 |
| `src/seo/site.js` + `head.test.js` | 改 | `THEME_COLOR` → `#faf9f5` |
| `src/index.html` / `en/` / `zh-TW/` / `design-system.html` | 改 | 字体链接：加 Inter + Noto Sans SC，删 Playfair |
| `src/pages/chronobee/build-{landing,privacy,support}.js` | 改 | 同上字体链接 |
| `public/css/chronobee-doc.css` | 改 | 自带 `:root` 同步新色板与字体 |
| `public/css/chronobee-landing.css` | 改 | 25 个旧 token 引用改映射到新语义层 |

---

## 执行结果

**已完成（2026-08-07）。** `npm test` 21 文件 / 72 用例全绿（基线 20 / 58，净增 14 个不变量断言）；`npm run test:i18n-dist` 构建冒烟通过。浏览器实测首页（zh-CN / en）、Showcase、Chrono Bee 落地页。

执行中发现并修正了 4 个原计划未预见的问题：

1. **`cloud-dark` 作弱化文字对比度不足**。`#87867f` on `#faf9f5` 实测仅 3.47:1，低于 AA 的 4.5:1。改用 `--swatch-slate-light`（6.3:1）。参照系统的 `text-agate` 用的是更浅的 `cloud-medium`，直接照搬会不可读。
2. **clay 底配 ivory 文字仅 2.96:1**。`.theme-clay` 必须改用 `slate-dark` 文字（5.9:1，AA）。同理 `--link-hover` 在饱和底上无法靠换色保证对比度，改为靠下划线表达。
3. **Hero 被 `section:nth-child(even)` 命中**，背景取了 `--surface`，与导航栏之间出现意外色缝。提升为 `section.hero-section` 同特异性并后置声明修正（`_responsive.css` 的 `min-height` 覆写需同步提升）。
4. **token 层在 Chrono Bee 必须有第二份副本**。Chrono Bee 页面是构建时静态输出、从 `/css/` 加载的，走不到 Vite 的 CSS 管道。新增 `src/styles/token-parity.test.js` 守护两份一致性——它在首次运行时就抓到了 `--radius-sm` 一处「数值相同但写法不同」的漂移。

额外收获：`.cb-pro` 深色带改为主题作用域后，段内 h2 / 按钮 / checklist 全部自动换色，**无需任何额外 CSS**，也不用改 HTML。

> 下方任务清单保留为执行记录，**全部条目均已完成**（复选框未逐条勾选，以本节结论为准）。实测对比度已回写进 `docs/design-system.md` §10。

---

## Tasks

### Task 1: L1 + L2 token 层（`_variables.css`）

- [ ] 写入 25 个 `--swatch-*` 原语
- [ ] 写入固定档 + 流式档 `--size-*`（clamp 375→1600）
- [ ] 写入 `--space-1..12`、`--gap-{xs..xl}`、`--section-{xs..top}`
- [ ] 写入字体栈、三族字号、`--fw-*` / `--lh-*` / `--ls-*`
- [ ] 写入 `--border-w` / `--radius-*` / `--focus-*` / `--dur-*` / `--ease-*`
- [ ] 写入 4 个主题类，各含 12 表面文字 token + 18 按钮 token
- [ ] 删除全部 `--shadow-*`、`--glow-*`、`--noise-opacity`、`--accent-*` 旧命名

**验收：** 文件内不含 `shadow` / `glow` 字样；`:root` 内无颜色 token（颜色全在主题类里）。

### Task 2: 基础层（`_base.css`）

- [ ] `body` 挂 `--font-serif` / `--fs-para-m` / `--lh-normal`
- [ ] `h1..h6` 挂 `--font-sans`，按层级分配 display 字号与字重
- [ ] 排印工具类：`.u-display-*` / `.u-para-*` / `.u-detail-*` / `.u-mono`（含 `--text-style-*` 契约）
- [ ] 修饰类：`.u-font-*` / `.u-caps` / `.u-balance` / `.u-pretty` / `.u-muted`
- [ ] `:focus-visible` 焦点环
- [ ] `.scroll-progress` 改 `--swatch-clay` 实色

### Task 3: 组件层（`_components.css`）

- [ ] `.btn` 基础类 + 3 个变体（每个变体只有 6 行变量重指）
- [ ] `.btn-lg` 只改内距与字号
- [ ] 删除 `.btn-primary::before` / `.btn-outline-light::before` 遮罩
- [ ] `.service-card` / `.product-card` / `.tech-item` / `.about-content` / `.stats-row` 改零阴影
- [ ] `.service-icon` 渐变圆 → 实色圆
- [ ] `.product-image` 渐变底 → `--surface` 实底
- [ ] `.section-title` / `.section-subtitle` / `.section-divider`（细线，删钻石图标装饰）
- [ ] `.chronobee-spotlight` 色带改实色，hover 去位移
- [ ] `.modal-*` 去阴影

### Task 4: 区块层（`_sections.css`）

- [ ] `.navbar` 实底 + 底部细线，删 `backdrop-filter`
- [ ] `.lang-switcher` 字体转 sans
- [ ] `.hero-section` 删噪点层 / 径向 glow / 全部装饰选择器
- [ ] `.hero-title` 用 `--fs-display-xxl`；`.text-gradient` 改扁平实色
- [ ] `.hero-description` 改 serif + 缩进
- [ ] `#services` / `#contact` 删 glow 选择器
- [ ] `.step-card` 左竖线改 `--border-w` 实线，hover 转 clay
- [ ] `.wechat-qrcode` / `.celebration` / `footer` / `.social-links` 去渐变去阴影

### Task 5: 动效与响应式

- [ ] `_animations.css`：删 `float` / `floatReverse` / `pulse` / `rotate`；进场动画包 `prefers-reduced-motion: no-preference`；`reduce` 下时长归零
- [ ] 滚动条改新 token
- [ ] `_responsive.css`：删除全部 `font-size` 覆写，只留 tech-grid 降列、Hero 按钮宽度、social-links 对齐、Hero 取消全高

### Task 6: HTML / JS / SEO 联动

- [ ] 7 处 Google Fonts 链接统一为 Inter + Source Serif 4 + Noto Sans SC + Noto Serif SC + JetBrains Mono
- [ ] `src/components/hero.js` 删除装饰 DOM
- [ ] `src/script.js` 返回顶部按钮改实色 + 描边
- [ ] `src/seo/site.js` `THEME_COLOR` → `#faf9f5`，同步 `head.test.js`
- [ ] `src/pages/design-system.js` swatch 列表与说明文案更新

### Task 7: Chrono Bee 样式对齐

- [ ] `public/css/chronobee-doc.css` 自带 `:root` 换新色板 + 新字体栈
- [ ] `public/css/chronobee-landing.css` 25 个旧 token 引用改映射

### Task 8: 验证

- [ ] `npm test` 全绿（更新 2 个 CSS 断言测试）
- [ ] `npm run test:i18n-dist` 构建冒烟通过
- [ ] `rg 'box-shadow|linear-gradient|radial-gradient' src/styles/` 无命中
- [ ] `rg 'var\(--swatch-' src/styles/_components.css src/styles/_sections.css` 仅限允许的强调色用法
- [ ] 浏览器实测首页 + `/design-system.html` 三个断点

---

## 回归风险

| 风险 | 缓解 |
|---|---|
| 标题从 Playfair 换 Inter，中文标题观感变化大 | Noto Sans SC 兜底；实测三语首页 |
| 按钮从胶囊变 8px 圆角，视觉重心变化 | 规格已定，实测确认并排等高 |
| 删除 Hero 装饰后首屏偏空 | 靠 `--section-top` 留白与 `--fs-display-xxl` 标题体量承接 |
| `.text-gradient` 语义与实现不再匹配（已非渐变） | 保留类名以免破坏 i18n 与测试；在规格书中明确记录该历史包袱 |
| Bootstrap `.btn` / `.navbar` 默认样式反扑 | `styles.css` 在 Bootstrap 之后加载，特异性相同则后者胜 |
