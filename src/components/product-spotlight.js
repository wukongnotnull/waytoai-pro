import { escapeAttr, escapeHtml } from './html.js'
import { umamiEventAttr } from './umami-event.js'

function renderTapeVisual() {
  return `<div class="chronobee-spotlight-tape" aria-hidden="true">
                    <span class="cb-seg-a"></span>
                    <span class="cb-seg-b"></span>
                    <span class="cb-seg-c"></span>
                    <span class="cb-seg-d"></span>
                    <span class="cb-seg-b"></span>
                    <span class="cb-seg-e"></span>
                </div>`
}

/** Decorative plan → apply strip for Vole — protocol terms stay English (CLI vernacular). */
function renderPlanApplyVisual() {
  return `<div class="product-spotlight-plan" aria-hidden="true">
                    <div class="psp-stage psp-stage-plan">
                        <span class="psp-label">plan</span>
                        <code class="psp-file">clean.plan.json</code>
                        <span class="psp-bars"><i></i><i></i><i></i></span>
                    </div>
                    <span class="psp-arrow">→</span>
                    <div class="psp-stage psp-stage-apply">
                        <span class="psp-label">apply</span>
                        <span class="psp-dest">trash</span>
                    </div>
                </div>`
}

/** Decorative preview → select → trash strip for Vole macOS App GUI. */
function renderPreviewSelectVisual() {
  return `<div class="product-spotlight-preview" aria-hidden="true">
                    <div class="psv-stage">
                        <span class="psv-label">preview</span>
                        <span class="psv-rows"><i class="is-on"></i><i class="is-on"></i><i></i></span>
                    </div>
                    <span class="psv-arrow">→</span>
                    <div class="psv-stage psv-stage-trash">
                        <span class="psv-label">select</span>
                        <span class="psv-dest">trash</span>
                    </div>
                </div>`
}

/** Decorative notch → panel strip for Qnoto. */
function renderNotchHoverVisual() {
  return `<div class="product-spotlight-notch" aria-hidden="true">
                    <div class="psn-bar"><span class="psn-pill"></span></div>
                    <div class="psn-panel">
                        <span class="psn-dots"><i></i><i></i><i></i></span>
                        <span class="psn-line"></span>
                    </div>
                </div>`
}

/** Decorative discover → TDD → review → pass engineering workflow. */
function renderEngineeringPipelineVisual() {
  return `<div class="product-spotlight-pipeline" aria-hidden="true">
                    <span class="psw-stage">DISCOVER</span>
                    <span class="psw-arrow">→</span>
                    <span class="psw-stage">TDD</span>
                    <span class="psw-arrow">→</span>
                    <span class="psw-stage">REVIEW</span>
                    <span class="psw-arrow">→</span>
                    <span class="psw-stage psw-stage-pass">PASS</span>
                </div>`
}

/** Decorative ink nodes and terracotta edges for NiukX. */
function renderConstellationVisual() {
  return `<div class="product-spotlight-constellation" aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i>
  </div>`
}

/** Decorative 5-layer strip for Pangu Distill. */
function renderDistillLayersVisual() {
  return `<div class="product-spotlight-distill" aria-hidden="true">
                    <span>ID</span>
                    <span>MODEL</span>
                    <span>DNA</span>
                    <span>DECIDE</span>
                    <span class="psd-bound">BOUND</span>
                </div>`
}

/** Decorative 2×2 prompt-case mosaic for Image Inspirer. */
function renderPromptBoardVisual() {
  return `<div class="product-spotlight-board" aria-hidden="true">
                    <span class="psb-cell"><em>POSTER</em><strong>344</strong></span>
                    <span class="psb-cell"><em>PHOTO</em><strong>258</strong></span>
                    <span class="psb-cell"><em>ILLUST</em><strong>206</strong></span>
                    <span class="psb-cell psb-cell-accent"><em>UI</em><strong>161</strong></span>
                </div>`
}

/** A landscape history preview: ink mainline and clay feature branch. */
function renderGitGraphVisual(label) {
  return `<div class="product-spotlight-git" aria-hidden="true">
    <div class="psg-legend"><code><i></i>main</code><code><i></i>feature</code></div>
    <svg viewBox="0 0 360 64" fill="none">
      <path class="psg-main" d="M20 38H340"/>
      <path class="psg-branch" d="M20 38C58 38 62 12 100 12H260C298 12 302 38 340 38"/>
      <g class="psg-commits">
        <path d="M8 56H34M86 28H114M166 28H194M246 28H274M326 56H352"/>
      </g>
      <circle class="psg-node psg-main" cx="20" cy="38" r="5"/>
      <circle class="psg-node psg-branch" cx="100" cy="12" r="4"/>
      <circle class="psg-node psg-branch" cx="180" cy="12" r="4"/>
      <circle class="psg-node psg-branch" cx="260" cy="12" r="4"/>
      <circle class="psg-node psg-main" cx="340" cy="38" r="5"/>
    </svg>
    <span class="psg-caption">${escapeHtml(label)}</span>
  </div>`
}

function renderSpotlightVisual(visual = 'tape', label = '', features = []) {
  if (visual === 'features') {
    return `<div class="product-spotlight-distill product-spotlight-features">${features.map(feature => `<span>${escapeHtml(feature)}</span>`).join('')}</div>`
  }
  if (visual === 'blockhoops') return `<svg viewBox="0 0 360 120" aria-hidden="true" fill="none"><g stroke="currentColor" stroke-width="2"><path d="M45 25H315V100H45Z M180 25V100 M45 45H85V80H45 M315 45H275V80H315"/><circle cx="180" cy="62" r="22"/><circle cx="130" cy="60" r="18" fill="var(--accent-strong)"/><path d="M112 60H148 M130 42V78 M117 47Q138 60 117 73 M143 47Q122 60 143 73"/></g></svg>`
  if (visual === 'spider-turret') return `<svg class="product-spotlight-spider" viewBox="0 0 360 120" aria-hidden="true" fill="none"><g stroke="currentColor" stroke-width="3"><path d="M155 60L115 34 72 65 58 100M155 70L124 83 112 108M205 60L245 34 288 65 302 100M205 70L236 83 248 108"/><circle cx="180" cy="54" r="30" fill="var(--accent-strong)"/><path d="M169 36H195M178 54H254V64H178Z"/><circle cx="167" cy="50" r="4"/></g></svg>`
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

export function renderProductSpotlight({ href, kicker, title, description, cta, visual = 'tape', visualLabel, trackEvent, features = [] }) {
  const tag = href ? 'a' : 'article'
  const linkAttrs = href ? ` href="${escapeAttr(href)}"${/^https?:\/\//.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}${umamiEventAttr(trackEvent)}` : ''
  return `<${tag} class="chronobee-spotlight"${linkAttrs}>
                ${renderSpotlightVisual(visual, visualLabel, features)}
                <div class="chronobee-spotlight-copy">
                    ${kicker ? `<p class="chronobee-spotlight-kicker">${escapeHtml(kicker)}</p>` : ''}
                    <h3>${escapeHtml(title)}</h3>
                    <p>${escapeHtml(description)}</p>
                    ${cta ? `<span class="chronobee-spotlight-cta">${escapeHtml(cta)}</span>` : ''}
                </div>
            </${tag}>`
}
