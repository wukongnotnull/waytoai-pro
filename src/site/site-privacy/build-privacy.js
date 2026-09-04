import { escapeAttr, escapeHtml } from '../../components/html.js'
import { getSitePrivacyMessages } from '../../i18n/get-site-privacy-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { localePath } from '../../i18n/paths.js'
import { renderLangSwitcher } from '../../i18n/lang-switcher.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildWebPageLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'

export function sitePrivacySeo(locale = DEFAULT_LOCALE) {
  const { sitePrivacy: t } = getSitePrivacyMessages(locale)
  const path = '/privacy/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('home'),
    jsonLd: buildWebPageLd({
      locale,
      path,
      title: t.meta.title,
      description: t.meta.description,
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}

function renderSitePrivacyChrome({ locale, t, common }) {
  const path = '/privacy/'
  const homeHref = localePath(locale, '/')
  return `<header class="doc-header-bar">
    <p class="doc-brand"><a href="${escapeAttr(homeHref)}">${escapeHtml(t.brandHomeLabel)}</a></p>
    ${renderLangSwitcher({
      locale,
      pathname: localePath(locale, path),
      labels: common.langSwitcher,
    })}
  </header>`
}

function renderSitePrivacyFooter({ locale, t }) {
  return `<footer class="doc-footer">
      <nav aria-label="${escapeAttr(t.footer.navAria)}">
        <a href="mailto:1390128154@qq.com">1390128154@qq.com</a>
        <a href="${escapeAttr(localePath(locale, '/'))}">${escapeHtml(t.footer.backHome)}</a>
      </nav>
      <p>${escapeHtml(t.footerTag)}</p>
    </footer>`
}

export function renderSitePrivacyBody(locale = DEFAULT_LOCALE) {
  const { sitePrivacy: t, common } = getSitePrivacyMessages(locale)
  return {
    bodyClass: 'cb-page theme-light',
    html: `${renderSitePrivacyChrome({ locale, t, common })}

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

    ${renderSitePrivacyFooter({ locale, t })}
  </main>`,
  }
}

export function buildSitePrivacy(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderSitePrivacyBody(locale)
  return renderDocument({
    locale,
    seo: sitePrivacySeo(locale),
    cssNames: ['product-base'],
    bodyClass,
    body: html,
  })
}
