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

export function buildQnotoLanding(locale = DEFAULT_LOCALE) {
  const { qnotoLanding: t, common } = getQnotoMessages(locale)
  const lang = htmlLang(locale)

  const howtoSteps = t.howto.steps
    .map(
      (step) =>
        `<li><strong>${escapeHtml(step.strong)}</strong> — ${escapeHtml(step.text)}</li>`
    )
    .join('\n          ')

  const features = t.features.items
    .map(
      (item) => `<li>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </li>`
    )
    .join('\n          ')

  const dataBullets = t.data.bullets
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join('\n          ')

  const requirementRows = t.requirements.rows
    .map(
      (row) => `<tr>
              <th scope="row">${escapeHtml(row.item)}</th>
              <td>${escapeHtml(row.detail)}</td>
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
  <link href="/css/qnoto-landing.css" rel="stylesheet">
</head>
<body class="qnoto-landing">
  ${topbar}

  <main>
    <section class="qnoto-hero" id="top" aria-labelledby="qnoto-brand">
      <div class="qnoto-shell qnoto-hero-copy">
        <p class="qnoto-hero-brand" id="qnoto-brand">${escapeHtml(t.productLabel)}</p>
        <p class="qnoto-hero-eyebrow">${escapeHtml(t.heroEyebrow)}</p>
      </div>

      <div class="qnoto-notch" aria-label="${escapeAttr(t.notchAria)}">
        <div class="qnoto-notch-meta qnoto-shell">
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

      <div class="qnoto-shell qnoto-hero-body">
        <h1>${escapeHtml(t.heroH1)}</h1>
        <p class="qnoto-hero-lead">${escapeHtml(t.heroLead)}</p>
        <div class="qnoto-actions">
          <a class="qnoto-btn qnoto-btn-primary" href="${escapeAttr(QNOTO_PUBLIC_DMG_HREF)}" download="${escapeAttr(QNOTO_DOWNLOAD_FILENAME)}">${escapeHtml(t.actions.download)}</a>
        </div>
        <p class="qnoto-hero-trust">${escapeHtml(t.heroTrust)}</p>
      </div>
    </section>

    <div class="qnoto-shell">
      <section class="qnoto-section" id="pain" aria-labelledby="pain-title">
        <p class="qnoto-kicker">${escapeHtml(t.pain.kicker)}</p>
        <h2 id="pain-title">${escapeHtml(t.pain.title)}</h2>
        <p class="qnoto-lede">${escapeHtml(t.pain.lede)}</p>
        <p>${escapeHtml(t.pain.close)}</p>
      </section>

      <section class="qnoto-section" id="howto" aria-labelledby="howto-title">
        <p class="qnoto-kicker">${escapeHtml(t.howto.kicker)}</p>
        <h2 id="howto-title">${escapeHtml(t.howto.title)}</h2>
        <ol class="qnoto-steps">
          ${howtoSteps}
        </ol>
      </section>

      <section class="qnoto-section" id="features" aria-labelledby="features-title">
        <p class="qnoto-kicker">${escapeHtml(t.features.kicker)}</p>
        <h2 id="features-title">${escapeHtml(t.features.title)}</h2>
        <p class="qnoto-lede">${escapeHtml(t.features.lede)}</p>
        <ul class="qnoto-feature-list">
          ${features}
        </ul>
      </section>

      <section class="qnoto-section" id="data" aria-labelledby="data-title">
        <p class="qnoto-kicker">${escapeHtml(t.data.kicker)}</p>
        <h2 id="data-title">${escapeHtml(t.data.title)}</h2>
        <p class="qnoto-lede">${escapeHtml(t.data.lede)}</p>
        <ul class="qnoto-privacy-list">
          ${dataBullets}
        </ul>
      </section>

      <section class="qnoto-section" id="personalize" aria-labelledby="personalize-title">
        <p class="qnoto-kicker">${escapeHtml(t.personalize.kicker)}</p>
        <h2 id="personalize-title">${escapeHtml(t.personalize.title)}</h2>
        <p>${escapeHtml(t.personalize.body)}</p>
      </section>

      <section class="qnoto-section" id="requirements" aria-labelledby="requirements-title">
        <p class="qnoto-kicker">${escapeHtml(t.requirements.kicker)}</p>
        <h2 id="requirements-title">${escapeHtml(t.requirements.title)}</h2>
        <table class="qnoto-table">
          <thead>
            <tr>
              <th scope="col">${escapeHtml(t.requirements.headers.item)}</th>
              <th scope="col">${escapeHtml(t.requirements.headers.detail)}</th>
            </tr>
          </thead>
          <tbody>
            ${requirementRows}
          </tbody>
        </table>
      </section>

      <section class="qnoto-section qnoto-faq" id="faq" aria-labelledby="faq-title">
        <p class="qnoto-kicker">${escapeHtml(t.faq.kicker)}</p>
        <h2 id="faq-title">${escapeHtml(t.faq.title)}</h2>
        ${faqItems}
      </section>

      <section class="qnoto-close" id="download" aria-labelledby="close-title">
        <div class="qnoto-close-notch" aria-hidden="true">
          <span></span>
        </div>
        <h2 id="close-title">${escapeHtml(t.close.title)}</h2>
        <p>${escapeHtml(t.close.lead)}</p>
        <div class="qnoto-actions">
          <a class="qnoto-btn qnoto-btn-primary" href="${escapeAttr(QNOTO_PUBLIC_DMG_HREF)}" download="${escapeAttr(QNOTO_DOWNLOAD_FILENAME)}">${escapeHtml(t.actions.downloadNow)}</a>
        </div>
      </section>

      ${footer}
    </div>
  </main>
</body>
</html>
`
}
