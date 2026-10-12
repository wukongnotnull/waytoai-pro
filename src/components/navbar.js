import { escapeAttr, escapeHtml } from './html.js'

function renderDropdownChild(child) {
  const tone = child.tone ? ` data-tone="${escapeAttr(child.tone)}"` : ''
  const desc = child.description
    ? `<span class="nav-product-desc">${escapeHtml(child.description)}</span>`
    : ''

  return `<li><a class="dropdown-item nav-product-item" href="${escapeAttr(child.href)}"${tone}>
                            <span class="nav-product-dot" aria-hidden="true"></span>
                            <span class="nav-product-copy">
                                <span class="nav-product-name">${escapeHtml(child.label)}</span>
                                ${desc}
                            </span>
                        </a></li>`
}

function renderNavItem(link) {
  if (Array.isArray(link.children) && link.children.length > 0) {
    const items = link.children.map(renderDropdownChild).join('\n')

    return `<li class="nav-item dropdown">
                    <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">${escapeHtml(link.label)}</button>
                    <ul class="dropdown-menu dropdown-menu-end nav-products-menu">
                        ${items}
                    </ul>
                </li>`
  }

  return `<li class="nav-item">
                    <a class="nav-link" href="${escapeAttr(link.href)}">${escapeHtml(link.label)}</a>
                </li>`
}

export function renderNavbar({
  brand,
  brandHref = '#',
  links = [],
  langSwitcherHtml = '',
  menuLabel = '菜单',
}) {
  const items = links.map(renderNavItem).join('\n')

  return `<nav class="navbar navbar-expand-lg navbar-light fixed-top">
        <div class="container">
            <a class="navbar-brand" href="${escapeAttr(brandHref)}">
                <img class="navbar-brand-mark" src="/favicon.svg" width="28" height="28" alt="" aria-hidden="true">
                ${escapeHtml(brand)}
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="${escapeAttr(menuLabel)}">
                <span class="navbar-toggler-icon" aria-hidden="true"></span>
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
