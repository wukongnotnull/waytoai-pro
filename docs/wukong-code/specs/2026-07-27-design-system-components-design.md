# Design System & Componentization — Design Spec

**Date:** 2026-07-27  
**Project:** waytoai-pro (AI之道企业官网)  
**Status:** Approved in brainstorming (approach + five design sections)

## Goal

1. Analyze the existing site and produce a Design System document.  
2. Build a standalone component showcase page from that document.  
3. Refactor the site into reusable JS template-factory components (repeated UI + layout shells).

## Decisions (locked)

| Topic | Choice |
|-------|--------|
| Component model | Vite + JS template factories (`renderXxx(props) → HTML string`) |
| Showcase | Independent `/design-system.html`, not in main nav |
| Scope | UI blocks + layout: Button, SectionHeader, cards, Navbar, Hero, SectionShell, Footer |
| Not in scope | React/Vue/Web Components; removing Bootstrap/FA; copy/link changes; public nav link to Showcase |

## Architecture

```
src/
├── index.html                 # Main site shell (meta, CDN, mount points)
├── design-system.html         # Showcase entry (dev/design only)
├── styles/                    # Existing CSS tokens / components / sections (reuse)
├── components/                # JS template factories
│   ├── button.js
│   ├── section-header.js
│   ├── service-card.js
│   ├── product-card.js
│   ├── step-card.js
│   ├── stat-item.js
│   ├── tech-item.js
│   ├── navbar.js
│   ├── footer.js
│   ├── hero.js
│   └── section-shell.js
├── data/                      # Content decoupled from markup
│   ├── services.js
│   ├── products.js
│   ├── membership-steps.js
│   ├── nav.js
│   ├── stats.js
│   ├── tech.js
│   └── social.js
├── pages/
│   ├── home.js                # Assemble main site
│   └── design-system.js       # Assemble Showcase
└── script.js                  # Interactions (navbar, scroll animation, etc.)

docs/
├── design-system.md           # Step-1 Design System document (Chinese)
└── wukong-code/specs/
    └── 2026-07-27-design-system-components-design.md  # This spec
```

**Conventions:**

- Components export `renderXxx(props) → string`; pages mount via `innerHTML` / `insertAdjacentHTML`.
- Main site and Showcase share `components/` and `styles/`.
- Vite multi-page: `index.html` + `design-system.html`.
- Bootstrap 5 and Font Awesome CDN remain for this round (navbar collapse, modal, icons).

## Design System document (`docs/design-system.md`)

Extract from existing CSS; do not invent a new visual language.

1. **Brand & tone** — Minimal warm humanist; amber-gold accent; elegant / warm / professional.  
2. **Tokens** — Mirror `_variables.css`: color, type, size/weight/leading/tracking, space, radius, easing, shadow/glow.  
3. **Typography** — Heading levels, section/hero titles, body, emphasis, mono usage.  
4. **Component inventory** — Purpose, variants, key classes, states for each component in scope.  
5. **Layout & breakpoints** — Bootstrap container usage, section padding, responsive summary.  
6. **Motion** — fadeInUp, hover lift/shadow, scroll reveal; easing tokens.  
7. **A11y & content** — Contrast, focus, external links, icon labeling.  
8. **Usage rules** — New UI must use tokens + factories; no hard-coded colors.

Documentation does not embed implementation code; Showcase is the visual reference.

## Showcase page

- Path: `/design-system.html` (not linked from main navbar).  
- Top bar: title “AI之道 Design System” + link back to home.  
- Sections: Tokens → Typography → Buttons → Section Header → Cards → Layout (Navbar / Hero / SectionShell / Footer) → Motion notes.  
- In-page anchor TOC for jump navigation.  
- Live instances call the same `render*` factories as the main site; demo props are fine.  
- Look: same warm system, “specimen gallery” layout (not a marketing landing page).

## Component API

| Component | Key props |
|-----------|-----------|
| `button` | `variant: 'primary' \| 'outline'`, `href`, `label`, `size?`, `target?` |
| `sectionHeader` | `title`, `subtitle`, `showDivider?` |
| `serviceCard` | `icon` (FA class), `title`, `description` |
| `productCard` | `icon`, `title`, `description`, `features: string[]` |
| `stepCard` | `step`, `title`, `contentHtml` |
| `statItem` | `value`, `label` |
| `techItem` | `label` |
| `navbar` | `brand`, `links: {href,label}[]` |
| `hero` | `titleHtml`, `subtitle`, `descriptionHtml`, `actions: buttonProps[]` |
| `sectionShell` | `id`, `innerHtml`, `className?` |
| `footer` | `icp`, `socialLinks: {href,icon,label,title?}[]` |

**Grid:** Card factories emit card markup only; page wrappers supply Bootstrap `col-*` (or optional `colClass` prop).

**Trust:** `contentHtml` / `titleHtml` are trusted site copy only — never concatenate untrusted user input.

## Main-site refactor order

1. Write `docs/design-system.md` from current tokens/components (no behavior change).  
2. Add `components/` + `data/`; prove all `render*` on Showcase.  
3. Update `vite.config.js` for multi-page entries.  
4. Slim `index.html` to shell + mount points; assemble via `pages/home.js`.  
5. Keep `script.js`; run `init*` after mount.  
6. Visual regression: home sections match current site; Showcase reachable.

## Out of scope

- Framework migration or Web Components.  
- Removing Bootstrap / Font Awesome.  
- Changing marketing copy or destination URLs (unless markup shape requires it).  
- Adding Showcase to the public navbar.

## Acceptance criteria

- `npm run dev`: `/` and `/design-system.html` both load.  
- `npm run build` succeeds; both pages land in `dist/`.  
- Home: nav, hero dual CTAs, 6 services, 3 products, membership steps, footer work.  
- Showcase: tokens + components + layout specimens present.  
- Existing vitest button tests still pass; add light smoke tests for factories where useful.

## Implementation next step

After user review of this spec: invoke **writing-plans** to produce a detailed implementation plan. Do not start coding until that plan exists and is approved per the plan skill.
