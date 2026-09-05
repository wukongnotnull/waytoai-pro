import { escapeAttr, escapeHtml } from './html.js'
import { renderIcon } from './icon.js'
import { umamiEventAttr } from './umami-event.js'

export function renderProductCard({ icon, title, description, features = [], href, trackEvent }) {
  const items = features
    .map(
      (f) => `<li class="product-folio-item">
      <span class="product-folio-label">${escapeHtml(f)}</span>
      <span class="product-folio-leader" aria-hidden="true"></span>
    </li>`
    )
    .join('')
  const content = `<header class="product-masthead">
      <span class="product-mark" aria-hidden="true">${renderIcon(icon)}</span>
      <span class="product-rule" aria-hidden="true"></span>
    </header>
    <div class="product-body">
      <h4 class="product-title">${escapeHtml(title)}</h4>
      <p class="product-lede">${escapeHtml(description)}</p>
      <ul class="product-folio">${items}</ul>
    </div>`
  if (href) {
    return `<a class="product-card" href="${escapeAttr(href)}"${externalLinkAttrs(href)}${umamiEventAttr(trackEvent)}>${content}</a>`
  }
  return `<article class="product-card">${content}</article>`
}

function externalLinkAttrs(href) {
  return /^https?:\/\//.test(href)
    ? ' target="_blank" rel="noopener noreferrer"'
    : ''
}
