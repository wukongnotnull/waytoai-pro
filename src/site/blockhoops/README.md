# Block Hoops artwork

Migrated from `/Users/wukong/Documents/blockhoops` on 2026-11-01; tracked by [issue #47](https://github.com/wukongnotnull/waytoai-pro/issues/47).

`sim/`, `audio/`, `env/` and most of `render/` and `ui/` retain the original implementation. Site integration lives in `build-landing.js`, `Runtime.astro` and `locale.js`. `experience.js` retains the original control markup with its duplicate language selector removed. The `zh-TW` dictionary was converted from the original simplified Chinese and reviewed for UI labels.

Integration changes:

- Page locale drives all UI text without changing the site's HTML language.
- Camera dimensions and sky variables belong to `.blockhoops-experience`.
- Audio starts disabled on every visit. Other preferences and wins retain the original `corner-court:*` storage keys.
- Three.js 0.160 is installed as `three-blockhoops`; the Astro resolver keeps its addons on the same release, while Spider Turret retains 0.128.
- Scoped styles use local site fonts and flat controls. No CDN, remote fonts or iframe.
- Loading and WebGL/module failure messages remain localized.

`npm test` runs both the site's Vitest checks and the original 97 simulation/UI-data tests. Run the latter alone with `npm run test:blockhoops`.
