import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getImageInspirerMessages } from '../../i18n/get-image-inspirer-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildProductPageLd } from '../../seo/json-ld.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { renderDocument } from '../document.js'
import { renderImageInspirerFooter, renderImageInspirerTopbar } from './chrome.js'
import { ogImageUrl } from '../../seo/og-image.js'

function renderPain(items) {
  return items
    .map(
      (item, index) =>
        `<li><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><p>${escapeHtml(item)}</p></li>`
    )
    .join('\n')
}

function renderCapabilities(items) {
  return items
    .map(
      (item, index) => `<li>
        <span class="ii-capability-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
        </div>
      </li>`
    )
    .join('\n')
}

function renderCategories(items) {
  return items
    .map(
      (item, index) => `<li class="col-12 col-md-6 col-lg-3">
        <span class="ii-cat-idx" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <strong class="ii-cat-count">${escapeHtml(item.count)}</strong>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.hint)}</p>
      </li>`
    )
    .join('\n')
}

function renderHowto(steps) {
  return steps
    .map(
      (step, index) => `<li class="col-12 col-md-4">
        <span class="ii-howto-idx" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <h3>${escapeHtml(step.strong)}</h3>
        <p>${escapeHtml(step.text)}</p>
      </li>`
    )
    .join('\n')
}

function renderPrinciples(items) {
  return items
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.strong)}</strong><span>${escapeHtml(item.text)}</span></li>`
    )
    .join('\n')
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

function renderPrompts(prompts) {
  return prompts.map((prompt) => `<li><code>${escapeHtml(prompt)}</code></li>`).join('\n')
}

export function imageInspirerSeo(locale = DEFAULT_LOCALE) {
  const { imageInspirerLanding: t } = getImageInspirerMessages(locale)
  const path = '/image-inspirer/'
  return renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('image-inspirer'),
    jsonLd: buildProductPageLd({
      locale,
      path,
      name: 'Image Inspirer',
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

export function renderImageInspirerBody(locale = DEFAULT_LOCALE) {
  const { imageInspirerLanding: t, common } = getImageInspirerMessages(locale)
  const topbar = renderImageInspirerTopbar({
    locale,
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })
  const footer = renderImageInspirerFooter({
    locale,
    labels: t.footer,
  })

  return {
    bodyClass: 'ds-product ii-landing theme-light',
    html: `${topbar}
  <main>
    <section class="ii-hero" id="top" aria-label="${escapeAttr(t.productLabel)}">
      <div class="ii-shell ds-shell">
        <div class="row g-4 ii-hero-grid">
        <div class="col-12 ii-hero-copy">
          <p class="ii-hero-eyebrow">${escapeHtml(t.hero.eyebrow)}</p>
          <h1>${escapeHtml(t.hero.title)}</h1>
          <p class="ii-hero-lead">${escapeHtml(t.hero.lead)}</p>
          <p class="ii-hero-detail">${escapeHtml(t.hero.detail)}</p>
          <div class="ii-actions">
            <a class="btn btn-lg btn-primary" href="#install">${escapeHtml(t.actions.install)}</a>
            <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubImageInspirer)}>${escapeHtml(t.actions.github)}</a>
          </div>
          <p class="ii-hero-trust">${escapeHtml(t.hero.trust)}</p>
        </div>
        <aside class="col-12 ii-demo" aria-label="${escapeAttr(t.demo.aria)}">
          <div class="ii-demo-chrome">
            <span class="ii-demo-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${escapeHtml(t.demo.chrome)}</span>
          </div>
          <p class="ii-demo-turn ii-demo-user"><span>${escapeHtml(t.demo.userLabel)}</span>${escapeHtml(t.demo.user)}</p>
          <p class="ii-demo-turn ii-demo-skill"><span>${escapeHtml(t.demo.skillLabel)}</span>${escapeHtml(t.demo.skill)}</p>
          <figure class="ii-demo-case">
            <span>${escapeHtml(t.demo.caseKicker)}</span>
            <strong>${escapeHtml(t.demo.caseTitle)}</strong>
            <p>${escapeHtml(t.demo.caseBody)}</p>
          </figure>
        </aside>
        </div>
      </div>
    </section>

    <section class="ii-section ii-pain" id="pain" aria-labelledby="ii-pain-title">
      <div class="ii-shell ds-shell ii-editorial">
        <p class="ii-kicker ds-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="ii-pain-title">${escapeHtml(t.pain.title)}</h2>
        <ol class="ii-pain-list">${renderPain(t.pain.items)}</ol>
        <p class="ii-section-close">${escapeHtml(t.pain.close)}</p>
      </div>
    </section>

    <section class="ii-section" id="capabilities" aria-labelledby="ii-capabilities-title">
      <div class="ii-shell ds-shell">
        <div class="row g-4 ii-capability-layout">
        <div class="col-12 col-lg-5 ii-capability-head">
          <p class="ii-kicker ds-kicker">${escapeHtml(t.capabilities.kicker)}</p>
          <h2 id="ii-capabilities-title">${escapeHtml(t.capabilities.title)}</h2>
        </div>
        <ol class="col-12 col-lg-7 ii-capability-list">${renderCapabilities(t.capabilities.items)}</ol>
        </div>
      </div>
    </section>

    <section class="ii-section ii-categories" id="categories" aria-labelledby="ii-categories-title">
      <div class="ii-shell ds-shell">
        <p class="ii-kicker ds-kicker">${escapeHtml(t.categories.kicker)}</p>
        <h2 id="ii-categories-title">${escapeHtml(t.categories.title)}</h2>
        <p class="ii-section-lead ds-lede">${escapeHtml(t.categories.lede)}</p>
        <ol class="row g-3 list-unstyled ii-category-grid ds-boxed-row">${renderCategories(t.categories.items)}</ol>
        <p class="ii-category-total"><span>${escapeHtml(t.categories.totalLabel)}</span> <strong>1538</strong></p>
      </div>
    </section>

    <section class="ii-section" id="howto" aria-labelledby="ii-howto-title">
      <div class="ii-shell ds-shell">
        <p class="ii-kicker ds-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="ii-howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="row g-4 list-unstyled ii-howto-list">${renderHowto(t.howto.steps)}</ol>
      </div>
    </section>

    <section class="ii-install theme-dark" id="install" aria-labelledby="ii-install-title">
      <div class="ii-shell ds-shell">
        <p class="ii-kicker ds-kicker">${escapeHtml(t.install.kicker)}</p>
        <h2 id="ii-install-title">${escapeHtml(t.install.title)}</h2>
        <div class="ii-term">
          <div class="ii-term-chrome">
            <span class="ii-demo-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${escapeHtml(t.install.pathLabel)}</span>
          </div>
          <pre class="ii-code" id="install-commands"><code>${escapeHtml(t.installCommand)}</code></pre>
        </div>
        <div class="ii-actions ii-actions-start">
          <button type="button" class="btn btn-lg btn-primary" data-copy="${escapeAttr(t.installCommand)}" data-copied-label="${escapeAttr(t.actions.copied)}"${umamiEventAttr(TRACK_EVENT.installImageInspirer)}>${escapeHtml(t.actions.copyInstall)}</button>
          <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubImageInspirer)}>${escapeHtml(t.actions.github)}</a>
        </div>
        <p class="ii-install-alt">${escapeHtml(t.install.alt)}</p>
        <p class="ii-path-label">${escapeHtml(t.install.afterLabel)}</p>
        <ul class="ii-prompt-list">${renderPrompts(t.install.prompts)}</ul>
      </div>
    </section>

    <section class="ii-section" id="principles" aria-labelledby="ii-principles-title">
      <div class="ii-shell ds-shell">
        <p class="ii-kicker ds-kicker">${escapeHtml(t.principles.kicker)}</p>
        <h2 id="ii-principles-title">${escapeHtml(t.principles.title)}</h2>
        <ul class="ii-principle-list">${renderPrinciples(t.principles.items)}</ul>
      </div>
    </section>

    <section class="ii-section ii-faq" id="faq" aria-labelledby="ii-faq-title">
      <div class="ii-shell ds-shell">
        <p class="ii-kicker ds-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="ii-faq-title">${escapeHtml(t.faq.title)}</h2>
        <div class="ds-faq">
          ${renderFaq(t.faq.items)}
        </div>
      </div>
    </section>

    <section class="ii-close theme-dark" id="cta" aria-labelledby="ii-close-title">
      <div class="ii-shell ds-shell">
        <div class="row g-4 ii-close-grid">
        <div class="col-12 col-lg-7">
          <p class="ii-kicker ds-kicker">${escapeHtml(t.close.kicker)}</p>
          <h2 id="ii-close-title">${escapeHtml(t.close.title)}</h2>
          <p class="ii-section-lead ds-lede">${escapeHtml(t.close.lead)}</p>
          <div class="ii-actions ii-actions-start">
            <a class="btn btn-lg btn-primary" href="#install">${escapeHtml(t.actions.installFull)}</a>
            <a class="btn btn-lg btn-outline-light" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank"${umamiEventAttr(TRACK_EVENT.githubImageInspirer)}>${escapeHtml(t.actions.github)}</a>
          </div>
        </div>
        <p class="col-12 col-lg-5 ii-close-statement">${escapeHtml(t.close.statement)}</p>
        </div>
      </div>
    </section>
    <div class="ii-shell ds-shell">${footer}</div>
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
  </script>`,
  }
}

export function buildImageInspirerLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderImageInspirerBody(locale)
  return renderDocument({
    locale,
    seo: imageInspirerSeo(locale),
    cssNames: ['ds-core', 'image-inspirer-landing'],
    bodyClass,
    body: html,
  })
}
