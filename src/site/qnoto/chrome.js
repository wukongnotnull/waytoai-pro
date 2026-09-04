import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'
import { renderSitePrivacyLink } from '../site-privacy-link.js'

/**
 * `cb-shell` is not a copy-paste slip: Qnoto has no shell of its own. Its
 * markup uses `.cb-shell` for every content section, it loads
 * product-chrome.css (which is the only place `.cb-shell` and
 * `.doc-topbar-inner.cb-shell` are defined), and qnoto-landing.css only
 * restyles `.cb-*` descendants under `.qnoto-landing`. Giving the topbar a
 * `qn-shell` class would leave it with no width rule and misalign it from the
 * sections below.
 */
export function renderQnotoTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/qnoto/',
    shellClass: 'cb-shell ds-shell',
  })
}

export function renderQnotoFooter({ locale, labels, tagline, sitePrivacyLabel }) {
  return `<footer class="cb-page-footer">
        <nav aria-label="${escapeAttr(labels.navAria)}">
          <a href="#faq">${escapeHtml(labels.support)}</a>
          <a href="#privacy">${escapeHtml(labels.privacy)}</a>
          ${renderSitePrivacyLink(locale, sitePrivacyLabel)}
          <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
        </nav>
        <p>${escapeHtml(tagline)}</p>
      </footer>`
}
