import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'

export function renderVoleTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/vole/',
    shellClass: 'vl-shell ds-shell',
  })
}

export function renderVoleFooter({
  locale,
  labels,
  tagline,
}) {
  return `<footer class="vl-page-footer">
        <a class="vl-page-footer-home" href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
        <p class="vl-page-footer-meta">${escapeHtml(tagline)}</p>
      </footer>`
}
