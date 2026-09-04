# DS FAQ Consolidation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put all product FAQ accordion styles in the design-system hub (`product-shell.css` via `ds-core`), with one public class and regular-weight summaries, then delete per-skin FAQ CSS duplicates.

**Architecture:** Extend the existing `.doc-faq` block in `src/styles/ds/product-shell.css` so `.doc-faq, .ds-faq` share one rule set. Landings (Chrono Bee, Qnoto, Vole, Image Inspirer) switch markup to `.ds-faq` and drop `.cb-faq` / `.vl-faq-list` / `.ii-faq-list` CSS. Support pages keep `.doc-faq` (no HTML change required). Do not edit legacy `src/styles/product/**` (not loaded by live pages).

**Tech Stack:** Astro static site, Vitest, Sass/CSS design tokens in `ds-core`, product skins under `src/styles/ds/skins/`.

## Global Constraints

- Live CSS only under `src/styles/ds/` (+ `ds-core.css` imports); never patch `src/styles/product/` for shipping fixes.
- FAQ summary weight is `--fw-regular` (400), not `--fw-semibold`.
- No `white-space: nowrap` on shared FAQ summary or answer.
- Skins must not re-declare FAQ accordion rules after migration (cascade would override ds-core).
- Phase 2 (kickers / shells / card grids) is out of scope for this plan.

---

## File map

| File | Responsibility |
|---|---|
| `src/styles/ds/product-shell.css` | Canonical `.doc-faq, .ds-faq` accordion |
| `src/styles/ds/skins/product-chrome.css` | Delete `.cb-faq*` block + mobile override |
| `src/styles/ds/skins/vole-landing.css` | Delete `.vl-faq-list*` block |
| `src/styles/ds/skins/image-inspirer-landing.css` | Delete `.ii-faq-list*` block |
| `src/site/chronobee/build-landing.js` | `cb-faq` → `ds-faq` on FAQ section |
| `src/site/qnoto/build-landing.js` | same |
| `src/site/vole/build-landing.js` | `vl-faq-list` → `ds-faq` |
| `src/site/image-inspirer/build-landing.js` | `ii-faq-list` → `ds-faq` |
| Matching `*.test.js` | Assert new class names; reject old FAQ chrome classes |

---

### Task 1: Shared `.ds-faq` rules in product-shell

**Files:**
- Modify: `src/styles/ds/product-shell.css` (FAQ block ~409–458)
- Test: `src/styles/product-tokens.test.js` (or add a focused assert in an existing ds CSS test that reads `product-shell.css`)

**Interfaces:**
- Consumes: existing `--border`, `--space-*`, `--font-*`, `--fw-regular`, `--text`, `--text-muted`, `--fs-*`, `--lh-loose` tokens
- Produces: selectors `.doc-faq, .ds-faq` (and descendants) as the only FAQ accordion chrome in ds-core

- [ ] **Step 1: Write the failing test**

Add to `src/styles/product-tokens.test.js` (or a new `src/styles/ds-faq.test.js` if that file is a poor fit):

```js
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const shell = readFileSync(resolve(here, 'ds/product-shell.css'), 'utf8')

describe('ds FAQ accordion', () => {
  it('exposes a shared .ds-faq alias beside .doc-faq', () => {
    expect(shell).toMatch(/\.doc-faq\s*,\s*\.ds-faq|\.ds-faq\s*,\s*\.doc-faq/)
  })

  it('keeps FAQ summary at regular weight', () => {
    expect(shell).toMatch(/\.ds-faq summary[\s\S]*?font-weight:\s*var\(--fw-regular\)/)
  })

  it('does not force nowrap on FAQ summary', () => {
    const block = shell.match(/\/\* =+[\s\S]*?FAQ[\s\S]*?(?=\/\* =+|\.doc-contact)/)?.[0] ?? shell
    expect(block).not.toMatch(/summary[^{]*\{[^}]*white-space:\s*nowrap/)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/styles/ds-faq.test.js`
Expected: FAIL — `.ds-faq` alias missing (or file not found until created; prefer adding the describe to an existing test file that already imports `product-shell.css` if one exists, else create `src/styles/ds-faq.test.js`).

- [ ] **Step 3: Write minimal implementation**

Replace the FAQ section in `src/styles/ds/product-shell.css` so every selector is dual-prefixed. Target rule set:

```css
/* ============================================
   FAQ 折叠 — shared by support (.doc-faq) and landings (.ds-faq)
   ============================================ */
.doc-faq details,
.ds-faq details {
  border-bottom: var(--border-w) solid var(--border);
  padding: var(--space-4) 0;
}

.doc-faq details:first-of-type,
.ds-faq details:first-of-type {
  border-top: var(--border-w) solid var(--border);
  margin-top: var(--space-2);
}

.doc-faq summary,
.ds-faq summary {
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: var(--fs-detail-l);
  font-weight: var(--fw-regular);
  color: var(--text);
  list-style: none;
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  align-items: center;
}

.doc-faq summary::-webkit-details-marker,
.ds-faq summary::-webkit-details-marker {
  display: none;
}

.doc-faq summary::after,
.ds-faq summary::after {
  content: '+';
  font-family: var(--font-mono);
  font-weight: var(--fw-regular);
  color: var(--text-muted);
  font-size: var(--fs-detail-l);
  flex-shrink: 0;
}

.doc-faq details[open] summary::after,
.ds-faq details[open] summary::after {
  content: '−';
}

.doc-faq details > *:not(summary),
.ds-faq details > *:not(summary) {
  margin-top: var(--space-3);
}

.doc-faq details p,
.doc-faq details ul,
.doc-faq details ol,
.ds-faq details p,
.ds-faq details ul,
.ds-faq details ol {
  font-family: var(--font-serif);
  font-size: var(--fs-para-xs);
  line-height: var(--lh-loose);
  color: var(--text-muted);
  max-width: 38rem;
}
```

Notes:
- No `white-space: nowrap`.
- Answer type uses landing serif para-xs so marketing FAQ copy does not regress; support FAQ remains readable.
- Discard uncommitted one-off `fw-regular` edits in skin FAQ blocks once those blocks are deleted in later tasks.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/styles/ds-faq.test.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/styles/ds/product-shell.css src/styles/ds-faq.test.js
git commit -m "$(cat <<'EOF'
Add shared .ds-faq accordion rules in the design-system shell.

Landings and support pages will share one FAQ chrome with regular-weight summaries.
EOF
)"
```

---

### Task 2: Point Chrono Bee + Qnoto FAQ at `.ds-faq`; remove `.cb-faq` CSS

**Files:**
- Modify: `src/site/chronobee/build-landing.js` (FAQ `<section class="cb-section cb-faq" …>`)
- Modify: `src/site/qnoto/build-landing.js` (same pattern)
- Modify: `src/styles/ds/skins/product-chrome.css` (delete FAQ block ~183–232 and mobile `.cb-faq details p` ~322–324)
- Test: `src/site/chronobee/build-landing.test.js`, `src/site/qnoto/build-landing.test.js`

**Interfaces:**
- Consumes: `.ds-faq` from Task 1
- Produces: CB/Qnoto FAQ sections with classes `cb-section ds-faq` (keep `cb-section` for section chrome; only accordion class changes)

- [ ] **Step 1: Write the failing tests**

In `src/site/chronobee/build-landing.test.js` add (or tighten):

```js
it('uses the shared ds-faq accordion, not product-chrome cb-faq', () => {
  const html = buildChronobeeLanding('zh-CN') // use the real export name already imported in this file
  expect(html).toMatch(/class="[^"]*\bds-faq\b/)
  expect(html).not.toMatch(/\bcb-faq\b/)
})
```

Mirror the same assertion in `src/site/qnoto/build-landing.test.js` with that file’s builder.

Also assert chrome CSS no longer defines the FAQ block — in `src/styles/ds-faq.test.js` or product-chrome guard:

```js
const chrome = readFileSync(resolve(here, 'ds/skins/product-chrome.css'), 'utf8')
expect(chrome).not.toMatch(/\.cb-faq\s+details/)
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/site/chronobee/build-landing.test.js src/site/qnoto/build-landing.test.js src/styles/ds-faq.test.js`
Expected: FAIL on `ds-faq` missing / `cb-faq` still present

- [ ] **Step 3: Implement**

1. Chrono Bee FAQ section:

```html
<section class="cb-section ds-faq" id="faq" aria-labelledby="faq-title">
```

2. Qnoto FAQ section: same class swap.
3. Delete from `product-chrome.css`:
   - the entire `/* ---- FAQ ---- */` block (`.cb-faq details` through `.cb-faq details p`)
   - the mobile rule `.cb-faq details p { font-size: clamp(...) }`

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/site/chronobee/build-landing.test.js src/site/qnoto/build-landing.test.js src/styles/ds-faq.test.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/site/chronobee/build-landing.js src/site/qnoto/build-landing.js \
  src/site/chronobee/build-landing.test.js src/site/qnoto/build-landing.test.js \
  src/styles/ds/skins/product-chrome.css src/styles/ds-faq.test.js
git commit -m "$(cat <<'EOF'
Point Chrono Bee and Qnoto FAQ sections at shared ds-faq.

Remove the duplicated .cb-faq accordion rules from product-chrome.
EOF
)"
```

---

### Task 3: Point Vole FAQ at `.ds-faq`; remove `.vl-faq-list` CSS

**Files:**
- Modify: `src/site/vole/build-landing.js` (`<div class="vl-faq-list">` → `<div class="ds-faq">`)
- Modify: `src/styles/ds/skins/vole-landing.css` (delete `.vl-faq-list` block ~820–862)
- Test: `src/site/vole/build-landing.test.js`

**Interfaces:**
- Consumes: `.ds-faq` from Task 1
- Produces: Vole FAQ list wrapper class `ds-faq`; section may keep `vl-faq` for section chrome only

- [ ] **Step 1: Write the failing test**

```js
it('uses ds-faq for the FAQ accordion list', () => {
  const html = buildVoleLanding('zh-CN') // real export already used in file
  expect(html).toContain('class="ds-faq"')
  expect(html).not.toContain('vl-faq-list')
})
```

And CSS guard:

```js
const vole = readFileSync(resolve(here, 'ds/skins/vole-landing.css'), 'utf8')
expect(vole).not.toMatch(/\.vl-faq-list\s+details/)
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/site/vole/build-landing.test.js src/styles/ds-faq.test.js`
Expected: FAIL

- [ ] **Step 3: Implement**

```html
<div class="ds-faq">
```

Delete `.vl-faq-list` and all descendant rules from `vole-landing.css`. Keep `.vl-faq` section chrome (kicker/title) untouched.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/site/vole/build-landing.test.js src/styles/ds-faq.test.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/site/vole/build-landing.js src/site/vole/build-landing.test.js \
  src/styles/ds/skins/vole-landing.css src/styles/ds-faq.test.js
git commit -m "$(cat <<'EOF'
Point Vole FAQ list at shared ds-faq and drop skin accordion CSS.
EOF
)"
```

---

### Task 4: Point Image Inspirer FAQ at `.ds-faq`; remove `.ii-faq-list` CSS

**Files:**
- Modify: `src/site/image-inspirer/build-landing.js` (`ii-faq-list` → `ds-faq`)
- Modify: `src/styles/ds/skins/image-inspirer-landing.css` (delete `.ii-faq-list` block including `margin-top` wrapper)
- Test: `src/site/image-inspirer/build-landing.test.js`

**Interfaces:**
- Consumes: `.ds-faq` from Task 1
- Produces: Image Inspirer FAQ wrapper `ds-faq`

- [ ] **Step 1: Write the failing test**

```js
it('uses ds-faq for the FAQ accordion list', () => {
  const html = buildImageInspirerLanding('zh-CN') // real export already used in file
  expect(html).toContain('class="ds-faq"')
  expect(html).not.toContain('ii-faq-list')
})
```

CSS guard: `image-inspirer-landing.css` must not match `/\.ii-faq-list\s+details/`.

If the deleted wrapper had `margin-top: var(--space-6)`, preserve spacing via the parent `.ii-faq` section (already has section padding) or add `margin-top` on `.ii-faq .ds-faq` only if visual regression appears — prefer relying on existing section spacing first (YAGNI).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/site/image-inspirer/build-landing.test.js src/styles/ds-faq.test.js`
Expected: FAIL

- [ ] **Step 3: Implement**

Swap class to `ds-faq`; delete `.ii-faq-list` CSS block entirely.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/site/image-inspirer/build-landing.test.js src/styles/ds-faq.test.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/site/image-inspirer/build-landing.js src/site/image-inspirer/build-landing.test.js \
  src/styles/ds/skins/image-inspirer-landing.css src/styles/ds-faq.test.js
git commit -m "$(cat <<'EOF'
Point Image Inspirer FAQ list at shared ds-faq and drop skin accordion CSS.
EOF
)"
```

---

### Task 5: Full-suite verification + support FAQ smoke

**Files:**
- Test only (no production edits expected)
- Manual: Chrono Bee support still uses `.doc-faq` in `src/i18n/*/chronobee-support.js`

- [ ] **Step 1: Assert support copy still references `.doc-faq`**

```js
// in ds-faq.test.js
import { chronobeeSupport as supportZh } from '../i18n/zh-CN/chronobee-support.js'
expect(supportZh).toMatch(/class="doc-faq"/) // adjust to actual export shape
```

If support messages are HTML fragments on a named field, assert that field. Do not rename support to `.ds-faq` in this plan (alias already styles `.doc-faq`).

- [ ] **Step 2: Run full suite**

Run: `npm test`
Expected: all files pass (currently ~595+ tests; count may rise by a few)

- [ ] **Step 3: Spot-check in browser (dev server)**

Open:
- `http://localhost:4321/chronobee#faq`
- `http://localhost:4321/qnoto#faq`
- `http://localhost:4321/vole#faq`
- `http://localhost:4321/image-inspirer#faq`

Confirm: no bold FAQ questions; no duplicate browser list markers; `+`/`−` toggles still work; answers wrap normally.

- [ ] **Step 4: Commit only if Step 1 added a test**

```bash
git add src/styles/ds-faq.test.js
git commit -m "$(cat <<'EOF'
Lock support FAQ to .doc-faq while landings use the .ds-faq alias.
EOF
)"
```

If no extra files changed, skip commit.

---

## Self-review

1. **Spec coverage:** Shared FAQ in product-shell ✓; regular weight ✓; drop nowrap ✓; CB/Qnoto/Vole/II migrate ✓; delete skin CSS ✓; support keeps `.doc-faq` ✓; Phase 2 out of scope ✓.
2. **Placeholders:** None intentional; implementers must use each test file’s real builder export name already imported there.
3. **Consistency:** Public class is `.ds-faq`; support remains `.doc-faq`; both share identical rules via dual selectors.

## Out of scope (Phase 2)

- Unifying `.cb-kicker` / `.vl-kicker` / `.ii-kicker` / `.wc-kicker`
- Shared shell width helpers (`.cb-shell` / `.vl-shell` / …)
- Card-grid consolidation
- Editing legacy `src/styles/product/**` mirrors
