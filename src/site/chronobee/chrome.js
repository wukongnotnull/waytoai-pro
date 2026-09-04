import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderProductTopbar } from '../product-topbar.js'
import { renderSitePrivacyLink } from '../site-privacy-link.js'

export function renderChronoBeeTopbar(options) {
  return renderProductTopbar({
    ...options,
    productPath: '/chronobee/',
    shellClass: 'cb-shell ds-shell',
  })
}

export function renderChronoBeeFooter({ locale, labels, tagline, sitePrivacyLabel }) {
  const links = [
    { path: '/chronobee/support/', label: labels.support },
    { path: '/chronobee/privacy/', label: labels.privacy },
  ]

  const nav = links
    .map(
      (link) =>
        `<a href="${escapeAttr(localePath(locale, link.path))}">${escapeHtml(link.label)}</a>`
    )
    .join('\n          ')

  return `<footer class="cb-page-footer">
        <nav aria-label="${escapeAttr(labels.navAria)}">
          ${nav}
          ${renderSitePrivacyLink(locale, sitePrivacyLabel)}
          <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
        </nav>
        <p>${escapeHtml(tagline)}</p>
      </footer>`
}

export function renderDocFooter({
  locale,
  labels,
  tagline,
  sitePrivacyLabel,
  email = '1390128154@qq.com',
}) {
  const links = [
    { path: '/chronobee/support/', label: labels.support },
    { path: '/chronobee/privacy/', label: labels.privacy },
  ]
  const nav = links
    .map(
      (link) =>
        `<a href="${escapeAttr(localePath(locale, link.path))}">${escapeHtml(link.label)}</a>`
    )
    .join('\n        ')

  return `<footer class="doc-footer">
      <nav aria-label="${escapeAttr(labels.navAria)}">
        ${nav}
        ${renderSitePrivacyLink(locale, sitePrivacyLabel)}
        <a href="mailto:${escapeAttr(email)}">${escapeHtml(email)}</a>
        <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
      </nav>
      <p>${escapeHtml(tagline)}</p>
    </footer>`
}
