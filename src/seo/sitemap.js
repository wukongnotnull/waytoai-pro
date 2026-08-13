import { LOCALES } from '../i18n/locales.js'
import { absoluteUrl } from './urls.js'

export const INDEXABLE_PATHS = [
  '/',
  '/chronobee/',
  '/chronobee/privacy/',
  '/chronobee/support/',
  '/vole/',
  '/vole-macos/',
  '/wukong-code/',
]

export function listIndexableEntries() {
  const out = []
  for (const path of INDEXABLE_PATHS) {
    for (const locale of LOCALES) {
      out.push({ locale, path, url: absoluteUrl(locale, path) })
    }
  }
  return out
}

export function toSitemapXml({ buildDate = new Date() } = {}) {
  const day = buildDate.toISOString().slice(0, 10)
  const body = listIndexableEntries()
    .map(
      (e) =>
        `  <url>\n    <loc>${e.url}</loc>\n    <lastmod>${day}</lastmod>\n  </url>`
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}
