import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'

export function renderWukongCodeTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/wukong-code/',
    shellClass: 'wc-shell ds-shell',
  })
}

export function renderWukongCodeFooter({ locale, labels }) {
  return `<footer class="wc-footer">
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
