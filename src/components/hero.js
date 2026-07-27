import { renderButton } from './button.js'
import { escapeHtml } from './html.js'

export function renderHero({ titleHtml, subtitle, descriptionHtml, actions = [] }) {
  const buttons = actions.map((action) => renderButton(action)).join('\n                            ')
  return `<section id="home" class="hero-section">
        <div class="hero-decoration-circle"></div>
        <div class="hero-decoration-triangle"></div>
        <div class="hero-decoration-dots">
            <span class="hero-dot"></span>
            <span class="hero-dot"></span>
            <span class="hero-dot"></span>
            <span class="hero-dot"></span>
            <span class="hero-dot"></span>
            <span class="hero-dot"></span>
        </div>
        <div class="hero-decoration-line"></div>
        <div class="container">
            <div class="row align-items-center justify-content-center" style="min-height: 90vh;">
                <div class="col-lg-8 col-xl-7">
                    <div class="hero-content">
                        <h1 class="hero-title">${titleHtml}</h1>
                        <p class="hero-subtitle">${escapeHtml(subtitle)}</p>
                        <p class="hero-description">${descriptionHtml}</p>
                        <div class="hero-buttons">
                            ${buttons}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>`
}
