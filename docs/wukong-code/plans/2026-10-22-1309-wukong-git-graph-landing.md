# Wukong Git Graph Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Introduce Wukong Git Graph on the existing AI之道 site with the same product-page style, three locales, working install links, and homepage discovery.

**Architecture:** Extend the existing Astro static product builder, locale catalogs and registry. Reuse product topbar, ds-core/product-shell, button tokens, FAQ details and SEO helpers. Render a clearly labelled illustrative Git history using inline SVG and semantic HTML; no remote repository is read by this landing page.

**Tech Stack:** Existing JavaScript ESM, Astro 5, CSS semantic tokens, Vitest/jsdom, Node >=20.19.0; no new dependencies.

## Global Constraints

- Match existing product pages: warm paper, ink text, restrained terracotta accent, Sans headings / Serif copy / Mono metadata, no gradients or shadows.
- Routes: `/wukong-git-graph`, `/zh-TW/wukong-git-graph`, `/en/wukong-git-graph`; locale switch stays on product path.
- Hero zh-CN: `在 AI 编程时，看清每一次提交。`; explain commits, branches and changed files inside Codex or Claude Code.
- Source of product facts: https://github.com/wukongnotnull/wukong-git-graph README (checked 2026-10-22). Read-only Git graph, no project upload, supports Codex and Claude Code. No invented pricing, license, usage counts or write operations.
- Hero actions: 安装指南 links to local #install; 查看 GitHub links to repository. Installation section links to README installation and explains opening in Codex (/wukong-git-graph) and Claude Code (/git-graph). Keep full installation commands in upstream README.
- Include product graph illustration, core capabilities, install/open section, FAQ, dark closing CTA, shared footer.
- Add localized homepage navigation and spotlight entry, metadata product lists, sitemap/canonical/hreflang, SoftwareApplication + FAQ JSON-LD and 1200x630 OG PNG.
- Preserve existing untracked `.playwright-cli/` and all unrelated files. Work on codex/wukong-git-graph-landing in current checkout; do not push, merge, deploy or post GitHub messages.

### Task 1: Build and integrate the complete product landing

**Files:**
- Create: `src/site/wukong-git-graph/build-landing.js`, `chrome.js`, `build-landing.test.js`
- Create: `src/i18n/get-wukong-git-graph-messages.js`, `{zh-CN,zh-TW,en}/wukong-git-graph-landing.js`
- Create: `src/styles/ds/skins/wukong-git-graph-landing.css`, `public/og/wukong-git-graph.png`
- Modify: `src/site/registry.js`, `product-pages.js`, `asset-urls.js`; `src/styles/ds-css.js`
- Modify: `src/i18n/{zh-CN,zh-TW,en}/home.js`, `src/components/product-spotlight.js`, `umami-event.js`, relevant home styles
- Modify: `src/seo/og-image.js`, `src/seo/og/build-og-images.mjs`, `scripts/assert-i18n-dist.mjs`, `README.md`, `package.json`, `assets/readme/hero.svg`
- Update owning registry/product/SEO/home/style tests for the new inventory and product.

**Interfaces:**
- Consume: renderProductTopbar(options), renderDocument({locale,seo,cssNames,bodyClass,body}), renderSeoHead(options), localePath(locale,path), ogImageUrl(key), umamiEventAttr(name).
- Produce: buildWukongGitGraphLanding(locale), renderWukongGitGraphBody(locale) -> {bodyClass,html}, wukongGitGraphSeo(locale); getWukongGitGraphMessages(locale) -> {common,wukongGitGraphLanding}; registry and PRODUCT key `wukong-git-graph-landing`.

- [x] Step 1: Add failing feature integration tests using existing registries, avoiding missing-import errors. Assert `PAGES.find(p => p.id === 'wukong-git-graph-landing')` exists; each locale renders one h1, all sections, correct external CTA rel/target and locale links; homepage catalogs expose product. Add focused message/renderer tests once module exists.

```js
it('registers the new product', () => {
  expect(PAGES.find(p => p.id === 'wukong-git-graph-landing')).toBeDefined()
})
```

- [x] Step 2: Run `npm test -- src/site/wukong-git-graph/build-landing.test.js` and record the intended missing-product RED.
- [x] Step 3: Implement catalog, body renderer, token-based responsive skin, graph illustration and registrations. Use `escapeHtml`/`escapeAttr` for text and attributes. Illustration must be labelled as an example, with localized commit captions; it must not pretend to be an actual product screenshot. Product content remains readable without JavaScript. Native FAQ details are keyboard accessible.
- [x] Step 4: Add homepage product entries and matching tracking mapping. Keep decorative preview compact, localized visible labels in catalogs, graph paths in SVG. Update all hard-coded inventory counts intentionally, retaining existing coverage. Generate only the new OG card with the existing generator tooling, preserving all existing PNGs.
- [x] Step 5: Run focused feature tests, then `npm test`, `npm run test:i18n-dist`. If strict prebuild download fails, report that limitation and use existing local Astro build tooling to verify static output; do not claim strict prebuild passed.
- [x] Step 6: Self-review changed files and commit only task changes with `feat: add Wukong Git Graph product landing`. Report RED/GREEN commands, counts, build outcomes, files and any limits.

### Controller validation and review

- [x] Review implementation diff for spec compliance and code quality using a separate reviewer.
- [x] Start local preview using existing Astro, inspect desktop and mobile via available browser tools; check horizontal overflow, hero/CTA/FAQ and locale switch; save screenshots in `docs/wukong-code/qa/`.
- [x] Fix observed defects and repeat only affected checks. Verify full tests and static i18n artifact assertions on final source.
- [x] Leave completed changes on the feature branch and report local preview, verification and deployment status. No production deployment requested.
