import { escapeAttr } from './html.js'

export function renderSectionShell({ id, innerHtml = '', className = '' }) {
  const cls = className ? ` class="${escapeAttr(className)}"` : ''
  return `<section id="${escapeAttr(id)}"${cls}>${innerHtml}</section>`
}
