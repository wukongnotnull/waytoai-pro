import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderLangSwitcher } from '../../i18n/lang-switcher.js'

export function renderVoleTopbar({ locale, page, brandHomeLabel, productLabel, langSwitcher }) {
  const homeHref = localePath(locale, '/')
  const productHref = localePath(locale, '/vole/')
  const pathname = localePath(locale, page)
  const shellClass = page === '/vole/' ? 'doc-topbar-inner vl-shell' : 'doc-topbar-inner'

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
