import { escapeHtml } from './html.js'

export function renderStatItem({ value, label }) {
  return `<div class="stat-item"><h4>${escapeHtml(value)}</h4><p>${escapeHtml(label)}</p></div>`
}
