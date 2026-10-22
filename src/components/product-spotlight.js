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

/** A compact history preview: ink mainline, clay feature branch, commit rows. */
function renderGitGraphVisual(label) {
  return `<div class="product-spotlight-git" aria-hidden="true">
    <div class="psg-legend"><code><i></i>main</code><code><i></i>feature</code></div>
    <svg viewBox="0 0 360 160" fill="none">
      <path class="psg-main" d="M28 20V140"/>
      <path class="psg-branch" d="M28 20C28 36 70 34 70 50V110C70 126 28 124 28 140"/>
      <g class="psg-commits">
        <path d="M110 20H242M110 50H276M110 80H222M110 110H254M110 140H206"/>
      </g>
      <g class="psg-meta"><path d="M258 20H316M292 50H332M238 80H300M270 110H324M222 140H280"/></g>
      <circle class="psg-node psg-main" cx="28" cy="20" r="6"/>
      <circle class="psg-node psg-branch" cx="70" cy="50" r="5"/>
      <circle class="psg-node psg-branch" cx="70" cy="80" r="5"/>
      <circle class="psg-node psg-branch" cx="70" cy="110" r="5"/>
      <circle class="psg-node psg-main" cx="28" cy="140" r="6"/>
    </svg>
    <span class="psg-caption">${escapeHtml(label)}</span>
  </div>`
}

function renderSpotlightVisual(visual = 'tape', label = '') {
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

export function renderProductSpotlight({ href, kicker, title, description, cta, visual = 'tape', visualLabel, trackEvent }) {
  return `<a class="chronobee-spotlight" href="${escapeAttr(href)}"${umamiEventAttr(trackEvent)}>
                ${renderSpotlightVisual(visual, visualLabel)}
                <div class="chronobee-spotlight-copy">
                    <p class="chronobee-spotlight-kicker">${escapeHtml(kicker)}</p>
                    <h3>${escapeHtml(title)}</h3>
                    <p>${escapeHtml(description)}</p>
                    <span class="chronobee-spotlight-cta">${escapeHtml(cta)}</span>
                </div>
            </a>`
}
