import { escapeAttr, escapeHtml } from '../../components/html.js'
import { fontLinksHtml } from '../../i18n/fonts.js'
import { getVoleMessages } from '../../i18n/get-vole-messages.js'
import { htmlLang } from '../../i18n/locales.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { localePath } from '../../i18n/paths.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildSoftwareApplicationLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderVoleFooter, renderVoleTopbar } from './chrome.js'

export function buildVoleLanding(locale = DEFAULT_LOCALE) {
  const { voleLanding: t, common } = getVoleMessages(locale)
  const lang = htmlLang(locale)

  const badges = (t.heroBadges || [])
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join('\n            ')

  const painItems = t.pain.items
    .map(
      (item, i) => `<li class="vl-pain-card vl-pain-card-${i + 1}">
            <span class="vl-pain-idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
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
      (step, i) => `<li>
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
  })

  const path = '/vole/'
  const seo = renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: 'https://waytoai.cn/og/vole.png',
    jsonLd: buildSoftwareApplicationLd({
      locale,
      path,
      description: t.meta.description,
      name: t.productLabel,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS',
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })

  const plan = t.planPreview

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
<body class="vl-landing theme-light">
  ${topbar}

  <main>
    <section class="vl-hero" id="top" aria-labelledby="vl-brand">
      <div class="vl-shell vl-hero-grid">
        <div class="vl-hero-copy">
          <p class="vl-hero-brand" id="vl-brand">${escapeHtml(t.productLabel)}</p>
          <h1>${escapeHtml(t.heroH1)}</h1>
          <p class="vl-hero-lead">${escapeHtml(t.heroLead)}</p>
          <p class="vl-hero-note">${escapeHtml(t.heroNote)}</p>
          <div class="vl-actions">
            <a class="vl-btn vl-btn-lg vl-btn-primary" href="#install">${escapeHtml(t.actions.install)}</a>
            <a class="vl-btn vl-btn-lg vl-btn-secondary" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.github)}</a>
          </div>
          <div class="vl-hero-meta">
            <ul class="vl-badge-row" aria-label="product traits">
              ${badges}
            </ul>
            <p class="vl-trust">${escapeHtml(t.trustBar)}</p>
          </div>
        </div>

        <aside class="vl-plan-pane" aria-label="${escapeAttr(plan.aria)}">
          <div class="vl-plan-chrome">
            <span class="vl-plan-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <code class="vl-plan-file">${escapeHtml(plan.filename)}</code>
            <span class="vl-plan-badge">${escapeHtml(plan.badge)}</span>
          </div>
          <pre class="vl-plan-body theme-dark"><code>${escapeHtml(plan.code)}</code><span class="vl-cursor" aria-hidden="true"></span></pre>
          <p class="vl-plan-hint">${escapeHtml(plan.hint)}</p>
        </aside>
      </div>
    </section>

    <section class="vl-band vl-pain" id="pain" aria-labelledby="pain-title">
      <div class="vl-shell">
        <p class="vl-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="pain-title">${escapeHtml(t.pain.title)}</h2>
        <p class="vl-lede">${escapeHtml(t.pain.lede)}</p>
        <ul class="vl-pain-grid">
          ${painItems}
        </ul>
        <p class="vl-close-line">${escapeHtml(t.pain.close)}</p>
      </div>
    </section>

    <section class="vl-section" id="value" aria-labelledby="value-title">
      <div class="vl-shell">
        <p class="vl-kicker">${escapeHtml(t.value.kicker)}</p>
        <h2 id="value-title">${escapeHtml(t.value.title)}</h2>
        <ul class="vl-value-grid">
          ${valueItems}
        </ul>
      </div>
    </section>

    <section class="vl-band vl-features" id="features" aria-labelledby="features-title">
      <div class="vl-shell">
        <p class="vl-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <p class="vl-lede">${escapeHtml(t.features.lede)}</p>
        <ul class="vl-cmd-grid">
          ${featureItems}
        </ul>
      </div>
    </section>

    <section class="vl-section vl-safety" id="safety" aria-labelledby="safety-title">
      <div class="vl-shell vl-safety-layout">
        <div class="vl-safety-stamp" aria-hidden="true">
          <span>DEFAULT</span>
          <strong>TRASH</strong>
          <em>not permanent</em>
        </div>
        <div>
          <p class="vl-kicker">${escapeHtml(t.safety.kicker)}</p>
          <h2 id="safety-title">${escapeHtml(t.safety.title)}</h2>
          <p class="vl-lede">${escapeHtml(t.safety.lede)}</p>
          <ul class="vl-audit-list">
            ${safetyItems}
          </ul>
          <p class="vl-close-line">${escapeHtml(t.safety.close)}</p>
        </div>
      </div>
    </section>

    <section class="vl-section" id="howto" aria-labelledby="howto-title">
      <div class="vl-shell">
        <p class="vl-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="vl-pipeline">
          ${howtoSteps}
        </ol>
        <p class="vl-close-line">${escapeHtml(t.howto.note)}</p>
      </div>
    </section>

    <section class="vl-install theme-dark" id="install" aria-labelledby="install-title">
      <div class="vl-shell">
        <p class="vl-kicker">${escapeHtml(t.install.kicker)}</p>
        <h2 id="install-title">${escapeHtml(t.install.title)}</h2>
        <div class="vl-term">
          <div class="vl-term-chrome">
            <span class="vl-plan-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${escapeHtml(t.install.pathLabel)}</span>
          </div>
          <pre class="vl-code" id="install-commands"><code>${escapeHtml(t.installCommands)}</code></pre>
        </div>
        <div class="vl-actions">
          <button type="button" class="vl-btn vl-btn-lg vl-btn-primary" data-copy="${escapeAttr(t.installCommands)}" data-copied-label="${escapeAttr(t.actions.copied)}">${escapeHtml(t.actions.copyInstall)}</button>
          <a class="vl-btn vl-btn-lg vl-btn-secondary" href="${escapeAttr(t.links.releases)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.openReleases)}</a>
          <a class="vl-btn vl-btn-lg vl-btn-secondary" href="${escapeAttr(t.links.protocol)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.readProtocol)}</a>
        </div>
        <p class="vl-alt">${escapeHtml(t.install.alt)}</p>
        <p class="vl-path-label">${escapeHtml(t.install.afterLabel)}</p>
        <pre class="vl-code vl-code-inline"><code>${escapeHtml(t.firstCommand)}</code></pre>
      </div>
    </section>

    <section class="vl-section" id="desktop" aria-labelledby="desktop-title">
      <div class="vl-shell vl-desktop-split">
        <div class="vl-desktop-copy">
          <p class="vl-kicker">${escapeHtml(t.desktop.kicker)}</p>
          <h2 id="desktop-title">${escapeHtml(t.desktop.title)}</h2>
          <p class="vl-lede">${escapeHtml(t.desktop.body)}</p>
          <p class="vl-close-line">${escapeHtml(t.desktop.note)}</p>
          <div class="vl-actions">
            <a class="vl-btn vl-btn-secondary" href="${escapeAttr(localePath(locale, t.links.voleMacos))}">${escapeHtml(t.actions.voleMacos)}</a>
          </div>
        </div>
        <aside class="vl-desktop-window" aria-label="${escapeAttr(t.desktop.window.aria)}">
          <div class="vl-plan-chrome">
            <span class="vl-plan-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <code class="vl-plan-file">${escapeHtml(t.desktop.window.title)}</code>
            <span class="vl-plan-badge">${escapeHtml(t.desktop.window.badge)}</span>
          </div>
          <div class="vl-desktop-stage">
            <p class="vl-desktop-stage-label">${escapeHtml(t.desktop.window.stage)}</p>
            <div class="vl-desktop-panel theme-dark">
              <p class="vl-desktop-metric">${escapeHtml(t.desktop.window.metric)}</p>
              <p class="vl-desktop-status">${escapeHtml(t.desktop.window.status)}</p>
            </div>
            <span class="vl-desktop-action" aria-hidden="true">${escapeHtml(t.desktop.window.action)}</span>
          </div>
        </aside>
      </div>
    </section>

    <section class="vl-section" id="compare" aria-labelledby="compare-title">
      <div class="vl-shell">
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
      </div>
    </section>

    <section class="vl-section vl-faq" id="faq" aria-labelledby="faq-title">
      <div class="vl-shell">
        <p class="vl-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="faq-title">${escapeHtml(t.faq.title)}</h2>
        <div class="vl-faq-list">
          ${faqItems}
        </div>
      </div>
    </section>

    <section class="vl-close" id="cta" aria-labelledby="close-title">
      <div class="vl-shell">
        <p class="vl-kicker">next</p>
        <h2 id="close-title">${escapeHtml(t.close.title)}</h2>
        <p>${escapeHtml(t.close.lead)}</p>
        <div class="vl-actions">
          <a class="vl-btn vl-btn-lg vl-btn-primary" href="#install">${escapeHtml(t.actions.installNow)}</a>
          <a class="vl-btn vl-btn-lg vl-btn-secondary" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.browseSource)}</a>
        </div>
      </div>
    </section>

    <div class="vl-shell">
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
