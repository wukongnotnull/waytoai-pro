import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getWukongGitGraphMessages } from '../../i18n/get-wukong-git-graph-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildSoftwareApplicationLd, buildFaqPageLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { renderDocument } from '../document.js'
import { renderWukongGitGraphTopbar, renderWukongGitGraphFooter } from './chrome.js'

const REPO = 'https://github.com/wukongnotnull/wukong-git-graph'
const PATH = '/wukong-git-graph/'
const e = escapeHtml

function external(href, label, event, className = '') {
  return `<a class="${escapeAttr(className)}" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer"${umamiEventAttr(event)}>${e(label)}</a>`
}

function actions(t) {
  return `<div class="gg-actions"><a class="btn btn-lg btn-primary" href="#install">${e(t.install)}</a>${external(REPO, t.github, TRACK_EVENT.githubWukongGitGraph, 'btn btn-lg btn-outline-light')}</div>`
}

function graph(t) {
  const hashes = ['e8f0a21', 'c7d4b83', 'a3e901f', '90bf6d2']
  return `<figure class="gg-graph" id="graph">
    <figcaption><span>Wukong Git Graph</span><span>${e(t.example)}</span></figcaption>
    <div class="gg-graph-workspace">
      <div class="gg-history">
        <svg class="gg-tracks" viewBox="0 0 110 280" preserveAspectRatio="none" aria-hidden="true" fill="none"><path d="M30 10V235"/><path class="gg-branch" d="M30 10C30 50 80 40 80 85V160C80 205 30 195 30 235"/><circle cx="30" cy="10" r="7"/><circle class="gg-branch" cx="80" cy="85" r="7"/><circle class="gg-branch" cx="80" cy="160" r="7"/><circle cx="30" cy="235" r="7"/></svg>
        <ol>${t.commits.map((caption, i) => `<li><div><strong>${e(caption)}</strong>${i === 0 ? '<span class="gg-ref">main</span>' : i === 1 ? '<span class="gg-ref gg-ref-branch">feature/nav</span>' : ''}</div><code>${hashes[i]}</code></li>`).join('')}</ol>
      </div>
      <aside class="gg-files"><p class="ds-kicker">${e(t.files)}</p><code>e8f0a21</code><ul><li><span>src/navigation.js</span><b>+12 −4</b></li><li><span>src/layout.css</span><b>+8 −2</b></li><li><span>README.md</span><b>+3 −1</b></li></ul><div class="gg-diff" aria-hidden="true"><span> navigation</span><span>+ mobile layout</span><span>+ responsive menu</span><span>− legacy styles</span></div></aside>
    </div>
  </figure>`
}

export function wukongGitGraphSeo(locale = DEFAULT_LOCALE) {
  const { wukongGitGraphLanding: t } = getWukongGitGraphMessages(locale)
  return renderSeoHead({ locale, path: PATH, title: t.meta.title, description: t.meta.description,
    ogImage: ogImageUrl('wukong-git-graph'),
    jsonLd: [buildSoftwareApplicationLd({locale, path: PATH, name: 'Wukong Git Graph', description: t.meta.description, applicationCategory: 'DeveloperApplication', operatingSystem: 'Cross-platform'}), buildFaqPageLd(t.faq)],
  })
}

export function renderWukongGitGraphBody(locale = DEFAULT_LOCALE) {
  const { wukongGitGraphLanding: t, common } = getWukongGitGraphMessages(locale)
  return { bodyClass: 'ds-product gg-landing theme-light', html: `${renderWukongGitGraphTopbar({locale, brandHomeLabel: t.brandHomeLabel, productLabel: 'Wukong Git Graph', langSwitcher: common.langSwitcher})}
    <main>
      <section class="gg-hero ds-shell" id="top"><p class="gg-eyebrow">CODEX / CLAUDE CODE</p><p class="gg-wordmark">Wukong <span>Git Graph</span></p><h1>${e(t.title)}</h1><p class="gg-lead">${e(t.lead)}</p>${actions(t)}<p class="gg-trust">${e(t.trust)}</p></section>
      <section class="gg-visual ds-shell" aria-labelledby="gg-graph-title">${graph(t)}<div class="gg-graph-caption row g-4"><h2 class="col-12 col-md-6" id="gg-graph-title">${e(t.graphTitle)}</h2><p class="col-12 col-md-6">${e(t.graphLead)}</p></div></section>
      <section class="gg-section ds-shell" id="capabilities" aria-labelledby="gg-cap-title"><p class="gg-eyebrow">01 / GIT, IN CONTEXT</p><h2 id="gg-cap-title">${e(t.capTitle)}</h2><ol class="gg-capabilities row g-4 ds-boxed-row">${t.caps.map(([title, body], i) => `<li class="col-12 col-md-4"><span class="gg-index">0${i + 1}</span><h3>${e(title)}</h3><p>${e(body)}</p></li>`).join('')}</ol></section>
      <section class="gg-section ds-shell" id="install" aria-labelledby="gg-install-title"><div class="row g-5 gg-install"><div class="col-12 col-lg-6"><p class="gg-eyebrow">02 / GET STARTED</p><h2 id="gg-install-title">${e(t.installTitle)}</h2><p class="gg-lead">${e(t.installLead)}</p></div><div class="gg-install-steps col-12 col-lg-6"><div><h3>${e(t.steps[0])}</h3>${external(REPO + '#让-ai-助手帮你安装', t.ai + ' ↗', TRACK_EVENT.installWukongGitGraph)}${external(REPO + '#手动安装', t.manual + ' ↗', TRACK_EVENT.installWukongGitGraph)}</div><div><h3>${e(t.steps[1])}</h3><p><span>Codex</span><code>/wukong-git-graph</code></p><p><span>Claude Code</span><code>/git-graph</code></p></div></div></div></section>
      <section class="gg-section ds-shell gg-faq" id="faq" aria-labelledby="gg-faq-title"><p class="gg-eyebrow">03 / FAQ</p><h2 id="gg-faq-title">${e(t.faqTitle)}</h2><div>${t.faq.map(({q,a}) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div></section>
      <section class="gg-close theme-dark" id="cta"><div class="ds-shell"><p class="gg-eyebrow">WUKONG GIT GRAPH</p><h2>${e(t.close)}</h2><p class="gg-lead">${e(t.closeLead)}</p>${actions(t)}</div></section>
    </main><div class="ds-shell">${renderWukongGitGraphFooter({locale,labels:{backHome:t.back,tagline:t.tagline}})}</div>` }
}

export function buildWukongGitGraphLanding(locale = DEFAULT_LOCALE) {
  const {bodyClass, html} = renderWukongGitGraphBody(locale)
  return renderDocument({locale, seo:wukongGitGraphSeo(locale), cssNames:['ds-core','product-chrome','wukong-git-graph-landing'], bodyClass, body:html})
}
