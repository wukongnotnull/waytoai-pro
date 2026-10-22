import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'

export function renderWukongGitGraphTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/wukong-git-graph/',
    shellClass: 'gg-shell ds-shell',
  })
}

export function renderWukongGitGraphFooter({ locale, labels }) {
  return `<footer class="gg-footer">
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
