# DS Landing Primitives Consolidation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lift duplicated landing primitives (kicker, shell, lede base, CB card-grid) into `product-shell.css` as `.ds-*` classes, migrate markups with dual classes, then delete per-skin copies.

**Architecture:** Same pattern as Phase 1 FAQ: canonical rules live in `src/styles/ds/product-shell.css` under public `.ds-kicker` / `.ds-shell` / `.ds-lede` / `.ds-card-grid`. Product HTML keeps a product prefix (`cb-` / `vl-` / `ii-` / `wc-`) **plus** the shared class so product-specific overrides (e.g. `.vl-desktop-copy .vl-kicker`) keep working. Skins drop only the duplicated base declarations. Per-body `--shell` token values stay unchanged (Chrono Bee / Qnoto keep `--shell-doc`; Vole / Image Inspirer / Wukong Code keep `--shell-landing`).

**Tech Stack:** Astro static site, Vitest, CSS tokens via `ds-core`, product skins under `src/styles/ds/skins/`.

## Global Constraints

- Live CSS only under `src/styles/ds/` (+ `ds-core.css` imports); never patch `src/styles/product/` for shipping fixes.
- Dual-class markup: product prefix **and** `.ds-*` on the same element (FAQ pattern).
- Do **not** force Chrono Bee / Qnoto onto `--shell-landing` (60rem); preserve each `body.*-landing` `--shell` assignment.
- Do **not** unify lede `max-width`, bottom margin, or font-size across products — shared `.ds-lede` is type color / family / line-height only; skins keep deltas.
- Do **not** consolidate Vole / II / WC product-specific grids (pain-grid, category-grid, etc.); only Chrono Bee / Qnoto `.cb-card-grid` → `.ds-card-grid`.
- After each primitive migrates, skins must not re-declare that primitive’s **base** rules (cascade would fight ds-core). Product-scoped overrides are fine.
- Legacy `src/styles/product/**` mirrors are out of scope.

---

## File map

| File | Responsibility |
|---|---|
| `src/styles/ds/product-shell.css` | Canonical `.ds-kicker`, `.ds-shell`, `.ds-lede`, `.ds-card-grid` |
| `src/styles/ds-landing-primitives.test.js` | Contract tests for shared primitives + “no base redeclare in skins” |
| `src/styles/ds/skins/product-chrome.css` | Delete base `.cb-kicker` / `.cb-shell` / `.cb-lede` / `.cb-card-grid` after migrate |
| `src/styles/ds/skins/vole-landing.css` | Delete base `.vl-kicker` / `.vl-shell` / `.vl-lede`; keep copy overrides |
| `src/styles/ds/skins/image-inspirer-landing.css` | Delete base `.ii-kicker` / `.ii-shell` / `.ii-section-lead` deltas that move to shared |
| `src/styles/ds/skins/wukong-code-landing.css` | Delete base `.wc-kicker` / `.wc-shell` / shared part of `.wc-section-lead` |
| `src/site/*/chrome.js` | `shellClass` becomes `"*-shell ds-shell"` |
| `src/site/*/build-landing.js` | Dual-class kickers / shells / ledes / card-grids |
| Matching `build-landing.test.js` | Assert dual classes present |

---

### Task 1: Shared `.ds-kicker` + migrate all landings

**Files:**
- Create: `src/styles/ds-landing-primitives.test.js`
- Modify: `src/styles/ds/product-shell.css` (insert before FAQ block ~406)
- Modify: `src/styles/ds/skins/product-chrome.css` (delete `.cb-kicker` block)
- Modify: `src/styles/ds/skins/vole-landing.css` (delete `.vl-kicker` base block only)
- Modify: `src/styles/ds/skins/image-inspirer-landing.css` (delete `.ii-kicker` block)
- Modify: `src/styles/ds/skins/wukong-code-landing.css` (delete `.wc-kicker` block)
- Modify: `src/site/chronobee/build-landing.js` — every `class="cb-kicker"` → `class="cb-kicker ds-kicker"`
- Modify: `src/site/qnoto/build-landing.js` — same
- Modify: `src/site/vole/build-landing.js` — `vl-kicker` → `vl-kicker ds-kicker`
- Modify: `src/site/image-inspirer/build-landing.js` — `ii-kicker` → `ii-kicker ds-kicker`
- Modify: `src/site/wukong-code/build-landing.js` — `wc-kicker` → `wc-kicker ds-kicker`
- Test: `src/styles/ds-landing-primitives.test.js`; spot-check one landing test if needed

**Interfaces:**
- Consumes: `--space-2`, `--font-mono`, `--fs-detail-xs`, `--fw-medium`, `--ls-caps`, `--text-muted`
- Produces: `.ds-kicker` as the only base kicker type rule in ds-core

- [ ] **Step 1: Write the failing test**

Create `src/styles/ds-landing-primitives.test.js`:

```js
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const shell = readFileSync(resolve(here, 'ds/product-shell.css'), 'utf8')
const chrome = readFileSync(resolve(here, 'ds/skins/product-chrome.css'), 'utf8')
const vole = readFileSync(resolve(here, 'ds/skins/vole-landing.css'), 'utf8')
const imageInspirer = readFileSync(resolve(here, 'ds/skins/image-inspirer-landing.css'), 'utf8')
const wukongCode = readFileSync(resolve(here, 'ds/skins/wukong-code-landing.css'), 'utf8')

describe('ds landing primitives — kicker', () => {
  it('defines shared .ds-kicker type', () => {
    expect(shell).toMatch(
      /\.ds-kicker\s*\{[^}]*font-family:\s*var\(--font-mono\)[^}]*text-transform:\s*uppercase/
    )
  })

  it('does not leave base product-skin kicker rules after consolidation', () => {
    expect(chrome).not.toMatch(/^\.cb-kicker\s*\{/m)
    expect(vole).not.toMatch(/^\.vl-kicker\s*\{/m)
    expect(imageInspirer).not.toMatch(/^\.ii-kicker\s*\{/m)
    expect(wukongCode).not.toMatch(/^\.wc-kicker\s*\{/m)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/styles/ds-landing-primitives.test.js`
Expected: FAIL — `.ds-kicker` missing and/or skin bases still present.

- [ ] **Step 3: Add shared CSS**

In `src/styles/ds/product-shell.css`, insert **before** the FAQ block:

```css
/* ============================================
   Landing primitives — shared by product skins
   ============================================ */
.ds-kicker {
  margin: 0 0 var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--fs-detail-xs);
  font-weight: var(--fw-medium);
  letter-spacing: var(--ls-caps);
  text-transform: uppercase;
  color: var(--text-muted);
}
```

- [ ] **Step 4: Dual-class markup**

Replace every landing kicker class string:
- Chrono Bee / Qnoto: `class="cb-kicker"` → `class="cb-kicker ds-kicker"`
- Vole: `class="vl-kicker"` → `class="vl-kicker ds-kicker"`
- Image Inspirer: `class="ii-kicker"` → `class="ii-kicker ds-kicker"`
- Wukong Code: `class="wc-kicker"` → `class="wc-kicker ds-kicker"`

Keep product prefix so selectors like `.vl-desktop-copy .vl-kicker` still match.

- [ ] **Step 5: Delete base skin kicker CSS**

Delete these whole base blocks only (do **not** delete `.vl-desktop-copy .vl-kicker` / `.vl-app-copy .vl-kicker` overrides):

- `product-chrome.css` `.cb-kicker { ... }`
- `vole-landing.css` `.vl-kicker { ... }`
- `image-inspirer-landing.css` `.ii-kicker { ... }`
- `wukong-code-landing.css` `.wc-kicker { ... }`

- [ ] **Step 6: Run test to verify it passes**

Run: `npx vitest run src/styles/ds-landing-primitives.test.js`
Expected: PASS for kicker describe.

Optionally assert one landing HTML still includes both classes, e.g. in `src/site/vole/build-landing.test.js`:

```js
expect(html).toMatch(/class="[^"]*\bvl-kicker\b[^"]*\bds-kicker\b/)
```

- [ ] **Step 7: Commit**

```bash
git add src/styles/ds-landing-primitives.test.js src/styles/ds/product-shell.css \
  src/styles/ds/skins/product-chrome.css src/styles/ds/skins/vole-landing.css \
  src/styles/ds/skins/image-inspirer-landing.css src/styles/ds/skins/wukong-code-landing.css \
  src/site/chronobee/build-landing.js src/site/qnoto/build-landing.js \
  src/site/vole/build-landing.js src/site/image-inspirer/build-landing.js \
  src/site/wukong-code/build-landing.js src/site/*/build-landing.test.js
git commit -m "$(cat <<'EOF'
Share landing kickers as .ds-kicker across product skins.

EOF
)"
```

---

### Task 2: Shared `.ds-shell` + migrate chrome and content shells

**Files:**
- Modify: `src/styles/ds/product-shell.css`
- Modify: `src/styles/ds-landing-primitives.test.js`
- Modify: `src/styles/ds/skins/product-chrome.css` — delete `.cb-shell` + `.doc-topbar-inner.cb-shell`
- Modify: `src/styles/ds/skins/vole-landing.css` — delete `.vl-shell` + topbar pair
- Modify: `src/styles/ds/skins/image-inspirer-landing.css` — delete `.ii-shell` + topbar pair
- Modify: `src/styles/ds/skins/wukong-code-landing.css` — delete `.wc-shell` + topbar pair
- Modify: `src/site/chronobee/chrome.js` — `shellClass: 'cb-shell ds-shell'`
- Modify: `src/site/qnoto/chrome.js` — `shellClass: 'cb-shell ds-shell'`
- Modify: `src/site/vole/chrome.js` — `shellClass: 'vl-shell ds-shell'`
- Modify: `src/site/image-inspirer/chrome.js` — `shellClass: 'ii-shell ds-shell'`
- Modify: `src/site/wukong-code/chrome.js` — `shellClass: 'wc-shell ds-shell'`
- Modify: each `build-landing.js` — content wrappers `class="*-shell"` → `class="*-shell ds-shell"` (preserve extra classes like `cb-hero-copy`, `ii-editorial`)

**Interfaces:**
- Consumes: `--shell`, `--space-5`
- Produces: `.ds-shell` and `.doc-topbar-inner.ds-shell` width helpers
- Does **not** change `body.vl-landing { --shell: var(--shell-landing); }` (or II / WC equivalents)

- [ ] **Step 1: Extend failing tests**

Add to `src/styles/ds-landing-primitives.test.js`:

```js
describe('ds landing primitives — shell', () => {
  it('defines shared .ds-shell width helper', () => {
    expect(shell).toMatch(
      /\.ds-shell\s*\{[^}]*max-width:\s*var\(--shell\)[^}]*padding-left:\s*var\(--space-5\)/
    )
    expect(shell).toMatch(
      /\.doc-topbar-inner\.ds-shell\s*\{[^}]*max-width:\s*calc\(var\(--shell\) \+ 2\.5rem\)/
    )
  })

  it('does not leave base product-skin shell rules after consolidation', () => {
    expect(chrome).not.toMatch(/^\.cb-shell\s*\{/m)
    expect(vole).not.toMatch(/^\.vl-shell\s*\{/m)
    expect(imageInspirer).not.toMatch(/^\.ii-shell\s*\{/m)
    expect(wukongCode).not.toMatch(/^\.wc-shell\s*\{/m)
    expect(chrome).not.toMatch(/\.doc-topbar-inner\.cb-shell/)
    expect(vole).not.toMatch(/\.doc-topbar-inner\.vl-shell/)
    expect(imageInspirer).not.toMatch(/\.doc-topbar-inner\.ii-shell/)
    expect(wukongCode).not.toMatch(/\.doc-topbar-inner\.wc-shell/)
  })

  it('preserves landing --shell token assignments on Vole / II / WC', () => {
    expect(vole).toMatch(/body\.vl-landing\s*\{[^}]*--shell:\s*var\(--shell-landing\)/)
    expect(imageInspirer).toMatch(/body\.ii-landing\s*\{[^}]*--shell:\s*var\(--shell-landing\)/)
    expect(wukongCode).toMatch(/body\.wc-landing\s*\{[^}]*--shell:\s*var\(--shell-landing\)/)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/styles/ds-landing-primitives.test.js`
Expected: FAIL on new shell assertions.

- [ ] **Step 3: Add shared CSS**

Append under the landing-primitives section in `product-shell.css`:

```css
.ds-shell {
  max-width: var(--shell);
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--space-5);
  padding-right: var(--space-5);
}

.doc-topbar-inner.ds-shell {
  max-width: calc(var(--shell) + 2.5rem);
}
```

- [ ] **Step 4: Dual-class chrome + markup**

1. Update each product `chrome.js` `shellClass` to include `ds-shell` (space-separated string; `product-topbar.js` already interpolates it).
2. In each `build-landing.js`, for every content shell div:
   - `class="cb-shell"` → `class="cb-shell ds-shell"`
   - `class="cb-shell cb-hero-copy"` → `class="cb-shell ds-shell cb-hero-copy"`
   - Same pattern for `vl-shell`, `ii-shell`, `wc-shell` (including `ii-shell ii-editorial`, `wc-shell wc-editorial`).

Do **not** change Day Tape’s independent `max-width: calc(var(--shell) + 2.5rem)` in `chronobee-landing.css` (not a `.cb-shell` class).

- [ ] **Step 5: Delete base skin shell CSS**

Delete `.cb-shell` / `.vl-shell` / `.ii-shell` / `.wc-shell` blocks and their `.doc-topbar-inner.*-shell` companions from the four skin files.

- [ ] **Step 6: Run tests**

Run: `npx vitest run src/styles/ds-landing-primitives.test.js`
Expected: PASS.

Also run landing build tests that assert shell presence:

```bash
npx vitest run src/site/vole/build-landing.test.js src/site/chronobee/build-landing.test.js
```

If a test asserts exact `class="vl-shell"`, update to allow dual class, e.g. `toMatch(/class="[^"]*\bvl-shell\b[^"]*\bds-shell\b/")` or `toContain('vl-shell')` + `toContain('ds-shell')` as appropriate. Keep negative asserts like `not.toContain('class="vl-shell vl-hero-grid"')` unchanged.

- [ ] **Step 7: Commit**

```bash
git add src/styles/ds/product-shell.css src/styles/ds-landing-primitives.test.js \
  src/styles/ds/skins/*.css src/site/*/chrome.js src/site/*/build-landing.js \
  src/site/*/build-landing.test.js
git commit -m "$(cat <<'EOF'
Share landing content shells as .ds-shell without changing --shell tokens.

EOF
)"
```

---

### Task 3: Shared `.ds-lede` base + dual-class (keep product deltas in skins)

**Files:**
- Modify: `src/styles/ds/product-shell.css`
- Modify: `src/styles/ds-landing-primitives.test.js`
- Modify: skins — slim lede rules to **only** product deltas
- Modify: build-landing.js files that emit ledes / section-leads

**Canonical shared base (only):**

```css
.ds-lede {
  font-family: var(--font-serif);
  line-height: var(--lh-loose);
  color: var(--text-muted);
}
```

**Product deltas that stay in skins** (after dual-class `*-lede ds-lede` or `*-section-lead ds-lede`):

| Product | Classes on element | Skin keeps |
|---|---|---|
| Chrono Bee / Qnoto | `cb-lede ds-lede` | `margin: 0 0 var(--space-4); max-width: 28em; font-size: var(--fs-para-s);` — also keep `.cb-section > p` if still used, or migrate those `<p>` to `cb-lede ds-lede` |
| Vole | `vl-lede ds-lede` | `margin: 0 0 var(--space-6); max-width: none; font-size: var(--fs-para-s); text-wrap: pretty;` + existing copy overrides |
| Image Inspirer | `ii-section-lead ds-lede` | `margin: 0 0 var(--space-6); max-width: none; font-size: var(--fs-para-s);` |
| Wukong Code | `wc-section-lead ds-lede` | `margin: 0 0 var(--space-6); max-width: none; font-size: var(--fs-para-xs); text-wrap: pretty;` — drop duplicated font-family / line-height from shared `.wc-section-lead, .wc-section-close` if `.wc-section-close` still needs them locally |

- [ ] **Step 1: Extend failing tests**

```js
describe('ds landing primitives — lede', () => {
  it('defines shared .ds-lede type base without forcing max-width', () => {
    expect(shell).toMatch(
      /\.ds-lede\s*\{[^}]*font-family:\s*var\(--font-serif\)[^}]*color:\s*var\(--text-muted\)/
    )
    const ledeBlock = shell.match(/\.ds-lede\s*\{[^}]*\}/)?.[0] ?? ''
    expect(ledeBlock).not.toMatch(/max-width/)
    expect(ledeBlock).not.toMatch(/font-size/)
  })

  it('keeps Chrono Bee lede width delta in product-chrome', () => {
    expect(chrome).toMatch(/\.cb-lede[\s\S]*?max-width:\s*28em/)
  })

  it('keeps Vole / II / WC lede size or margin deltas in skins', () => {
    expect(vole).toMatch(/\.vl-lede[\s\S]*?margin:\s*0 0 var\(--space-6\)/)
    expect(imageInspirer).toMatch(/\.ii-section-lead[\s\S]*?font-size:\s*var\(--fs-para-s\)/)
    expect(wukongCode).toMatch(/\.wc-section-lead[\s\S]*?font-size:\s*var\(--fs-para-xs\)/)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/styles/ds-landing-primitives.test.js`
Expected: FAIL — `.ds-lede` missing.

- [ ] **Step 3: Add shared CSS + slim skins + dual-class markup**

1. Add `.ds-lede` block to `product-shell.css` under landing primitives.
2. Markup:
   - `class="cb-lede"` → `class="cb-lede ds-lede"`
   - `class="vl-lede"` → `class="vl-lede ds-lede"`
   - `class="ii-section-lead"` → `class="ii-section-lead ds-lede"`
   - `class="wc-section-lead"` → `class="wc-section-lead ds-lede"`
3. Slim skin rules to deltas only (table above). For Chrono Bee, after change, `.cb-lede` (and `.cb-section > p` if retained) should not restate `font-family` / `line-height` / `color` if those come from `.ds-lede`.

Qnoto currently avoids `cb-lede` in some sections — do not add ledes where absent.

- [ ] **Step 4: Run tests**

Run: `npx vitest run src/styles/ds-landing-primitives.test.js`
Expected: PASS.

Run: `npx vitest run src/site/qnoto/build-landing.test.js` — keep existing `not.toContain('cb-lede')` where Qnoto intentionally has no lede.

- [ ] **Step 5: Commit**

```bash
git add src/styles/ds/product-shell.css src/styles/ds-landing-primitives.test.js \
  src/styles/ds/skins/*.css src/site/*/build-landing.js
git commit -m "$(cat <<'EOF'
Share landing lede type base as .ds-lede; keep product size and width deltas.

EOF
)"
```

---

### Task 4: Shared `.ds-card-grid` for Chrono Bee / Qnoto

**Files:**
- Modify: `src/styles/ds/product-shell.css`
- Modify: `src/styles/ds-landing-primitives.test.js`
- Modify: `src/styles/ds/skins/product-chrome.css` — delete `.cb-card-grid*` base block
- Modify: `src/site/chronobee/build-landing.js` — `cb-card-grid` → `cb-card-grid ds-card-grid` (keep `row g-4 list-unstyled`)
- Modify: `src/site/qnoto/build-landing.js` — same
- Modify: `src/styles/ds/skins/chronobee-landing.css` — keep `.cb-pro .cb-card-grid` override (product prefix still present)
- Modify: chronobee / qnoto `build-landing.test.js` if they assert exact class strings

**Interfaces:**
- Consumes: `--space-*`, `--border*`, `--radius-md`, `--card`, `--font-*`, `--fs-*`, `--accent-strong`, `--text*`
- Produces: `.ds-card-grid` list/card chrome shared by CB + Qnoto only

- [ ] **Step 1: Write the failing test**

```js
describe('ds landing primitives — card grid', () => {
  it('defines shared .ds-card-grid list chrome', () => {
    expect(shell).toMatch(/\.ds-card-grid\s*\{[^}]*list-style:\s*none/)
    expect(shell).toMatch(/\.ds-card-grid\s*>\s*li\s*\{[^}]*background:\s*var\(--card\)/)
  })

  it('does not leave base .cb-card-grid rules in product-chrome', () => {
    expect(chrome).not.toMatch(/^\.cb-card-grid\s*\{/m)
    expect(chrome).not.toMatch(/^\.cb-card-grid\s*>\s*li\s*\{/m)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/styles/ds-landing-primitives.test.js`
Expected: FAIL.

- [ ] **Step 3: Move CSS and dual-class markup**

Move from `product-chrome.css` into `product-shell.css` (under landing primitives), renaming selectors:

```css
.ds-card-grid {
  margin: var(--space-6) 0 0;
  padding-left: 0;
  list-style: none;
}

.ds-card-grid > li {
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-md);
  background: var(--card);
  padding: var(--space-5);
}

.ds-card-grid time,
.ds-card-idx {
  display: block;
  margin-bottom: var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--fs-detail-xs);
  color: var(--accent-strong);
}

.ds-card-grid h3 {
  margin: 0 0 var(--space-2);
  font-family: var(--font-sans);
  font-size: var(--fs-detail-l);
  font-weight: var(--fw-semibold);
  color: var(--text);
}

.ds-card-grid p {
  margin: 0;
  font-family: var(--font-serif);
  font-size: var(--fs-para-xs);
  line-height: var(--lh-loose);
  color: var(--text-muted);
}
```

Markup example:

```html
<ol class="row g-4 list-unstyled cb-card-grid ds-card-grid">
```

Keep `.cb-pro .cb-card-grid` (or `.cb-pro .ds-card-grid` if you dual-target) override in `chronobee-landing.css` working — prefer leaving the override on `.cb-pro .cb-card-grid` since the product prefix remains on the element.

Delete the base `.cb-card-grid*` block from `product-chrome.css`. Keep `.cb-section.ds-faq details:first-of-type` FAQ delta untouched.

- [ ] **Step 4: Run tests**

```bash
npx vitest run src/styles/ds-landing-primitives.test.js \
  src/site/chronobee/build-landing.test.js \
  src/site/qnoto/build-landing.test.js
```

Expected: PASS. Update exact-string class assertions to include `ds-card-grid` where needed, e.g.:

```js
expect(html).toContain('row g-4 list-unstyled cb-card-grid ds-card-grid')
```

- [ ] **Step 5: Commit**

```bash
git add src/styles/ds/product-shell.css src/styles/ds-landing-primitives.test.js \
  src/styles/ds/skins/product-chrome.css src/site/chronobee/build-landing.js \
  src/site/qnoto/build-landing.js src/site/chronobee/build-landing.test.js \
  src/site/qnoto/build-landing.test.js
git commit -m "$(cat <<'EOF'
Share Chrono Bee / Qnoto card grids as .ds-card-grid.

EOF
)"
```

---

### Task 5: Full suite + finish branch

**Files:** none new — verification only

- [ ] **Step 1: Run full suite**

Run: `npm test`
Expected: all files / tests pass (count may be ~610+ after new asserts).

- [ ] **Step 2: Manual smoke (optional but recommended)**

With `npm run dev`, spot-check Chrono Bee, Vole, Image Inspirer, Wukong Code landings: kicker caps mono, section width, lede readability, CB/Qnoto card borders.

- [ ] **Step 3: Commit plan checkboxes if updated, then finish**

If plan checkboxes were ticked in-repo, commit that separately. Then use `wukong-code:finishing-a-development-branch` — open PR or merge per human intent.

```bash
git status
# open PR from feat/ds-landing-primitives when ready
```

---

## Self-review

1. **Spec coverage:** Shared kicker ✓; shared shell without forcing CB width ✓; lede base without unifying max-width/size ✓; CB/Qnoto card-grid ✓; dual-class ✓; legacy product/** out of scope ✓; Vole/II/WC specialty grids out of scope ✓.
2. **Placeholders:** None — each step has concrete selectors, file paths, and commands.
3. **Consistency:** Public classes are `.ds-kicker`, `.ds-shell`, `.ds-lede`, `.ds-card-grid`; product prefixes remain on the same element; `--shell` token ownership stays on `body.*-landing`.

## Out of scope

- Unifying section `h2` / kicker+title stacks across skins
- Unifying section padding (`--section-md` vs `--section-sm`)
- Migrating Vole pain/feature grids or II category grids into `.ds-card-grid`
- Editing `src/styles/product/**`
- Forcing Chrono Bee onto `--shell-landing`
