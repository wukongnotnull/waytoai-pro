export function renderSectionHeader({ title, subtitle, showDivider = false }) {
  const divider = showDivider
    ? `<div class="section-divider">
        <i class="section-divider-icon fas fa-diamond"></i>
      </div>`
    : ''
  return `<div class="col-lg-12 text-center mb-5">
    <h2 class="section-title">${title}</h2>
    ${divider}
    <p class="section-subtitle">${subtitle}</p>
  </div>`
}
