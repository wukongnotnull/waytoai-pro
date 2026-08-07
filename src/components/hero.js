import { renderButton } from './button.js'
import { escapeHtml } from './html.js'

export function renderHero({ titleHtml, subtitle, descriptionHtml, actions = [] }) {
  const buttons = actions.map((action) => renderButton(action)).join('\n                            ')
  return `<section id="home" class="hero-section">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-lg-10 col-xl-9">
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
