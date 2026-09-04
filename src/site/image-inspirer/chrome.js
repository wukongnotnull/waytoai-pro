import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'
import { renderSitePrivacyLink } from '../site-privacy-link.js'

export function renderImageInspirerTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/image-inspirer/',
    shellClass: 'ii-shell ds-shell',
  })
}

export function renderImageInspirerFooter({ locale, labels, sitePrivacyLabel }) {
  return `<footer class="ii-footer">
    ${renderSitePrivacyLink(locale, sitePrivacyLabel)}
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
