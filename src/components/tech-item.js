import { escapeHtml } from './html.js'

export function renderTechItem({ label }) {
  return `<div class="tech-item">${escapeHtml(label)}</div>`
}
