import { escapeAttr, escapeHtml } from '../components/html.js'
import { localePath } from '../i18n/paths.js'

export function sitePrivacyHref(locale) {
  return localePath(locale, '/privacy/')
}

export function renderSitePrivacyLink(locale, label) {
  if (!label) return ''
  return `<a href="${escapeAttr(sitePrivacyHref(locale))}">${escapeHtml(label)}</a>`
}
