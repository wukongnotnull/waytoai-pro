import { describe, expect, it } from 'vitest'
import { applyMarkdown, continueList, makeNoteTitle, toggleTodo } from './markdown-format.js'

describe('applyMarkdown', () => {
  it('wraps bold, italic, strike, and links around the selection', () => {
    expect(applyMarkdown('bold', 'hello', { location: 0, length: 5 }).body).toBe('**hello**')
    expect(applyMarkdown('italic', 'x', { location: 0, length: 1 }).body).toBe('*x*')
    expect(applyMarkdown('strikethrough', 'x', { location: 0, length: 1 }).body).toBe('~~x~~')
    expect(applyMarkdown('link', 'docs', { location: 0, length: 4 }).body).toBe('[docs](url)')
  })

  it('prefixes quote, lists, todos, and headings on the current line', () => {
    const caret = { location: 0, length: 0 }
    expect(applyMarkdown('quote', 'idea', caret).body).toBe('> idea')
    expect(applyMarkdown('unorderedList', 'idea', caret).body).toBe('- idea')
    expect(applyMarkdown('orderedList', 'idea', caret).body).toBe('1. idea')
    expect(applyMarkdown('todo', 'idea', caret).body).toBe('- [ ] idea')
    expect(applyMarkdown('heading1', 'Title', caret).body).toBe('# Title')
    expect(applyMarkdown('heading2', 'Title', caret).body).toBe('## Title')
    expect(applyMarkdown('heading3', 'Title', caret).body).toBe('### Title')
  })

  it('does not duplicate an existing list prefix', () => {
    expect(applyMarkdown('unorderedList', '- idea', { location: 2, length: 0 }).body).toBe('- idea')
  })
})

describe('toggleTodo', () => {
  it('checks and unchecks the box on the current line', () => {
    expect(toggleTodo('- [ ] task', 4)?.body).toBe('- [x] task')
    expect(toggleTodo('- [x] task', 0)?.body).toBe('- [ ] task')
    expect(toggleTodo('- task', 0)).toBeNull()
  })
})

describe('continueList', () => {
  it('continues dash, todo, and ordered items on return', () => {
    expect(continueList('- 苹果', '- 苹果'.length)?.body).toBe('- 苹果\n- ')
    expect(continueList('- [ ] 买菜', '- [ ] 买菜'.length)?.body).toBe('- [ ] 买菜\n- [ ] ')
    expect(continueList('1. 苹果', '1. 苹果'.length)?.body).toBe('1. 苹果\n2. ')
  })

  it('exits an empty list item and ignores a plain line', () => {
    expect(continueList('- 苹果\n- ', '- 苹果\n- '.length)?.body).toBe('- 苹果\n')
    expect(continueList('苹果', 2)).toBeNull()
  })
})

describe('makeNoteTitle', () => {
  it('strips markdown prefixes and falls back to Untitled n', () => {
    expect(makeNoteTitle('# Hello world', 1)).toBe('Hello world')
    expect(makeNoteTitle('- [ ] 买咖啡', 1)).toBe('买咖啡')
    expect(makeNoteTitle('   \n', 3)).toBe('Untitled 3')
  })
})
