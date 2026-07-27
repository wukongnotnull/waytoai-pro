export function renderServiceCard({ icon, title, description }) {
  return `<div class="service-card">
    <div class="service-icon"><i class="${icon}"></i></div>
    <h4>${title}</h4>
    <p>${description}</p>
  </div>`
}
