import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getVoleMessages } from '../../i18n/get-vole-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildProductPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'
import { renderVoleFooter, renderVoleTopbar } from './chrome.js'
import { ogImageUrl } from '../../seo/og-image.js'

export function voleSeo(locale = DEFAULT_LOCALE) {
  const { voleLanding: t } = getVoleMessages(locale)
  const path = '/vole/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('vole'),
    jsonLd: buildProductPageLd({
      locale,
      path,
      description: t.meta.description,
      name: t.productLabel,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS',
      brandHomeLabel: t.brandHomeLabel,
      productLabel: t.productLabel,
      faqItems: t.faq.items,
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}

export function renderVoleBody(locale = DEFAULT_LOCALE) {
  const { voleLanding: t, common } = getVoleMessages(locale)

  const painItems = t.pain.items
    .map(
      (item, i) => `<li class="col-12 col-md-4 vl-pain-card vl-pain-card-${i + 1}">
            <span class="vl-pain-idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const featureItems = t.features.items
    .map(
      (item) => `<li class="col-12 col-md-6">
            <div class="vl-cmd-head">
              <code>$ vole ${escapeHtml(item.cmd)}</code>
              <span class="vl-cmd-tip">${escapeHtml(item.tip)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const safetyItems = t.safety.items
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.strong)}</strong><span>${escapeHtml(item.text)}</span></li>`
    )
    .join('\n          ')

  const howtoSteps = t.howto.steps
    .map(
      (step, i) => `<li class="col-12 col-md-4">
            <span class="vl-pipe-num" aria-hidden="true">${i + 1}</span>
            <strong>${escapeHtml(step.strong)}</strong>
            <p>${escapeHtml(step.text)}</p>
          </li>`
    )
    .join('\n          ')

  const compareRows = t.compare.rows
    .map(
      (row) => `<tr>
              <th scope="row">${escapeHtml(row.dim)}</th>
              <td class="vl-compare-win">${escapeHtml(row.vole)}</td>
              <td>${escapeHtml(row.mole)}</td>
            </tr>`
    )
    .join('\n            ')

  const privacyBadges = (t.privacy?.badges || [])
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join('\n            ')

  const audienceItems = (t.audience?.items || [])
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('\n          ')

  const appItems = (t.app?.items || [])
    .map((item) => `<li>${escapeHtml(item.title)}</li>`)
    .join('\n            ')

  const faqItems = t.faq.items
    .map(
      (item) => `<details>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
    )
    .join('\n        ')

  const topbar = renderVoleTopbar({
    locale,
    page: '/vole/',
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })

  const footer = renderVoleFooter({
    locale,
    labels: t.footer,
    tagline: t.footer.tagline,
  })

  return {
    bodyClass: 'ds-product vl-landing theme-light',
    html: `${topbar}

  <main>
    <section class="vl-hero" id="top" aria-labelledby="vl-brand">
      <div class="vl-shell ds-shell">
        <div class="row g-4 vl-hero-grid">
        <div class="col-12 vl-hero-copy">
          <div class="vl-hero-brand-row">
            <img class="vl-hero-mascot" src="/images/vole-macos/mascot.webp" width="96" height="96" alt="${escapeAttr(t.app.mascotAlt)}">
            <p class="vl-hero-brand" id="vl-brand">${escapeHtml(t.productLabel)}</p>
          </div>
          <h1>${escapeHtml(t.heroH1)}</h1>
          <p class="vl-hero-lead">${escapeHtml(t.heroLead)}</p>
          <div class="vl-actions">
            <a class="btn btn-lg btn-primary" href="#install">${escapeHtml(t.actions.installCli)}</a>
            <a class="btn btn-lg btn-outline-light" href="#app">${escapeHtml(t.actions.downloadApp)}</a>
          </div>
        </div>
        <aside class="col-12 vl-hero-shots" aria-label="${escapeAttr(t.heroH1)}" data-hero-carousel>
          <div class="vl-hero-track">
            <figure class="is-active" data-hero-slide>
              <img src="${escapeAttr(t.heroShots.cli.src)}" alt="${escapeAttr(t.heroShots.cli.alt)}" width="1024" height="768">
            </figure>
            <figure data-hero-slide>
              <img src="${escapeAttr(t.heroShots.app.src)}" alt="${escapeAttr(t.heroShots.app.alt)}" width="1024" height="768">
            </figure>
          </div>
          <div class="vl-hero-dots" role="tablist" aria-label="${escapeAttr(t.heroShots.switcher)}">
            <button type="button" class="is-active" role="tab" aria-selected="true" data-hero-dot aria-label="${escapeAttr(t.heroShots.cli.label)}"></button>
            <button type="button" role="tab" aria-selected="false" data-hero-dot aria-label="${escapeAttr(t.heroShots.app.label)}"></button>
          </div>
        </aside>
        </div>
      </div>
    </section>

    <section class="vl-band vl-pain" id="pain" aria-labelledby="pain-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="pain-title">${escapeHtml(t.pain.title)}</h2>
        <p class="vl-lede ds-lede">${escapeHtml(t.pain.lede)}</p>
        <ul class="row g-4 list-unstyled vl-pain-grid ds-boxed-row">
          ${painItems}
        </ul>
      </div>
    </section>

    <section class="vl-section vl-safety" id="safety" aria-labelledby="safety-title">
      <div class="vl-shell ds-shell">
        <div class="row g-4 vl-safety-layout">
        <div class="col-12 col-lg-4">
        <div class="vl-safety-stamp" aria-hidden="true">
          <span>DEFAULT</span>
          <strong>TRASH</strong>
          <em>not permanent</em>
        </div>
        </div>
        <div class="col-12 col-lg-8">
          <p class="vl-kicker ds-kicker">${escapeHtml(t.safety.kicker)}</p>
          <h2 id="safety-title">${escapeHtml(t.safety.title)}</h2>
          <p class="vl-lede ds-lede">${escapeHtml(t.safety.lede)}</p>
          <ul class="vl-audit-list">
            ${safetyItems}
          </ul>
        </div>
        </div>
      </div>
    </section>

    <section class="vl-band vl-features" id="cli" aria-labelledby="features-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <p class="vl-lede ds-lede">${escapeHtml(t.features.lede)}</p>
        <ul class="row g-4 list-unstyled vl-cmd-grid ds-boxed-row">
          ${featureItems}
        </ul>
      </div>
    </section>

    <section class="vl-section" id="howto" aria-labelledby="howto-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="row g-4 list-unstyled vl-pipeline ds-boxed-row">
          ${howtoSteps}
        </ol>
      </div>
    </section>

    <section class="vl-install theme-dark" id="install" aria-labelledby="install-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.install.kicker)}</p>
        <h2 id="install-title">${escapeHtml(t.install.title)}</h2>
        <div class="vl-term">
          <div class="vl-term-chrome">
            <span class="vl-plan-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${escapeHtml(t.install.pathLabel)}</span>
          </div>
          <pre class="vl-code" id="install-commands"><code>${escapeHtml(t.installCommands)}</code></pre>
        </div>
        <div class="vl-actions">
          <button type="button" class="btn btn-lg btn-primary" data-copy="${escapeAttr(t.installCommands)}" data-copied-label="${escapeAttr(t.actions.copied)}"${umamiEventAttr(TRACK_EVENT.installVole)}>${escapeHtml(t.actions.copyInstall)}</button>
          <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubVole)}>${escapeHtml(t.actions.openReleases)}</a>
        </div>
        <p class="vl-alt">${escapeHtml(t.install.alt)}</p>
        <p class="vl-path-label">${escapeHtml(t.install.afterLabel)}</p>
        <pre class="vl-code vl-code-inline"><code>${escapeHtml(t.firstCommand)}</code></pre>
      </div>
    </section>

    <section class="vl-section" id="app" aria-labelledby="app-title">
      <div class="vl-shell ds-shell">
        <div class="row g-4 vl-app-split">
        <div class="col-12 col-lg-4 vl-app-copy">
          <p class="vl-kicker ds-kicker">${escapeHtml(t.app.kicker)}</p>
          <h2 id="app-title">${escapeHtml(t.app.title)}</h2>
          <p class="vl-lede ds-lede">${escapeHtml(t.app.body)}</p>
          <ul class="vl-app-nav">
            ${appItems}
          </ul>
          <div class="vl-app-cta">
            <div class="vl-actions">
              <a class="btn btn-lg btn-primary" href="${escapeAttr(t.links.appReleases)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.downloadVoleApp)}>${escapeHtml(t.app.download)}</a>
              <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.appGithub)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubVoleApp)}>${escapeHtml(t.app.browseSource)}</a>
            </div>
            <p class="vl-trust">${escapeHtml(t.app.trust)}</p>
          </div>
        </div>
        <figure class="col-12 col-lg-8 vl-app-shot">
          <img src="${escapeAttr(t.app.screenshot.src)}" alt="${escapeAttr(t.app.screenshot.alt)}" width="1576" height="1160" loading="lazy">
          <figcaption>${escapeHtml(t.app.screenshot.caption)}</figcaption>
        </figure>
        </div>
      </div>
    </section>

    <section class="vl-section" id="compare" aria-labelledby="compare-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.compare.kicker)}</p>
        <h2 id="compare-title">${escapeHtml(t.compare.title)}</h2>
        <p class="vl-lede ds-lede">${escapeHtml(t.compare.lede)}</p>
        <details class="vl-compare" open>
          <summary>${escapeHtml(t.compare.summary)}</summary>
          <div class="vl-table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">${escapeHtml(t.compare.headers.dim)}</th>
                  <th scope="col" class="vl-compare-win">${escapeHtml(t.compare.headers.vole)}</th>
                  <th scope="col">${escapeHtml(t.compare.headers.mole)}</th>
                </tr>
              </thead>
              <tbody>
            ${compareRows}
              </tbody>
            </table>
          </div>
          <p class="vl-note">${escapeHtml(t.compare.attributionBefore)}<a href="${escapeAttr(t.links.mole)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.compare.attributionLink)}</a>${escapeHtml(t.compare.attributionAfter)}</p>
        </details>
      </div>
    </section>

    <section class="vl-section" id="privacy" aria-labelledby="privacy-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.privacy.kicker)}</p>
        <h2 id="privacy-title">${escapeHtml(t.privacy.title)}</h2>
        <p class="vl-lede ds-lede">${escapeHtml(t.privacy.body)}</p>
        <ul class="vl-badge-row" aria-label="${escapeAttr(t.privacy.badgesAria)}">
            ${privacyBadges}
        </ul>
      </div>
    </section>

    <section class="vl-band" id="audience" aria-labelledby="audience-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.audience.kicker)}</p>
        <h2 id="audience-title">${escapeHtml(t.audience.title)}</h2>
        <ul class="vl-audience-list">
          ${audienceItems}
        </ul>
      </div>
    </section>

    <section class="vl-section vl-faq" id="faq" aria-labelledby="faq-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="faq-title">${escapeHtml(t.faq.title)}</h2>
        <div class="ds-faq">
          ${faqItems}
        </div>
      </div>
    </section>

    <section class="vl-close" id="cta" aria-labelledby="close-title">
      <div class="vl-shell ds-shell">
        <p class="vl-kicker ds-kicker">next</p>
        <h2 id="close-title">${escapeHtml(t.close.title)}</h2>
        <p>${escapeHtml(t.close.lead)}</p>
        <div class="vl-actions">
          <a class="btn btn-lg btn-primary" href="#install">${escapeHtml(t.actions.installNow)}</a>
          <a class="btn btn-lg btn-outline-light" href="#app">${escapeHtml(t.actions.downloadNow)}</a>
        </div>
      </div>
    </section>

    <div class="vl-shell ds-shell">
      ${footer}
    </div>
  </main>
  <script>
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const text = btn.getAttribute('data-copy');
  if (!navigator.clipboard?.writeText) return;
  navigator.clipboard.writeText(text).then(() => {
    const done = btn.getAttribute('data-copied-label') || 'Copied';
    const prev = btn.textContent;
    btn.textContent = done;
    setTimeout(() => { btn.textContent = prev; }, 1600);
  }).catch(() => {});
});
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

export function buildVoleLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderVoleBody(locale)
  return renderDocument({
    locale,
    seo: voleSeo(locale),
    cssNames: ['ds-core', 'vole-landing'],
    bodyClass,
    body: html,
  })
}
