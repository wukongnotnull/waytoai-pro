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
        <button class="hero-butterfly" data-butterfly type="button" disabled hidden aria-label="${escapeHtml(portrait.butterfly)}">
            <span class="butterfly-art" aria-hidden="true">
                <img class="butterfly-wing butterfly-wing-left" src="/images/portrait/butterfly.webp" width="320" height="320" alt="">
                <img class="butterfly-wing butterfly-wing-right" src="/images/portrait/butterfly.webp" width="320" height="320" alt="">
                <span class="butterfly-side">
                    <img class="butterfly-side-body" src="/images/portrait/butterfly-side.webp" width="320" height="320" alt="">
                    <img class="butterfly-side-wing" src="/images/portrait/butterfly-side.webp" width="320" height="320" alt="">
                </span>
                <img class="butterfly-body" src="/images/portrait/butterfly.webp" width="320" height="320" alt="">
            </span>
        </button>
        <span class="portrait-music" data-portrait-music aria-hidden="true" hidden><span>♪</span><span>♫</span><span>♪</span></span>
        <div class="container hero-layout">
            <h1 class="hero-title">${titleHtml}</h1>
            <div class="hero-portrait" data-portrait-labels="${escapeHtml(JSON.stringify(portrait))}">
                <div class="portrait-stage">
                    <div class="portrait-orb" aria-hidden="true"></div>
                    <img class="portrait-fallback" src="/images/portrait/portrait-comic.webp" width="1254" height="1254" alt="${escapeHtml(portrait.fallback)}" fetchpriority="high">
                    <div class="portrait-frame" aria-hidden="true"></div>
                    <canvas class="portrait-canvas" aria-label="${escapeHtml(portrait.title)}" tabindex="0"></canvas>
                    <div class="portrait-status" data-portrait-status aria-live="polite">${escapeHtml(portrait.rest)}</div>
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
