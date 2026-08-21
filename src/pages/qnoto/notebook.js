import { OPEN_NOTE_LIMIT, makeNoteTitle } from './markdown-format.js'

export function createNotebook(seed = []) {
  let nextId = 0
  const notes = seed.map((item) => ({
    id: String(++nextId),
    body: item.body ?? '',
    caret: typeof item.caret === 'number' ? item.caret : (item.body ?? '').length,
  }))
  return {
    notes,
    activeId: notes[0]?.id ?? null,
    nextId,
  }
}

export function hydrateNotebook(book, seed = []) {
  const next = createNotebook(seed)
  book.notes = next.notes
  book.activeId = next.activeId
  book.nextId = next.nextId
  return book
}

function active(book) {
  return book.notes.find((note) => note.id === book.activeId) ?? null
}

export function createNote(book) {
  if (book.notes.length >= OPEN_NOTE_LIMIT) return null
  const id = String(++book.nextId)
  book.notes.push({ id, body: '', caret: 0 })
  book.activeId = id
  return id
}

export function selectNote(book, id) {
  if (!book.notes.some((note) => note.id === id)) return
  book.activeId = id
}

export function updateActiveBody(book, body, caret = body.length) {
  const note = active(book)
  if (!note) return
  note.body = body
  note.caret = Math.max(0, Math.min(caret, body.length))
}

export function applyToActive(book, fn) {
  const note = active(book)
  if (!note) return
  const selection = { location: note.caret, length: 0 }
  const edit = fn(note.body, selection)
  if (!edit) return
  note.body = edit.body
  note.caret = edit.selection.location + edit.selection.length
}

export function tabs(book) {
  return book.notes.map((note, index) => ({
    id: note.id,
    title: makeNoteTitle(note.body, index + 1),
    isActive: note.id === book.activeId,
  }))
}

export function activeNote(book) {
  return active(book)
}
