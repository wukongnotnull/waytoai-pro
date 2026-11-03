import { renderLoadingPlaceholder } from '../loading-state.js'
import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiHitSpan } from '../../components/umami-event.js'
import { getQnotoMessages } from '../../i18n/get-qnoto-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildProductPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { QNOTO_DOWNLOAD_FILENAME, QNOTO_PUBLIC_DMG_HREF } from '../../qnoto/latest-dmg.js'
import { renderDocument } from '../document.js'
import { renderQnotoFooter, renderQnotoTopbar } from './chrome.js'
import { renderQnotoHeroDemoScript, QN_DEMO_TOOLS, QN_DEMO_TRIGGER } from './hero-demo.js'
import { ogImageUrl } from '../../seo/og-image.js'

function padTo(items, count, fill) {
  const extra = Math.max(0, count - items.length)
  return extra === 0 ? items : [...items, ...Array.from({ length: extra }, () => fill)]
}

export function qnotoSeo(locale = DEFAULT_LOCALE) {
  const { qnotoLanding: t } = getQnotoMessages(locale)
  const path = '/qnoto/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('qnoto'),
    jsonLd: buildProductPageLd({
      locale,
      path,
      description: t.meta.description,
      name: 'Qnoto',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS',
      brandHomeLabel: t.brandHomeLabel,
      productLabel: t.productLabel,
      faqItems: t.faq.items,
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}

export function renderQnotoBody(locale = DEFAULT_LOCALE) {
  const { qnotoLanding: t, common } = getQnotoMessages(locale)
  const slot = t.placeholder

  const features = padTo(t.features.items, 6, {
    time: slot.time,
    title: slot.title,
    body: slot.body,
  })
    .map(
      (item) => `<li class="col-12 col-md-4">
            <time>${escapeHtml(item.time)}</time>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const howtoSteps = padTo(t.howto.steps, 4, { strong: slot.title, text: slot.body })
    .map(
      (step, i) => `<li class="col-12 col-md-6 col-lg-3">
            <span class="cb-card-idx ds-card-idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${escapeHtml(step.strong)}</h3>
            <p>${escapeHtml(step.text)}</p>
          </li>`
    )
    .join('\n          ')

  const privacyCards = padTo(t.privacy.bullets, 4, slot.body)
    .map((b) => `<li class="col-12 col-md-6 col-lg-3"><p>${escapeHtml(b)}</p></li>`)
    .join('\n          ')

  const faqItems = t.faq.items
    .map(
      (item) => `<details>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
    )
    .join('\n        ')

  const osMenu = t.heroDemo.osMenu
    .map((item) => `<span>${escapeHtml(item)}</span>`)
    .join('')

  const demoSeed = JSON.stringify(
    t.heroDemo.notes.map((note) => ({ body: note.body }))
  ).replace(/</g, '\\u003c')

  const demoTools = QN_DEMO_TOOLS.map(([style, label]) => {
    const inner = label.startsWith('<svg') ? label : escapeHtml(label)
    return `<button type="button" data-qn-md="${escapeAttr(style)}">${inner}</button>`
  }).join('')

  const topbar = renderQnotoTopbar({
    locale,
    page: '/qnoto/',
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })

  const footer = renderQnotoFooter({
    locale,
    labels: t.footer,
    tagline: t.footer.tagline,
  })

  return {
    bodyClass: 'ds-product cb-landing qnoto-landing theme-light',
    html: `${topbar}

  <main>
    <section class="cb-hero" id="top" aria-labelledby="qnoto-brand">
      <div class="cb-shell ds-shell cb-hero-copy">
        <div class="cb-hero-brand-row">
          <img class="cb-hero-logo" src="/images/qnoto/logo.webp" width="80" height="80" alt="" aria-hidden="true">
          <p class="cb-hero-brand" id="qnoto-brand" aria-label="Qnoto"><span class="text-gradient">noto</span></p>
        </div>
        <div class="qn-hero-heading">
          <h1>${escapeHtml(t.heroH1)}</h1>
          <p class="qn-hero-lead">${escapeHtml(t.heroLead)}</p>
        </div>
        <div class="cb-actions">
          <a class="btn btn-lg btn-primary" href="${escapeAttr(QNOTO_PUBLIC_DMG_HREF)}" download="${escapeAttr(QNOTO_DOWNLOAD_FILENAME)}">${umamiHitSpan(TRACK_EVENT.downloadQnoto)}${escapeHtml(t.actions.download)}</a>
          <a class="btn btn-lg btn-outline-light" href="#features">${escapeHtml(t.actions.pro)}</a>
        </div>
      </div>

      <div class="cb-shell ds-shell">
        <aside class="qn-hero-demo" data-qn-demo data-qn-tour data-qn-aim="rest" data-open="false" data-trigger="hover" aria-label="${escapeAttr(t.heroDemo.aria)}">
          <div class="qn-demo-mac">
            <div class="loading-image" data-loading-image-host data-loading-state="pending" style="aspect-ratio:1024/620;isolation:isolate"><img class="qn-demo-photo" src="/images/qnoto/hero-macbook.webp" width="1024" height="620" alt="" fetchpriority="high" decoding="async" data-loading-image>${renderLoadingPlaceholder(locale)}</div>
            <div class="qn-demo-lcd">
              <div class="loading-image" data-loading-image-host data-loading-state="pending" style="position:absolute;inset:0;isolation:isolate"><img class="qn-demo-wallpaper" src="/images/qnoto/hero-wallpaper.webp" width="1024" height="576" alt="" fetchpriority="high" decoding="async" data-loading-image>${renderLoadingPlaceholder(locale)}</div>
              <div class="qn-demo-osbar" aria-hidden="true">
                <svg class="qn-demo-os-apple" viewBox="0 0 14 17" width="11" height="13" aria-hidden="true">
                  <path fill="currentColor" d="M10.9 8.6c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.7-1.5 0-2.8.8-3.5 2.1C-1.5 8.4-.4 12.2 1.1 14.3c.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7c1.1 0 1.9-1.1 2.6-2.1.8-1.2 1.1-2.3 1.1-2.4 0 0-2.2-.8-2.2-3.3zM9 2.8C9.6 2 10 1 9.9.1c-.8 0-1.8.5-2.4 1.2C7 1.9 6.5 2.9 6.6 3.8c.9.1 1.8-.5 2.4-1z"></path>
                </svg>
                ${osMenu}
                <span class="qn-demo-os-status">
                  <svg class="qn-demo-os-wifi" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                    <path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M2.6 7.4a7.4 7.4 0 0 1 10.8 0"></path>
                    <path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M4.8 9.6a4.4 4.4 0 0 1 6.4 0"></path>
                    <circle fill="currentColor" cx="8" cy="12.4" r="1.15"></circle>
                  </svg>
                  <span class="qn-demo-os-time">${escapeHtml(t.heroDemo.osTime)}</span>
                </span>
              </div>
              <span class="qn-demo-hw-notch" aria-hidden="true"><span class="qn-demo-camera"></span></span>
              <div class="qn-demo-overlay" data-qn-overlay>
                <button type="button" class="qn-demo-notch" data-qn-hotzone aria-expanded="false" aria-label="${escapeAttr(t.heroDemo.notchLabel)}"></button>
                <div class="qn-demo-panel" data-qn-panel aria-hidden="true">
                  <div class="qn-demo-tabs">
                    <div class="qn-demo-dots" data-qn-dots role="tablist" aria-label="${escapeAttr(t.heroDemo.switcher)}"></div>
                    <button type="button" class="qn-demo-add" data-qn-add aria-label="${escapeAttr(t.heroDemo.addNote)}">+</button>
                  </div>
                  <label class="qn-demo-editor">
                    <div class="qn-demo-preview" data-qn-preview hidden></div>
                    <textarea data-qn-editor spellcheck="false" rows="6"></textarea>
                    <span class="qn-demo-placeholder" data-qn-placeholder>${escapeHtml(t.heroDemo.startTyping)}</span>
                  </label>
                  <div class="qn-demo-toolbar">
                    ${demoTools}
                    <button type="button" class="qn-demo-trigger" data-qn-trigger aria-label="${escapeAttr(t.heroDemo.hover)}">${QN_DEMO_TRIGGER}</button>
                  </div>
                </div>
              </div>
              <span class="qn-demo-cursor-layer" aria-hidden="true">
                <svg class="qn-demo-cursor" viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
                  <polygon points="5,2 5,24 11,18.4 15,29 19.2,27.2 15.2,16.4 23,16.4" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"></polygon>
                </svg>
              </span>
            </div>
          </div>
          <script type="application/json" data-qn-seed>${demoSeed}</script>
          <script type="text/plain" data-qn-type>${escapeHtml(t.heroDemo.tourType)}</script>
        </aside>
      </div>
    </section>

    <div class="cb-shell ds-shell">
      <section class="cb-section" id="features" aria-labelledby="features-title">
        <p class="cb-kicker ds-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <ol class="row g-4 list-unstyled cb-card-grid ds-card-grid">
          ${features}
        </ol>
      </section>

      <section class="cb-section" id="howto" aria-labelledby="howto-title">
        <p class="cb-kicker ds-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="row g-4 list-unstyled cb-card-grid ds-card-grid">
          ${howtoSteps}
        </ol>
      </section>

      <section class="cb-section" id="privacy" aria-labelledby="privacy-title">
        <p class="cb-kicker ds-kicker">${escapeHtml(t.privacy.kicker)}</p>
        <h2 id="privacy-title">${escapeHtml(t.privacy.title)}</h2>
        <ul class="row g-4 list-unstyled cb-card-grid ds-card-grid">
          ${privacyCards}
        </ul>
      </section>

      <section class="cb-section ds-faq" id="faq" aria-labelledby="faq-title">
        <p class="cb-kicker ds-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="faq-title">${escapeHtml(t.faq.title)}</h2>
        ${faqItems}
      </section>

      <section class="cb-close" id="download" aria-labelledby="close-title">
        <div class="cb-close-tape" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
        <h2 id="close-title">${escapeHtml(t.close.title)}</h2>
        <p>${escapeHtml(t.close.lead)}</p>
        <div class="cb-actions">
          <a class="btn btn-lg btn-primary" href="${escapeAttr(QNOTO_PUBLIC_DMG_HREF)}" download="${escapeAttr(QNOTO_DOWNLOAD_FILENAME)}">${umamiHitSpan(TRACK_EVENT.downloadQnoto)}${escapeHtml(t.actions.downloadNow)}</a>
        </div>
      </section>

      ${footer}
    </div>
  </main>
  <script>
${renderQnotoHeroDemoScript()}
  </script>`,
  }
}

export function buildQnotoLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderQnotoBody(locale)
  return renderDocument({
    locale,
    seo: qnotoSeo(locale),
    cssNames: ['ds-core', 'product-chrome', 'qnoto-landing'],
    bodyClass,
    body: html,
  })
}
