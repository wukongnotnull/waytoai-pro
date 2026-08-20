import { escapeAttr, escapeHtml } from '../../components/html.js'
import { fontLinksHtml } from '../../i18n/fonts.js'
import { getQnotoMessages } from '../../i18n/get-qnoto-messages.js'
import { htmlLang } from '../../i18n/locales.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildSoftwareApplicationLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { QNOTO_DOWNLOAD_FILENAME, QNOTO_PUBLIC_DMG_HREF } from '../../qnoto/latest-dmg.js'
import { renderQnotoFooter, renderQnotoTopbar } from './chrome.js'

function padTo(items, count, fill) {
  const extra = Math.max(0, count - items.length)
  return extra === 0 ? items : [...items, ...Array.from({ length: extra }, () => fill)]
}

export function buildQnotoLanding(locale = DEFAULT_LOCALE) {
  const { qnotoLanding: t, common } = getQnotoMessages(locale)
  const lang = htmlLang(locale)
  const slot = t.placeholder

  const features = padTo(t.features.items, 6, {
    time: slot.time,
    title: slot.title,
    body: slot.body,
  })
    .map(
      (item) => `<li>
            <time>${escapeHtml(item.time)}</time>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const howtoSteps = padTo(t.howto.steps, 4, { strong: slot.title, text: slot.body })
    .map(
      (step, i) => `<li>
            <span class="cb-card-idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${escapeHtml(step.strong)}</h3>
            <p>${escapeHtml(step.text)}</p>
          </li>`
    )
    .join('\n          ')

  const proItems = t.pro.items
    .map(
      (item) => `<li>
            <h3>${escapeHtml(item.strong)}</h3>
            <p>${escapeHtml(item.text)}</p>
          </li>`
    )
    .join('\n          ')

  const privacyCards = padTo(t.privacy.bullets, 4, slot.body)
    .map((b) => `<li><p>${escapeHtml(b)}</p></li>`)
    .join('\n          ')

  const faqItems = t.faq.items
    .map(
      (item) => `<details>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
    )
    .join('\n        ')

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

  const path = '/qnoto/'
  const seo = renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    jsonLd: buildSoftwareApplicationLd({
      locale,
      path,
      description: t.meta.description,
      name: 'Qnoto',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS',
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
  <link href="/css/chronobee-doc.css" rel="stylesheet">
  <link href="/css/chronobee-landing.css" rel="stylesheet">
  <link href="/css/qnoto-landing.css" rel="stylesheet">
</head>
<body class="cb-landing qnoto-landing">
  ${topbar}

  <main>
    <section class="cb-hero" id="top" aria-labelledby="qnoto-brand">
      <div class="cb-shell cb-hero-copy">
        <div class="cb-hero-brand-row">
          <span class="cb-hero-logo qn-logo-placeholder" aria-hidden="true">${escapeHtml(t.logoPlaceholder)}</span>
          <p class="cb-hero-brand" id="qnoto-brand">Q<span class="text-gradient">noto</span></p>
        </div>
        <h1>${escapeHtml(t.heroH1)}</h1>
        <div class="cb-actions">
          <a class="cb-btn cb-btn-primary" href="${escapeAttr(QNOTO_PUBLIC_DMG_HREF)}" download="${escapeAttr(QNOTO_DOWNLOAD_FILENAME)}">${escapeHtml(t.actions.download)}</a>
          <a class="cb-btn cb-btn-ghost" href="#pro">${escapeHtml(t.actions.pro)}</a>
        </div>
      </div>

      <div class="cb-shell">
        <aside class="cb-hero-shots" aria-label="${escapeAttr(t.heroH1)}" data-hero-carousel>
          <div class="cb-hero-track">
            <figure class="is-active" data-hero-slide>
              <div class="qn-shot-placeholder" role="img" aria-label="${escapeAttr(t.heroShots.placeholder)}">${escapeHtml(t.heroShots.placeholder)}</div>
            </figure>
            <figure data-hero-slide>
              <div class="qn-shot-placeholder" role="img" aria-label="${escapeAttr(t.heroShots.placeholder)}">${escapeHtml(t.heroShots.placeholder)}</div>
            </figure>
          </div>
          <div class="cb-hero-dots" role="tablist" aria-label="${escapeAttr(t.heroShots.switcher)}">
            <button type="button" class="is-active" role="tab" aria-selected="true" data-hero-dot aria-label="${escapeAttr(t.heroShots.panel.label)}"></button>
            <button type="button" role="tab" aria-selected="false" data-hero-dot aria-label="${escapeAttr(t.heroShots.notes.label)}"></button>
          </div>
        </aside>
      </div>

      <div class="qnoto-notch" aria-label="${escapeAttr(t.notchAria)}">
        <div class="qnoto-notch-meta cb-shell">
          <span>${escapeHtml(t.notchMeta[0])}</span>
          <span>${escapeHtml(t.notchMeta[1])}</span>
        </div>
        <div class="qnoto-notch-screen" role="presentation">
          <div class="qnoto-notch-bar">
            <span class="qnoto-notch-pill"></span>
          </div>
          <div class="qnoto-notch-panel">
            <span class="qnoto-notch-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <p>${escapeHtml(t.notchLine)}</p>
          </div>
        </div>
      </div>
    </section>

    <div class="cb-shell">
      <section class="cb-section" id="features" aria-labelledby="features-title">
        <p class="cb-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <p class="cb-lede">${escapeHtml(t.features.lede)}</p>
        <ol class="cb-card-grid cb-card-grid-features">
          ${features}
        </ol>
      </section>

      <section class="cb-section" id="howto" aria-labelledby="howto-title">
        <p class="cb-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="cb-card-grid cb-card-grid-4">
          ${howtoSteps}
        </ol>
      </section>
    </div>

    <section class="cb-pro" id="pro" aria-labelledby="pro-title">
      <div class="cb-shell">
        <p class="cb-kicker">${escapeHtml(t.pro.kicker)}</p>
        <h2 id="pro-title">${escapeHtml(t.pro.title)}</h2>
        <p class="cb-lead-strong">${escapeHtml(t.pro.lead)}</p>
        <ul class="cb-card-grid cb-card-grid-4">
          ${proItems}
        </ul>
        <div class="cb-actions">
          <a class="cb-btn cb-btn-primary" href="#download">${escapeHtml(t.actions.upgradePro)}</a>
        </div>
      </div>
    </section>

    <div class="cb-shell">
      <section class="cb-section" id="privacy" aria-labelledby="privacy-title">
        <p class="cb-kicker">${escapeHtml(t.privacy.kicker)}</p>
        <h2 id="privacy-title">${escapeHtml(t.privacy.title)}</h2>
        <p class="cb-lede">${escapeHtml(t.privacy.lede)}</p>
        <ul class="cb-card-grid cb-card-grid-4">
          ${privacyCards}
        </ul>
      </section>

      <section class="cb-section cb-faq" id="faq" aria-labelledby="faq-title">
        <p class="cb-kicker">${escapeHtml(t.faq.kicker)}</p>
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
          <a class="cb-btn cb-btn-primary" href="${escapeAttr(QNOTO_PUBLIC_DMG_HREF)}" download="${escapeAttr(QNOTO_DOWNLOAD_FILENAME)}">${escapeHtml(t.actions.downloadNow)}</a>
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
  </script>
</body>
</html>
`
}
