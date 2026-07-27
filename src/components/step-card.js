import { escapeAttr, escapeHtml } from './html.js'

export function renderStepCard({ step, title, contentHtml }) {
  return `<div class="step-card mb-4" data-step="${escapeAttr(step)}">
    <div class="step-header"><h4 class="step-title">${escapeHtml(title)}</h4></div>
    <div class="step-content">${contentHtml}</div>
  </div>`
}
