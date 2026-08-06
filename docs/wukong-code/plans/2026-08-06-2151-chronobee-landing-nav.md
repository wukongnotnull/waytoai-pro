# Chrono Bee Landing + Products Dropdown Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Homepage「产品」成为下拉，入口 Chrono Bee 打开 `/chronobee/` 宣传落地页（文案来自 landing-zh.md）。

**Architecture:** Navbar data 支持 `children` 渲染 Bootstrap dropdown；落地页作为 `public/chronobee/index.html` 静态页，复用 Chrono Bee 文档页 token/视觉语言并扩展落地页专属区块样式。修复 `script.js` 对非 hash 导航的 `preventDefault`，避免外链被拦截。

**Tech Stack:** Vanilla HTML/CSS/JS、Bootstrap 5 dropdown、Vite `publicDir`、Vitest

## Global Constraints

- 路径：`/chronobee/`（宣传）、已有 `/chronobee/privacy/`、`/chronobee/support/`
- 色板/字体对齐 AI之道与现有 Chrono Bee 文档页
- CTA 下载暂无 App Store 正式链接时用页内锚点或 `#`；Pro CTA 指向 `#pro`
- 不擅自提交 commit（除非用户要求）

---

## File map

| File | Responsibility |
|------|----------------|
| `src/data/nav.js` | 产品项改为 dropdown children |
| `src/components/navbar.js` | 渲染 dropdown |
| `src/styles/_sections.css` | dropdown 在深色导航上的样式 |
| `src/script.js` | 仅拦截可滚动的 hash 链接 |
| `src/components/layout.test.js` | dropdown 断言 |
| `public/chronobee/index.html` | 落地页 |
| `public/css/chronobee-landing.css` | 落地页样式（可 import/复用 token） |
| `docs/chronobee/landing-zh.md` | 归档文案 |

## Tasks

### Task 1: Navbar dropdown + click fix

- [ ] 扩展 `nav.js` / `navbar.js`；写/改 `layout.test.js` 覆盖 dropdown
- [ ] 修 `script.js` hash-only 平滑滚动
- [ ] 加 `_sections.css` dropdown 样式
- [ ] `npm test` 通过

### Task 2: Chrono Bee landing page

- [ ] `public/chronobee/index.html` 按文案结构实现全页
- [ ] `chronobee-landing.css`（顶栏与文档页一致；首屏/卖点/用法/Pro/隐私/FAQ/页尾）
- [ ] 页尾链到 privacy/support；归档 `landing-zh.md`
- [ ] `npm run build`；preview `/chronobee/` 与下拉可达

---
