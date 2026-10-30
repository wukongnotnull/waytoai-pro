import { renderButton } from './button.js'
import { escapeHtml } from './html.js'

export function renderHero({ titleHtml = '', subtitle, actions = [], portrait = {} }) {
  const buttons = actions.map((action) => renderButton(action)).join('\n                            ')
  return `<section id="home" class="hero-section">
        <div class="container hero-layout">
            <div class="hero-content">
                <h1 class="hero-title">${titleHtml}</h1>
                <p class="hero-subtitle">${escapeHtml(subtitle)}</p>
                <div class="hero-buttons">
                    ${buttons}
                </div>
            </div>
            <div class="hero-portrait" data-portrait-labels="${escapeHtml(JSON.stringify(portrait))}">
                <div class="portrait-stage">
                    <div class="portrait-orb" aria-hidden="true"></div>
                    <div class="portrait-orbit" aria-hidden="true"></div>
                    <div class="portrait-orbit portrait-orbit-alt" aria-hidden="true"></div>
                    <span class="portrait-hello" aria-hidden="true">HELLO, HUMAN.</span>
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
        </div>
    </section>`
}
