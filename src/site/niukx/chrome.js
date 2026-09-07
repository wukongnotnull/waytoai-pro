import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'

export function renderNiukxTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/niukx/',
    shellClass: 'nx-shell ds-shell',
  })
}

export function renderNiukxFooter({ locale, labels }) {
  return `<footer class="nx-footer">
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
