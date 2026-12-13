import { buildMotionPromptLanding } from './motion-prompt/build-landing.js'
import { buildBlockhoopsLanding } from './blockhoops/build-landing.js'
import { buildSpiderTurretLanding } from './spider-turret/build-landing.js'
import { DEFAULT_LOCALE, LOCALES } from '../i18n/locales.js'
import { localePath } from '../i18n/paths.js'
import { SITE_ORIGIN } from '../seo/site.js'
import { buildChronoBeeLanding } from './chronobee/build-landing.js'
import { buildChronoBeePrivacy } from './chronobee/build-privacy.js'
import { buildChronoBeeSupport } from './chronobee/build-support.js'
import { buildVoleLanding } from './vole/build-landing.js'
import { buildWukongCodeLanding } from './wukong-code/build-landing.js'
import { buildImageInspirerLanding } from './image-inspirer/build-landing.js'
import { buildNiukxLanding } from './niukx/build-landing.js'
import { buildPanguDistillLanding } from './pangu-distill/build-landing.js'
import { buildQnotoLanding } from './qnoto/build-landing.js'

import { buildWukongGitGraphLanding } from './wukong-git-graph/build-landing.js'
import { buildWukongAnimationLanding } from './wukong-animation/build-landing.js'

export function redirectStubHtml(to) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="robots" content="noindex, nofollow"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${SITE_ORIGIN}${to}"><title>Redirecting</title></head><body><p><a href="${to}">Continue</a></p></body></html>`
}

/**
 * Every page this site ships, declared exactly once.
 *
 * Consumers derive from this list instead of keeping their own copy:
 * Astro static routes (`src/site/routes.js`), `src/seo/sitemap.js`
 * (`INDEXABLE_PATHS`) and `scripts/assert-i18n-dist.mjs` (expected dist files).
 *
 * Fields:
 * - `id`         unique, stable key
 * - `path`       locale-agnostic path template; `localePath` prefixes it per locale
 * - `emit`       how the page is produced:
 *                `html-input` → Astro route (home)
 *                `builder`    → product/doc body from `build(locale)` / `PRODUCT`
 *                `redirect`   → meta-refresh stub to `redirectTo`
 * - `indexable`  REQUIRED explicit boolean. `true` puts every locale variant in
 *                sitemap.xml; `false` is a deliberate opt-out that
 *                `registry.test.js` makes you acknowledge.
 * - `localized`  omit (or `true`) for one page per locale; `false` for root-only pages
 */
export const PAGES = [
  { id: 'motion-prompt-landing', path: '/motion-prompt/', emit: 'builder', build: buildMotionPromptLanding, indexable: true },
  { id: 'blockhoops-landing', path: '/block-hoops/', emit: 'builder', build: buildBlockhoopsLanding, indexable: true },
  { id: 'spider-turret-landing', path: '/spider-turret/', emit: 'builder', build: buildSpiderTurretLanding, indexable: true },
  { id: 'wukong-git-graph-landing', path: '/wukong-git-graph/', emit: 'builder', build: buildWukongGitGraphLanding, indexable: true },
  { id: 'wukong-animation-landing', path: '/wukong-animation/', emit: 'builder', build: buildWukongAnimationLanding, indexable: true },
  { id: 'home', path: '/', emit: 'html-input', indexable: true },
  {
    id: 'chronobee-landing',
    path: '/chronobee/',
    emit: 'builder',
    build: buildChronoBeeLanding,
    indexable: true,
  },
  {
    id: 'chronobee-privacy',
    path: '/chronobee/privacy/',
    emit: 'builder',
    build: buildChronoBeePrivacy,
    indexable: true,
  },
  {
    id: 'chronobee-support',
    path: '/chronobee/support/',
    emit: 'builder',
    build: buildChronoBeeSupport,
    indexable: true,
  },
  {
    id: 'vole-landing',
    path: '/vole/',
    emit: 'builder',
    build: buildVoleLanding,
    indexable: true,
  },
  {
    id: 'wukong-code-landing',
    path: '/wukong-code/',
    emit: 'builder',
    build: buildWukongCodeLanding,
    indexable: true,
  },
  {
    id: 'qnoto-landing',
    path: '/qnoto/',
    emit: 'builder',
    build: buildQnotoLanding,
    indexable: true,
  },
  {
    id: 'image-inspirer-landing',
    path: '/image-inspirer/',
    emit: 'builder',
    build: buildImageInspirerLanding,
    indexable: true,
  },
  {
    id: 'niukx-landing',
    path: '/niukx/',
    emit: 'builder',
    build: buildNiukxLanding,
    indexable: true,
  },
  {
    id: 'pangu-distill-landing',
    path: '/pangu-distill/',
    emit: 'builder',
    build: buildPanguDistillLanding,
    indexable: true,
  },
  // Legacy URL kept alive for inbound links; a redirect stub must never be indexed.
  {
    id: 'vole-macos-redirect',
    path: '/vole-macos/',
    emit: 'redirect',
    redirectTo: '/vole/',
    indexable: false,
  },
]

export function pageLocales(page) {
  return page.localized === false ? [DEFAULT_LOCALE] : LOCALES
}

/** Path of the file a page occupies inside the output directory. */
export function distFileForPath(path) {
  const rel = path.replace(/^\//, '').replace(/\/+$/, '')
  if (!rel) return 'index.html'
  return rel.endsWith('.html') ? rel : `${rel}/index.html`
}

/** One entry per (page, locale) pair, in registry order. */
export function listPageInstances({ emit } = {}) {
  const wanted = emit == null ? null : [].concat(emit)
  const out = []
  for (const page of PAGES) {
    if (wanted && !wanted.includes(page.emit)) continue
    for (const locale of pageLocales(page)) {
      const path = localePath(locale, page.path)
      out.push({ page, locale, path, distFile: distFileForPath(path) })
    }
  }
  return out
}

/** Page instances Astro `[...slug]` writes (builders and redirect stubs). */
export function listEmittedPageInstances() {
  return listPageInstances({ emit: ['builder', 'redirect'] })
}

export function indexablePagePaths() {
  return PAGES.filter((page) => page.indexable).map((page) => page.path)
}

export function renderPage(page, locale) {
  if (page.emit === 'builder') return page.build(locale)
  if (page.emit === 'redirect') return redirectStubHtml(redirectTargetFor(page, locale))
  return null
}

export function redirectTargetFor(page, locale) {
  return page.emit === 'redirect' ? localePath(locale, page.redirectTo) : null
}
