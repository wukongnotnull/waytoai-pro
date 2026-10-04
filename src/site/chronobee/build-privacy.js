import { escapeHtml } from '../../components/html.js'
import { getChronoBeeMessages } from '../../i18n/get-chronobee-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildDocPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'
import { renderChronoBeeTopbar, renderDocFooter } from './chrome.js'
import { ogImageUrl } from '../../seo/og-image.js'

/** articleHtml comes from locale catalogs (trusted); structural parity is asserted in tests. */
export function chronobeePrivacySeo(locale = DEFAULT_LOCALE) {
  const { chronobeePrivacy: t } = getChronoBeeMessages(locale)
  const path = '/chronobee/privacy/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('chronobee'),
    jsonLd: buildDocPageLd({
      locale,
      path,
      title: t.meta.title,
      description: t.meta.description,
      brandHomeLabel: t.brandHomeLabel,
      productLabel: t.productLabel,
      productPath: '/chronobee/',
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}

export function renderChronoBeePrivacyBody(locale = DEFAULT_LOCALE) {
  const { chronobeePrivacy: t, common } = getChronoBeeMessages(locale)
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

  return {
    bodyClass: 'ds-product cb-page theme-light',
    html: `${topbar}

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
  </main>`,
  }
}

export function buildChronoBeePrivacy(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderChronoBeePrivacyBody(locale)
  return renderDocument({
    locale,
    seo: chronobeePrivacySeo(locale),
    cssNames: ['ds-core'],
    bodyClass,
    body: html,
  })
}
