import { escapeAttr, escapeHtml } from '../../components/html.js'
import { getChronoBeeMessages } from '../../i18n/get-chronobee-messages.js'
import { DEFAULT_LOCALE, htmlLang } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildWebPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderChronoBeeTopbar, renderDocFooter } from './chrome.js'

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
  ${seo}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&family=Noto+Serif+SC:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link href="/css/chronobee-doc.css" rel="stylesheet">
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
