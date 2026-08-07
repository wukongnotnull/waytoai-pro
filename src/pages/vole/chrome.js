import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderLangSwitcher } from '../../i18n/lang-switcher.js'

export function renderVoleTopbar({ locale, page, brandHomeLabel, productLabel, langSwitcher }) {
  const homeHref = localePath(locale, '/')
  const productHref = localePath(locale, '/vole/')
  const pathname = localePath(locale, page)

  return `<header class="vl-topbar">
    <div class="vl-shell vl-topbar-inner">
      <div class="vl-brand-group">
        <a class="vl-brand" href="${escapeAttr(homeHref)}">
          <img class="vl-brand-mark" src="/favicon.svg" width="28" height="28" alt="" aria-hidden="true">
          ${escapeHtml(brandHomeLabel)}
        </a>
        <a class="vl-product" href="${escapeAttr(productHref)}">${escapeHtml(productLabel)}</a>
      </div>
      ${renderLangSwitcher({ locale, pathname, labels: langSwitcher })}
    </div>
  </header>`
}

export function renderVoleFooter({
  locale,
  labels,
  tagline,
  githubUrl,
  email = '1390128154@qq.com',
}) {
  return `<footer class="vl-page-footer">
        <nav aria-label="${escapeAttr(labels.navAria)}">
          <a href="${escapeAttr(githubUrl)}" rel="noopener noreferrer" target="_blank">${escapeHtml(labels.github)}</a>
          <a href="mailto:${escapeAttr(email)}">${escapeHtml(email)}</a>
          <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
        </nav>
        <p>${escapeHtml(tagline)}</p>
      </footer>`
}
