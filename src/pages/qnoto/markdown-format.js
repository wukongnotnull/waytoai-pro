export const OPEN_NOTE_LIMIT = 7

function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max)
}

function lineRange(body, location) {
  const loc = clamp(location, 0, body.length)
  const start = loc === 0 ? 0 : body.lastIndexOf('\n', loc - 1) + 1
  const nl = body.indexOf('\n', loc)
  const end = nl === -1 ? body.length : nl + 1
  return { location: start, length: end - start }
}

function atxPrefix(core) {
  let i = 0
  while (i < core.length && (core[i] === ' ' || core[i] === '\t')) i += 1
  const indent = core.slice(0, i)
  let hashes = 0
  while (i < core.length && core[i] === '#' && hashes < 6) {
    hashes += 1
    i += 1
  }
  const isATX = hashes >= 1 && hashes <= 6 && i < core.length && core[i] === ' '
  if (isATX) {
    return { indent, level: hashes, text: core.slice(i + 1) }
  }
  return { indent, level: 0, text: core.slice(indent.length) }
}

function wrap(body, selection, left, right) {
  const start = clamp(selection.location, 0, body.length)
  const end = clamp(start + selection.length, 0, body.length)
  const selected = body.slice(start, end)
  const replacement = left + selected + right
  const newBody = body.slice(0, start) + replacement + body.slice(end)
  return {
    body: newBody,
    selection: { location: start + left.length, length: selected.length },
  }
}

function prefixLine(body, selection, prefix) {
  const range = lineRange(body, selection.location)
  const line = body.slice(range.location, range.location + range.length)
  if (line.startsWith(prefix) || line.replace(/[\r\n]+$/, '').startsWith(prefix)) {
    return { body, selection }
  }
  const newLine = prefix + line
  const newBody =
    body.slice(0, range.location) + newLine + body.slice(range.location + range.length)
  return {
    body: newBody,
    selection: {
      location: selection.location + prefix.length,
      length: selection.length,
    },
  }
}

function nextOrderedNumber(body, location) {
  const range = lineRange(body, location)
  if (range.location === 0) return 1
  const previous = lineRange(body, range.location - 1)
  const parsed = parseListLine(body.slice(previous.location, previous.location + previous.length))
  if (parsed?.kind === 'ordered') return parsed.number + 1
  return 1
}

function isOrderedItem(line) {
  return parseListLine(line)?.kind === 'ordered'
}

function setATX(body, selection, level) {
  const range = lineRange(body, selection.location)
  const line = body.slice(range.location, range.location + range.length)
  let newline = ''
  if (line.endsWith('\r\n')) newline = '\r\n'
  else if (line.endsWith('\n')) newline = '\n'
  const core = line.slice(0, line.length - newline.length)
  const parsed = atxPrefix(core)
  const wanted = `${'#'.repeat(level)} `
  const newCore =
    parsed.level === level ? parsed.indent + parsed.text : parsed.indent + wanted + parsed.text
  const newLine = newCore + newline
  const newBody =
    body.slice(0, range.location) + newLine + body.slice(range.location + range.length)
  const delta = newLine.length - range.length
  return {
    body: newBody,
    selection: { location: selection.location + delta, length: selection.length },
  }
}

export function applyMarkdown(style, body, selection) {
  switch (style) {
    case 'heading1':
      return setATX(body, selection, 1)
    case 'heading2':
      return setATX(body, selection, 2)
    case 'heading3':
      return setATX(body, selection, 3)
    case 'bold':
      return wrap(body, selection, '**', '**')
    case 'italic':
      return wrap(body, selection, '*', '*')
    case 'strikethrough':
      return wrap(body, selection, '~~', '~~')
    case 'inlineCode':
      return wrap(body, selection, '`', '`')
    case 'link':
      return wrap(body, selection, '[', '](url)')
    case 'quote':
      return prefixLine(body, selection, '> ')
    case 'unorderedList':
      return prefixLine(body, selection, '- ')
    case 'orderedList': {
      const range = lineRange(body, selection.location)
      const line = body.slice(range.location, range.location + range.length)
      if (isOrderedItem(line)) return { body, selection }
      return prefixLine(body, selection, `${nextOrderedNumber(body, selection.location)}. `)
    }
    case 'todo':
      return prefixLine(body, selection, '- [ ] ')
    default:
      return { body, selection }
  }
}

function todoBoxIndex(line) {
  let i = 0
  while (i < line.length && (line[i] === ' ' || line[i] === '\t')) i += 1
  const prefix = '- ['
  if (!line.startsWith(prefix, i)) return -1
  const box = i + prefix.length
  const mark = line[box]
  if (mark !== ' ' && mark !== 'x' && mark !== 'X') return -1
  if (line.slice(box + 1, box + 3) !== '] ') return -1
  return box
}

export function toggleTodo(body, location) {
  const range = lineRange(body, location)
  const line = body.slice(range.location, range.location + range.length)
  const box = todoBoxIndex(line)
  if (box < 0) return null
  const absolute = range.location + box
  const current = body[absolute]
  const replacement = current === 'x' || current === 'X' ? ' ' : 'x'
  return {
    body: body.slice(0, absolute) + replacement + body.slice(absolute + 1),
    selection: { location, length: 0 },
  }
}

function parseListLine(line) {
  let trailingNewline = ''
  if (line.endsWith('\r\n')) trailingNewline = '\r\n'
  else if (line.endsWith('\n')) trailingNewline = '\n'
  const core = line.slice(0, line.length - trailingNewline.length)
  let i = 0
  while (i < core.length && (core[i] === ' ' || core[i] === '\t')) i += 1
  const indent = core.slice(0, i)

  const todoToken = core.slice(i, i + 6)
  if (todoToken === '- [ ] ' || todoToken === '- [x] ' || todoToken === '- [X] ') {
    return {
      indent,
      kind: 'todo',
      text: core.slice(i + 6),
      trailingNewline,
      markerEnd: i + 6,
      continuePrefix: `${indent}- [ ] `,
    }
  }

  for (const token of ['- ', '* ']) {
    if (core.startsWith(token, i)) {
      return {
        indent,
        kind: 'unordered',
        text: core.slice(i + token.length),
        trailingNewline,
        markerEnd: i + token.length,
        continuePrefix: indent + token,
      }
    }
  }

  let digits = 0
  let j = i
  while (j < core.length && core[j] >= '0' && core[j] <= '9') {
    digits += 1
    j += 1
  }
  if (digits > 0 && core[j] === '.' && core[j + 1] === ' ') {
    const number = Number(core.slice(i, i + digits))
    return {
      indent,
      kind: 'ordered',
      number,
      text: core.slice(i + digits + 2),
      trailingNewline,
      markerEnd: i + digits + 2,
      continuePrefix: `${indent}${number + 1}. `,
    }
  }
  return null
}

function insideFence(body, location) {
  const before = body.slice(0, location)
  const ticks = before.split('```').length - 1
  return ticks % 2 === 1
}

export function continueList(body, location) {
  if (!body) return null
  if (insideFence(body, location)) return null
  const loc = clamp(location, 0, body.length)
  const range = lineRange(body, loc)
  const line = body.slice(range.location, range.location + range.length)
  const parsed = parseListLine(line)
  if (!parsed) return null

  if (parsed.text.trim() === '') {
    const replacement = parsed.indent + parsed.trailingNewline
    const newBody =
      body.slice(0, range.location) + replacement + body.slice(range.location + range.length)
    return {
      body: newBody,
      selection: { location: range.location + replacement.length, length: 0 },
    }
  }

  const coreLength = line.length - parsed.trailingNewline.length
  const caretInLine = loc - range.location
  const splitAt = Math.min(Math.max(caretInLine, parsed.markerEnd), coreLength)
  const before = line.slice(0, splitAt)
  const after = splitAt < coreLength ? line.slice(splitAt, coreLength) : ''
  const insertion = `\n${parsed.continuePrefix}`
  const replacement = before + insertion + after + parsed.trailingNewline
  const newBody =
    body.slice(0, range.location) + replacement + body.slice(range.location + range.length)
  return {
    body: newBody,
    selection: { location: range.location + before.length + insertion.length, length: 0 },
  }
}

export function makeNoteTitle(body, untitledIndex) {
  const lines = body.split('\n')
  for (const raw of lines) {
    let line = stripPrefixes(raw.trim())
    if (!line) continue
    return line.length > 42 ? line.slice(0, 42) : line
  }
  return `Untitled ${untitledIndex}`
}

function stripPrefixes(raw) {
  let line = raw
  while (line.startsWith('#')) line = line.slice(1)
  line = line.trim()
  for (const marker of ['- [ ] ', '- [x] ', '- [X] ', '- ', '* ']) {
    if (line.startsWith(marker)) {
      line = line.slice(marker.length)
      break
    }
  }
  const dot = line.indexOf('.')
  if (dot > 0 && line[dot + 1] === ' ' && /^\d+$/.test(line.slice(0, dot))) {
    line = line.slice(dot + 2)
  }
  return line.trim()
}
