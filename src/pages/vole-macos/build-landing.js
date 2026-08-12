import { escapeAttr, escapeHtml } from '../../components/html.js'
import { fontLinksHtml } from '../../i18n/fonts.js'
import { getVoleMacosMessages } from '../../i18n/get-vole-macos-messages.js'
import { htmlLang } from '../../i18n/locales.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { localePath } from '../../i18n/paths.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildSoftwareApplicationLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderVoleMacosFooter, renderVoleMacosTopbar } from './chrome.js'

export function buildVoleMacosLanding(locale = DEFAULT_LOCALE) {
  const { voleMacosLanding: t, common } = getVoleMacosMessages(locale)
  const lang = htmlLang(locale)
  const cliHref = localePath(locale, t.links.cli)

  const guiRows = t.guiPreview.rows
    .map((row) => {
      const checkedClass = row.checked ? ' is-checked' : ''
      const mark = row.checked ? '✓' : ''
      return `<li class="vm-gui-row${checkedClass}">
              <span class="vm-gui-check" aria-hidden="true">${mark}</span>
              <code class="vm-gui-path">${escapeHtml(row.path)}</code>
              <span class="vm-gui-size">${escapeHtml(row.size)}</span>
            </li>`
    })
    .join('\n            ')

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
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const howtoSteps = t.howto.steps
    .map(
      (step, i) => `<li>
            <span class="vm-pipe-num" aria-hidden="true">${i + 1}</span>
            <strong>${escapeHtml(step.strong)}</strong>
            <p>${escapeHtml(step.text)}</p>
          </li>`
    )
    .join('\n          ')

  const safetyItems = t.safety.items
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.strong)}</strong><span>${escapeHtml(item.text)}</span></li>`
    )
    .join('\n          ')

  const privacyBadges = t.privacy.badges
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join('\n            ')

  const audienceItems = t.audience.items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('\n          ')

  const compareItems = t.compare.items
    .map(
      (item) => `<li>
            <span class="vm-compare-before">${escapeHtml(item.before)}</span>
            <span class="vm-compare-after">${escapeHtml(item.after)}</span>
          </li>`
    )
    .join('\n          ')

  const faqItems = t.faq.items
    .map(
      (item) => `<details>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
    )
    .join('\n        ')

  const topbar = renderVoleMacosTopbar({
    locale,
    page: '/vole-macos/',
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })

  const footer = renderVoleMacosFooter({
    locale,
    labels: t.footer,
    tagline: t.footer.tagline,
  })

  const path = '/vole-macos/'
  const seo = renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    jsonLd: buildSoftwareApplicationLd({
      locale,
      path,
      description: t.meta.description,
      name: 'Vole for macOS',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS',
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })

  const gui = t.guiPreview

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
  <link href="/css/vole-macos-landing.css" rel="stylesheet">
</head>
<body class="vm-landing theme-light">
  ${topbar}

  <main>
    <section class="vm-hero" id="top" aria-labelledby="vm-brand">
      <div class="vm-shell vm-hero-grid">
        <div class="vm-hero-copy">
          <div class="vm-hero-brand-row">
            <img class="vm-mascot" src="/images/vole-macos/mascot.png" width="72" height="72" alt="${escapeAttr(t.mascotAlt)}">
            <p class="vm-hero-brand" id="vm-brand">${escapeHtml(t.productLabel)}</p>
          </div>
          <h1>${escapeHtml(t.heroH1)}</h1>
          <p class="vm-hero-lead">${escapeHtml(t.heroLead)}</p>
          <p class="vm-hero-note">${escapeHtml(t.heroNote)}</p>
          <div class="vm-actions">
            <a class="vm-btn vm-btn-lg vm-btn-primary" href="${escapeAttr(t.links.releases)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.download)}</a>
            <a class="vm-btn vm-btn-lg vm-btn-secondary" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.github)}</a>
          </div>
          <p class="vm-trust">${escapeHtml(t.trustBar)}</p>
        </div>

        <aside class="vm-gui-pane" aria-label="${escapeAttr(gui.aria)}">
          <div class="vm-gui-chrome">
            <span class="vm-gui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <code class="vm-gui-title">${escapeHtml(gui.title)}</code>
            <span class="vm-gui-badge">${escapeHtml(gui.badge)}</span>
          </div>
          <div class="vm-gui-body">
            <div class="vm-gui-meta">
              <p class="vm-gui-stage">${escapeHtml(gui.stage)}</p>
              <p class="vm-gui-metric">${escapeHtml(gui.metric)}</p>
            </div>
            <ul class="vm-gui-list" aria-hidden="true">
            ${guiRows}
            </ul>
            <p class="vm-gui-status">${escapeHtml(gui.status)}</p>
            <span class="vm-gui-action" aria-hidden="true">${escapeHtml(gui.action)}</span>
          </div>
          <p class="vm-gui-hint">${escapeHtml(gui.hint)}</p>
        </aside>
      </div>
    </section>

    <section class="vm-band" id="pain" aria-labelledby="pain-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="pain-title">${escapeHtml(t.pain.title)}</h2>
        <p class="vm-lede">${escapeHtml(t.pain.lede)}</p>
        <p class="vm-body">${escapeHtml(t.pain.body)}</p>
        <p class="vm-close-line">${escapeHtml(t.pain.close)}</p>
      </div>
    </section>

    <section class="vm-section" id="value" aria-labelledby="value-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.value.kicker)}</p>
        <h2 id="value-title">${escapeHtml(t.value.title)}</h2>
        <ul class="vm-value-grid">
          ${valueItems}
        </ul>
      </div>
    </section>

    <section class="vm-band" id="features" aria-labelledby="features-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <ul class="vm-feature-grid">
          ${featureItems}
        </ul>
      </div>
    </section>

    <section class="vm-section" id="howto" aria-labelledby="howto-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="vm-pipeline">
          ${howtoSteps}
        </ol>
        <p class="vm-close-line">${escapeHtml(t.howto.note)}</p>
      </div>
    </section>

    <section class="vm-section vm-safety" id="safety" aria-labelledby="safety-title">
      <div class="vm-shell vm-safety-layout">
        <div class="vm-safety-stamp" aria-hidden="true">
          <span>DEFAULT</span>
          <strong>TRASH</strong>
          <em>not permanent</em>
        </div>
        <div>
          <p class="vm-kicker">${escapeHtml(t.safety.kicker)}</p>
          <h2 id="safety-title">${escapeHtml(t.safety.title)}</h2>
          <ul class="vm-audit-list">
            ${safetyItems}
          </ul>
          <p class="vm-close-line">${escapeHtml(t.safety.close)}</p>
        </div>
      </div>
    </section>

    <section class="vm-band" id="privacy" aria-labelledby="privacy-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.privacy.kicker)}</p>
        <h2 id="privacy-title">${escapeHtml(t.privacy.title)}</h2>
        <p class="vm-lede">${escapeHtml(t.privacy.body)}</p>
        <ul class="vm-badge-row" aria-label="privacy traits">
            ${privacyBadges}
        </ul>
      </div>
    </section>

    <section class="vm-section" id="audience" aria-labelledby="audience-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.audience.kicker)}</p>
        <h2 id="audience-title">${escapeHtml(t.audience.title)}</h2>
        <ul class="vm-audience-list">
          ${audienceItems}
        </ul>
      </div>
    </section>

    <section class="vm-band" id="compare" aria-labelledby="compare-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.compare.kicker)}</p>
        <h2 id="compare-title">${escapeHtml(t.compare.title)}</h2>
        <ul class="vm-compare-list">
          ${compareItems}
        </ul>
        <p class="vm-close-line">${escapeHtml(t.compare.close)}</p>
      </div>
    </section>

    <section class="vm-section vm-faq" id="faq" aria-labelledby="faq-title">
      <div class="vm-shell">
        <p class="vm-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="faq-title">${escapeHtml(t.faq.title)}</h2>
        <div class="vm-faq-list">
        ${faqItems}
        </div>
      </div>
    </section>

    <section class="vm-close" id="download" aria-labelledby="close-title">
      <div class="vm-shell">
        <p class="vm-kicker">next</p>
        <h2 id="close-title">${escapeHtml(t.close.title)}</h2>
        <p>${escapeHtml(t.close.lead)}</p>
        <div class="vm-actions">
          <a class="vm-btn vm-btn-lg vm-btn-primary" href="${escapeAttr(t.links.releases)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.downloadFull)}</a>
          <a class="vm-btn vm-btn-lg vm-btn-secondary" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.browseSource)}</a>
          <a class="vm-btn vm-btn-lg vm-btn-secondary" href="${escapeAttr(cliHref)}">${escapeHtml(t.actions.meetCli)}</a>
        </div>
        <p class="vm-trust">${escapeHtml(t.close.note)}</p>
      </div>
    </section>

    <div class="vm-shell">
      ${footer}
    </div>
  </main>
</body>
</html>
`
}
