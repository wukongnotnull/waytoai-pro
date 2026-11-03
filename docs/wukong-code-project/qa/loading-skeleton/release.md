# Loading skeleton release

Date: 2026-11-03（Asia/Shanghai）
Authorization: 用户明确要求“发布该分支”。Spec按AGENTS.md长期授权修订后默认通过。
Issue: https://github.com/wukongnotnull/waytoai-pro/issues/89
PR: https://github.com/wukongnotnull/waytoai-pro/pull/90

## Publication scope

Push codex/loading-skeleton, wait for both PR Node jobs, merge through the normal GitHub flow, wait for the main CI/CD deployment and live smoke, then verify production with separate browser evidence. Preserve the dirty original workspace. The initial local implementation record remains [verification.md](verification.md); this record supplements its later release phase. Actual workflow/merge/deployment results are appended to issue #89, rather than treating local checks as published results.

## Warm-cache compatibility

Preflight reproduced a real upgrade failure: the old stable-URL site.js was reused by the browser HTTP cache, all 467 cards rendered, but the new loading region remained pending and became slow after 10 seconds. Old child clock/player bytes also lacked the new readiness bridge. The production endpoints have no explicit JS Cache-Control, so cold navigation did not cover returning visitors.

The gallery now versions site.js/lucian.js by SHA256 of their actual source bytes. Both pinned preview generators version clock/player URLs the same way (12 hex characters), after writing the runtime used by this build. Paths and legacy playback remain compatible. The Lucian importer checks the same pinned HEAD, rebuilds its runtime/documents without rewriting catalog, code or licenses, and is byte-stable across repeat runs.

- New URL/content-binding tests: gallery 6 red before implementation; both preview families 2 red before regeneration; then passing.
- Real HTTP cache regression: `scripts/loading-automation/cache-upgrade.mjs`, same origin/context, no Playwright routing (routing would disable HTTP caching).
- Before versioning: 4 failed / 4 passed, exit 1. See [red results](cache-upgrade-red-results.json).
- After versioning and rebuilding: 8/8 passed, exit 0. See [green results](cache-upgrade-results.json). The old script bytes were genuinely cached; directory, React and Lucian frames reach real current readiness; second navigation reuses the new versions; old URLs stay 200 and sandbox stays allow-scripts.
- New production build: 46 pages, 2148-file artifact check and native Node i18n assertions passed.
- Repeated loading fault matrix after query versioning: 42/42 passed; delayed/failing asset routes still match query URLs, and no assertion was removed.

## PR CI timing diagnosis

Initial PR workflow 41617451412 failed both Node jobs only at the existing whole-collection zh-CN integration case's default 5000ms timeout (5020/5034ms). Other 1477 checks passed. The case visits all 75 external plus two legacy details and tests full source/code copying and event counts in one test.

A like-for-like profile with every original assertion gave the main assets 4.09 seconds across three locales and this branch 4.02 seconds, with no hang or material new runtime cost. Only this bulk integration test now has a bounded 20-second budget and a finally cleanup. All 77 detail paths, native test clipboard behavior, event counts and assertions remain. The full file passes 15/15 with zero skipped. No global timeout or product timeout changed. The superseding PR head must pass fresh Node CI before merging.

## Evidence and closeout

Local build/test/browser logs, initial CI failure, old/new profiles, warm-cache network hits and screenshots are retained under `.audit/loading-release/`. Production outputs use independent subdirectories and are not mixed with localhost results. Before worktree cleanup, the complete ignored audit and actual production build will be archived with per-file SHA256, commit/workflow metadata and a cleanup record in the main workspace's `.wukong-code/worktree-archives/2026-11-03-loading-skeleton/`. Active work and independent commits remain protected.
