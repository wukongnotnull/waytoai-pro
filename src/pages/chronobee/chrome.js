import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderLangSwitcher } from '../../i18n/lang-switcher.js'

export function renderChronoBeeTopbar({ locale, page, brandHomeLabel, productLabel, langSwitcher }) {
  const homeHref = localePath(locale, '/')
  const productHref = localePath(locale, '/chronobee/')
  const pathname = localePath(locale, page)
  const shellClass = page === '/chronobee/' ? 'doc-topbar-inner cb-shell' : 'doc-topbar-inner'

  return `<header class="doc-topbar">
    <div class="${shellClass}">
      <div class="doc-brand-group">
        <a class="doc-brand" href="${escapeAttr(homeHref)}">
          <img class="doc-brand-mark" src="/favicon.svg" width="28" height="28" alt="" aria-hidden="true">
          ${escapeHtml(brandHomeLabel)}
        </a>
        <a class="doc-product" href="${escapeAttr(productHref)}">${escapeHtml(productLabel)}</a>
      </div>
      ${renderLangSwitcher({ locale, pathname, labels: langSwitcher })}
    </div>
  </header>`
}

export function renderChronoBeeFooter({ locale, labels, tagline, email = '1390128154@qq.com' }) {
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
          <a href="mailto:${escapeAttr(email)}">${escapeHtml(email)}</a>
          <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
        </nav>
        <p>${escapeHtml(tagline)}</p>
      </footer>`
}

export function renderDocFooter({ locale, labels, tagline, email = '1390128154@qq.com' }) {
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
        <a href="mailto:${escapeAttr(email)}">${escapeHtml(email)}</a>
        <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
      </nav>
      <p>${escapeHtml(tagline)}</p>
    </footer>`
}
