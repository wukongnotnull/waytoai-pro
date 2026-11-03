import { escapeAttr, escapeHtml } from '../html.js'

/** Shared frame only; each product authors its own illustrated scene. */
export function renderStoryFrame(id, copy, scene) {
  return `<div class="spotlight-story story-extended story-${escapeAttr(id)}" id="story-${escapeAttr(id)}" data-spotlight-story="${escapeAttr(id)}" role="img" aria-label="${escapeAttr(copy.label)}">
    <div class="story-extended__meta" aria-hidden="true"><span>${escapeHtml(copy.sample)}</span><code>${escapeHtml(copy.product)}</code></div>
    <div class="story-extended__stage" aria-hidden="true">${scene}</div>
    <div class="story-captions story-extended__captions" aria-hidden="true">${copy.steps.map((step, index) => `<span class="story-caption" data-story-part="caption-${index + 1}">${escapeHtml(step)}</span>`).join('')}</div>
  </div>`
}
