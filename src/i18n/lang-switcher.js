import { escapeAttr, escapeHtml } from '../components/html.js'
import { switchLocalePath } from './paths.js'

export function renderLangSwitcher({ locale, pathname, labels }) {
  const items = labels.options
    .map((opt) => {
      const href = switchLocalePath(pathname, opt.locale)
      // "page" is the token for a link pointing at the page you are on;
      // "true" is only meaningful when no more specific token applies.
      const current = opt.locale === locale ? ' aria-current="page"' : ''
      return `<a class="lang-switcher-link" href="${escapeAttr(href)}"${current}>${escapeHtml(opt.label)}</a>`
    })
    .join('<span class="lang-switcher-sep" aria-hidden="true">|</span>')

  return `<div class="lang-switcher" role="navigation" aria-label="${escapeAttr(labels.ariaLabel)}">${items}</div>`
}
