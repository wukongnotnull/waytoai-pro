import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getNiukxMessages } from '../../i18n/get-niukx-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildFaqPageLd, buildSoftwareApplicationLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'
import { renderNiukxFooter, renderNiukxTopbar } from './chrome.js'

const COPY_SCRIPT = `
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
`

function communityLink(t, className, label) {
  return `<a class="${className}" href="${escapeAttr(t.links.community)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.communityNiukx)}>${escapeHtml(label)}</a>`
}

function hostLink(className, label) {
  return `<a class="${className}" href="#install">${escapeHtml(label)}</a>`
}

function renderPain(items) {
  return items
    .map(
      (item, index) => `<li class="col-12 col-md-4">
            <span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')
}

function renderCapabilities(items) {
  return items
    .map(
      (item, index) => `<li>
        <span class="nx-capability-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
        </div>
      </li>`
    )
    .join('\n')
}

function renderHowto(steps) {
  return steps
    .map(
      (step, index) => `<li class="col-12 col-md-4">
            <span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <strong>${escapeHtml(step.strong)}</strong>
            <p>${escapeHtml(step.text)}</p>
          </li>`
    )
    .join('\n          ')
}

function renderTrust(items) {
  return items.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n          ')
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

function renderInstallHint(hint, links) {
  const docker = `<a href="${escapeAttr(links.dockerHub)}" rel="noopener noreferrer" target="_blank">Docker Hub</a>`
  const latest = `<a href="${escapeAttr(links.latestJson)}" rel="noopener noreferrer" target="_blank">latest.json</a>`
  return escapeHtml(hint).replaceAll('Docker Hub', docker).replaceAll('latest.json', latest)
}

export function niukxSeo(locale = DEFAULT_LOCALE) {
  const { niukxLanding: t } = getNiukxMessages(locale)
  const path = '/niukx/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('niukx'),
    jsonLd: [
      buildSoftwareApplicationLd({
        locale,
        path,
        name: 'NiukX',
        description: t.meta.description,
        applicationCategory: 'SocialNetworkingApplication',
        operatingSystem: 'Linux',
      }),
      buildFaqPageLd(t.faq.items),
    ],
    extraHead: SEO_VERIFICATION_COMMENT,
  })
}

export function renderNiukxBody(locale = DEFAULT_LOCALE) {
  const { niukxLanding: t, common } = getNiukxMessages(locale)
  const topbar = renderNiukxTopbar({
    locale,
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })
  const footer = renderNiukxFooter({
    locale,
    labels: t.footer,
  })

  return {
    bodyClass: 'ds-product nx-landing theme-light',
    html: `${topbar}
  <main>
    <section class="nx-hero" id="top" aria-label="${escapeAttr(t.productLabel)}">
      <div class="nx-shell ds-shell">
        <div class="nx-hero-copy">
          <p class="nx-hero-eyebrow">${escapeHtml(t.hero.eyebrow)}</p>
          <h1>${escapeHtml(t.hero.title)}</h1>
          <p class="nx-hero-lead">${escapeHtml(t.hero.lead)}</p>
          <div class="nx-actions">
            ${communityLink(t, 'btn btn-lg btn-primary', t.actions.enter)}
            ${hostLink('btn btn-lg btn-outline-light', t.actions.selfHost)}
          </div>
          <p class="nx-hero-trust">${escapeHtml(t.hero.trust)}</p>
          <img class="nx-constellation" src="/images/niukx/constellation.png" width="1106" height="348" alt="" aria-hidden="true">
        </div>
      </div>
    </section>

    <section class="nx-section nx-pain" id="pain" aria-labelledby="nx-pain-title">
      <div class="nx-shell ds-shell">
        <p class="nx-kicker ds-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="nx-pain-title">${escapeHtml(t.pain.title)}</h2>
        <p class="nx-lede ds-lede">${escapeHtml(t.pain.lede)}</p>
        <ol class="row g-4 list-unstyled">
          ${renderPain(t.pain.items)}
        </ol>
      </div>
    </section>

    <section class="nx-section nx-capabilities" id="capabilities" aria-labelledby="nx-capabilities-title">
      <div class="nx-shell ds-shell">
        <div class="row g-4 nx-capability-layout">
        <div class="col-12 col-lg-5">
          <p class="nx-kicker ds-kicker">${escapeHtml(t.capabilities.kicker)}</p>
          <h2 id="nx-capabilities-title">${escapeHtml(t.capabilities.title)}</h2>
        </div>
        <ol class="col-12 col-lg-7 nx-capability-list">${renderCapabilities(t.capabilities.items)}</ol>
        </div>
      </div>
    </section>

    <section class="nx-section nx-paths" id="paths" aria-labelledby="nx-paths-title">
      <div class="nx-shell ds-shell">
        <p class="nx-kicker ds-kicker">${escapeHtml(t.paths.kicker)}</p>
        <h2 id="nx-paths-title">${escapeHtml(t.paths.title)}</h2>
        <div class="row g-4">
          <article class="col-12 col-md-6">
            <h3>${escapeHtml(t.paths.joinTitle)}</h3>
            <p>${escapeHtml(t.paths.joinBody)}</p>
            ${communityLink(t, 'btn btn-lg btn-primary', t.actions.enter)}
          </article>
          <article class="col-12 col-md-6">
            <h3>${escapeHtml(t.paths.hostTitle)}</h3>
            <p>${escapeHtml(t.paths.hostBody)}</p>
            ${hostLink('btn btn-lg btn-outline-light', t.actions.goInstall)}
          </article>
        </div>
      </div>
    </section>

    <section class="nx-section nx-howto" id="howto" aria-labelledby="nx-howto-title">
      <div class="nx-shell ds-shell">
        <p class="nx-kicker ds-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="nx-howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="row g-4 list-unstyled">
          ${renderHowto(t.howto.steps)}
        </ol>
        <p class="nx-howto-note">${escapeHtml(t.howto.note)}</p>
      </div>
    </section>

    <section class="nx-section nx-install" id="install" aria-labelledby="nx-install-title">
      <div class="nx-shell ds-shell">
        <p class="nx-kicker ds-kicker">${escapeHtml(t.install.kicker)}</p>
        <h2 id="nx-install-title">${escapeHtml(t.install.title)}</h2>
        <pre class="nx-code"><code>${escapeHtml(t.installCommand)}</code></pre>
        <div class="nx-actions">
          <button type="button" class="btn btn-lg btn-primary" data-copy="${escapeAttr(t.installCommand)}" data-copied-label="${escapeAttr(t.actions.copied)}"${umamiEventAttr(TRACK_EVENT.installNiukx)}>${escapeHtml(t.actions.copyCommand)}</button>
          <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubNiukx)}>${escapeHtml(t.actions.openGithub)}</a>
          <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.dockerHub)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.dockerHubNiukx)}>${escapeHtml(t.actions.openDockerHub)}</a>
        </div>
        <p class="nx-install-hint">${renderInstallHint(t.install.hint, t.links)}</p>
      </div>
    </section>

    <section class="nx-section nx-trust" id="trust" aria-labelledby="nx-trust-title">
      <div class="nx-shell ds-shell">
        <p class="nx-kicker ds-kicker">${escapeHtml(t.trust.kicker)}</p>
        <h2 id="nx-trust-title">${escapeHtml(t.trust.title)}</h2>
        <ul>
          ${renderTrust(t.trust.items)}
        </ul>
      </div>
    </section>

    <section class="nx-section nx-faq" id="faq" aria-labelledby="nx-faq-title">
      <div class="nx-shell ds-shell">
        <p class="nx-kicker ds-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="nx-faq-title">${escapeHtml(t.faq.title)}</h2>
        <div class="ds-faq">
          ${renderFaq(t.faq.items)}
        </div>
      </div>
    </section>

    <section class="nx-close theme-dark" id="cta" aria-labelledby="nx-close-title">
      <div class="nx-shell ds-shell">
        <p class="nx-kicker ds-kicker">${escapeHtml(t.close.kicker)}</p>
        <h2 id="nx-close-title">${escapeHtml(t.close.title)}</h2>
        <p class="nx-lede ds-lede">${escapeHtml(t.close.lead)}</p>
        <div class="nx-actions">
          ${communityLink(t, 'btn btn-lg btn-primary', t.actions.enter)}
          ${hostLink('btn btn-lg btn-outline-light', t.actions.selfHost)}
        </div>
      </div>
    </section>
    <div class="nx-shell ds-shell">${footer}</div>
  </main>
  <script>${COPY_SCRIPT}</script>`,
  }
}

export function buildNiukxLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderNiukxBody(locale)
  return renderDocument({
    locale,
    seo: niukxSeo(locale),
    cssNames: ['ds-core', 'niukx-landing'],
    bodyClass,
    body: html,
  })
}
