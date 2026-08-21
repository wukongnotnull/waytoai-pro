function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function inline(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/~~(.+?)~~/g, '<del>$1</del>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
}

export function renderMarkdownLive(body) {
  const text = String(body ?? '')
  const breakAt = text.lastIndexOf('\n')
  if (breakAt < 0) {
    return `<p class="qn-md-raw">${escapeHtml(text)}</p>`
  }
  return `${renderMarkdownPreview(text.slice(0, breakAt))}<p class="qn-md-raw">${escapeHtml(text.slice(breakAt + 1))}</p>`
}

export function renderMarkdownPreview(body) {
  return String(body ?? '')
    .split('\n')
    .map((line) => {
      const todo = line.match(/^(\s*)- \[([ xX])\] (.*)$/)
      if (todo) {
        const done = todo[2] !== ' '
        return `<p class="qn-md-todo${done ? ' is-done' : ''}"><span class="qn-md-box"></span>${inline(todo[3])}</p>`
      }
      const heading = line.match(/^(#{1,3}) (.*)$/)
      if (heading) {
        return `<p class="qn-md-h${heading[1].length}">${inline(heading[2])}</p>`
      }
      const list = line.match(/^\s*(?:-|\d+\.) (.*)$/)
      if (list) return `<p class="qn-md-li">${inline(list[1])}</p>`
      const quote = line.match(/^>\s?(.*)$/)
      if (quote) return `<p class="qn-md-quote">${inline(quote[1])}</p>`
      if (!line) return '<p class="qn-md-gap"></p>'
      return `<p>${inline(line)}</p>`
    })
    .join('')
}
