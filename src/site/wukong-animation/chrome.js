import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'

export function renderWukongAnimationTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/wukong-animation/',
    shellClass: 'wa-shell ds-shell',
  })
}

export function renderWukongAnimationFooter({ locale, labels }) {
  return `<footer class="wa-footer">
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
