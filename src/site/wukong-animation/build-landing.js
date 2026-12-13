import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getWukongAnimationMessages } from '../../i18n/get-wukong-animation-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildSoftwareApplicationLd, buildFaqPageLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { renderDocument } from '../document.js'
import { renderWukongAnimationTopbar, renderWukongAnimationFooter } from './chrome.js'
import showcase from './showcase.json' with { type: 'json' }

const REPO = 'https://github.com/wukongnotnull/wukong-animation'
const PATH = '/wukong-animation/'
// Videos and posters live on the server outside the deployed site (docs/deploy.md).
export const MEDIA_BASE = '/media/wukong-animation/'
const INSTALL = ['/plugin marketplace add wukongnotnull/wukong-animation', '/plugin install wukong-animation@wukong-animation', '/wukong-animation:setup']
const e = escapeHtml

function external(href, label, event, className = '') {
  return `<a class="${escapeAttr(className)}" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer"${umamiEventAttr(event)}>${e(label)}</a>`
}

function actions(t) {
  return `<div class="wa-actions"><a class="btn btn-lg btn-primary" href="#showcase">${e(t.watch)}</a>${external(REPO, t.github, TRACK_EVENT.githubWukongAnimation, 'btn btn-lg btn-outline-light')}</div>`
}

function groups(t) {
  return showcase.categories
    .map((cat) => ({ cat, name: t.categories[cat], items: showcase.styles.filter((s) => s.category === cat).sort((a, b) => a.order - b.order) }))
    .filter((g) => g.items.length)
}

function card(style, locale) {
  const id = escapeAttr(style.id)
  return `<figure class="wa-film" id="style-${id}"><video controls preload="none" playsinline poster="${MEDIA_BASE}posters/${id}.jpg" src="${MEDIA_BASE}videos/${id}.mp4"></video><figcaption><a href="#style-${id}">${e(style.name[locale])}</a></figcaption></figure>`
}

function renderShowcase(t, locale) {
  const list = groups(t)
  return `<section class="wa-section ds-shell" id="showcase" aria-labelledby="wa-showcase-title"><p class="wa-eyebrow">02 / SHOWCASE</p><h2 id="wa-showcase-title">${e(t.showcaseTitle.replace('{count}', showcase.styles.length))}</h2><p class="wa-lead">${e(t.showcaseLead)}</p>
      <nav class="wa-cats" aria-label="${escapeAttr(t.watch)}">${list.map((g) => `<a href="#cat-${escapeAttr(g.cat)}">${e(g.name)} <span>${g.items.length}</span></a>`).join('')}</nav>
      ${list.map((g) => `<section class="wa-cat" id="cat-${escapeAttr(g.cat)}" aria-labelledby="wa-cat-${escapeAttr(g.cat)}"><h3 id="wa-cat-${escapeAttr(g.cat)}">${e(g.name)} <span>${g.items.length}</span></h3><div class="wa-grid">${g.items.map((s) => card(s, locale)).join('')}</div></section>`).join('\n      ')}
    </section>`
}

export function wukongAnimationSeo(locale = DEFAULT_LOCALE) {
  const { wukongAnimationLanding: t } = getWukongAnimationMessages(locale)
  return renderSeoHead({ locale, path: PATH, title: t.meta.title, description: t.meta.description,
    ogImage: ogImageUrl('wukong-animation'),
    jsonLd: [buildSoftwareApplicationLd({ locale, path: PATH, name: 'wukong-animation', description: t.meta.description, applicationCategory: 'MultimediaApplication', operatingSystem: 'Cross-platform' }), buildFaqPageLd(t.faq)],
  })
}

export function renderWukongAnimationBody(locale = DEFAULT_LOCALE) {
  const { wukongAnimationLanding: t, common } = getWukongAnimationMessages(locale)
  return { bodyClass: 'ds-product wa-landing theme-light', html: `${renderWukongAnimationTopbar({ locale, brandHomeLabel: t.brandHomeLabel, productLabel: 'wukong-animation', langSwitcher: common.langSwitcher })}
    <main>
      <section class="wa-hero ds-shell" id="top"><p class="wa-eyebrow">CLAUDE CODE / CODEX</p><p class="wa-wordmark">wukong<span>-animation</span></p><h1>${e(t.title)}</h1><p class="wa-lead">${e(t.lead)}</p>${actions(t)}<p class="wa-trust">${e(t.trust)}</p></section>
      <section class="wa-section ds-shell" id="features" aria-labelledby="wa-features-title"><p class="wa-eyebrow">01 / HOW IT WORKS</p><h2 id="wa-features-title">${e(t.featuresTitle)}</h2><ol class="wa-features row g-4 ds-boxed-row">${t.features.map(([title, body], i) => `<li class="col-12 col-md-4"><span class="wa-index">0${i + 1}</span><h3>${e(title)}</h3><p>${e(body)}</p></li>`).join('')}</ol></section>
      ${renderShowcase(t, locale)}
      <section class="wa-section ds-shell" id="install" aria-labelledby="wa-install-title"><div class="row g-5 wa-install"><div class="col-12 col-lg-6"><p class="wa-eyebrow">03 / GET STARTED</p><h2 id="wa-install-title">${e(t.installTitle)}</h2><p class="wa-lead">${e(t.installLead)}</p>${external(REPO + '#开始之前你需要准备', t.installOther + ' ↗', TRACK_EVENT.installWukongAnimation)}</div><div class="col-12 col-lg-6"><pre class="wa-code"><code>${INSTALL.map(e).join('\n')}</code></pre><p class="wa-first">${e(t.firstFilm)}</p></div></div></section>
      <section class="wa-section ds-shell wa-faq" id="faq" aria-labelledby="wa-faq-title"><p class="wa-eyebrow">04 / FAQ</p><h2 id="wa-faq-title">${e(t.faqTitle)}</h2><div>${t.faq.map(({ q, a }) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div></section>
      <section class="wa-close theme-dark" id="cta"><div class="ds-shell"><p class="wa-eyebrow">WUKONG-ANIMATION</p><h2>${e(t.close)}</h2><p class="wa-lead">${e(t.closeLead)}</p>${actions(t)}</div></section>
    </main><div class="ds-shell">${renderWukongAnimationFooter({ locale, labels: { backHome: t.back, tagline: t.tagline } })}</div>` }
}

export function buildWukongAnimationLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderWukongAnimationBody(locale)
  return renderDocument({ locale, seo: wukongAnimationSeo(locale), cssNames: ['ds-core', 'product-chrome', 'wukong-animation-landing'], bodyClass, body: html })
}
