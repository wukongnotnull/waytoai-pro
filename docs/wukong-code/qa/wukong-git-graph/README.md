# Wukong Git Graph landing QA

Date: 2026-10-22 (Asia/Shanghai)
Source reviewed: `80cae38` on `codex/wukong-git-graph-landing`.

## Verification

- `npm test`: 77 test files, 713 tests passed, exit 0.
- `npm run test:i18n-dist`: strict prebuild succeeded, 37 static pages built, i18n dist assertions passed, exit 0.
- `git diff --check`: clean.
- Independent code review: spec compliance and quality approved, no outstanding Critical or Important findings.
- Existing Sass/Bootstrap deprecation and Node module-type warnings remain; no tools or dependencies were installed.

## Browser checks

- Production preview served through existing Astro preview.
- Desktop 1440×1000; mobile widths 390 and 320, height 844.
- Simplified Chinese, Traditional Chinese and English locale links retain the product route.
- Installation anchor scrolls to the installation section; FAQ expands with native details.
- Homepage exposes a separate Git Graph entry; existing Pangu navigation and spotlight retain their original localized names.
- No page-level horizontal overflow observed in checked mobile views.
- English wrapped commit rows own their graph nodes and connectors; measured node offset stays 6px from each row top at both 390px and 320px widths.
- Installation links target the upstream README sections and open with safe external link attributes.
- Product content is rendered statically; no JavaScript is required for reading, anchors, external links or native FAQ.

## Screenshots

- [Desktop](./zh-desktop.jpg)
- [Hero](./zh-hero.jpg)
- [Simplified Chinese mobile](./zh-mobile.jpg)
- [English mobile](./en-mobile.jpg)

Screenshots use the production build, without the development toolbar. No push, merge or production deployment was performed.
