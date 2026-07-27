export function renderStepCard({ step, title, contentHtml }) {
  return `<div class="step-card mb-4" data-step="${step}">
    <div class="step-header"><h4 class="step-title">${title}</h4></div>
    <div class="step-content">${contentHtml}</div>
  </div>`
}
