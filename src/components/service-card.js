import { escapeHtml } from './html.js'
import { renderIcon } from './icon.js'

export function renderServiceCard({ icon, title, description }) {
  return `<div class="service-card">
    <div class="service-icon">${renderIcon(icon)}</div>
    <h4>${escapeHtml(title)}</h4>
    <p>${escapeHtml(description)}</p>
  </div>`
}
