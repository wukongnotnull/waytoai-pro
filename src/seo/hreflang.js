import { LOCALES, htmlLang, DEFAULT_LOCALE } from '../i18n/locales.js'
import { escapeAttr } from '../components/html.js'
import { absoluteUrl } from './urls.js'

export function renderHreflangLinks(logicalPath = '/') {
  const links = LOCALES.map((locale) => {
    const href = absoluteUrl(locale, logicalPath)
    return `<link rel="alternate" hreflang="${escapeAttr(htmlLang(locale))}" href="${escapeAttr(href)}">`
  })
  const xDefault = absoluteUrl(DEFAULT_LOCALE, logicalPath)
  links.push(`<link rel="alternate" hreflang="x-default" href="${escapeAttr(xDefault)}">`)
  return links.join('\n    ')
}
