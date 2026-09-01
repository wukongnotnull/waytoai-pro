import { DEFAULT_LOCALE, LOCALES, htmlLang } from '../i18n/locales.js'
import { indexablePagePaths } from '../pages/registry.js'
import { absoluteUrl } from './urls.js'

// Derived from the page registry, which is the only place a page is declared.
// To add a URL here, register the page in src/pages/registry.js.
export const INDEXABLE_PATHS = indexablePagePaths()

export function listIndexableEntries() {
  const out = []
  for (const path of INDEXABLE_PATHS) {
    for (const locale of LOCALES) {
      out.push({ locale, path, url: absoluteUrl(locale, path) })
    }
  }
  return out
}

/**
 * No `lastmod`, deliberately.
 *
 * This used to stamp `new Date()` on all 21 URLs, so a build that touched one
 * page swore every page changed today. Search engines discount a `lastmod`
 * that does not track real edits, which makes a wrong one worth less than none.
 *
 * The obvious fix — read each page's last commit date out of git — cannot work
 * where it matters. `.github/workflows/ci-cd.yml` builds from
 * `actions/checkout@v5`, whose default `fetch-depth: 1` leaves a single grafted
 * commit; git then reports that commit as the one that introduced *every* path.
 * Measured against a `git clone --depth 1` of this repo: four unrelated files
 * (`src/pages/vole/build-landing.js`, `src/pages/qnoto/build-landing.js`,
 * `src/i18n/en/vole-landing.js`, `src/index.html`) all came back with the same
 * tip-commit timestamp. In CI the git-derived date would silently collapse back
 * into "everything changed today" — the exact bug, wearing a better disguise.
 *
 * Reviving `lastmod` therefore means first setting `fetch-depth: 0` on both
 * checkouts in the workflow. Until then, omitting the field is the honest
 * option; `lastmod` is optional in the sitemap protocol.
 */
function xhtmlLinks(path) {
  const rows = LOCALES.map(
    (locale) =>
      `    <xhtml:link rel="alternate" hreflang="${htmlLang(locale)}" href="${absoluteUrl(locale, path)}" />`
  )
  rows.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(DEFAULT_LOCALE, path)}" />`
  )
  return rows.join('\n')
}

export function toSitemapXml() {
  const body = listIndexableEntries()
    .map((e) => `  <url>\n    <loc>${e.url}</loc>\n${xhtmlLinks(e.path)}\n  </url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`
}
