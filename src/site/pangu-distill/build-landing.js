import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getPanguDistillMessages } from '../../i18n/get-pangu-distill-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildProductPageLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'
import { renderPanguDistillFooter, renderPanguDistillTopbar } from './chrome.js'

function renderCards(items, extraClass = '') {
  return items
    .map(
      (item, index) => `<li class="col-12 col-md-4${extraClass}">
            <article class="card-base pd-card">
              <span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.body)}</p>
            </article>
          </li>`
    )
    .join('\n          ')
}

function renderFaq(items) {
  return items
    .map(
      (item) => `<details>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
    )
    .join('\n        ')
}

function renderPhrases(phrases) {
  return phrases
    .map((phrase) => `<li><code>${escapeHtml(phrase)}</code></li>`)
    .join('\n            ')
}

function githubLink(href, className, label, eventName) {
  return `<a class="${className}" href="${escapeAttr(href)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(eventName)}>${escapeHtml(label)}</a>`
}

export function panguDistillSeo(locale = DEFAULT_LOCALE) {
  const { panguDistillLanding: t } = getPanguDistillMessages(locale)
  const path = '/pangu-distill/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('pangu-distill'),
    jsonLd: buildProductPageLd({
      locale,
      path,
      name: 'Pangu Distill',
      description: t.meta.description,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cross-platform',
      brandHomeLabel: t.brandHomeLabel,
      productLabel: t.productLabel,
      faqItems: t.faq.items,
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}

export function renderPanguDistillBody(locale = DEFAULT_LOCALE) {
  const { panguDistillLanding: t, common } = getPanguDistillMessages(locale)
  const topbar = renderPanguDistillTopbar({
    locale,
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })
  const footer = renderPanguDistillFooter({
    locale,
    labels: t.footer,
  })

  return {
    bodyClass: 'ds-product pd-landing theme-light',
    html: `${topbar}
  <main>
    <section class="pd-hero" id="top" aria-labelledby="pd-brand">
      <div class="pd-shell ds-shell">
        <div class="pd-hero-copy">
          <p class="pd-hero-brand" id="pd-brand">${escapeHtml(t.hero.eyebrow)}</p>
          <h1>${escapeHtml(t.hero.title)}</h1>
          <p class="pd-hero-lead">${escapeHtml(t.hero.lead)}</p>
          <p class="pd-hero-detail">${escapeHtml(t.hero.detail)}</p>
          <div class="pd-actions">
            ${githubLink(t.links.install, 'btn btn-lg btn-primary', t.actions.install, TRACK_EVENT.installPanguDistill)}
            ${githubLink(t.links.github, 'btn btn-lg btn-outline-light', t.actions.github, TRACK_EVENT.githubPanguDistill)}
          </div>
          <p class="pd-hero-trust">${escapeHtml(t.hero.trust)}</p>
        </div>
      </div>
    </section>

    <section class="pd-section pd-pain" id="pain" aria-labelledby="pd-pain-title">
      <div class="pd-shell ds-shell">
        <p class="pd-kicker ds-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="pd-pain-title">${escapeHtml(t.pain.title)}</h2>
        <p class="pd-lede ds-lede">${escapeHtml(t.pain.lede)}</p>
        <ol class="row g-4 list-unstyled pd-card-grid">
          ${renderCards(t.pain.items)}
        </ol>
        <p class="pd-lede ds-lede">${escapeHtml(t.pain.close)}</p>
      </div>
    </section>

    <section class="pd-section pd-demo" id="demo" aria-labelledby="pd-demo-title">
      <div class="pd-shell ds-shell">
        <p class="pd-kicker ds-kicker">${escapeHtml(t.demo.kicker)}</p>
        <h2 id="pd-demo-title">${escapeHtml(t.demo.title)}</h2>
        <p class="pd-lede ds-lede">${escapeHtml(t.demo.lede)}</p>
        <pre class="pd-transcript"><code>${escapeHtml(t.demo.transcript)}</code></pre>
        <p class="pd-lede ds-lede">${escapeHtml(t.demo.after)}</p>
      </div>
    </section>

    <section class="pd-section pd-capabilities" id="capabilities" aria-labelledby="pd-capabilities-title">
      <div class="pd-shell ds-shell">
        <p class="pd-kicker ds-kicker">${escapeHtml(t.capabilities.kicker)}</p>
        <h2 id="pd-capabilities-title">${escapeHtml(t.capabilities.title)}</h2>
        <p class="pd-lede ds-lede">${escapeHtml(t.capabilities.lede)}</p>
        <ol class="row g-4 list-unstyled pd-card-grid">
          ${renderCards(t.capabilities.items, ' col-lg-4')}
        </ol>
        <p class="pd-lede ds-lede">${escapeHtml(t.capabilities.close)}</p>
      </div>
    </section>

    <section class="pd-section pd-install" id="install" aria-labelledby="pd-install-title">
      <div class="pd-shell ds-shell">
        <p class="pd-kicker ds-kicker">${escapeHtml(t.install.kicker)}</p>
        <h2 id="pd-install-title">${escapeHtml(t.install.title)}</h2>
        <p class="pd-lede ds-lede">${escapeHtml(t.install.lede)}</p>
        <ol class="pd-phrases">
            ${renderPhrases(t.install.phrases)}
        </ol>
        <p class="pd-lede ds-lede">${escapeHtml(t.install.note)}</p>
        <div class="pd-actions">
          ${githubLink(t.links.install, 'btn btn-lg btn-primary', t.actions.installRepo, TRACK_EVENT.installPanguDistill)}
          ${githubLink(t.links.github, 'btn btn-lg btn-outline-light', t.actions.openRepo, TRACK_EVENT.githubPanguDistill)}
        </div>
      </div>
    </section>

    <section class="pd-section pd-trust" id="trust" aria-labelledby="pd-trust-title">
      <div class="pd-shell ds-shell">
        <p class="pd-kicker ds-kicker">${escapeHtml(t.trust.kicker)}</p>
        <h2 id="pd-trust-title">${escapeHtml(t.trust.title)}</h2>
        <p class="pd-lede ds-lede">${escapeHtml(t.trust.lede)}</p>
        <ol class="row g-4 list-unstyled pd-card-grid">
          ${renderCards(t.trust.items)}
        </ol>
        <p class="pd-lede ds-lede">${escapeHtml(t.trust.close)}</p>
      </div>
    </section>

    <section class="pd-section pd-faq" id="faq" aria-labelledby="pd-faq-title">
      <div class="pd-shell ds-shell">
        <p class="pd-kicker ds-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="pd-faq-title">${escapeHtml(t.faq.title)}</h2>
        <div class="ds-faq">
          ${renderFaq(t.faq.items)}
        </div>
      </div>
    </section>

    <section class="pd-close theme-dark" id="cta" aria-labelledby="pd-close-title">
      <div class="pd-shell ds-shell">
        <p class="pd-kicker ds-kicker">${escapeHtml(t.close.kicker)}</p>
        <h2 id="pd-close-title">${escapeHtml(t.close.title)}</h2>
        <p class="pd-lede ds-lede">${escapeHtml(t.close.lead)}</p>
        <div class="pd-actions">
          ${githubLink(t.links.install, 'btn btn-lg btn-primary', t.actions.installFull, TRACK_EVENT.installPanguDistill)}
          ${githubLink(t.links.github, 'btn btn-lg btn-outline-light', t.actions.github, TRACK_EVENT.githubPanguDistill)}
        </div>
      </div>
    </section>
    <div class="pd-shell ds-shell">${footer}</div>
  </main>`,
  }
}

export function buildPanguDistillLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderPanguDistillBody(locale)
  return renderDocument({
    locale,
    seo: panguDistillSeo(locale),
    cssNames: ['ds-core', 'pangu-distill-landing'],
    bodyClass,
    body: html,
  })
}
