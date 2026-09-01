import { escapeAttr, escapeHtml } from './html.js'
import { renderIcon } from './icon.js'

export function renderProductCard({ icon, title, description, features = [], href }) {
  const items = features
    .map(
      (f) => `<li class="product-folio-item">
      <span class="product-folio-label">${escapeHtml(f)}</span>
      <span class="product-folio-leader" aria-hidden="true"></span>
    </li>`
    )
    .join('')
  const heading = href
    ? `<h4 class="product-title"><a href="${escapeAttr(href)}"${externalLinkAttrs(href)}>${escapeHtml(title)}</a></h4>`
    : `<h4 class="product-title">${escapeHtml(title)}</h4>`
  return `<article class="product-card">
    <header class="product-masthead">
      <span class="product-mark" aria-hidden="true">${renderIcon(icon)}</span>
      <span class="product-rule" aria-hidden="true"></span>
    </header>
    <div class="product-body">
      ${heading}
      <p class="product-lede">${escapeHtml(description)}</p>
      <ul class="product-folio">${items}</ul>
    </div>
  </article>`
}

function externalLinkAttrs(href) {
  return /^https?:\/\//.test(href)
    ? ' target="_blank" rel="noopener noreferrer"'
    : ''
}
