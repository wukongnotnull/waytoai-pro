# Wukong Code Landing — Design QA

## Visual truth

- Selected source visual: `docs/wukong-code/specs/assets/wukong-code-landing-option-2.png`
- Source dimensions: 864 × 1821 px.
- Source state: desktop, initial landing-page state.
- Governing design spec: `docs/wukong-code/specs/2026-08-12-2306-wukong-code-landing-design.md`.

## Final implementation evidence

- Full desktop: `docs/wukong-code/qa/wukong-code-desktop-full-final.png`
- Full desktop comparison: `docs/wukong-code/qa/wukong-code-comparison-final.png`
- Focused hero comparison: `docs/wukong-code/qa/wukong-code-top-comparison-final.png`
- Focused Product Design state: `docs/wukong-code/qa/wukong-code-product-design-final.png`
- Mobile viewport: `docs/wukong-code/qa/wukong-code-mobile-final.jpg`

The final desktop capture used a 1280 × 720 CSS viewport at DPR 1 through Playwright CLI and produced a 1280 × 3894 px full-page image. The full comparison normalizes both source and implementation to 864 px wide, producing a 1728 × 2628 px side-by-side image. The mobile check used a requested 390 × 844 CSS viewport in the in-app browser; its capture backend emitted a 375 × 812 px visible raster. The focused Product Design capture records the interactive `render` comparison state.

The in-app browser was used for interaction, responsiveness, focus, link, and console checks. Its full-page capture backend duplicated viewport tiles after responsive resizing, so the clean final full-page artifact was generated with Playwright CLI from the same local server and source state.

## Comparison history

### Pass 1

Evidence: `docs/wukong-code/qa/wukong-code-comparison-pass-1.png`

- P2: Section spacing was too loose, making the implementation 4652 px tall at the desktop capture width and weakening the target's compact editorial rhythm.
- P2: Product Design panels used generic decorative bars instead of meaningful interface content.

Resolution: reduced section, capability, table, and environment spacing; replaced decorative rows with localized workflow content and real activity/status labels.

### Pass 2

Evidence: `docs/wukong-code/qa/wukong-code-comparison-pass-2.png`

- P2: The shared sticky top bar caused long-capture repetition and did not match the selected visual's static product header.
- P2: Product-name hierarchy was weaker than the selected visual.

Resolution: made the Wukong Code product top bar static and promoted the product name to a display-level Sans label while retaining the Chinese promise as the single semantic H1.

### Final pass

Evidence: `docs/wukong-code/qa/wukong-code-comparison-final.png`

- No remaining P0, P1, or P2 findings.
- P3 accepted difference: the source concept includes a monkey mascot, but the approved design spec explicitly forbids introducing a new mascot or logo.
- P3 accepted difference: pipeline detail is initially collapsed in the implemented interactive component, while the source visual shows more static detail. The stage title, output, reading order, and full detail remain available through semantic buttons and progressive enhancement.
- P3 accepted difference: the implementation is taller because it includes the complete localized comparison table, environment matrix, and production CTA content rather than compressing those sections to concept-art density.

## Responsive and interaction checks

- 1440 × 1024: seven-column pipeline; no horizontal overflow.
- 834 × 1194: four-column wrapped pipeline; two-column environment list; no horizontal overflow.
- 390 × 844: vertical pipeline, single-column capability/Product Design/environment layouts; no horizontal overflow.
- 320 × 700: vertical pipeline and single-column content; no horizontal overflow.
- Pipeline disclosure: click changed `aria-expanded` and `data-expanded` to `true`; detail rows became visible.
- Progressive enhancement: before JavaScript, stage details remain visible and disclosure controls are disabled with `aria-expanded=true`; after initialization, controls are enabled, details collapse, and `aria-hidden` mirrors the disclosure state.
- Product Design comparison: click changed `aria-pressed` to `true` and `data-compare-state` to `render`.
- Focus visibility: the active comparison control reported a solid focus outline.
- CTA links: install and GitHub targets resolve to the intended Wukong Code repository URLs.
- Console: zero errors and zero warnings in the in-app browser log.

Final result: passed
