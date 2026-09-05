# Umami Replay and Heatmaps Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Start collecting Umami session replays and heatmaps on `waytoai.cn` so the dashboard「回放」and「热图」pages get data after new visits.

**Architecture:** Keep the existing hostname-gated inline loader. After the current `script.js` tag, inject `recorder.js` with the same `data-website-id`. Recorder depends on `window.umami.getSession()` from the tracker, so tracker must be appended first. Widen `frame-ancestors` so the heatmap preview iframe on `analytics.waytoai.cn` can embed `waytoai.cn`. Turn on replay and heatmap in the live Website settings (15% sample, `moderate` mask, 5 minute cap). Nginx already reverse-proxies all of `analytics.waytoai.cn` to Umami, including `/recorder.js` and `/api/record`.

**Tech Stack:** Astro static site, inline loader in `src/site/analytics.js`, nginx CSP in `deploy/nginx/waytoai-pro.conf`, self-hosted Umami 3.3.1, Vitest.

## Global Constraints

- Production hostname gate stays `waytoai.cn` only. Preview / localhost still no-op.
- Do not remove or replace `script.js`. Recorder is in addition to the tracker, never instead of it.
- Do not call `umami.track()` and do not change `PUBLIC_UMAMI_WEBSITE_ID`, Website ID, or `TRACKER_SCRIPT_NAME`.
- Replay settings: `sampleRate` `0.15`, `heatmapSampleRate` `0.15`, `maskLevel` `"moderate"`, `maxDuration` `300000`, `blockSelector` `""`.
- Do not add a site privacy page. Update `deploy/umami/README.md` only.
- Do not change the analytics nginx `location /` proxy. `connect-src` already allows `https://analytics.waytoai.cn`.
- New sessions only; do not expect historical pageviews to backfill replays or heatmaps.

---

## File map

| File | Responsibility |
|---|---|
| `src/site/analytics.js` | Origin constants + hostname-gated loader HTML |
| `src/site/analytics.test.js` | Loader and URL unit tests |
| `src/nginx-headers.test.js` | Canonical CSP / Permissions-Policy contract |
| `deploy/nginx/waytoai-pro.conf` | Live CSP strings on `location /` and `location /assets/` |
| `docs/deploy.md` | §1.1 CSP string operators copy when applying nginx |
| `deploy/umami/README.md` | How replay/heatmap are turned on and verified |
| `src/deploy-umami.test.js` | README contract tests |

No new source files. `src/layouts/BaseLayout.astro` already calls `analyticsLoaderHtml({ websiteId })` — do not change it.

---

### Task 1: Inject hostname-gated recorder.js after script.js

**Files:**
- Modify: `src/site/analytics.js`
- Test: `src/site/analytics.test.js`

**Interfaces:**
- Consumes: existing `ANALYTICS_ORIGIN`, `ANALYTICS_SCRIPT_URL`, `ANALYTICS_PRODUCTION_HOST`, `normalizeWebsiteId()`, `analyticsLoaderHtml({ websiteId })`
- Produces: `ANALYTICS_RECORDER_URL` string constant `${ANALYTICS_ORIGIN}/recorder.js`. `analyticsLoaderHtml({ websiteId })` still returns `''` without an id; with an id it still hostname-gates on `waytoai.cn`, still appends deferred `script.js` first, then appends deferred `recorder.js` with the same `data-website-id`.

- [ ] **Step 1: Write the failing tests**

In `src/site/analytics.test.js`, add `ANALYTICS_RECORDER_URL` to the import from `./analytics.js` and extend the existing describe:

```js
  it('pins the analytics origin and script URL', () => {
    expect(ANALYTICS_ORIGIN).toBe('https://analytics.waytoai.cn')
    expect(ANALYTICS_SCRIPT_URL).toBe('https://analytics.waytoai.cn/script.js')
    expect(ANALYTICS_RECORDER_URL).toBe('https://analytics.waytoai.cn/recorder.js')
  })

  it('emits tracker then recorder, both hostname-gated', () => {
    const html = analyticsLoaderHtml({ websiteId: 'abc-123' })
    expect(html).toContain('if (location.hostname !== "waytoai.cn") return;')
    expect(html).toContain(ANALYTICS_SCRIPT_URL)
    expect(html).toContain(ANALYTICS_RECORDER_URL)
    expect(html.indexOf(ANALYTICS_SCRIPT_URL)).toBeLessThan(html.indexOf(ANALYTICS_RECORDER_URL))
    expect((html.match(/data-website-id/g) || []).length).toBe(2)
    expect(html).not.toContain('umami.track')
  })
```

Keep the existing empty-loader and `shouldLoadAnalytics` tests unchanged.

- [ ] **Step 2: Run the new tests and confirm they fail**

Run: `npx vitest run src/site/analytics.test.js`

Expected: FAIL — `ANALYTICS_RECORDER_URL` is not exported; loader HTML has no `recorder.js`.

- [ ] **Step 3: Implement the loader**

Replace `src/site/analytics.js` with:

```js
export const ANALYTICS_ORIGIN = 'https://analytics.waytoai.cn'
export const ANALYTICS_SCRIPT_URL = `${ANALYTICS_ORIGIN}/script.js`
export const ANALYTICS_RECORDER_URL = `${ANALYTICS_ORIGIN}/recorder.js`
export const ANALYTICS_PRODUCTION_HOST = 'waytoai.cn'

export function normalizeWebsiteId(raw) {
  if (typeof raw !== 'string') return null
  const id = raw.trim()
  return id ? id : null
}

export function shouldLoadAnalytics({ websiteId, hostname }) {
  return Boolean(websiteId) && hostname === ANALYTICS_PRODUCTION_HOST
}

/**
 * Inline loader: build may ship the snippet whenever PUBLIC_UMAMI_WEBSITE_ID
 * is set; the browser still no-ops off the production hostname.
 * Tracker is appended first so recorder can call window.umami.getSession().
 */
export function analyticsLoaderHtml({ websiteId }) {
  const id = normalizeWebsiteId(websiteId)
  if (!id) return ''
  const idLit = JSON.stringify(id)
  const srcLit = JSON.stringify(ANALYTICS_SCRIPT_URL)
  const recorderLit = JSON.stringify(ANALYTICS_RECORDER_URL)
  const hostLit = JSON.stringify(ANALYTICS_PRODUCTION_HOST)
  return `<script>
(function () {
  if (location.hostname !== ${hostLit}) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = ${srcLit};
  s.setAttribute('data-website-id', ${idLit});
  document.head.appendChild(s);
  var r = document.createElement('script');
  r.defer = true;
  r.src = ${recorderLit};
  r.setAttribute('data-website-id', ${idLit});
  document.head.appendChild(r);
})();
</script>`
}
```

- [ ] **Step 4: Re-run the analytics tests**

Run: `npx vitest run src/site/analytics.test.js`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/site/analytics.js src/site/analytics.test.js
git commit -m "$(cat <<'EOF'
Load Umami recorder.js next to the hostname-gated tracker.

EOF
)"
```

---

### Task 2: Allow the heatmap preview to embed waytoai.cn

**Files:**
- Modify: `src/nginx-headers.test.js` (`CSP_DIRECTIVES['frame-ancestors']`)
- Modify: `deploy/nginx/waytoai-pro.conf` (both `Content-Security-Policy` `add_header` lines)
- Modify: `docs/deploy.md` (the §1.1 CSP backtick string)

**Interfaces:**
- Consumes: current `CSP_DIRECTIVES` object and the two identical nginx CSP strings
- Produces: `frame-ancestors` value `'self' https://analytics.waytoai.cn`. All other directives stay exactly as they are. `connect-src` stays `'self' https://analytics.waytoai.cn`. `frame-src` stays `'none'`.

The exact CSP header value after this task (copy verbatim into nginx and `docs/deploy.md`):

```
frame-ancestors 'self' https://analytics.waytoai.cn; object-src 'none'; base-uri 'self'; form-action 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://analytics.waytoai.cn; frame-src 'none'; worker-src 'none'; media-src 'none'
```

- [ ] **Step 1: Write the failing contract**

In `src/nginx-headers.test.js` change only this line:

```js
  'frame-ancestors': "'self' https://analytics.waytoai.cn",
```

In the `docs/deploy.md §1.1 lists the headers...` test, add:

```js
    expect(deployDoc).toContain("frame-ancestors 'self' https://analytics.waytoai.cn")
```

- [ ] **Step 2: Run the header tests and confirm they fail**

Run: `npx vitest run src/nginx-headers.test.js`

Expected: FAIL — vhost and `docs/deploy.md` still have `frame-ancestors 'self';` without the analytics origin.

- [ ] **Step 3: Update nginx and the deploy doc**

In `deploy/nginx/waytoai-pro.conf`, both CSP `add_header` lines (the `location /` block and the `location /assets/` block) must become:

```
        add_header Content-Security-Policy "frame-ancestors 'self' https://analytics.waytoai.cn; object-src 'none'; base-uri 'self'; form-action 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://analytics.waytoai.cn; frame-src 'none'; worker-src 'none'; media-src 'none'";
```

In `docs/deploy.md` replace the existing backtick CSP string with the same header value (no surrounding quotes beyond the markdown backticks already used).

- [ ] **Step 4: Re-run the header tests**

Run: `npx vitest run src/nginx-headers.test.js`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/nginx-headers.test.js deploy/nginx/waytoai-pro.conf docs/deploy.md
git commit -m "$(cat <<'EOF'
Allow analytics.waytoai.cn to embed the site for heatmap preview.

EOF
)"
```

Live CSP does not change until an operator applies `docs/deploy.md` §1.1 and reloads nginx. Dist deploy alone updates HTML only. Heatmap *collection* does not need the new `frame-ancestors`; the dashboard preview iframe does.

---

### Task 3: Document recorder setup and turn on live Website settings

**Files:**
- Modify: `deploy/umami/README.md`
- Test: `src/deploy-umami.test.js`
- Ops (not in git): Umami Website `AI之道` (`5d002c80-a82a-480c-9445-5a2287f495e8`)

**Interfaces:**
- Consumes: `ANALYTICS_RECORDER_URL` from Task 1; replay defaults from Global Constraints
- Produces: README that names `recorder.js`, the Website「回放 & 热图」toggles, and the sample/mask values. Live `GET /api/websites/5d002c80-a82a-480c-9445-5a2287f495e8/recorder` returns `enabled: true`, `replayEnabled: true`, `heatmapEnabled: true`.

- [ ] **Step 1: Write the failing README contract**

In `src/deploy-umami.test.js`, inside `documents cert-before-nginx, first-login, and no public share`, add:

```js
    expect(readme).toContain('recorder.js')
    expect(readme).toMatch(/回放|replay/i)
    expect(readme).toContain('0.15')
    expect(readme).toContain('moderate')
```

Keep the existing password / public share / IP / cert assertions.

- [ ] **Step 2: Run the deploy-umami test and confirm it fails**

Run: `npx vitest run src/deploy-umami.test.js`

Expected: FAIL — README does not mention `recorder.js`.

- [ ] **Step 3: Update the README**

Replace `deploy/umami/README.md` section 5 and section 7 with:

```markdown
## 5. IP / privacy checklist

Umami may use the client IP ephemerally to hash a visitor id or attach a
coarse region. Collector nginx access logs are off. After this image is
running:

1. In Settings, disable any option that stores or displays raw IP.
2. Do not turn on features that persist raw addresses.
3. Replay and heatmaps record clicks, scrolls, and DOM (inputs masked at
   `moderate`). They stay off until Website → 回放 & 热图 is enabled and
   the site loader injects `https://analytics.waytoai.cn/recorder.js` next
   to `script.js`. Defaults: sample `0.15`, heatmap sample `0.15`,
   `maskLevel` `moderate`, `maxDuration` `300000`. Public share links stay
   off. Do not restore a site `/privacy` page in this setup.

## 7. Verify

- Visit `https://waytoai.cn`, then confirm a pageview in the logged-in dashboard.
- A localhost / preview build must not report (hostname gate).
- Logged-out `https://analytics.waytoai.cn` must not show stats.
- `rsync` of `dist/` must not remove the Docker volume.
- After Website 回放 & 热图 is on and `recorder.js` is on production HTML,
  a new `waytoai.cn` visit should make `GET /api/websites/<id>/recorder`
  return `"enabled": true`. Replays and heatmaps only include sessions
  that start after that.
```

Do not remove sections 1–4 or 6. Do not mention a path under `…/waytoai-pro/deploy/umami`.

- [ ] **Step 4: Re-run the deploy-umami tests**

Run: `npx vitest run src/deploy-umami.test.js`

Expected: PASS.

- [ ] **Step 5: Turn on live Website recorder settings**

While signed in at `https://analytics.waytoai.cn`, send the same payload the Settings UI uses. Website id is `5d002c80-a82a-480c-9445-5a2287f495e8`, name `AI之道`, domain `waytoai.cn`.

In the dashboard origin (browser console or the signed-in session):

```js
const id = '5d002c80-a82a-480c-9445-5a2287f495e8'
const raw = localStorage.getItem('umami.auth')
let token = raw
try { token = JSON.parse(raw) } catch {}
const res = await fetch(`/api/websites/${id}`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'AI之道',
    domain: 'waytoai.cn',
    recorderEnabled: true,
    replayConfig: {
      replayEnabled: true,
      heatmapEnabled: true,
      sampleRate: 0.15,
      heatmapSampleRate: 0.15,
      maskLevel: 'moderate',
      maxDuration: 300000,
      blockSelector: '',
    },
  }),
})
const body = await res.json()
```

If `POST` is `405` or `400`, retry the same JSON with `PUT` or `PATCH` (Umami 3.3 Settings uses one of these). Do not change `shareId`. Do not enable public share.

Then verify with no auth:

```js
await fetch('/api/websites/5d002c80-a82a-480c-9445-5a2287f495e8/recorder').then((r) => r.json())
```

Expected: `{ enabled: true, replayEnabled: true, heatmapEnabled: true, sampleRate: 0.15, heatmapSampleRate: 0.15, maskLevel: 'moderate', maxDuration: 300000, ... }`.

If the Settings UI toggles are easier, use Website → 编辑 → 回放 & 热图 and set the same numbers, then run the public `recorder` GET.

- [ ] **Step 6: Run the full suite**

Run: `npm test`

Expected: all tests PASS (same count as HEAD plus the new assertions).

- [ ] **Step 7: Commit the README and test**

```bash
git add deploy/umami/README.md src/deploy-umami.test.js
git commit -m "$(cat <<'EOF'
Document Umami recorder defaults and keep share links off.

EOF
)"
```

After merge and dist deploy, confirm production `https://waytoai.cn/` HTML contains both `script.js` and `recorder.js`. Apply nginx (§1.1) before expecting heatmap iframe preview. Open `waytoai.cn` in a real browser (not localhost), wait a few minutes, then check「回放」and「热图」. Only ~15% of sessions are recorded.

---

## Self-review

1. **Spec coverage:** Loader + hostname gate → Task 1. `frame-ancestors` for heatmap preview → Task 2. Replay/heatmap toggles, sample/mask, README, no privacy page, no nginx proxy change → Task 3. `connect-src` already correct, left untouched.
2. **Placeholders:** none.
3. **Type consistency:** `ANALYTICS_RECORDER_URL`, `analyticsLoaderHtml({ websiteId })`, Website id `5d002c80-a82a-480c-9445-5a2287f495e8`, replay defaults `0.15` / `moderate` / `300000` are the same in every task.
