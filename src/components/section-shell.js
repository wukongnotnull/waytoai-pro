export function renderSectionShell({ id, innerHtml, className = '' }) {
  const cls = className ? ` class="${className}"` : ''
  return `<section id="${id}"${cls}>${innerHtml}</section>`
}
