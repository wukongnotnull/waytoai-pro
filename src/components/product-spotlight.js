import { escapeAttr, escapeHtml } from './html.js'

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

function renderSpotlightVisual(visual = 'tape') {
  if (visual === 'plan-apply') return renderPlanApplyVisual()
  return renderTapeVisual()
}

export function renderProductSpotlight({ href, kicker, title, description, cta, visual = 'tape' }) {
  return `<a class="chronobee-spotlight" href="${escapeAttr(href)}">
                ${renderSpotlightVisual(visual)}
                <div class="chronobee-spotlight-copy">
                    <p class="chronobee-spotlight-kicker">${escapeHtml(kicker)}</p>
                    <h3>${escapeHtml(title)}</h3>
                    <p>${escapeHtml(description)}</p>
                    <span class="chronobee-spotlight-cta">${escapeHtml(cta)}</span>
                </div>
            </a>`
}
