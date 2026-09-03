import { escapeAttr, escapeHtml } from '../components/html.js'
import { localePath } from '../i18n/paths.js'
import { renderLangSwitcher } from '../i18n/lang-switcher.js'

/**
 * The sticky topbar every product page carries.
 *
 * Chrono Bee, Vole, wukong-code, Qnoto and Image Inspirer each used to keep a private
 * ~23-line copy of this that differed in exactly three things, which is how
 * the four drifted apart. Those three things are now the arguments:
 *
 * - `productPath`  where the product link points
 * - `shellClass`   the product's content-width class, so the topbar lines up
 *                  with the sections below it. Only applied on the product's
 *                  own landing page; sub-pages (privacy / support) keep the
 *                  narrower default `.doc-topbar-inner` width.
 * - `page`         which page is rendering, for the language switcher's
 *                  same-page links. Defaults to the landing page.
 */
export function renderProductTopbar({
  locale,
  productPath,
  shellClass,
  page = productPath,
  brandHomeLabel,
  productLabel,
  langSwitcher,
}) {
  const homeHref = localePath(locale, '/')
  const productHref = localePath(locale, productPath)
  const pathname = localePath(locale, page)
  const innerClass =
    page === productPath ? `doc-topbar-inner ${shellClass}` : 'doc-topbar-inner'

  return `<header class="doc-topbar">
    <div class="${innerClass}">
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
