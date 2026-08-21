import { escapeAttr, escapeHtml } from '../../components/html.js'
import { fontLinksHtml } from '../../i18n/fonts.js'
import { getChronoBeeMessages } from '../../i18n/get-chronobee-messages.js'
import { DEFAULT_LOCALE, htmlLang } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildWebPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderChronoBeeTopbar, renderDocFooter } from './chrome.js'
import { productCssLinks } from '../../styles/product-css.js'
import { ogImageUrl } from '../../seo/og-image.js'

/** articleHtml comes from locale catalogs (trusted); structural parity is asserted in tests. */
export function buildChronoBeePrivacy(locale = DEFAULT_LOCALE) {
  const { chronobeePrivacy: t, common } = getChronoBeeMessages(locale)
  const lang = htmlLang(locale)
  const path = '/chronobee/privacy/'
  const topbar = renderChronoBeeTopbar({
    locale,
    page: path,
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })
  const footer = renderDocFooter({
    locale,
    labels: t.footer,
    tagline: t.footerTag,
  })
  const seo = renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('chronobee'),
    jsonLd: buildWebPageLd({
      locale,
      path,
      title: t.meta.title,
      description: t.meta.description,
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })

  return `<!DOCTYPE html>
<html lang="${escapeAttr(lang)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.svg">
  ${seo}
  ${fontLinksHtml(locale)}
  ${productCssLinks(['product-base'])}
</head>
<body class="cb-page">
  ${topbar}

  <main class="doc-shell">
    <header class="doc-header">
      <p class="doc-eyebrow">${escapeHtml(t.eyebrow)}</p>
      <h1>${escapeHtml(t.h1)}</h1>
      <ul class="doc-meta">
        <li><strong>${escapeHtml(t.effectiveLabel)}</strong> ${escapeHtml(t.effectiveDate)}</li>
        <li><strong>${escapeHtml(t.updatedLabel)}</strong> ${escapeHtml(t.updatedDate)}</li>
      </ul>
      <p class="doc-lead">${t.leadHtml}</p>
      <p class="doc-lead">${t.operatorHtml}</p>
    </header>

    <article class="doc-content">
      ${t.articleHtml}
    </article>

    ${footer}
  </main>
</body>
</html>
`
}
