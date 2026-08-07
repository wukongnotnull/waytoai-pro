import { escapeAttr, escapeHtml } from './html.js'

export function renderProductCard({ icon, title, description, features = [] }) {
  const items = features
    .map(
      (f) => `<li class="product-folio-item">
      <span class="product-folio-label">${escapeHtml(f)}</span>
      <span class="product-folio-leader" aria-hidden="true"></span>
    </li>`
    )
    .join('')
  return `<article class="product-card">
    <div class="product-spine" aria-hidden="true"></div>
    <header class="product-masthead">
      <span class="product-mark" aria-hidden="true"><i class="${escapeAttr(icon)}"></i></span>
      <span class="product-rule" aria-hidden="true"></span>
    </header>
    <div class="product-body">
      <h4 class="product-title">${escapeHtml(title)}</h4>
      <p class="product-lede">${escapeHtml(description)}</p>
      <ul class="product-folio">${items}</ul>
    </div>
  </article>`
}
