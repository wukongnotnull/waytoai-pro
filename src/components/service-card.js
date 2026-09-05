import { escapeAttr, escapeHtml } from './html.js'
import { renderIcon } from './icon.js'
import { umamiEventAttr } from './umami-event.js'

export function renderServiceCard({ icon, title, description, href, modalTarget, trackEvent }) {
  const content = `<div class="service-icon">${renderIcon(icon)}</div>
    <h4>${escapeHtml(title)}</h4>
    <p>${escapeHtml(description)}</p>`
  if (modalTarget) {
    const tagged = trackEvent
      ? `<span${umamiEventAttr(trackEvent)}>${content}</span>`
      : content
    return `<a class="service-card" href="#" data-bs-toggle="modal" data-bs-target="${escapeAttr(modalTarget)}">${tagged}</a>`
  }
  if (href) {
    return `<a class="service-card" href="${escapeAttr(href)}"${externalLinkAttrs(href)}${umamiEventAttr(trackEvent)}>${content}</a>`
  }
  return `<div class="service-card">${content}</div>`
}

function externalLinkAttrs(href) {
  return /^https?:\/\//.test(href)
    ? ' target="_blank" rel="noopener noreferrer"'
    : ''
}
