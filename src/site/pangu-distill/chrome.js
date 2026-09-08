import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'

export function renderPanguDistillTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/pangu-distill/',
    shellClass: 'pd-shell ds-shell',
  })
}

export function renderPanguDistillFooter({ locale, labels }) {
  return `<footer class="pd-footer">
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
