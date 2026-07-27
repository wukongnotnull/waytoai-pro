import { escapeAttr, escapeHtml } from './html.js'

export function renderProductCard({ icon, title, description, features = [] }) {
  const items = features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')
  return `<div class="product-card">
    <div class="product-image"><i class="${escapeAttr(icon)}"></i></div>
    <div class="product-content">
      <h4>${escapeHtml(title)}</h4>
      <p>${escapeHtml(description)}</p>
      <ul>${items}</ul>
    </div>
  </div>`
}
