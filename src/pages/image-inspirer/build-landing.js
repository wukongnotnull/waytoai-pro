import { escapeAttr, escapeHtml } from '../../components/html.js'
import { fontLinksHtml } from '../../i18n/fonts.js'
import { getImageInspirerMessages } from '../../i18n/get-image-inspirer-messages.js'
import { DEFAULT_LOCALE, htmlLang } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildFaqPageLd, buildSoftwareApplicationLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { SEO_VERIFICATION_COMMENT } from '../../seo/site.js'
import { productCssLinks } from '../../styles/product-css.js'
import { renderImageInspirerFooter, renderImageInspirerTopbar } from './chrome.js'

function padIdx(index) {
  return String(index + 1).padStart(2, '0')
}

export function buildImageInspirerLanding(locale = DEFAULT_LOCALE) {
  const { imageInspirerLanding: t, common } = getImageInspirerMessages(locale)
  const path = '/image-inspirer/'
  const seo = renderSeoHead({
    locale,
    path,
    title: t.meta.title,
    description: t.meta.description,
    ogImage: ogImageUrl('image-inspirer'),
    jsonLd: [
      buildSoftwareApplicationLd({
        locale,
        path,
        name: 'Image Inspirer',
        description: t.meta.description,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Cross-platform',
      }),
      buildFaqPageLd(t.faq.items),
    ],
    extraHead: SEO_VERIFICATION_COMMENT,
  })
  const topbar = renderImageInspirerTopbar({
    locale,
    brandHomeLabel: t.brandHomeLabel,
    productLabel: t.productLabel,
    langSwitcher: common.langSwitcher,
  })
  const footer = renderImageInspirerFooter({ locale, labels: t.footer })

  const painItems = t.pain.items
    .map(
      (item, index) =>
        `<li><span aria-hidden="true">${padIdx(index)}</span><p>${escapeHtml(item)}</p></li>`
    )
    .join('\n')

  const capabilityItems = t.capabilities.items
    .map(
      (item, index) => `<li>
        <span class="ii-capability-number" aria-hidden="true">${padIdx(index)}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
        </div>
      </li>`
    )
    .join('\n')

  const categoryItems = t.categories.items
    .map(
      (item, index) => `<li>
        <span class="ii-cat-idx" aria-hidden="true">${padIdx(index)}</span>
        <strong class="ii-cat-count">${escapeHtml(item.count)}</strong>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </li>`
    )
    .join('\n')

  const howtoItems = t.howto.items
    .map(
      (item, index) => `<li>
        <span class="ii-howto-idx" aria-hidden="true">${padIdx(index)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </li>`
    )
    .join('\n')

  const promptItems = t.install.prompts
    .map((prompt) => `<li><code>${escapeHtml(prompt)}</code></li>`)
    .join('\n')

  const principleItems = t.principles.items
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.strong)}</strong><span>${escapeHtml(item.text)}</span></li>`
    )
    .join('\n')

  const faqItems = t.faq.items
    .map(
      (item) => `<details>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
    )
    .join('\n        ')

  return `<!DOCTYPE html>
<html lang="${escapeAttr(htmlLang(locale))}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.svg">
  ${seo}
  ${fontLinksHtml(locale)}
  ${productCssLinks(['product-base', 'image-inspirer-landing'])}
</head>
<body class="ii-landing theme-light">
  ${topbar}
  <main>
    <section class="ii-hero" id="top" aria-label="${escapeAttr(t.hero.aria)}">
      <div class="ii-shell ii-hero-grid">
        <div class="ii-hero-copy">
          <p class="ii-hero-eyebrow">${escapeHtml(t.hero.eyebrow)}</p>
          <h1>${escapeHtml(t.hero.title)}</h1>
          <p class="ii-hero-lead">${escapeHtml(t.hero.lead)}</p>
          <p class="ii-hero-detail">${escapeHtml(t.hero.detail)}</p>
          <div class="ii-actions">
            <a class="ii-button ii-button-primary" href="#install">${escapeHtml(t.actions.install)}</a>
            <a class="ii-button ii-button-secondary" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.github)}</a>
          </div>
          <p class="ii-hero-trust">${escapeHtml(t.hero.trust)}</p>
        </div>
        <aside class="ii-demo" aria-label="${escapeAttr(t.hero.demoAria)}">
          <div class="ii-demo-chrome">
            <span class="ii-demo-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${escapeHtml(t.hero.demoChrome)}</span>
          </div>
          <p class="ii-demo-turn ii-demo-user"><span>${escapeHtml(t.hero.demoUserRole)}</span>${escapeHtml(t.hero.demoUser)}</p>
          <p class="ii-demo-turn ii-demo-skill"><span>${escapeHtml(t.hero.demoSkillRole)}</span>${escapeHtml(t.hero.demoSkill)}</p>
          <figure class="ii-demo-case">
            <span>${escapeHtml(t.hero.demoCaseMeta)}</span>
            <strong>${escapeHtml(t.hero.demoCaseTitle)}</strong>
            <p>${escapeHtml(t.hero.demoCaseBody)}</p>
          </figure>
        </aside>
      </div>
    </section>

    <section class="ii-section ii-pain" id="pain" aria-labelledby="ii-pain-title">
      <div class="ii-shell ii-editorial">
        <p class="ii-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="ii-pain-title">${escapeHtml(t.pain.title)}</h2>
        <ol class="ii-pain-list">${painItems}</ol>
        <p class="ii-section-close">${escapeHtml(t.pain.close)}</p>
      </div>
    </section>

    <section class="ii-section" id="capabilities" aria-labelledby="ii-capabilities-title">
      <div class="ii-shell ii-capability-layout">
        <div class="ii-capability-head">
          <p class="ii-kicker">${escapeHtml(t.capabilities.kicker)}</p>
          <h2 id="ii-capabilities-title">${escapeHtml(t.capabilities.title)}</h2>
        </div>
        <ol class="ii-capability-list">${capabilityItems}</ol>
      </div>
    </section>

    <section class="ii-section ii-categories" id="categories" aria-labelledby="ii-categories-title">
      <div class="ii-shell">
        <p class="ii-kicker">${escapeHtml(t.categories.kicker)}</p>
        <h2 id="ii-categories-title">${escapeHtml(t.categories.title)}</h2>
        <p class="ii-section-lead">${escapeHtml(t.categories.lead)}</p>
        <ol class="ii-category-grid">${categoryItems}</ol>
        <p class="ii-category-total"><span>${escapeHtml(t.categories.totalLabel)}</span> <strong>${escapeHtml(t.categories.total)}</strong></p>
      </div>
    </section>

    <section class="ii-section" id="howto" aria-labelledby="ii-howto-title">
      <div class="ii-shell">
        <p class="ii-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="ii-howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="ii-howto-list">${howtoItems}</ol>
      </div>
    </section>

    <section class="ii-install theme-dark" id="install" aria-labelledby="ii-install-title">
      <div class="ii-shell">
        <p class="ii-kicker">${escapeHtml(t.install.kicker)}</p>
        <h2 id="ii-install-title">${escapeHtml(t.install.title)}</h2>
        <div class="ii-term">
          <div class="ii-term-chrome">
            <span class="ii-demo-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${escapeHtml(t.install.termLabel)}</span>
          </div>
          <pre class="ii-code" id="install-commands"><code>${escapeHtml(t.installCommand)}</code></pre>
        </div>
        <div class="ii-actions ii-actions-start">
          <button type="button" class="ii-button ii-button-primary" data-copy="${escapeAttr(t.installCommand)}" data-copied-label="${escapeAttr(t.actions.copied)}">${escapeHtml(t.actions.copy)}</button>
          <a class="ii-button ii-button-secondary" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.github)}</a>
        </div>
        <p class="ii-install-alt">${escapeHtml(t.install.alt)}</p>
        <p class="ii-path-label">${escapeHtml(t.install.pathLabel)}</p>
        <ul class="ii-prompt-list">${promptItems}</ul>
      </div>
    </section>

    <section class="ii-section" id="principles" aria-labelledby="ii-principles-title">
      <div class="ii-shell">
        <p class="ii-kicker">${escapeHtml(t.principles.kicker)}</p>
        <h2 id="ii-principles-title">${escapeHtml(t.principles.title)}</h2>
        <ul class="ii-principle-list">${principleItems}</ul>
      </div>
    </section>

    <section class="ii-section ii-faq" id="faq" aria-labelledby="ii-faq-title">
      <div class="ii-shell">
        <p class="ii-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="ii-faq-title">${escapeHtml(t.faq.title)}</h2>
        <div class="ii-faq-list">
          ${faqItems}
        </div>
      </div>
    </section>

    <section class="ii-close theme-dark" id="cta" aria-labelledby="ii-close-title">
      <div class="ii-shell ii-close-grid">
        <div>
          <p class="ii-kicker">${escapeHtml(t.close.kicker)}</p>
          <h2 id="ii-close-title">${escapeHtml(t.close.title)}</h2>
          <p class="ii-section-lead">${escapeHtml(t.close.lead)}</p>
          <div class="ii-actions ii-actions-start">
            <a class="ii-button ii-button-primary" href="#install">${escapeHtml(t.actions.installFull)}</a>
            <a class="ii-button ii-button-secondary" href="${escapeAttr(t.links.github)}" rel="noopener noreferrer" target="_blank">${escapeHtml(t.actions.github)}</a>
          </div>
        </div>
        <p class="ii-close-statement">${escapeHtml(t.close.statement)}</p>
      </div>
    </section>
    <div class="ii-shell">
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
</html>`
}
