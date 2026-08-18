import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderLangSwitcher } from '../../i18n/lang-switcher.js'

export function renderQnotoTopbar({ locale, page, brandHomeLabel, productLabel, langSwitcher }) {
  const homeHref = localePath(locale, '/')
  const productHref = localePath(locale, '/qnoto/')
  const pathname = localePath(locale, page)
  const shellClass = page === '/qnoto/' ? 'doc-topbar-inner qnoto-shell' : 'doc-topbar-inner'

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

export function renderQnotoFooter({ locale, labels, tagline }) {
  return `<footer class="qnoto-page-footer">
        <a class="qnoto-page-footer-home" href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
        <p class="qnoto-page-footer-meta">${escapeHtml(tagline)}</p>
      </footer>`
}
