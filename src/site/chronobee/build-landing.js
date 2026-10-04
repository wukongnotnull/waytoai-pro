import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getChronoBeeMessages } from '../../i18n/get-chronobee-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildProductPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'
import { renderChronoBeeFooter, renderChronoBeeTopbar } from './chrome.js'
import { ogImageUrl } from '../../seo/og-image.js'

const SEG_CLASSES = ['cb-seg-a', 'cb-seg-b', 'cb-seg-c', 'cb-seg-d', 'cb-seg-b', 'cb-seg-e', 'cb-seg-c']
const CHRONOBEE_APP_STORE_HREF = 'https://apps.apple.com/us/app/chrono-bee/id6798507431'

export function chronobeeSeo(locale = DEFAULT_LOCALE) {
  const { chronobeeLanding: t } = getChronoBeeMessages(locale)
  const path = '/chronobee/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('chronobee'),
    jsonLd: buildProductPageLd({
      locale,
      path,
      description: t.meta.description,
      name: 'Chrono Bee',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'iOS, iPadOS, macOS',
      brandHomeLabel: t.brandHomeLabel,
      productLabel: t.productLabel,
      faqItems: t.faq.items,
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}

export function renderChronoBeeBody(locale = DEFAULT_LOCALE) {
  const { chronobeeLanding: t, common } = getChronoBeeMessages(locale)

  const segs = t.daytapeSegs
    .map(
      (label, i) =>
        `<div class="cb-seg ${SEG_CLASSES[i] || 'cb-seg-a'}"><span>${escapeHtml(label)}</span></div>`
    )
    .join('\n          ')

  const features = t.features.items
    .map(
      (item) => `<li class="col-12 col-md-4">
            <time>${escapeHtml(item.time)}</time>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const howtoSteps = t.howto.steps
    .map(
      (step, i) => `<li class="col-12 col-md-6 col-lg-3">
            <span class="cb-card-idx ds-card-idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${escapeHtml(step.strong)}</h3>
            <p>${escapeHtml(step.text)}</p>
          </li>`
    )
    .join('\n          ')

  const proItems = t.pro.items
    .map(
      (item) => `<li class="col-12 col-md-6 col-lg-3">
            <h3>${escapeHtml(item.strong)}</h3>
            <p>${escapeHtml(item.text)}</p>
          </li>`
    )
    .join('\n          ')

  const privacyCards = t.privacy.bullets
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

  const topbar = renderChronoBeeTopbar({
    locale,
    page: '/chronobee/',
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })

  const footer = renderChronoBeeFooter({
    locale,
    labels: t.footer,
    tagline: t.footer.tagline,
  })

  return {
    bodyClass: 'ds-product cb-landing theme-light',
    html: `${topbar}

  <main>
    <section class="cb-hero" id="top" aria-labelledby="cb-brand">
      <div class="cb-shell ds-shell cb-hero-copy">
        <div class="cb-hero-brand-row">
          <img class="cb-hero-logo" src="/images/chronobee/logo.webp" width="80" height="80" alt="" aria-hidden="true">
          <p class="cb-hero-brand" id="cb-brand">Chrono <span class="text-gradient">Bee</span></p>
        </div>
        <h1>${escapeHtml(t.heroH1)}</h1>
        <div class="cb-actions">
          <a class="btn btn-lg btn-primary" href="${escapeAttr(CHRONOBEE_APP_STORE_HREF)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.downloadChronobee)}>${escapeHtml(t.actions.download)}</a>
          <a class="btn btn-lg btn-outline-light" href="#pro">${escapeHtml(t.actions.pro)}</a>
        </div>
      </div>

      <div class="cb-shell ds-shell">
        <aside class="cb-hero-shots" aria-label="${escapeAttr(t.heroH1)}" data-hero-carousel>
          <div class="cb-hero-track">
            <figure class="is-active" data-hero-slide>
              <img src="${escapeAttr(t.heroShots.record.src)}" alt="${escapeAttr(t.heroShots.record.alt)}" width="1024" height="768">
            </figure>
            <figure data-hero-slide>
              <img src="${escapeAttr(t.heroShots.ai.src)}" alt="${escapeAttr(t.heroShots.ai.alt)}" width="1024" height="768">
            </figure>
          </div>
          <div class="cb-hero-dots" role="tablist" aria-label="${escapeAttr(t.heroShots.switcher)}">
            <button type="button" class="is-active" role="tab" aria-selected="true" data-hero-dot aria-label="${escapeAttr(t.heroShots.record.label)}"></button>
            <button type="button" role="tab" aria-selected="false" data-hero-dot aria-label="${escapeAttr(t.heroShots.ai.label)}"></button>
          </div>
        </aside>
      </div>

      <div class="cb-daytape" aria-label="${escapeAttr(t.daytapeAria)}">
        <div class="cb-daytape-meta cb-shell ds-shell">
          <span>${escapeHtml(t.daytapeMeta[0])}</span>
          <span>${escapeHtml(t.daytapeMeta[1])}</span>
        </div>
        <div class="cb-daytape-track" role="presentation">
          ${segs}
        </div>
        <div class="cb-daytape-ticks cb-shell ds-shell" aria-hidden="true">
          <span>8</span><span>12</span><span>16</span><span>20</span>
        </div>
      </div>
    </section>

    <div class="cb-shell ds-shell">
      <section class="cb-section" id="features" aria-labelledby="features-title">
        <p class="cb-kicker ds-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <p class="cb-lede ds-lede">${escapeHtml(t.features.lede)}</p>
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
    </div>

    <section class="cb-pro theme-dark" id="pro" aria-labelledby="pro-title">
      <div class="cb-shell ds-shell">
        <p class="cb-kicker ds-kicker">${escapeHtml(t.pro.kicker)}</p>
        <h2 id="pro-title">${escapeHtml(t.pro.title)}</h2>
        <p class="cb-lead-strong">${escapeHtml(t.pro.lead)}</p>
        <ul class="row g-4 list-unstyled cb-card-grid ds-card-grid">
          ${proItems}
        </ul>
        <div class="cb-actions">
          <a class="btn btn-lg btn-primary" href="#download">${escapeHtml(t.actions.upgradePro)}</a>
        </div>
      </div>
    </section>

    <div class="cb-shell ds-shell">
      <section class="cb-section" id="privacy" aria-labelledby="privacy-title">
        <p class="cb-kicker ds-kicker">${escapeHtml(t.privacy.kicker)}</p>
        <h2 id="privacy-title">${escapeHtml(t.privacy.title)}</h2>
        <p class="cb-lede ds-lede">${escapeHtml(t.privacy.lede)}</p>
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
          <a class="btn btn-lg btn-primary" href="${escapeAttr(CHRONOBEE_APP_STORE_HREF)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.downloadChronobee)}>${escapeHtml(t.actions.downloadNow)}</a>
        </div>
      </section>

      ${footer}
    </div>
  </main>
  <script>
(function () {
  const root = document.querySelector('[data-hero-carousel]');
  if (!root) return;
  const slides = [...root.querySelectorAll('[data-hero-slide]')];
  const dots = [...root.querySelectorAll('[data-hero-dot]')];
  if (slides.length < 2) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  let timer = 0;
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((el, idx) => el.classList.toggle('is-active', idx === i));
    dots.forEach((el, idx) => {
      const on = idx === i;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }
  function stop() {
    clearInterval(timer);
    timer = 0;
  }
  function play() {
    if (reduce) return;
    stop();
    timer = setInterval(() => show(i + 1), 4000);
  }
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      show(idx);
      play();
    });
  });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', play);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', play);
  play();
})();
  </script>`,
  }
}

export function buildChronoBeeLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderChronoBeeBody(locale)
  return renderDocument({
    locale,
    seo: chronobeeSeo(locale),
    cssNames: ['ds-core', 'product-chrome', 'chronobee-landing'],
    bodyClass,
    body: html,
  })
}
