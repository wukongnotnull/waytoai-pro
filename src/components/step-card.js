import { escapeAttr, escapeHtml } from './html.js'

/** @param {{ step: number|string, contentHtml?: string }} opts */
export function renderStepCard({ step, contentHtml = '' }) {
  const index = String(step).padStart(2, '0')
  return `<article class="step-card" data-step="${escapeAttr(step)}" aria-label="${escapeAttr(index)}">
    <span class="step-index">${escapeHtml(index)}</span>
    <div class="step-content">${contentHtml}</div>
  </article>`
}
