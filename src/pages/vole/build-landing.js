import { escapeAttr, escapeHtml } from '../../components/html.js'
import { fontLinksHtml } from '../../i18n/fonts.js'
import { getVoleMessages } from '../../i18n/get-vole-messages.js'
import { htmlLang } from '../../i18n/locales.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildSoftwareApplicationLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderVoleFooter, renderVoleTopbar } from './chrome.js'

const SEG_CLASSES = ['vl-seg-a', 'vl-seg-b', 'vl-seg-c', 'vl-seg-d', 'vl-seg-e']

export function buildVoleLanding(locale = DEFAULT_LOCALE) {
  const { voleLanding: t, common } = getVoleMessages(locale)
  const lang = htmlLang(locale)

  const segs = t.plantapeSegs
    .map(
      (label, i) =>
        `<div class="vl-seg ${SEG_CLASSES[i] || 'vl-seg-a'}"><span>${escapeHtml(label)}</span></div>`
    )
    .join('\n          ')

  const painItems = t.pain.items
    .map(
      (item) => `<li>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const valueItems = t.value.items
    .map(
      (item) => `<li>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const featureItems = t.features.items
    .map(
      (item) => `<li>
            <code>${escapeHtml(item.cmd)}</code>
            <div>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.body)}</p>
              <p class="vl-tip">${escapeHtml(item.tip)}</p>
            </div>
          </li>`
    )
    .join('\n          ')

  const safetyItems = t.safety.items
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.strong)}</strong> — ${escapeHtml(item.text)}</li>`
    )
    .join('\n          ')

  const howtoSteps = t.howto.steps
    .map(
      (step) =>
        `<li><strong>${escapeHtml(step.strong)}</strong> — ${escapeHtml(step.text)}</li>`
    )
    .join('\n          ')

  const compareRows = t.compare.rows
    .map(
      (row) => `<tr>
              <th scope="row">${escapeHtml(row.dim)}</th>
              <td>${escapeHtml(row.vole)}</td>
              <td>${escapeHtml(row.mole)}</td>
            </tr>`
    )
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
    githubUrl: t.links.github,
  })

  const path = '/vole/'
  const seo = renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    jsonLd: buildSoftwareApplicationLd({
      locale,
      path,
      description: t.meta.description,
      name: 'Vole',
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
  <link href="/css/vole-landing.css" rel="stylesheet">
</head>
<body class="vl-landing">
  ${topbar}

  <main>
    <section class="vl-hero" id="top" aria-labelledby="vl-brand">
      <div class="vl-shell vl-hero-copy">
        <p class="vl-hero-brand" id="vl-brand">Vole</p>
      </div>

      <div class="vl-plantape" aria-label="${escapeAttr(t.plantapeAria)}">
        <div class="vl-plantape-meta vl-shell">
          <span>${escapeHtml(t.plantapeMeta[0])}</span>
          <span>${escapeHtml(t.plantapeMeta[1])}</span>
        </div>
        <div class="vl-plantape-track" role="presentation">
          ${segs}
        </div>
        <div class="vl-plantape-ticks vl-shell" aria-hidden="true">
          <span>scan</span><span>plan</span><span>apply</span><span>trash</span><span>report</span>
        </div>
      </div>

      <div class="vl-shell vl-hero-body">
        <h1>${escapeHtml(t.heroH1)}</h1>
        <p class="vl-hero-lead">${escapeHtml(t.heroLead)}</p>
        <p class="vl-hero-note">${escapeHtml(t.heroNote)}</p>
        <div class="vl-actions">
          <a class="vl-btn vl-btn-primary" href="#install">${escapeHtml(t.actions.install)}</a>
          <a class="vl-btn vl-btn-ghost" href="${escapeAttr(t.links.protocol)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.docs)}</a>
          <a class="vl-btn vl-btn-ghost" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.star)}</a>
        </div>
        <p class="vl-trust">${escapeHtml(t.trustBar)}</p>
      </div>
    </section>

    <div class="vl-shell">
      <section class="vl-section" id="pain" aria-labelledby="pain-title">
        <p class="vl-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="pain-title">${escapeHtml(t.pain.title)}</h2>
        <p class="vl-lede">${escapeHtml(t.pain.lede)}</p>
        <ul class="vl-pain-list">
          ${painItems}
        </ul>
        <p>${escapeHtml(t.pain.close)}</p>
      </section>

      <section class="vl-section" id="value" aria-labelledby="value-title">
        <p class="vl-kicker">${escapeHtml(t.value.kicker)}</p>
        <h2 id="value-title">${escapeHtml(t.value.title)}</h2>
        <ul class="vl-value-list">
          ${valueItems}
        </ul>
      </section>

      <section class="vl-section" id="features" aria-labelledby="features-title">
        <p class="vl-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <p class="vl-lede">${escapeHtml(t.features.lede)}</p>
        <ol class="vl-cmds">
          ${featureItems}
        </ol>
      </section>

      <section class="vl-section" id="safety" aria-labelledby="safety-title">
        <p class="vl-kicker">${escapeHtml(t.safety.kicker)}</p>
        <h2 id="safety-title">${escapeHtml(t.safety.title)}</h2>
        <p class="vl-lede">${escapeHtml(t.safety.lede)}</p>
        <ul class="vl-checklist">
          ${safetyItems}
        </ul>
        <p>${escapeHtml(t.safety.close)}</p>
      </section>

      <section class="vl-section" id="howto" aria-labelledby="howto-title">
        <p class="vl-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="vl-steps">
          ${howtoSteps}
        </ol>
        <p>${escapeHtml(t.howto.note)}</p>
      </section>
    </div>

    <section class="vl-install" id="install" aria-labelledby="install-title">
      <div class="vl-shell">
        <p class="vl-kicker">${escapeHtml(t.install.kicker)}</p>
        <h2 id="install-title">${escapeHtml(t.install.title)}</h2>
        <p class="vl-path-label">${escapeHtml(t.install.pathLabel)}</p>
        <pre class="vl-code" id="install-commands"><code>${escapeHtml(t.installCommands)}</code></pre>
        <div class="vl-actions">
          <button type="button" class="vl-btn vl-btn-primary" data-copy="${escapeAttr(t.installCommands)}" data-copied-label="${escapeAttr(t.actions.copied)}">${escapeHtml(t.actions.copyInstall)}</button>
          <a class="vl-btn vl-btn-ghost" href="${escapeAttr(t.links.releases)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.openReleases)}</a>
          <a class="vl-btn vl-btn-ghost" href="${escapeAttr(t.links.protocol)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.readProtocol)}</a>
        </div>
        <p class="vl-alt">${escapeHtml(t.install.alt)}</p>
        <p class="vl-path-label">${escapeHtml(t.install.afterLabel)}</p>
        <pre class="vl-code"><code>${escapeHtml(t.firstCommand)}</code></pre>
      </div>
    </section>

    <div class="vl-shell">
      <section class="vl-section" id="desktop" aria-labelledby="desktop-title">
        <p class="vl-kicker">${escapeHtml(t.desktop.kicker)}</p>
        <h2 id="desktop-title">${escapeHtml(t.desktop.title)}</h2>
        <p class="vl-lede">${escapeHtml(t.desktop.body)}</p>
        <p>${escapeHtml(t.desktop.note)}</p>
        <div class="vl-actions">
          <a class="vl-btn vl-btn-ghost" href="${escapeAttr(t.links.voleMacos)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.voleMacos)}</a>
        </div>
      </section>

      <section class="vl-section" id="compare" aria-labelledby="compare-title">
        <p class="vl-kicker">${escapeHtml(t.compare.kicker)}</p>
        <h2 id="compare-title">${escapeHtml(t.compare.title)}</h2>
        <p class="vl-lede">${escapeHtml(t.compare.lede)}</p>
        <details class="vl-compare">
          <summary>${escapeHtml(t.compare.summary)}</summary>
          <div class="vl-table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">${escapeHtml(t.compare.headers.dim)}</th>
                  <th scope="col">${escapeHtml(t.compare.headers.vole)}</th>
                  <th scope="col">${escapeHtml(t.compare.headers.mole)}</th>
                </tr>
              </thead>
              <tbody>
            ${compareRows}
              </tbody>
            </table>
          </div>
          <p>${escapeHtml(t.compare.close)}</p>
          <p class="vl-note">${escapeHtml(t.compare.attributionBefore)}<a href="${escapeAttr(t.links.mole)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.compare.attributionLink)}</a>${escapeHtml(t.compare.attributionAfter)}</p>
        </details>
      </section>

      <section class="vl-section vl-faq" id="faq" aria-labelledby="faq-title">
        <p class="vl-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="faq-title">${escapeHtml(t.faq.title)}</h2>
        ${faqItems}
      </section>

      <section class="vl-close" id="cta" aria-labelledby="close-title">
        <div class="vl-close-tape" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
        <h2 id="close-title">${escapeHtml(t.close.title)}</h2>
        <p>${escapeHtml(t.close.lead)}</p>
        <div class="vl-actions">
          <a class="vl-btn vl-btn-primary" href="#install">${escapeHtml(t.actions.installNow)}</a>
          <a class="vl-btn vl-btn-ghost" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.browseSource)}</a>
        </div>
      </section>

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
  </script>
</body>
</html>
`
}
