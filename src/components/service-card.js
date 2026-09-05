import { escapeAttr, escapeHtml } from './html.js'
import { renderIcon } from './icon.js'

export function renderServiceCard({ icon, title, description, href, modalTarget }) {
  const content = `<div class="service-icon">${renderIcon(icon)}</div>
    <h4>${escapeHtml(title)}</h4>
    <p>${escapeHtml(description)}</p>`
  if (modalTarget) {
    return `<a class="service-card" href="#" data-bs-toggle="modal" data-bs-target="${escapeAttr(modalTarget)}">${content}</a>`
  }
  if (href) {
    return `<a class="service-card" href="${escapeAttr(href)}"${externalLinkAttrs(href)}>${content}</a>`
  }
  return `<div class="service-card">${content}</div>`
}

function externalLinkAttrs(href) {
  return /^https?:\/\//.test(href)
    ? ' target="_blank" rel="noopener noreferrer"'
    : ''
}
