import { escapeAttr, escapeHtml } from '../components/html.js'
import { switchLocalePath } from './paths.js'

export function renderLangSwitcher({ locale, pathname, labels }) {
  const items = labels.options
    .map((opt) => {
      const href = switchLocalePath(pathname, opt.locale)
      const current = opt.locale === locale ? ' aria-current="true"' : ''
      return `<a class="lang-switcher-link" href="${escapeAttr(href)}"${current}>${escapeHtml(opt.label)}</a>`
    })
    .join('<span class="lang-switcher-sep" aria-hidden="true">|</span>')

  return `<div class="lang-switcher" role="navigation" aria-label="${escapeAttr(labels.ariaLabel)}">${items}</div>`
}
