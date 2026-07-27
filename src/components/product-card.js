export function renderProductCard({ icon, title, description, features = [] }) {
  const items = features.map((f) => `<li>${f}</li>`).join('')
  return `<div class="product-card">
    <div class="product-image"><i class="${icon}"></i></div>
    <div class="product-content">
      <h4>${title}</h4>
      <p>${description}</p>
      <ul>${items}</ul>
    </div>
  </div>`
}
