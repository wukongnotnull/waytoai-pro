import { escapeAttr, escapeHtml } from './html.js'

export function renderServiceCard({ icon, title, description }) {
  return `<div class="service-card">
    <div class="service-icon"><i class="${escapeAttr(icon)}"></i></div>
    <h4>${escapeHtml(title)}</h4>
    <p>${escapeHtml(description)}</p>
  </div>`
}
