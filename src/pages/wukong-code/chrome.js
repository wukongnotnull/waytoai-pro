import { escapeAttr, escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
import { renderLangSwitcher } from '../../i18n/lang-switcher.js'

export function renderWukongCodeTopbar({
  locale,
  brandHomeLabel,
  productLabel,
  langSwitcher,
}) {
  const pathname = localePath(locale, '/wukong-code/')

  return `<header class="doc-topbar">
    <div class="doc-topbar-inner wc-shell">
      <div class="doc-brand-group">
        <a class="doc-brand" href="${escapeAttr(localePath(locale, '/'))}">
          <img class="doc-brand-mark" src="/favicon.svg" width="28" height="28" alt="" aria-hidden="true">
          ${escapeHtml(brandHomeLabel)}
        </a>
        <a class="doc-product" href="${escapeAttr(pathname)}">${escapeHtml(productLabel)}</a>
      </div>
      ${renderLangSwitcher({ locale, pathname, labels: langSwitcher })}
    </div>
  </header>`
}

export function renderWukongCodeFooter({ locale, labels }) {
  return `<footer class="wc-footer">
    <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(labels.backHome)}</a>
    <p>${escapeHtml(labels.tagline)}</p>
  </footer>`
}
