# Product images and 3D loading verification

Date: 2026-11-03
Workspace: `/Users/wukong/Documents/waytoai-pro-loading-skeleton`
Spec: `../../specs/2026-11-03-1525-loading-skeleton-design.md`

Root integration, complete browser matrix and final delivery: [verification.md](verification.md).

## Resource inventory

| Page / resource | Local loading scope | Readiness / retry |
| --- | --- | --- |
| Chrono Bee | Two 1024×768 hero screenshots; existing carousel figures retain positioning | Shared image controller, `load` / `decode` / `error`, image-only retry |
| Vole | Two 1024×768 hero screenshots and 1576×1160 app screenshot | Shared image controller; app caption stays outside image host; original lazy loading retained |
| Qnoto | 1024×620 MacBook image and 1024×576 wallpaper | Separate image hosts; wallpaper host remains absolutely inset in the existing LCD; interactive demo overlays remain independent |
| Homepage | Enterprise WeChat and Official Account QR images in their existing modals | Reserved square, original lazy loading retained; shared image-only retry; locale passed through footer |
| Block Hoops | `[data-scene-loading-host]` contains the original `canvas#stage`; controls stay outside | `renderer.render` success marks first readiness; WebGL construction/context loss/render failure shows local failure; retry recreates only scene root |
| Spider Turret | Existing `section#stage[data-scene-loading-host]` | First successful render marks readiness; constructor/context loss/render failure shows local failure; retry recreates local scene root; manual stays available |

All these product integrations apply to simplified Chinese, traditional Chinese and English routes. Initial feedback markup has pending state so its loading copy is not displayed as large visible text while critical resources arrive.

Excluded after inspection: navbar/product logos, Vole mascot, decorative butterflies, NiukX decorative constellation, existing homepage portrait fallback, static HTML/CSS illustrations and all already-readable body text. Loading feedback would obscure usable content or replace decoration with a more intrusive state. Existing avatar fallback remains visible while its WebGL enhancement initializes. Fonts already use `font-display: swap`; no text is held behind loading feedback. The static WeChat contact QR embedded in translated contact text retains its reserved size and alt. The adjacent readable WeChat ID remains usable for manual contact if that small duplicate image fails; the same-source modal image provides the full recoverable loading/retry entry. This exclusion does not assume a cache hit.

Both 3D scenes construct their geometry and audio locally; neither downloads a model or audio asset. Deferred entry module loading and actual first rendering are their pending stages. Native ESM download failures use a current-URL reload on explicit retry because a document's failed module map cannot reliably refetch the same specifier. Initialized scene failures retry locally. The local retry releases animation frames, observers, document/window listeners, Three.js controls, GPU resources and audio contexts before restoring the scene's initial DOM. Previous callbacks carry an aborted lifecycle and cannot complete a new attempt. Scene retry retains keyboard focus on the replacement stage. Pagehide disposes the attempt; a persisted pageshow restarts it. An open Spider manual restores background inertness when disposed.

## Test-first record

1. `npx vitest run src/site/product-loading.test.js` before integration: exit 1; 18 tests failed because existing builders had no tracked image hosts or scene feedback. This confirmed the missing markup/region contract in all three languages.
2. `npx vitest run src/site/scene-loading.test.js` before the new helper existed: exit 1; import failed because `scene-loading.js` did not exist (zero tests executed). This is recorded separately from behavioral test failures.
3. After integration, run:

   `npx vitest run src/site/product-loading.test.js src/site/scene-loading.test.js src/site/blockhoops src/site/spider-turret src/components/footer.test.js src/site/chronobee src/site/vole src/site/qnoto src/site/niukx`

   Latest run 15:43:18: exit 0; 20 files passed, 160 tests passed. This includes three-language reserved image/scene markup, existing product contracts, real-signal scene lifecycle behavior, resource cancellation (including Spider root-level listeners), stale callback isolation, native module failure reload fallback, scene focus restoration, pagehide/BFCache restore, and manual inert cleanup.
4. `node --check src/site/blockhoops/main.js` and `node --check src/site/spider-turret/runtime.js`: exit 0 before the final diagnostics/resource-cleanup adjustments. The final files were subsequently imported/transformed by the passing Vitest run.

## Remaining verification

The product subtask did not run browser automation, production builds, the complete repository suite, or deployment checks. Root integration owns those checks and their screenshots. In particular, actual WebGL context loss/local retry, only-one-canvas recovery, GPU behavior on mobile, delayed image first paint, real image failure retry, and Qnoto layered rendering require browser verification. The shared image controller's cached images, timing, offscreen behavior and retry tests are maintained by the shared loading controller subtask, not duplicated here.

Code freeze: 2026-11-03 15:43 Asia/Shanghai, after the final Spider root listener AbortSignal fix and removal of an extra Block Hoops EOF blank line.

## Confirmed review corrections (16:00 final freeze)

An independent browser review found the MacBook image's feedback (`z-index: 2`) escaped its wrapper and covered the separate, already-rendered LCD (`z-index: 1`). Both Qnoto image hosts now establish an isolated stacking context. Their aspect ratio, absolute positioning and the existing LCD/demo overlay structure are unchanged.

- Test-first verification at 15:57:01: `npx vitest run src/site/product-loading.test.js` exited 1, with the three Qnoto language cases failing the new stacking boundary assertion; the other 15 cases passed.
- After the fix, `npx vitest run src/site/product-loading.test.js src/site/motion-prompt src/site/qnoto` started at 15:57:09 and exited 0: 25 files / 252 tests passed. This also includes the separately corrected gallery failure handling and preview stylesheet failure ordering.
- Temporary dev-browser verification at 1280px aborted only `hero-macbook.webp`: its error/retry feedback remained local while the ready LCD, menu and demo remained visible. The screenshot is `qnoto-macbook-failed-1280.png`. A direct screenshot-byte comparison was initially too strict because missing hardware underneath the LCD changes antialiased rounded-edge pixels. After excluding the outer eight pixels, the entire LCD interior was pixel-identical to the successful-image baseline. This validates the intended content preservation without claiming unchanged outer hardware rendering.
- The temporary dev server was stopped in the browser script's `finally`. Root production browser automation owns phone/three-language failure and retry coverage. No further local browser or code work remains in this product subtask.

The same review confirmed that a failed optional catalogue script could be followed by a partial successful grid, clearing the directory error, and that missing `lucian.js` left DOM previews blank. The bootstrap now latches resource/initialization failure until an explicit current-URL reload, while preserving any already-built partial grid. `site.js` also treats `MP_DOM` as a required prerequisite. At 15:55:03 the gallery-focused test run had four new behavioral failures; after the correction at 15:55:21, all nine gallery cases passed. These cases execute the remaining real catalogue scripts after failing `lucian-catalog.js` or `components-catalog.js`, verify a retry remains available, and cover adapter/initialization failures. The later 252-test run passed all of them together with the other Motion tests.

Final code freeze superseding the earlier timestamp: 2026-11-03 16:00 Asia/Shanghai. Scoped `git diff --check` passed for the final Qnoto, gallery and corresponding test changes. No commit was created by this subtask.
