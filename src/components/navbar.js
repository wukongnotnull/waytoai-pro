import { escapeAttr, escapeHtml } from './html.js'

export function renderNavbar({ brand, links = [] }) {
  const items = links
    .map(
      (link) => `<li class="nav-item">
                    <a class="nav-link" href="${escapeAttr(link.href)}">${escapeHtml(link.label)}</a>
                </li>`
    )
    .join('\n')

  return `<nav class="navbar navbar-expand-lg navbar-dark fixed-top">
        <div class="container">
            <a class="navbar-brand" href="#">
                ${escapeHtml(brand)}
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    ${items}
                </ul>
            </div>
        </div>
    </nav>`
}
