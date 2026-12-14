import { escapeAttr, escapeHtml } from './html.js'
import { umamiEventAttr } from './umami-event.js'
import { renderSpotlightStory } from './spotlight-stories/render.js'

// Static by default. The home client only animates marked parts, never the card.
function renderTapeVisual() {
  return `<div class="ps-time-chart" aria-hidden="true">
    <div class="chronobee-spotlight-tape">
      ${['a', 'b', 'c', 'd', 'b', 'e'].map((tone, i) => `<span class="cb-seg-${tone}" data-motion="unfold" data-motion-step="${i}"></span>`).join('')}
    </div>
    <div class="ps-time-ruler"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  </div>`
}

/** Plan → apply preserves Vole's preview-before-cleaning vocabulary. */
function renderPlanApplyVisual() {
  return `<div class="product-spotlight-plan" aria-hidden="true">
    <div class="psp-stage psp-stage-plan">
      <span class="psp-label">plan</span>
      <code class="psp-file">clean.plan.json</code>
      <span class="psp-bars">${[0, 1, 2].map(i => `<i data-motion="grow" data-motion-step="${i + 1}"></i>`).join('')}</span>
    </div>
    <span class="psp-arrow" data-motion="slide" data-motion-step="4">→</span>
    <div class="psp-stage psp-stage-apply">
      <span class="psp-label">apply</span><span class="psp-dest">trash</span>
      <svg class="psp-check" viewBox="0 0 32 24" fill="none"><path d="m6 12 7 7L27 5"/></svg>
    </div>
    <svg class="psp-transfer" viewBox="0 0 20 26" aria-hidden="true" data-motion="transfer" data-motion-step="2"><path d="M2 2h10l6 6v16H2Z"/><path d="M12 2v6h6M6 13h8M6 18h6"/></svg>
  </div>`
}

function renderPreviewSelectVisual() {
  return `<div class="product-spotlight-preview" aria-hidden="true">
    <div class="psv-stage">
      <span class="psv-label">preview</span>
      <span class="psv-rows"><i class="is-on" data-motion="grow"></i><i class="is-on" data-motion="grow" data-motion-step="1"></i><i data-motion="grow" data-motion-step="2"></i></span>
    </div>
    <span class="psv-arrow" data-motion="slide" data-motion-step="3">→</span>
    <div class="psv-stage psv-stage-trash"><span class="psv-label">select</span><span class="psv-dest">trash</span></div>
  </div>`
}

function renderNotchHoverVisual() {
  return `<div class="product-spotlight-notch" aria-hidden="true">
    <div class="psn-bar"><span class="psn-pill"></span></div>
    <div class="psn-panel" data-motion="unfold">
      <span class="psn-dots"><i></i><i></i><i></i></span>
      <span class="psn-line" data-motion="grow" data-motion-step="2"><i class="psn-cursor" data-motion="cursor"></i></span>
      <span class="psn-line psn-line-short" data-motion="grow" data-motion-step="3"></span>
    </div>
  </div>`
}

function renderEngineeringPipelineVisual() {
  return `<div class="product-spotlight-pipeline" aria-hidden="true">
    ${['DISCOVER', 'TDD', 'REVIEW', 'PASS'].map((label, i) => `${i ? '<span class="psw-arrow">→</span>' : ''}<span class="psw-stage${i === 3 ? ' psw-stage-pass' : ''}"><i data-motion="node" data-motion-step="${i * 2}"></i>${label}</span>`).join('')}
  </div>`
}

function renderConstellationVisual() {
  const nodes = [[58, 58], [112, 25], [168, 65], [230, 28], [258, 95], [125, 105]]
  return `<div class="product-spotlight-constellation" aria-hidden="true">
    <svg class="ps-line-art" viewBox="0 0 320 130" fill="none">
      <g class="ps-network-edges" data-motion="connect"><path d="m58 58 54-33 56 40 62-37 28 67-90-30-43 40L58 58M112 25l13 80"/></g>
      <path class="ps-art-accent" d="m58 58 110 7 62-37" data-motion="connect" data-motion-step="2"/>
      ${nodes.map(([x, y], i) => `<circle class="ps-network-node${i === 2 ? ' ps-art-fill' : ''}" cx="${x}" cy="${y}" r="${i === 2 ? 10 : 6}" data-motion="node" data-motion-step="${i}"/>`).join('')}
      <circle class="ps-signal" cx="58" cy="58" r="4.5" data-motion="travel-network"/>
      <circle class="ps-signal" cx="58" cy="58" r="3" data-motion="travel-network" data-motion-step="4"/>
    </svg>
  </div>`
}

function renderDistillLayersVisual() {
  return `<div class="product-spotlight-distill" aria-hidden="true">
    <svg class="ps-line-art ps-distill-art" viewBox="0 0 320 100" fill="none">
      ${[22, 50, 78].map(y => `<g><path d="M55 ${y}h50c40 0 44 ${50 - y} 90 ${50 - y}h48"/><circle cx="55" cy="${y}" r="4"/></g>`).join('')}
      ${[[22, 'top'], [50, ''], [78, 'bottom']].map(([y, route], i) => `<circle class="ps-signal" cx="55" cy="${y}" r="3.5" data-motion="travel-distill${route ? `-${route}` : ''}" data-motion-step="${i * 2}"/>`).join('')}
      <circle class="ps-art-fill" cx="250" cy="50" r="12" data-motion="node" data-motion-step="5"/>
    </svg>
    <div class="psd-layers">${['ID', 'MODEL', 'DNA', 'DECIDE', 'BOUND'].map((label, i) => `<span${i === 4 ? ' class="psd-bound"' : ''}>${label}</span>`).join('')}</div>
  </div>`
}

function renderPromptBoardVisual() {
  return `<div class="product-spotlight-board" aria-hidden="true">
    ${[['POSTER', '344'], ['PHOTO', '258'], ['ILLUST', '206'], ['UI', '161']].map(([label, count], i) => `<span class="psb-cell${i === 3 ? ' psb-cell-accent' : ''}"><i class="psb-art psb-art-${i}" data-motion="flip" data-motion-step="${i}"></i><em>${label}</em><strong>${count}</strong></span>`).join('')}
  </div>`
}

function renderGitGraphVisual(label) {
  return `<div class="product-spotlight-git" aria-hidden="true">
    <div class="psg-legend"><code><i></i>main</code><code><i></i>feature</code></div>
    <svg viewBox="0 0 360 84" fill="none">
      <path class="psg-main" d="M20 50H340" data-motion="grow"/>
      <path class="psg-branch" d="M20 50C58 50 62 18 100 18H260C298 18 302 50 340 50" data-motion="connect" data-motion-step="1"/>
      <g class="psg-commits"><path d="M8 70H34M86 35H114M166 35H194M246 35H274M326 70H352"/></g>
      ${[[20, 50], [100, 18], [180, 18], [260, 18], [340, 50]].map(([x, y], i) => `<circle class="psg-node ${i === 0 || i === 4 ? 'psg-main' : 'psg-branch'}" cx="${x}" cy="${y}" r="5" data-motion="node" data-motion-step="${i + 1}"/>`).join('')}
      <circle class="ps-signal" cx="20" cy="50" r="4" data-motion="travel-git"/>
    </svg>
    <span class="psg-caption">${escapeHtml(label)}</span>
  </div>`
}

function renderFeatureVisual(visual, features) {
  let artwork
  if (visual === 'knowledge') {
    artwork = `<g data-motion="page"><path d="M160 34c-23-15-48-17-78-9v68c30-8 55-6 78 9Z"/><path d="M101 43c15-2 27 0 41 5M101 59c15-2 27 0 41 5M101 75c15-2 27 0 41 5"/></g>
      <g data-motion="page" data-motion-step="2"><path d="M160 34c23-15 48-17 78-9v68c-30-8-55-6-78 9Z"/><path d="M179 48c14-5 26-7 40-5M179 64c14-5 26-7 40-5M179 80c14-5 26-7 40-5"/></g>
      <path class="ps-art-accent" d="M160 34v68M204 24v32l8-6 8 6V24" data-motion="grow" data-motion-step="3"/>
      <path class="ps-book-turn" d="M160 34c15-11 30-15 46-14v68c-16-1-31 3-46 14Z" data-motion="flip" data-motion-step="3"/>`
  } else if (visual === 'community') {
    artwork = `<g data-motion="reply"><path d="M76 24h106a12 12 0 0 1 12 12v34a12 12 0 0 1-12 12h-66L95 97V82H76a12 12 0 0 1-12-12V36a12 12 0 0 1 12-12Z"/><path d="M85 44h74M85 60h44"/></g>
      <g class="ps-reply-bubble" data-motion="reply" data-motion-step="4"><path d="M190 57h42a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12h-8v12l-17-12h-17a12 12 0 0 1-12-12V69a12 12 0 0 1 12-12Z"/>${[196, 211, 226].map((x, i) => `<circle cx="${x}" cy="79" r="2.5" data-motion="node" data-motion-step="${i * 2}"/>`).join('')}</g>`
  } else {
    artwork = `<path class="ps-motion-guide" d="M40 81c45 0 45-47 90-47s45 47 90 47h61"/>
      <g data-motion="orbit"><circle cx="70" cy="76" r="18"/></g>
      <g data-motion="flip" data-motion-step="2"><rect x="132" y="20" width="33" height="33" rx="4"/></g>
      <g class="ps-art-fill" data-motion="orbit" data-motion-step="4"><path d="m243 60 20 34h-40Z"/></g>
      <path class="ps-art-accent" d="M40 109h44M119 109h44M222 109h44" data-motion="grow" data-motion-step="1"/>`
  }
  return `<div class="product-spotlight-distill product-spotlight-features">
    <svg class="ps-line-art" viewBox="0 0 320 130" fill="none" aria-hidden="true">${artwork}</svg>
    <div class="ps-feature-labels">${features.map(feature => `<span>${escapeHtml(feature)}</span>`).join('')}</div>
  </div>`
}

function renderSpotlightVisual(visual, label, features) {
  if (['features', 'knowledge', 'community'].includes(visual)) return renderFeatureVisual(visual, features)
  if (visual === 'blockhoops') return `<svg class="ps-line-art" viewBox="0 0 360 140" aria-hidden="true" fill="none">
    <g class="ps-court"><path d="M40 36h280v76H40Z M180 36v76M40 54h39v40H40M320 54h-39v40h39"/><circle cx="180" cy="74" r="23"/></g>
    <g class="ps-ball" data-motion="bounce"><circle cx="129" cy="73" r="19"/><path d="M110 73h38M129 54v38M115 59q29 14 0 28M143 59q-29 14 0 28"/></g>
  </svg>`
  if (visual === 'spider-turret') return `<svg class="product-spotlight-spider ps-line-art" viewBox="0 0 360 140" aria-hidden="true" fill="none">
    <path class="ps-ground" d="M46 124h268"/>
    <g data-motion="settle" data-motion-step="2"><path d="m155 72-40-26-43 31-14 38m97-33-31 13-12 28m93-51 40-26 43 31 14 38m-97-33 31 13 12 28"/></g>
    <g class="ps-target" data-motion="radar" data-motion-step="2"><circle cx="299" cy="64" r="15"/><path d="M299 44v9M299 75v9M279 64h9M310 64h9"/></g>
    <path class="ps-scan" d="M248 69h49" data-motion="scan"/>
    <g class="ps-turret" data-motion="aim"><circle class="ps-art-fill" cx="180" cy="65" r="30"/><path d="M169 47h26M178 65h76v10h-76Z"/><circle cx="167" cy="61" r="4"/></g>
  </svg>`
  if (visual === 'wukong-animation') return `<svg class="ps-line-art" viewBox="0 0 360 140" aria-hidden="true" fill="none">
    <path class="ps-ground" d="M36 30h288M36 110h288"/>
    <path class="ps-court" d="M36 40h288v60H36Z"/>
    ${[48, 118, 188, 258].map((x, i) => `<rect x="${x}" y="48" width="54" height="44" rx="4" data-motion="flip" data-motion-step="${i}"/>`).join('')}
    <path class="ps-art-fill" d="m166 62 30 8-30 8Z"/>
    <path class="ps-art-accent" d="M36 118h288" data-motion="grow" data-motion-step="4"/>
  </svg>`
  if (visual === 'git-graph') return renderGitGraphVisual(label)
  if (visual === 'plan-apply') return renderPlanApplyVisual()
  if (visual === 'preview-select') return renderPreviewSelectVisual()
  if (visual === 'engineering-pipeline') return renderEngineeringPipelineVisual()
  if (visual === 'notch-hover') return renderNotchHoverVisual()
  if (visual === 'prompt-board') return renderPromptBoardVisual()
  if (visual === 'constellation') return renderConstellationVisual()
  if (visual === 'distill-layers') return renderDistillLayersVisual()
  return renderTapeVisual()
}

export function renderProductSpotlight({ href, kicker, title, description, cta, visual = 'tape', visualLabel = '', trackEvent, features = [], story }) {
  const storyHtml = renderSpotlightStory(visual, story)
  const tag = href ? 'a' : 'article'
  const linkAttrs = href ? ` href="${escapeAttr(href)}"${/^https?:\/\//.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}${umamiEventAttr(trackEvent)}` : ''
  return `<${tag} class="chronobee-spotlight"${linkAttrs}>
    <div class="product-spotlight-visual${storyHtml ? ' product-spotlight-visual--story' : ''}" data-spotlight-visual="${escapeAttr(visual)}">
      ${storyHtml || renderSpotlightVisual(visual, visualLabel, features)}
    </div>
    <div class="chronobee-spotlight-copy">
      ${kicker ? `<p class="chronobee-spotlight-kicker">${escapeHtml(kicker)}</p>` : ''}
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(description)}</p>
      ${cta ? `<span class="chronobee-spotlight-cta">${escapeHtml(cta)}</span>` : ''}
    </div>
  </${tag}>`
}
