# Design System Style Hub

Date: 2026-09-04  
Status: Approved (brainstorm §1–§4)

## Goal

Make the design system the single style hub for the whole site. Every page loads the same core; page-specific layout lives only as design-system skins. No parallel token sheets, button systems, or stylesheet entry points.

## Decisions (locked)

| Topic | Choice |
|---|---|
| Hub depth | Core + optional skins (not one giant CSS URL on every page) |
| Bootstrap | Keep current used subset in core; load on **all** pages |
| Product grids | **Mandatory** migrate main column layouts to Bootstrap `container` / `row` / `col-*` |
| Delivery | One-shot hub consolidation (Approach 1), sequenced internally |

Retracted earlier idea: removing Bootstrap entirely.

## Architecture

### Core package (`ds-core.css`)

Loaded on every page as **one stylesheet URL**. Cascade order inside the file:

1. Bootstrap used subset (`bootstrap-used.scss`) — first, so DS rules win
2. `_variables.css` (L1/L2 tokens) plus current theme sheets (`ds-themes.css` for tinted / clay; light / dark as today)
3. `_base.css`
4. `_components.css` (unified components; includes former product doc/chrome primitives that are shared)
5. Shared motion / generic utilities as needed (`_animations.css`, etc.)

Do not keep a separate public `vendor` stylesheet link once `ds-core` ships; Bootstrap bytes travel inside the core URL.

### Skins (`src/styles/ds/skins/` or equivalent under `src/styles/`)

Owned by the design system. Loaded only by pages that need them:

| Skin | Used by |
|---|---|
| `home` | Home (former `_sections.css` + home-related `_responsive.css`) |
| `chronobee-landing` | Chrono Bee landing |
| `qnoto-landing` | Qnoto landing |
| `vole-landing` | Vole landing |
| `wukong-code-landing` | Wukong Code landing |
| `image-inspirer-landing` | Image Inspirer landing |
| `showcase` | `/design-system.html` extras (`ds-showcase.css` and any showcase-only rules) |
| `product-chrome` | Optional shared product chrome if ≥2 product pages still share it after consolidation; otherwise fold shared bits into core |

Doc / privacy / support pages: `ds-core` only (thin doc skin only if something does not belong in core).

### Page load matrix

| Page | Stylesheets |
|---|---|
| Home | fonts + `ds-core` + `home` |
| Product landing | fonts + `ds-core` + (optional `product-chrome`) + product skin |
| Chrono Bee privacy / support | fonts + `ds-core` |
| Design system showcase | fonts + `ds-core` + `showcase` |

Asset tables (`asset-urls`, `product-css` / successors) expose **core + skin names only**. Remove dual entry points `styles.css` (as public dual hub) and `product-base.css`.

## Components

- Single button system: `.btn` + variants via L3 `--btn-*`. Delete `.product-btn`; update all product builders/markup.
- Larger CTAs use DS size variants / L3 size tokens — no second button component name.
- Former `product-base` shell (topbar, doc body, lang switcher, etc.) moves into core components (or a core-imported chrome module). Prefer keeping stable `doc-*` class names; avoid rename-for-rename.
- Skins must not redefine parallel buttons, palettes, or type scales. Skins = page layout + page-unique modules. Theming via `.theme-*`.
- Showcase documents the same components home and product pages use.

## Bootstrap and grid migration

- Ship current `bootstrap-used.scss` scope sitewide: grid, navbar/collapse, dropdown, modal, close, Bootstrap buttons module, utilities.
- DS rules continue to override Bootstrap visuals (Bootstrap first, DS second).
- Product landings: main multi-column structure uses Bootstrap grid.
- Allowed to keep flex/CSS grid for **intra-component** micro-layouts (timeline row, icon+label, Qnoto device demo cqi sizing).
- Done when product skins no longer use page-level `grid-template-columns: repeat(N, …)` as the primary column system.
- Home already uses Bootstrap grid; keep layout, only switch onto `ds-core`.
- Home keeps existing Bootstrap JS bundle. Product pages may load the same bundle if markup needs it; this project does not require new product-page modal/dropdown behavior.

## Migration sequence

1. Introduce `ds-core` + skin asset wiring; switch home + showcase.
2. Merge buttons + doc shell into core; point product pages at `ds-core`; delete `product-base` / `product-buttons` as parallel hubs.
3. Migrate product skins to Bootstrap grid: Chrono Bee → Qnoto → Vole → Wukong Code → Image Inspirer.
4. Update tests and `docs/design-system.md` load conventions; remove dual-track assertions that encode the old split.

## Acceptance

- Every page stylesheet list is: fonts + `ds-core` + optional one DS skin (plus optional shared product-chrome skin).
- No parallel public hubs: no `product-base` token/base fork; no `.product-btn`.
- Component CSS still must not reference `--swatch-*` directly (existing guard, extended to new paths as needed).
- `npm test` passes; smoke: home, one product landing, one doc/privacy page, showcase.
- Product main columns are Bootstrap-based (§3 exceptions only).

## Out of scope

- Visual rebrand or new color system
- Removing Bootstrap or adopting Tailwind/Uno as a second design language
- Shipping every skin on every page
- Building new product-page Bootstrap interactive patterns unless markup already requires them
- Qnoto `--demo-*` device chrome stays in the Qnoto skin (intentional local tokens)

## Spec source of truth

Visual language and token rules remain `docs/design-system.md`. This document overrides only the **packaging and loading** model (single hub + skins) and the **Bootstrap sitewide + mandatory product grid** decisions above. When packaging prose in `docs/design-system.md` disagrees with this file after implementation, update `docs/design-system.md` to match this hub model.
