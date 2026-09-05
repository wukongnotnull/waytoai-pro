# Umami CTA Custom Events Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use wukong-code:subagent-driven-development (recommended) or wukong-code:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Umami「行为类别」show named conversion events by tagging homepage CTAs and product download / GitHub / install actions with `data-umami-event`.

**Architecture:** Add a small kebab-case event catalog and `umamiEventAttr()` helper. Shared home renderers (`renderButton`, `renderServiceCard`, `renderProductCard`, `renderProductSpotlight`) take an optional `trackEvent` and emit the attribute. Home maps events in `build-home.js` from href / modal / spotlight path so i18n copy files stay copy-only (except the membership-terms HTML link). Product landings add the same attribute on existing download, GitHub, and copy-install controls. The existing hostname-gated `script.js` loader already collects `data-umami-event` clicks — no new collector script.

**Tech Stack:** Astro static HTML, Vitest, Umami 3.3.1 `data-umami-event`.

## Global Constraints

- Event names are locale-stable kebab-case English: `cta-*` only. Never derive names from button labels.
- Valid names match `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`. Invalid `trackEvent` throws (same fail-the-build style as unknown button variants).
- Do not track nav, language switcher, footer social, in-page jumps (`#install`, `#app`, `#features`, `#pro`, `#contact` as destination of other controls is OK only for the hero membership button), news/course wiki cards, or design-system demo buttons.
- Do not add `umami.track()` JavaScript. Declarative `data-umami-event` only.
- Production hostname gate stays `waytoai.cn` only. Preview / localhost still no-op.
- Do not change Umami loader, Website ID, nginx, or privacy copy in this plan.

---

## File map

| File | Responsibility |
|---|---|
| `src/components/umami-event.js` | `TRACK_EVENT` catalog, `umamiEventAttr()`, home mapping helpers |
| `src/components/umami-event.test.js` | Catalog + attr + mapper tests |
| `src/components/button.js` | Optional `trackEvent` → `data-umami-event` |
| `src/components/service-card.js` | Same |
| `src/components/product-card.js` | Same |
| `src/components/product-spotlight.js` | Same |
| `src/components/button.test.js` | Button attr / omit / reject |
| `src/components/cards.test.js` | Card attr |
| `src/components/product-spotlight.test.js` | Spotlight attr |
| `src/site/build-home.js` | Attach mapped `trackEvent` when rendering home |
| `src/i18n/{zh-CN,zh-TW,en}/home.js` | `data-umami-event="cta-membership-terms"` on the terms `<a>` |
| `src/site/build-home.test.js` | Home HTML contains the catalog names |
| `src/site/qnoto/build-landing.js` | dmg download buttons |
| `src/site/chronobee/build-landing.js` | App Store download buttons |
| `src/site/vole/build-landing.js` | copy-install, CLI GitHub, App download, App GitHub |
| `src/site/wukong-code/build-landing.js` | install + GitHub buttons |
| `src/site/image-inspirer/build-landing.js` | copy-install + GitHub buttons |
| Matching `src/site/*/build-landing.test.js` | Assert `data-umami-event` on those CTAs |

## Event catalog

| Constant | Name | Where |
|---|---|---|
| `TRACK_EVENT.membership` | `cta-membership` | Home hero「成为会员」 |
| `TRACK_EVENT.feishuWiki` | `cta-feishu-wiki` | Home hero wiki + home wiki cards whose href is the main wiki |
| `TRACK_EVENT.feishuCommunity` | `cta-feishu-community` | Home Feishu chat cards |
| `TRACK_EVENT.consult` | `cta-consult` | Home 1v1 card (`#qywxModal`) |
| `TRACK_EVENT.membershipTerms` | `cta-membership-terms` | Membership step-1 terms link |
| `TRACK_EVENT.productQnoto` | `cta-product-qnoto` | Home spotlight `/qnoto/` |
| `TRACK_EVENT.productChronobee` | `cta-product-chronobee` | Home spotlight `/chronobee/` |
| `TRACK_EVENT.productVole` | `cta-product-vole` | Home spotlight `/vole/` |
| `TRACK_EVENT.productWukongCode` | `cta-product-wukong-code` | Home spotlight `/wukong-code/` |
| `TRACK_EVENT.productImageInspirer` | `cta-product-image-inspirer` | Home spotlight `/image-inspirer/` |
| `TRACK_EVENT.downloadQnoto` | `cta-download-qnoto` | Qnoto dmg buttons (hero + close) |
| `TRACK_EVENT.downloadChronobee` | `cta-download-chronobee` | Chrono Bee App Store buttons (hero + close) |
| `TRACK_EVENT.downloadVoleApp` | `cta-download-vole-app` | Vole App releases button |
| `TRACK_EVENT.githubVole` | `cta-github-vole` | Vole CLI GitHub / releases link |
| `TRACK_EVENT.githubVoleApp` | `cta-github-vole-app` | Vole App GitHub |
| `TRACK_EVENT.githubWukongCode` | `cta-github-wukong-code` | Wukong Code GitHub |
| `TRACK_EVENT.githubImageInspirer` | `cta-github-image-inspirer` | Image Inspirer GitHub |
| `TRACK_EVENT.installVole` | `cta-install-vole` | Vole copy-install button |
| `TRACK_EVENT.installWukongCode` | `cta-install-wukong-code` | Wukong Code install (GitHub README) buttons |
| `TRACK_EVENT.installImageInspirer` | `cta-install-image-inspirer` | Image Inspirer copy-install button |

CLI copy-install counts as the download/install action for Vole and Image Inspirer (there is no binary download for those CLIs). In-page `#install` / `#app` jumps stay untracked.

---

### Task 1: Event catalog and attribute helper

**Files:**
- Create: `src/components/umami-event.js`
- Create: `src/components/umami-event.test.js`

**Interfaces:**
- Consumes: `escapeAttr` from `src/components/html.js`
- Produces: `TRACK_EVENT` object (string values listed above); `umamiEventAttr(name: string | null | undefined): string`; `homeHeroTrackEvent(action: { href?: string }): string | undefined`; `homeServiceTrackEvent(service: { href?: string, modalTarget?: string }): string | undefined`; `homeProductCardTrackEvent(product: { href?: string }): string | undefined`; `homeSpotlightTrackEvent(path: string): string | undefined`

- [ ] **Step 1: Write the failing test**

Create `src/components/umami-event.test.js`:

```js
import { describe, expect, it } from 'vitest'
import {
  TRACK_EVENT,
  homeHeroTrackEvent,
  homeProductCardTrackEvent,
  homeServiceTrackEvent,
  homeSpotlightTrackEvent,
  umamiEventAttr,
} from './umami-event.js'

describe('TRACK_EVENT', () => {
  it('pins locale-stable kebab-case CTA names', () => {
    expect(TRACK_EVENT.membership).toBe('cta-membership')
    expect(TRACK_EVENT.feishuWiki).toBe('cta-feishu-wiki')
    expect(TRACK_EVENT.feishuCommunity).toBe('cta-feishu-community')
    expect(TRACK_EVENT.consult).toBe('cta-consult')
    expect(TRACK_EVENT.membershipTerms).toBe('cta-membership-terms')
    expect(TRACK_EVENT.productQnoto).toBe('cta-product-qnoto')
    expect(TRACK_EVENT.productChronobee).toBe('cta-product-chronobee')
    expect(TRACK_EVENT.productVole).toBe('cta-product-vole')
    expect(TRACK_EVENT.productWukongCode).toBe('cta-product-wukong-code')
    expect(TRACK_EVENT.productImageInspirer).toBe('cta-product-image-inspirer')
    expect(TRACK_EVENT.downloadQnoto).toBe('cta-download-qnoto')
    expect(TRACK_EVENT.downloadChronobee).toBe('cta-download-chronobee')
    expect(TRACK_EVENT.downloadVoleApp).toBe('cta-download-vole-app')
    expect(TRACK_EVENT.githubVole).toBe('cta-github-vole')
    expect(TRACK_EVENT.githubVoleApp).toBe('cta-github-vole-app')
    expect(TRACK_EVENT.githubWukongCode).toBe('cta-github-wukong-code')
    expect(TRACK_EVENT.githubImageInspirer).toBe('cta-github-image-inspirer')
    expect(TRACK_EVENT.installVole).toBe('cta-install-vole')
    expect(TRACK_EVENT.installWukongCode).toBe('cta-install-wukong-code')
    expect(TRACK_EVENT.installImageInspirer).toBe('cta-install-image-inspirer')
  })
})

describe('umamiEventAttr', () => {
  it('returns empty string when omitted', () => {
    expect(umamiEventAttr()).toBe('')
    expect(umamiEventAttr(null)).toBe('')
    expect(umamiEventAttr('')).toBe('')
  })

  it('emits a data-umami-event attribute for a valid name', () => {
    expect(umamiEventAttr('cta-membership')).toBe(' data-umami-event="cta-membership"')
  })

  it('rejects names that are not kebab-case', () => {
    expect(() => umamiEventAttr('CTA Membership')).toThrow(/invalid event name/)
    expect(() => umamiEventAttr('cta_membership')).toThrow(/invalid event name/)
    expect(() => umamiEventAttr(`cta-membership"onclick="alert(1)`)).toThrow(/invalid event name/)
  })
})

describe('home mappers', () => {
  it('maps hero membership and wiki actions', () => {
    expect(homeHeroTrackEvent({ href: '#contact' })).toBe('cta-membership')
    expect(
      homeHeroTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      })
    ).toBe('cta-feishu-wiki')
    expect(homeHeroTrackEvent({ href: '#about' })).toBeUndefined()
  })

  it('maps consult, community, and main wiki service cards only', () => {
    expect(homeServiceTrackEvent({ modalTarget: '#qywxModal' })).toBe('cta-consult')
    expect(
      homeServiceTrackEvent({
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=x',
      })
    ).toBe('cta-feishu-community')
    expect(
      homeServiceTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      })
    ).toBe('cta-feishu-wiki')
    expect(
      homeServiceTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/W8dEwBOeWifsjCkX1PQcMaiBnUh',
      })
    ).toBeUndefined()
  })

  it('maps product cards and spotlight paths', () => {
    expect(
      homeProductCardTrackEvent({
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=x',
      })
    ).toBe('cta-feishu-community')
    expect(
      homeProductCardTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      })
    ).toBe('cta-feishu-wiki')
    expect(homeProductCardTrackEvent({})).toBeUndefined()
    expect(homeSpotlightTrackEvent('/qnoto/')).toBe('cta-product-qnoto')
    expect(homeSpotlightTrackEvent('/chronobee/')).toBe('cta-product-chronobee')
    expect(homeSpotlightTrackEvent('/vole/')).toBe('cta-product-vole')
    expect(homeSpotlightTrackEvent('/wukong-code/')).toBe('cta-product-wukong-code')
    expect(homeSpotlightTrackEvent('/image-inspirer/')).toBe('cta-product-image-inspirer')
    expect(homeSpotlightTrackEvent('/unknown/')).toBeUndefined()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/umami-event.test.js`

Expected: FAIL — cannot find module `./umami-event.js`

- [ ] **Step 3: Write minimal implementation**

Create `src/components/umami-event.js`:

```js
import { escapeAttr } from './html.js'

const EVENT_NAME = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

export const TRACK_EVENT = {
  membership: 'cta-membership',
  feishuWiki: 'cta-feishu-wiki',
  feishuCommunity: 'cta-feishu-community',
  consult: 'cta-consult',
  membershipTerms: 'cta-membership-terms',
  productQnoto: 'cta-product-qnoto',
  productChronobee: 'cta-product-chronobee',
  productVole: 'cta-product-vole',
  productWukongCode: 'cta-product-wukong-code',
  productImageInspirer: 'cta-product-image-inspirer',
  downloadQnoto: 'cta-download-qnoto',
  downloadChronobee: 'cta-download-chronobee',
  downloadVoleApp: 'cta-download-vole-app',
  githubVole: 'cta-github-vole',
  githubVoleApp: 'cta-github-vole-app',
  githubWukongCode: 'cta-github-wukong-code',
  githubImageInspirer: 'cta-github-image-inspirer',
  installVole: 'cta-install-vole',
  installWukongCode: 'cta-install-wukong-code',
  installImageInspirer: 'cta-install-image-inspirer',
}

export function umamiEventAttr(name) {
  if (name == null || name === '') return ''
  if (typeof name !== 'string' || !EVENT_NAME.test(name)) {
    throw new Error(`umamiEventAttr: invalid event name ${JSON.stringify(name)}`)
  }
  return ` data-umami-event="${escapeAttr(name)}"`
}

const HOME_WIKI = 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf'

export function homeHeroTrackEvent(action) {
  if (action?.href === '#contact') return TRACK_EVENT.membership
  if (typeof action?.href === 'string' && action.href.includes('feishu.cn/wiki')) {
    return TRACK_EVENT.feishuWiki
  }
  return undefined
}

export function homeServiceTrackEvent(service) {
  if (service?.modalTarget) return TRACK_EVENT.consult
  if (typeof service?.href === 'string' && service.href.includes('applink.feishu.cn')) {
    return TRACK_EVENT.feishuCommunity
  }
  if (service?.href === HOME_WIKI) return TRACK_EVENT.feishuWiki
  return undefined
}

export function homeProductCardTrackEvent(product) {
  if (typeof product?.href === 'string' && product.href.includes('applink.feishu.cn')) {
    return TRACK_EVENT.feishuCommunity
  }
  if (typeof product?.href === 'string' && product.href.includes('codecity.feishu.cn/wiki')) {
    return TRACK_EVENT.feishuWiki
  }
  return undefined
}

const SPOTLIGHT_EVENTS = {
  '/qnoto/': TRACK_EVENT.productQnoto,
  '/chronobee/': TRACK_EVENT.productChronobee,
  '/vole/': TRACK_EVENT.productVole,
  '/wukong-code/': TRACK_EVENT.productWukongCode,
  '/image-inspirer/': TRACK_EVENT.productImageInspirer,
}

export function homeSpotlightTrackEvent(path) {
  return SPOTLIGHT_EVENTS[path]
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/umami-event.test.js`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/umami-event.js src/components/umami-event.test.js
git commit -m "$(cat <<'EOF'
Add Umami CTA event catalog and attribute helper.

EOF
)"
```

---

### Task 2: Shared renderers emit `data-umami-event`

**Files:**
- Modify: `src/components/button.js`
- Modify: `src/components/service-card.js`
- Modify: `src/components/product-card.js`
- Modify: `src/components/product-spotlight.js`
- Modify: `src/components/button.test.js`
- Modify: `src/components/cards.test.js`
- Modify: `src/components/product-spotlight.test.js`

**Interfaces:**
- Consumes: `umamiEventAttr(name)` from Task 1
- Produces: `renderButton({ ..., trackEvent?: string })`, `renderServiceCard({ ..., trackEvent?: string })`, `renderProductCard({ ..., trackEvent?: string })`, `renderProductSpotlight({ ..., trackEvent?: string })` — when `trackEvent` is set, the root `<a>` includes `data-umami-event="..."`; when omitted, no attribute

- [ ] **Step 1: Write the failing tests**

Append to `src/components/button.test.js`:

```js
  it('emits data-umami-event when trackEvent is set', () => {
    const html = renderButton({
      href: '#contact',
      label: '成为会员',
      trackEvent: 'cta-membership',
    })
    expect(html).toContain('data-umami-event="cta-membership"')
  })

  it('omits data-umami-event when trackEvent is absent', () => {
    expect(renderButton({ href: '#x', label: 'Primary' })).not.toContain('data-umami-event')
  })
```

Append to the existing `turns the whole service card into a link` and `opens a modal` cases, or add:

```js
  it('tags a service card with data-umami-event', () => {
    const html = renderServiceCard({
      icon: 'comments',
      title: '1v1咨询答疑服务',
      description: '学习和落地卡住，直接问专家',
      modalTarget: '#qywxModal',
      trackEvent: 'cta-consult',
    })
    expect(html).toContain('data-umami-event="cta-consult"')
  })

  it('tags a product card with data-umami-event', () => {
    const html = renderProductCard({
      icon: 'book',
      title: '知识库',
      description: '说明',
      href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      trackEvent: 'cta-feishu-wiki',
    })
    expect(html).toContain('data-umami-event="cta-feishu-wiki"')
  })
```

Append to `src/components/product-spotlight.test.js`:

```js
  it('tags the spotlight link with data-umami-event', () => {
    const html = renderProductSpotlight({
      href: '/qnoto/',
      kicker: '新品',
      title: 'Qnoto',
      description: 'note',
      cta: '→',
      visual: 'notch-hover',
      trackEvent: 'cta-product-qnoto',
    })
    expect(html).toContain('data-umami-event="cta-product-qnoto"')
  })
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/components/button.test.js src/components/cards.test.js src/components/product-spotlight.test.js`

Expected: FAIL — `data-umami-event` not found in rendered HTML

- [ ] **Step 3: Write minimal implementation**

`src/components/button.js` — import and accept `trackEvent`:

```js
import { escapeAttr, escapeHtml } from './html.js'
import { umamiEventAttr } from './umami-event.js'

export function renderButton({
  variant = 'primary',
  href = '#',
  label,
  size,
  target,
  className = '',
  trackEvent,
}) {
  if (!Object.hasOwn(VARIANT_CLASS, variant)) {
    throw new Error(
      `renderButton: unknown variant "${variant}" (expected ${Object.keys(VARIANT_CLASS).join(', ')})`
    )
  }
  const variantClass = VARIANT_CLASS[variant]
  const sizeClass = size ? `btn-${size}` : ''
  const classes = ['btn', variantClass, sizeClass, className].filter(Boolean).join(' ')
  const safeHref = escapeAttr(href)
  const safeLabel = escapeHtml(label)
  const safeClass = escapeAttr(classes)
  const targetAttrs = target
    ? ` target="${escapeAttr(target)}" rel="noopener noreferrer"`
    : ''
  return `<a href="${safeHref}" class="${safeClass}"${targetAttrs}${umamiEventAttr(trackEvent)}>${safeLabel}</a>`
}
```

`src/components/service-card.js` — add `trackEvent` to the signature and append `${umamiEventAttr(trackEvent)}` on both `<a>` branches (modal and href). Leave the non-link `<div>` branch without the attribute.

`src/components/product-card.js` — add `trackEvent` and append `${umamiEventAttr(trackEvent)}` on the linked `<a>` only.

`src/components/product-spotlight.js` — change the opening tag to:

```js
export function renderProductSpotlight({ href, kicker, title, description, cta, visual = 'tape', trackEvent }) {
  return `<a class="chronobee-spotlight" href="${escapeAttr(href)}"${umamiEventAttr(trackEvent)}>
```

Keep the rest of the function unchanged.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/button.test.js src/components/cards.test.js src/components/product-spotlight.test.js`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/button.js src/components/button.test.js src/components/service-card.js src/components/product-card.js src/components/cards.test.js src/components/product-spotlight.js src/components/product-spotlight.test.js
git commit -m "$(cat <<'EOF'
Emit optional Umami event attributes from shared CTA renderers.

EOF
)"
```

---

### Task 3: Wire homepage conversion CTAs

**Files:**
- Modify: `src/site/build-home.js`
- Modify: `src/i18n/zh-CN/home.js` (membership step 1 `contentHtml` `<a>`)
- Modify: `src/i18n/zh-TW/home.js` (same)
- Modify: `src/i18n/en/home.js` (same)
- Modify: `src/site/build-home.test.js`

**Interfaces:**
- Consumes: `homeHeroTrackEvent`, `homeServiceTrackEvent`, `homeProductCardTrackEvent`, `homeSpotlightTrackEvent` from Task 1; `trackEvent` on renderers from Task 2
- Produces: `buildHomeHtml(locale)` includes `data-umami-event` for membership, wiki, community, consult, membership-terms, and five product spotlights; news/course wiki cards stay untagged

- [ ] **Step 1: Write the failing test**

Append to `src/site/build-home.test.js`:

```js
  it('tags homepage conversion CTAs with Umami event names', () => {
    const html = buildHomeHtml('zh-CN')
    expect(html).toContain('data-umami-event="cta-membership"')
    expect(html).toContain('data-umami-event="cta-feishu-wiki"')
    expect(html).toContain('data-umami-event="cta-feishu-community"')
    expect(html).toContain('data-umami-event="cta-consult"')
    expect(html).toContain('data-umami-event="cta-membership-terms"')
    expect(html).toContain('data-umami-event="cta-product-qnoto"')
    expect(html).toContain('data-umami-event="cta-product-chronobee"')
    expect(html).toContain('data-umami-event="cta-product-vole"')
    expect(html).toContain('data-umami-event="cta-product-wukong-code"')
    expect(html).toContain('data-umami-event="cta-product-image-inspirer"')
    expect(html).not.toContain('data-umami-event="cta-feishu-news"')
  })

  it('keeps the same event names on English home', () => {
    const html = buildHomeHtml('en')
    expect(html).toContain('data-umami-event="cta-membership"')
    expect(html).toContain('data-umami-event="cta-product-image-inspirer"')
    expect(html).toContain('data-umami-event="cta-membership-terms"')
  })
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/site/build-home.test.js`

Expected: FAIL — `data-umami-event="cta-membership"` not found

- [ ] **Step 3: Write minimal implementation**

In `src/site/build-home.js` add:

```js
import {
  homeHeroTrackEvent,
  homeProductCardTrackEvent,
  homeServiceTrackEvent,
  homeSpotlightTrackEvent,
} from '../components/umami-event.js'
```

Change hero render to:

```js
    ${renderHero({
      ...home.hero,
      actions: home.hero.actions.map((action) => ({
        ...action,
        trackEvent: homeHeroTrackEvent(action),
      })),
    })}
```

Change the service map callback to `renderServiceCard({ ...service, trackEvent: homeServiceTrackEvent(service) })`.

Change the product card map callback to `renderProductCard({ ...product, trackEvent: homeProductCardTrackEvent(product) })`.

Change the spotlight map to:

```js
                renderProductSpotlight({
                  ...spotlight,
                  href: localePath(locale, spotlight.path),
                  trackEvent: homeSpotlightTrackEvent(spotlight.path),
                })
```

In `src/i18n/zh-CN/home.js` membership step 1, change the terms anchor to:

```html
<a href="https://codecity.feishu.cn/wiki/HYjHwRBg2ibgt1kmpEOcscWYnLb" target="_blank" style="color: #0071e3; text-decoration: none;" data-umami-event="cta-membership-terms">链接</a>
```

In `src/i18n/zh-TW/home.js` the same attribute on `連結`.

In `src/i18n/en/home.js` the same attribute on `link`.

Do not retarget news (`W8dEw…`) or course (`V7MFw…`) cards.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/site/build-home.test.js src/components/umami-event.test.js`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/site/build-home.js src/site/build-home.test.js src/i18n/zh-CN/home.js src/i18n/zh-TW/home.js src/i18n/en/home.js
git commit -m "$(cat <<'EOF'
Tag homepage conversion CTAs for Umami event types.

EOF
)"
```

---

### Task 4: Product landing download, GitHub, and install CTAs

**Files:**
- Modify: `src/site/qnoto/build-landing.js` — both dmg `<a>` tags (hero ~126, close ~221)
- Modify: `src/site/chronobee/build-landing.js` — both App Store `<a>` tags (hero ~117, close ~209)
- Modify: `src/site/vole/build-landing.js` — copy-install `<button>` ~227, CLI GitHub `<a>` ~228, App download `<a>` ~248, App GitHub `<a>` ~249
- Modify: `src/site/wukong-code/build-landing.js` — install + GitHub pairs at ~160–161 and ~272–273
- Modify: `src/site/image-inspirer/build-landing.js` — GitHub `<a>` at ~134, ~207, ~242; copy-install `<button>` ~206 only (hero/close `#install` jumps stay untagged)
- Modify: `src/site/qnoto/build-landing.test.js`
- Modify: `src/site/chronobee/build-landing.test.js` (add a focused CTA assertion if no existing download test; otherwise extend the download test)
- Modify: `src/site/vole/build-landing.test.js`
- Modify: `src/site/wukong-code/build-landing.test.js`
- Modify: `src/site/image-inspirer/build-landing.test.js`

**Interfaces:**
- Consumes: `TRACK_EVENT`, `umamiEventAttr` from Task 1
- Produces: product landing HTML includes the download / GitHub / install event names listed in the catalog; in-page `#install` / `#app` / `#pro` / `#features` links have no `data-umami-event`

- [ ] **Step 1: Write the failing tests**

In `src/site/qnoto/build-landing.test.js`, extend `download buttons start a same-origin Qnoto dmg download`:

```js
    expect((html.match(/data-umami-event="cta-download-qnoto"/g) || []).length).toBe(2)
```

In `src/site/vole/build-landing.test.js` add:

```js
  it('tags install, GitHub, and App download CTAs', () => {
    const html = buildVoleLanding('zh-CN')
    expect(html).toContain('data-umami-event="cta-install-vole"')
    expect(html).toContain('data-umami-event="cta-github-vole"')
    expect(html).toContain('data-umami-event="cta-download-vole-app"')
    expect(html).toContain('data-umami-event="cta-github-vole-app"')
    expect(html).not.toMatch(/href="#install"[^>]*data-umami-event/)
    expect(html).not.toMatch(/href="#app"[^>]*data-umami-event/)
  })
```

In `src/site/wukong-code/build-landing.test.js` add:

```js
  it('tags install and GitHub CTAs', () => {
    const html = buildWukongCodeLanding('zh-CN')
    expect((html.match(/data-umami-event="cta-install-wukong-code"/g) || []).length).toBe(2)
    expect((html.match(/data-umami-event="cta-github-wukong-code"/g) || []).length).toBe(2)
  })
```

In `src/site/image-inspirer/build-landing.test.js` add:

```js
  it('tags copy-install and GitHub CTAs but not in-page install jumps', () => {
    const html = buildImageInspirerLanding('zh-CN')
    expect(html).toContain('data-umami-event="cta-install-image-inspirer"')
    expect((html.match(/data-umami-event="cta-github-image-inspirer"/g) || []).length).toBe(3)
    expect(html).not.toMatch(/href="#install"[^>]*data-umami-event/)
  })
```

In `src/site/chronobee/build-landing.test.js` add:

```js
  it('tags App Store download buttons', () => {
    const html = buildChronoBeeLanding('zh-CN')
    expect((html.match(/data-umami-event="cta-download-chronobee"/g) || []).length).toBe(2)
    expect(html).not.toMatch(/href="#pro"[^>]*data-umami-event/)
    expect(html).not.toMatch(/href="#download"[^>]*data-umami-event/)
  })
```

`buildChronoBeeLanding` is already imported in that file.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/site/qnoto/build-landing.test.js src/site/chronobee/build-landing.test.js src/site/vole/build-landing.test.js src/site/wukong-code/build-landing.test.js src/site/image-inspirer/build-landing.test.js`

Expected: FAIL — `data-umami-event` counts are 0

- [ ] **Step 3: Write minimal implementation**

In each landing builder, import:

```js
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
```

Qnoto — both dmg anchors (do not tag the `#features` / Pro outline button):

```html
<a class="btn btn-lg btn-primary" href="${escapeAttr(QNOTO_PUBLIC_DMG_HREF)}" download="${escapeAttr(QNOTO_DOWNLOAD_FILENAME)}"${umamiEventAttr(TRACK_EVENT.downloadQnoto)}>${escapeHtml(t.actions.download)}</a>
```

and the close-section button with `t.actions.downloadNow` using the same `TRACK_EVENT.downloadQnoto`.

Chrono Bee — both App Store anchors:

```html
<a class="btn btn-lg btn-primary" href="${escapeAttr(CHRONOBEE_APP_STORE_HREF)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.downloadChronobee)}>${escapeHtml(t.actions.download)}</a>
```

and the close-section `downloadNow` button with the same event. Leave `#pro` and `#download` jumps untagged.

Vole — only these four controls:

```html
<button type="button" class="btn btn-lg btn-primary" data-copy="${escapeAttr(t.installCommands)}" data-copied-label="${escapeAttr(t.actions.copied)}"${umamiEventAttr(TRACK_EVENT.installVole)}>${escapeHtml(t.actions.copyInstall)}</button>
<a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubVole)}>${escapeHtml(t.actions.openReleases)}</a>
```

```html
<a class="btn btn-lg btn-primary" href="${escapeAttr(t.links.appReleases)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.downloadVoleApp)}>${escapeHtml(t.app.download)}</a>
<a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.appGithub)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubVoleApp)}>${escapeHtml(t.app.browseSource)}</a>
```

Wukong Code — both install/GitHub pairs:

```html
<a class="btn btn-lg btn-primary" href="${escapeAttr(t.links.install)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.installWukongCode)}>${escapeHtml(t.actions.install)}</a>
<a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubWukongCode)}>${escapeHtml(t.actions.github)}</a>
```

Repeat on the close pair with `t.actions.installFull` / `t.actions.github`.

Image Inspirer — tag the copy-install button and every GitHub `<a>` that uses `t.links.github`. Do not add the attribute to `<a href="#install">`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/umami-event.test.js src/components/button.test.js src/components/cards.test.js src/components/product-spotlight.test.js src/site/build-home.test.js src/site/qnoto/build-landing.test.js src/site/chronobee/build-landing.test.js src/site/vole/build-landing.test.js src/site/wukong-code/build-landing.test.js src/site/image-inspirer/build-landing.test.js`

Expected: PASS

Then run: `npx vitest run`

Expected: PASS (full suite; no unrelated failures)

- [ ] **Step 5: Commit**

```bash
git add src/site/qnoto/build-landing.js src/site/qnoto/build-landing.test.js src/site/chronobee/build-landing.js src/site/chronobee/build-landing.test.js src/site/vole/build-landing.js src/site/vole/build-landing.test.js src/site/wukong-code/build-landing.js src/site/wukong-code/build-landing.test.js src/site/image-inspirer/build-landing.js src/site/image-inspirer/build-landing.test.js
git commit -m "$(cat <<'EOF'
Tag product download, GitHub, and install CTAs for Umami.

EOF
)"
```

---

## Self-review

1. **Spec coverage:** Homepage events from the approved list are Task 3. Product download / GitHub / install from the user’s follow-up are Task 4. Shared primitive is Tasks 1–2. Nav / social / in-page jumps explicitly excluded.
2. **Placeholder scan:** No TBD / “similar to Task N” implementation steps. Chrono Bee test import uses the same export the existing file already imports.
3. **Type consistency:** `trackEvent` optional string; `umamiEventAttr`; `TRACK_EVENT.*` names match tests in Tasks 1, 3, and 4.
