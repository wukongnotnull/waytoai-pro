import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getWukongCodeMessages } from '../../i18n/get-wukong-code-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildProductPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'
import { renderWukongCodeFooter, renderWukongCodeTopbar } from './chrome.js'
import { renderWukongCodeInteractionScript } from './interactions.js'
import { ogImageUrl } from '../../seo/og-image.js'

function renderPipeline(stages, tddStatesAria) {
  return stages
    .map((stage, index) => {
      const detailId = `wc-stage-${stage.key}`
      const states = stage.states
        ? `<ul class="wc-tdd-states" aria-label="${escapeAttr(tddStatesAria)}">${stage.states
            .map((state) => `<li>${escapeHtml(state)}</li>`)
            .join('')}</ul>`
        : ''
      const status = stage.status
        ? `<span class="wc-stage-status">${escapeHtml(stage.status)}</span>`
        : ''

      return `<li class="wc-stage" data-stage="${escapeAttr(stage.key)}" data-expanded="false">
        <span class="wc-stage-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <button class="wc-stage-trigger" type="button" aria-expanded="false" disabled aria-controls="${escapeAttr(detailId)}">
          <span class="wc-stage-title">${escapeHtml(stage.title)}</span>
          <span class="wc-stage-output">${escapeHtml(stage.output)}</span>
        </button>
        <div class="wc-stage-detail" id="${escapeAttr(detailId)}">
          <div><p>${escapeHtml(stage.detail)}</p>${states}${status}</div>
        </div>
      </li>`
    })
    .join('\n')
}

function renderCapabilities(items) {
  return items
    .map(
      (item, index) => `<li class="col-12 col-md-6">
        <span class="wc-capability-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
        </div>
      </li>`
    )
    .join('\n')
}

function renderCompareRows(rows, headers) {
  return rows
    .map(
      (row) => `<tr>
        <th scope="row">${escapeHtml(row.dimension)}</th>
        <td data-label="prompt" data-header="${escapeAttr(headers.prompt)}">${escapeHtml(row.prompt)}</td>
        <td data-label="wukong" data-header="${escapeAttr(headers.wukong)}">${escapeHtml(row.wukong)}</td>
      </tr>`
    )
    .join('\n')
}

function renderDesignPreview(preview, state) {
  const items = preview.items
    .map(
      (item) => `<li>
        <span>${escapeHtml(item.label)}</span>
        <strong>${escapeHtml(item[state])}</strong>
      </li>`
    )
    .join('\n')

  return `<div class="wc-design-metric">
    <span>${escapeHtml(preview.metric)}</span>
    <div><strong>${escapeHtml(preview.value)}</strong><small>${escapeHtml(preview.delta)}</small></div>
  </div>
  <h3 class="wc-design-preview-title">${escapeHtml(preview.title)}</h3>
  <ul class="wc-design-activity">${items}</ul>`
}

export function wukongCodeSeo(locale = DEFAULT_LOCALE) {
  const { wukongCodeLanding: t } = getWukongCodeMessages(locale)
  const path = '/wukong-code/'
  return `<script>document.documentElement.classList.add('wc-js')</script>
  ${renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('wukong-code'),
    jsonLd: buildProductPageLd({
      locale,
      path,
      name: 'Wukong Code',
      description: t.meta.description,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cross-platform',
      brandHomeLabel: t.brandHomeLabel,
      productLabel: t.productLabel,
    }),
    extraHead: SEO_VERIFICATION_COMMENT,
  })}`
}

export function renderWukongCodeBody(locale = DEFAULT_LOCALE) {
  const { wukongCodeLanding: t, common } = getWukongCodeMessages(locale)
  const topbar = renderWukongCodeTopbar({
    locale,
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })
  const footer = renderWukongCodeFooter({
    locale,
    labels: t.footer,
  })

  const painItems = t.pain.items
    .map(
      (item, index) =>
        `<li class="col-12 col-md-6"><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><p>${escapeHtml(item)}</p></li>`
    )
    .join('\n')
  const evidenceLines = t.evidence.lines
    .map((line) => `<li><code>${escapeHtml(line)}</code></li>`)
    .join('\n')
  const evidenceChecks = t.evidence.checks
    .map(
      (check) =>
        `<li><span>${escapeHtml(check.label)}</span><strong>${escapeHtml(check.value)}</strong></li>`
    )
    .join('\n')
  const designStages = t.productDesign.stages
    .map(
      (stage, index) => `<li class="col-12 wc-design-stage">
        <span class="wc-design-stage-label">${String(index + 1).padStart(2, '0')} · ${escapeHtml(stage.label)}</span>
        <strong>${escapeHtml(stage.title)}</strong>
      </li>`
    )
    .join('\n')
  const environmentItems = t.environments.items
    .map(
      (item, index) =>
        `<li class="col-12 col-md-6 col-lg-3"><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${escapeHtml(item)}</li>`
    )
    .join('\n')

  return {
    bodyClass: 'ds-product wc-landing theme-light',
    html: `${topbar}
  <main>
    <section class="wc-hero" id="top" aria-label="${escapeAttr(t.productLabel)}">
      <div class="wc-shell ds-shell">
        <div class="wc-hero-copy">
          <p class="wc-hero-eyebrow">${escapeHtml(t.hero.eyebrow)}</p>
          <h1>${escapeHtml(t.hero.title)}</h1>
          <p class="wc-hero-lead">${escapeHtml(t.hero.lead)}</p>
          <p class="wc-hero-detail">${escapeHtml(t.hero.detail)}</p>
          <div class="wc-actions">
            <a class="btn btn-lg btn-primary" href="${escapeAttr(t.links.install)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.installWukongCode)}>${escapeHtml(t.actions.install)}</a>
            <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubWukongCode)}>${escapeHtml(t.actions.github)}</a>
          </div>
          <p class="wc-hero-trust">${escapeHtml(t.hero.trust)}</p>
        </div>
        <div class="wc-pipeline-wrap">
          <ol class="wc-pipeline" aria-label="${escapeAttr(t.pipeline.aria)}">
            ${renderPipeline(t.pipeline.stages, t.pipeline.tddStatesAria)}
          </ol>
          <p class="wc-pipeline-fallback">${escapeHtml(t.pipeline.fallback)}</p>
        </div>
      </div>
    </section>

    <section class="wc-section wc-pain" id="pain" aria-labelledby="wc-pain-title">
      <div class="wc-shell ds-shell">
        <p class="wc-kicker ds-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="wc-pain-title">${escapeHtml(t.pain.title)}</h2>
        <ol class="row g-4 list-unstyled wc-pain-list ds-boxed-row">${painItems}</ol>
      </div>
    </section>

    <section class="wc-section" id="capabilities" aria-labelledby="wc-capabilities-title">
      <div class="wc-shell ds-shell">
        <p class="wc-kicker ds-kicker">${escapeHtml(t.capabilities.kicker)}</p>
        <h2 id="wc-capabilities-title">${escapeHtml(t.capabilities.title)}</h2>
        <ol class="row g-4 list-unstyled wc-capability-list ds-boxed-row">${renderCapabilities(t.capabilities.items)}</ol>
      </div>
    </section>

    <section class="wc-evidence theme-dark" id="delivery" aria-labelledby="wc-delivery-title">
      <div class="wc-shell ds-shell">
        <div class="row g-4 wc-evidence-grid">
        <div class="col-12 col-lg-3 wc-evidence-copy">
          <p class="wc-kicker ds-kicker">${escapeHtml(t.evidence.kicker)}</p>
          <h2 id="wc-delivery-title">${escapeHtml(t.evidence.title)}</h2>
          <p class="wc-section-lead ds-lede">${escapeHtml(t.evidence.lead)}</p>
        </div>
        <div class="col-12 col-lg-6 wc-terminal" aria-label="${escapeAttr(t.evidence.title)}">
          <p class="wc-terminal-head"><code>${escapeHtml(t.evidence.command)}</code></p>
          <ol>${evidenceLines}</ol>
        </div>
        <aside class="col-12 col-lg-3 wc-verification" aria-label="${escapeAttr(t.evidence.checksAria)}">
          <ul>${evidenceChecks}</ul>
        </aside>
        </div>
      </div>
    </section>

    <section class="wc-section" id="product-design" aria-labelledby="wc-product-design-title">
      <div class="wc-shell ds-shell">
        <div class="row g-4 wc-design-layout">
        <div class="col-12 col-lg-5">
          <p class="wc-kicker ds-kicker">${escapeHtml(t.productDesign.kicker)}</p>
          <h2 id="wc-product-design-title">${escapeHtml(t.productDesign.title)}</h2>
          <p class="wc-section-lead ds-lede">${escapeHtml(t.productDesign.lead)}</p>
          <ol class="row g-3 list-unstyled wc-design-stages ds-boxed-row">${designStages}</ol>
        </div>
        <div class="col-12 col-lg-7">
        <div class="row g-3 wc-design-compare" data-compare-state="split">
          <div class="col-12 text-end">
          <button type="button" class="wc-compare-toggle" aria-pressed="false" disabled>${escapeHtml(t.productDesign.toggleLabel)}</button>
          </div>
          <div class="col-12 col-md-6 wc-design-panel" data-view="mock">
            <span class="wc-design-panel-label">${escapeHtml(t.productDesign.mockLabel)}</span>
            ${renderDesignPreview(t.productDesign.preview, 'mock')}
          </div>
          <div class="col-12 col-md-6 wc-design-panel" data-view="render">
            <span class="wc-design-panel-label">${escapeHtml(t.productDesign.renderLabel)}</span>
            ${renderDesignPreview(t.productDesign.preview, 'render')}
          </div>
        </div>
        </div>
        </div>
      </div>
    </section>

    <section class="wc-section" id="compare" aria-labelledby="wc-compare-title">
      <div class="wc-shell ds-shell">
        <p class="wc-kicker ds-kicker">${escapeHtml(t.compare.kicker)}</p>
        <h2 id="wc-compare-title">${escapeHtml(t.compare.title)}</h2>
        <div class="wc-table-wrap">
          <table class="wc-compare-table">
            <caption>${escapeHtml(t.compare.caption)}</caption>
            <thead><tr>
              <th scope="col">${escapeHtml(t.compare.headers.dimension)}</th>
              <th scope="col">${escapeHtml(t.compare.headers.prompt)}</th>
              <th scope="col">${escapeHtml(t.compare.headers.wukong)}</th>
            </tr></thead>
            <tbody>${renderCompareRows(t.compare.rows, t.compare.headers)}</tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="wc-section wc-environments" id="environments" aria-labelledby="wc-environments-title">
      <div class="wc-shell ds-shell">
        <p class="wc-kicker ds-kicker">${escapeHtml(t.environments.kicker)}</p>
        <h2 id="wc-environments-title">${escapeHtml(t.environments.title)}</h2>
        <p class="wc-section-lead ds-lede">${escapeHtml(t.environments.lead)}</p>
        <ol class="row g-4 list-unstyled wc-environment-list ds-boxed-row">${environmentItems}</ol>
      </div>
    </section>

    <section class="wc-close theme-dark" id="cta" aria-labelledby="wc-close-title">
      <div class="wc-shell ds-shell">
        <div class="row g-4 wc-close-grid">
        <div class="col-12 col-lg-7">
          <p class="wc-kicker ds-kicker">${escapeHtml(t.close.kicker)}</p>
          <h2 id="wc-close-title">${escapeHtml(t.close.title)}</h2>
          <p class="wc-section-lead ds-lede">${escapeHtml(t.close.lead)}</p>
          <div class="wc-actions wc-actions-start">
            <a class="btn btn-lg btn-primary" href="${escapeAttr(t.links.install)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.installWukongCode)}>${escapeHtml(t.actions.installFull)}</a>
            <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubWukongCode)}>${escapeHtml(t.actions.github)}</a>
          </div>
        </div>
        <p class="col-12 col-lg-5 wc-close-statement">${escapeHtml(t.close.statement)}</p>
        </div>
      </div>
    </section>
    <div class="wc-shell ds-shell">${footer}</div>
  </main>
  <script>${renderWukongCodeInteractionScript()}</script>`,
  }
}

export function buildWukongCodeLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderWukongCodeBody(locale)
  return renderDocument({
    locale,
    seo: wukongCodeSeo(locale),
    cssNames: ['ds-core', 'wukong-code-landing'],
    bodyClass,
    body: html,
  })
}
