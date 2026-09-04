# Design System Style Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `ds-core.css` the single style hub for every page, with optional design-system skins per page, unified `.btn` components, sitewide Bootstrap (current used subset), and mandatory Bootstrap column layouts on product landings.

**Architecture:** One core stylesheet URL imports Bootstrap first, then tokens/themes/base/components (including former product shell). Page-unique layout CSS becomes skins under `src/styles/ds/skins/`. Asset maps and `cssNames` lists only speak `ds-core` + skin names. Product builders switch `product-btn*` → `.btn` / `.btn-lg` / `.btn-primary` / `.btn-outline-light`.

**Tech Stack:** Astro 5.18.2 static site, Vitest, existing Sass Bootstrap 5.3 subset (`src/vendor/bootstrap-used.scss`), CSS custom-property design tokens in `src/styles/_variables.css`.

## Global Constraints

- Spec: `docs/wukong-code/specs/2026-09-04-1227-design-system-style-hub-design.md` — packaging/loading overrides `docs/design-system.md` until that doc is updated in the final task.
- Visual language (tokens, no box-shadow, no gradient fills, no `--swatch-*` in component CSS) stays as in `docs/design-system.md`.
- Do **not** create git commits unless the human explicitly asks.
- Do not add Tailwind/Uno or a second token system.
- Do not ship every skin on every page.
- Product secondary CTAs map to `.btn-outline-light` (L2 `button-secondary-*`). Never use `.btn-secondary` for those — in this repo `.btn-secondary` is a Bootstrap leftover mapped to **tertiary**.
- Keep Qnoto `--demo-*` tokens inside the Qnoto skin.
- Product width shells (`.cb-shell`, `.vl-shell`, etc. / `--shell-*`) may remain as max-width wrappers; Bootstrap `row`/`col-*` go **inside** them. Do not invent a second column system beside Bootstrap for page columns.
- Intra-component micro-layouts (hero brand row, device demo, timeline tape) may keep flex/CSS grid.
- No language-guidance pack is installed for JavaScript; follow existing repo test style (Vitest + `node:fs` source guards).

---

## File structure

| Path | Role |
| --- | --- |
| `src/styles/ds-core.css` | **New** single core entry: Bootstrap → tokens → themes → base → components → animations → product shell (class-scoped) |
| `src/styles/ds-css.js` | **New** (replaces `product-css.js`): `DS_CORE_NAME`, `DS_SKIN_NAMES`, `dsCssHref`, `dsCssLinks`, `rewriteDsCssHrefs` |
| `src/styles/ds/skins/home.css` | Home sections + home responsive (from `_sections.css` + relevant `_responsive.css`) |
| `src/styles/ds/skins/showcase.css` | From `ds-showcase.css` |
| `src/styles/ds/skins/product-chrome.css` | Shared Chrono Bee / Qnoto chrome (moved from `product/product-chrome.css`) |
| `src/styles/ds/skins/*-landing.css` | Per-product landings (moved from `product/`) |
| `src/styles/ds/product-shell.css` | Former `product-base.css` class-scoped rules + `body.ds-product` type defaults (no parallel `:root` token copy) |
| `src/site/asset-urls.js` | `?url` table: `ds-core`, skins, fonts — drop public `vendor` + `styles` + old product-* keys |
| `src/layouts/HomeLayout.astro` | Load `ds-core` + `home` skin only |
| `src/layouts/ProductLayout.astro` | Load `cssNames` (already generic) |
| `src/pages/design-system.html.astro` | Load `ds-core` + `showcase` |
| `src/site/product-pages.js` + builders | New `cssNames`; `bodyClass` gains `ds-product`; button class renames |
| `src/site/document.js` | Use `dsCssLinks` |
| `docs/design-system.md` | Document hub + skin loading (final task) |
| Delete after cutover | `styles.css` as public hub (or leave as thin re-export during one task then delete), `product/product-base.css`, `product/product-buttons.css`, `product-css.js`, old `product/*.css` once moved |

---

### Task 1: ds-core entry + asset registry

**Files:**
- Create: `src/styles/ds-core.css`
- Create: `src/styles/ds-css.js`
- Create: `src/styles/ds-css.test.js`
- Modify: `src/site/asset-urls.js`
- Modify: `src/site/product-pages.test.js` (asset name set)
- Test: `src/styles/ds-css.test.js`

**Interfaces:**
- Consumes: existing CSS partials; `bootstrap-used.scss` via `@import '../vendor/bootstrap-used.scss'`
- Produces: `export const DS_CORE_NAME = 'ds-core'`; `export const DS_SKIN_NAMES = [...]`; `dsCssHref(name)`, `dsCssLinks(names)`, `rewriteDsCssHrefs(html, manifest)` (same rewrite behavior as today’s `rewriteProductCssHrefs`, paths `/styles/ds/` or keep `/styles/` + flat names — pick **flat asset keys** matching today’s `assetUrl('vole-landing')` style: keys are bare names `ds-core`, `home`, `chronobee-landing`, …)

- [ ] **Step 1: Write the failing registry test**

- [ ] **Step 2: Run test to verify it fails**

- [ ] **Step 3: Implement `ds-css.js` and minimal `ds-core.css`**

- [ ] **Step 4: Run tests**

- [ ] **Step 5: Stop for review** (no commit unless human asks)

---

### Task 2: Point home + showcase at ds-core

### Task 3: Unify buttons (`.product-btn` → `.btn`)

### Task 4: Fold product shell into core; product pages load ds-core + skins

### Task 5: Move skins to `src/styles/ds/skins/` and drop bridges

### Task 6: Bootstrap grid — Chrono Bee + shared product-chrome

### Task 7: Bootstrap grid — Vole landing

### Task 8: Bootstrap grid — Wukong Code + Image Inspirer

### Task 9: Docs + delete dead hubs + full verification
