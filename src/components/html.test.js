import { describe, expect, it } from 'vitest'
import { escapeAttr, escapeHtml } from './html.js'

describe('html escaping', () => {
  it('escapeHtml encodes markup-sensitive characters', () => {
    expect(escapeHtml(`<img src=x onerror="alert(1)">`)).toBe(
      '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'
    )
    expect(escapeHtml(`a&b`)).toBe('a&amp;b')
  })

  it('escapeAttr encodes quotes for attribute context', () => {
    expect(escapeAttr(`foo"bar`)).toBe('foo&quot;bar')
    expect(escapeAttr(`x'`)).toBe('x&#39;')
  })
})
