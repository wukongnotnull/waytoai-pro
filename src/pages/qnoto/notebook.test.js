import { describe, expect, it } from 'vitest'
import { applyMarkdown } from './markdown-format.js'
import {
  applyToActive,
  createNote,
  createNotebook,
  hydrateNotebook,
  selectNote,
  tabs,
  updateActiveBody,
} from './notebook.js'

describe('notebook', () => {
  it('creates a blank active note with plus and refuses an eighth tab', () => {
    const book = createNotebook([{ body: 'first' }])
    expect(createNote(book)).toBeTruthy()
    expect(book.notes).toHaveLength(2)
    expect(book.notes.at(-1).body).toBe('')
    expect(book.activeId).toBe(book.notes.at(-1).id)
    expect(tabs(book)[1].title).toBe('Untitled 2')

    for (let i = 0; i < 5; i += 1) createNote(book)
    expect(book.notes).toHaveLength(7)
    expect(createNote(book)).toBeNull()
    expect(book.notes).toHaveLength(7)
  })

  it('selects a tab and applies markdown to the active body', () => {
    const book = createNotebook([{ body: 'idea' }, { body: '- [ ] 买咖啡' }])
    selectNote(book, book.notes[1].id)
    expect(book.activeId).toBe(book.notes[1].id)
    applyToActive(book, (body, selection) => applyMarkdown('heading1', body, selection))
    expect(book.notes[1].body).toBe('# - [ ] 买咖啡')
    updateActiveBody(book, '买咖啡', 3)
    expect(tabs(book)[1].title).toBe('买咖啡')
  })

  it('hydrates back to the seed so a tour loop does not keep extra tabs', () => {
    const book = createNotebook([{ body: 'a' }, { body: 'b' }])
    createNote(book)
    hydrateNotebook(book, [{ body: 'a' }, { body: 'b' }])
    expect(book.notes).toHaveLength(2)
    expect(book.notes.map((note) => note.body)).toEqual(['a', 'b'])
    expect(book.activeId).toBe(book.notes[0].id)
  })
})
