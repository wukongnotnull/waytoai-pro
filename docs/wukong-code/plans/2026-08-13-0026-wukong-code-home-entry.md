# Wukong Code Homepage Entry Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Wukong Code to the homepage Products menu and Core Products section in all supported locales, using the existing Spotlight design system and a compact engineering-pipeline visual.

**Architecture:** Extend the existing locale-driven navigation and `products.spotlights` data instead of adding page-specific markup. Add one `engineering-pipeline` branch to `renderProductSpotlight`, style it with the current paper/clay tokens, and preserve the existing localized route resolution in `buildHomeHtml`.

**Tech Stack:** JavaScript ES modules, Vitest, semantic HTML, token-driven CSS, Vite.

## Global Constraints

- Preserve the existing Vole-inspired Products dropdown and Spotlight component structure.
- Use only established design tokens; do not introduce hard-coded colors, shadows, or typography.
- Keep the pipeline decorative with `aria-hidden="true"`; the visible localized card copy carries the product meaning.
- Do not add fictional metrics, unsupported claims, an icon, or a mascot.
- Keep Simplified Chinese, Traditional Chinese, and English routes and copy in parity.
- Follow test-driven development: add a failing assertion before each production change.

---

### Task 1: Add the engineering-pipeline Spotlight visual

**Files:**

- Modify: `src/components/product-spotlight.test.js`
- Modify: `src/components/product-spotlight.js`
- Modify: `src/styles/_components.css`

- [ ] **Step 1: Write the failing component test**

Add a test case that renders:

```js
const html = renderProductSpotlight({
  href: '/wukong-code/',
  kicker: '新品',
  title: 'Wukong Code',
  description: '工程工作流',
  cta: '了解Wukong Code →',
  visual: 'engineering-pipeline',
})
```

Assert that the result:

```js
expect(html).toContain('product-spotlight-pipeline')
expect(html).toContain('DISCOVER')
expect(html).toContain('TDD')
expect(html).toContain('REVIEW')
expect(html).toContain('PASS')
expect(html).toContain('href="/wukong-code/"')
expect(html).not.toContain('chronobee-spotlight-tape')
expect(html).not.toContain('product-spotlight-plan')
expect(html).not.toContain('product-spotlight-preview')
```

- [ ] **Step 2: Run the focused test and confirm RED**

Run:

```bash
npx vitest run src/components/product-spotlight.test.js
```

Expected: FAIL because `engineering-pipeline` still falls back to the Chrono Bee tape visual.

- [ ] **Step 3: Implement the decorative pipeline markup**

In `src/components/product-spotlight.js`, add a dedicated renderer that emits four stages in this order:

```html
<div class="product-spotlight-pipeline" aria-hidden="true">
  <span class="psw-stage">DISCOVER</span>
  <span class="psw-arrow">→</span>
  <span class="psw-stage">TDD</span>
  <span class="psw-arrow">→</span>
  <span class="psw-stage">REVIEW</span>
  <span class="psw-arrow">→</span>
  <span class="psw-stage psw-stage-pass">PASS</span>
</div>
```

Route `visual === 'engineering-pipeline'` to this renderer before the default tape fallback.

- [ ] **Step 4: Style the visual with the existing design system**

In `src/styles/_components.css`:

- Use a seven-column grid on wider screens: four flexible stages separated by three arrows.
- Reuse `--font-mono`, `--surface`, `--card`, `--border`, `--accent-strong`, spacing, radius, and type-scale tokens.
- Give `PASS` the clay/orange emphasis through existing accent tokens.
- Include `.psw-arrow` in the existing reduced-motion-safe arrow transition and hover treatment.
- At `max-width: 767.98px`, hide the arrows and switch the pipeline to a two-column stage grid so labels remain legible.

- [ ] **Step 5: Run the focused test and confirm GREEN**

Run:

```bash
npx vitest run src/components/product-spotlight.test.js
```

Expected: all Spotlight component tests pass.

- [ ] **Step 6: Commit the visual**

```bash
git add src/components/product-spotlight.js src/components/product-spotlight.test.js src/styles/_components.css
git commit -m "feat: add Wukong Code spotlight visual"
```

---

### Task 2: Add Wukong Code to localized homepage navigation and products

**Files:**

- Modify: `src/i18n/zh-CN/home.js`
- Modify: `src/i18n/zh-TW/home.js`
- Modify: `src/i18n/en/home.js`
- Modify: `src/styles/_sections.css`
- Modify: `src/pages/build-home.test.js`
- Modify: `src/styles/hero-buttons-size.test.js`

- [ ] **Step 1: Write failing localized route assertions**

In `src/pages/build-home.test.js`, extend each locale test with its localized Wukong Code path:

```js
expect(html).toContain('href="/wukong-code/"')
expect(html).toContain('href="/en/wukong-code/"')
expect(html).toContain('href="/zh-TW/wukong-code/"')
```

In `src/styles/hero-buttons-size.test.js`, change the Spotlight count from three to four and assert:

```js
expect((html.match(/chronobee-spotlight"/g) ?? []).length).toBe(4)
expect(html).toContain('product-spotlight-pipeline')
expect(html).toContain('href="/wukong-code/"')
expect(html).toContain('Wukong Code')
```

- [ ] **Step 2: Run the focused homepage tests and confirm RED**

Run:

```bash
npx vitest run src/pages/build-home.test.js src/styles/hero-buttons-size.test.js
```

Expected: FAIL because the three locale catalogs still expose only the existing three products.

- [ ] **Step 3: Add the localized Products-menu entries**

Append the following item after Vole for macOS in each locale's `nav` product children. The shared `path` is localized automatically by the existing route helper.

Simplified Chinese:

```js
{
  path: '/wukong-code/',
  label: 'Wukong Code',
  description: '编程智能体工程工作流',
  tone: 'wukong',
}
```

Traditional Chinese:

```js
{
  path: '/wukong-code/',
  label: 'Wukong Code',
  description: '程式設計智能體工程工作流',
  tone: 'wukong',
}
```

English:

```js
{
  path: '/wukong-code/',
  label: 'Wukong Code',
  description: 'Engineering workflow for coding agents',
  tone: 'wukong',
}
```

In `src/styles/_sections.css`, add the `wukong` menu tone and point it to an existing clay/orange accent token.

- [ ] **Step 4: Add the fourth localized Spotlight**

Append the Wukong Code Spotlight after Vole for macOS in each locale's `products.spotlights` array.

Simplified Chinese:

```js
{
  kicker: '新品',
  title: 'Wukong Code',
  description: '让编程智能体遵循设计、TDD、评审与验证，完成可靠的软件工程交付。',
  cta: '了解Wukong Code →',
  path: '/wukong-code/',
  visual: 'engineering-pipeline',
}
```

Traditional Chinese:

```js
{
  kicker: '新品',
  title: 'Wukong Code',
  description: '讓程式設計智能體遵循設計、TDD、評審與驗證，完成可靠的軟體工程交付。',
  cta: '了解Wukong Code →',
  path: '/wukong-code/',
  visual: 'engineering-pipeline',
}
```

English:

```js
{
  kicker: 'New',
  title: 'Wukong Code',
  description: 'Guide coding agents through design, TDD, review, and verification for reliable software delivery.',
  cta: 'Learn about Wukong Code →',
  path: '/wukong-code/',
  visual: 'engineering-pipeline',
}
```

- [ ] **Step 5: Run the focused homepage tests and confirm GREEN**

Run:

```bash
npx vitest run src/pages/build-home.test.js src/styles/hero-buttons-size.test.js
```

Expected: both test files pass for all three locales and the homepage now renders four Spotlights.

- [ ] **Step 6: Commit the homepage integration**

```bash
git add src/i18n/zh-CN/home.js src/i18n/zh-TW/home.js src/i18n/en/home.js src/styles/_sections.css src/pages/build-home.test.js src/styles/hero-buttons-size.test.js
git commit -m "feat: feature Wukong Code on homepage"
```

---

### Task 3: Verify the complete integration

**Files:**

- Verify only; no production changes expected.

- [ ] **Step 1: Run the full test suite**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 2: Run the production build and localized output checks**

```bash
npm run build
npm run test:i18n-dist
```

Expected: Vite build and localized distribution assertions pass.

- [ ] **Step 3: Check patch hygiene**

```bash
git diff --check
git status --short
```

Expected: no whitespace errors and no uncommitted implementation files.

- [ ] **Step 4: Review the homepage at desktop and mobile widths**

Open `/`, `/en/`, and `/zh-TW/` and confirm:

- The Products dropdown lists Wukong Code last and links to the locale-correct page.
- The fourth Spotlight appears after Vole for macOS.
- The pipeline reads `DISCOVER → TDD → REVIEW → PASS` on desktop.
- The pipeline becomes a legible two-column grid without arrows on mobile.
- Existing Vole and Vole for macOS entries and Spotlights are unchanged.

