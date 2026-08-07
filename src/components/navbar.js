import { escapeAttr, escapeHtml } from './html.js'

function renderNavItem(link) {
  if (Array.isArray(link.children) && link.children.length > 0) {
    const items = link.children
      .map(
        (child) => `<li><a class="dropdown-item" href="${escapeAttr(child.href)}">${escapeHtml(child.label)}</a></li>`
      )
      .join('\n')

    return `<li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">${escapeHtml(link.label)}</a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        ${items}
                    </ul>
                </li>`
  }

  return `<li class="nav-item">
                    <a class="nav-link" href="${escapeAttr(link.href)}">${escapeHtml(link.label)}</a>
                </li>`
}

export function renderNavbar({ brand, brandHref = '#', links = [], langSwitcherHtml = '' }) {
  const items = links.map(renderNavItem).join('\n')

  return `<nav class="navbar navbar-expand-lg navbar-light fixed-top">
        <div class="container">
            <a class="navbar-brand" href="${escapeAttr(brandHref)}">
                <img class="navbar-brand-mark" src="/favicon.svg" width="28" height="28" alt="" aria-hidden="true">
                ${escapeHtml(brand)}
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    ${items}
                </ul>
                ${langSwitcherHtml}
            </div>
        </div>
    </nav>`
}
