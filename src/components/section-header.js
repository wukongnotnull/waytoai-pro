import { escapeHtml } from './html.js'

export function renderSectionHeader({ title, subtitle, showDivider = false }) {
  const divider = showDivider ? `<div class="section-divider" aria-hidden="true"></div>` : ''
  return `<header class="section-header">
    <h2 class="section-title">${escapeHtml(title)}</h2>
    ${divider}
    <p class="section-subtitle">${escapeHtml(subtitle)}</p>
  </header>`
}
