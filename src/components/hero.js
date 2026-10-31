import { renderButton } from './button.js'
import { escapeHtml } from './html.js'

export function renderHero({ titleHtml = '', paragraphs = [], introEmphasis = '', actions = [], portrait = {} }) {
  const buttons = actions.map((action) => renderButton(action)).join('\n                            ')
  const copy = paragraphs.map((text, index) => {
    const at = index === 0 && introEmphasis ? text.indexOf(introEmphasis) : -1
    if (at < 0) return `<p>${escapeHtml(text)}</p>`
    return `<p>${escapeHtml(text.slice(0, at))}<strong class="hero-intro-emphasis">${escapeHtml(introEmphasis)}</strong>${escapeHtml(text.slice(at + introEmphasis.length))}</p>`
  }).join('\n                    ')
  return `<section id="home" class="hero-section">
        <div class="container hero-layout">
            <h1 class="hero-title">${titleHtml}</h1>
            <div class="hero-portrait" data-portrait-labels="${escapeHtml(JSON.stringify(portrait))}">
                <div class="portrait-stage">
                    <div class="portrait-orb" aria-hidden="true"></div>
                    <img class="portrait-fallback" src="/images/portrait/portrait-comic.webp" width="1254" height="1254" alt="${escapeHtml(portrait.fallback)}" fetchpriority="high">
                    <canvas class="portrait-canvas" aria-label="${escapeHtml(portrait.title)}" tabindex="0"></canvas>
                    <div class="portrait-drag-tip" data-portrait-tip aria-hidden="true"><span>↔</span> ${escapeHtml(portrait.tip)}</div>
                    <div class="portrait-status" data-portrait-status aria-live="polite">${escapeHtml(portrait.rest)}</div>
                </div>
                <div class="portrait-controls">
                    <button type="button" data-portrait-reset>${escapeHtml(portrait.resetButton)} <span aria-hidden="true">↻</span></button>
                    <button type="button" data-portrait-gaze aria-pressed="true">${escapeHtml(portrait.gazeButton)}</button>
                </div>
            </div>
            <div class="hero-content">
                <div class="hero-copy">
                    ${copy}
                </div>
                <div class="hero-buttons">
                    ${buttons}
                </div>
            </div>
        </div>
    </section>`
}
