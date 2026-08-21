import { describe, expect, it } from 'vitest'
import { renderMarkdownLive, renderMarkdownPreview } from './markdown-preview.js'

describe('renderMarkdownPreview', () => {
  it('renders todos and headings instead of markdown source', () => {
    const html = renderMarkdownPreview('# 随手记\n- [ ] 买咖啡\n- [x] 已办\n**停笔即存**')
    expect(html).not.toContain('- [ ]')
    expect(html).not.toContain('- [x]')
    expect(html).not.toContain('# 随手记')
    expect(html).not.toContain('**停笔即存**')
    expect(html).toContain('随手记')
    expect(html).toContain('买咖啡')
    expect(html).toContain('qn-md-h1')
    expect(html).toContain('qn-md-todo')
    expect(html).toContain('is-done')
    expect(html).toContain('<strong>停笔即存</strong>')
  })

  it('renders finished lines after a newline and keeps the current line as source', () => {
    const midLine = renderMarkdownLive('# 悬停即开')
    expect(midLine).toContain('qn-md-raw')
    expect(midLine).toContain('# 悬停即开')
    expect(midLine).not.toContain('qn-md-h1')

    const afterBreak = renderMarkdownLive('# 悬停即开\n想到')
    expect(afterBreak).toContain('qn-md-h1')
    expect(afterBreak).not.toContain('# 悬停即开')
    expect(afterBreak).toContain('qn-md-raw')
    expect(afterBreak).toContain('想到')
  })

  it('escapes HTML so preview cannot inject markup', () => {
    const html = renderMarkdownPreview('<img src=x onerror=alert(1)>')
    expect(html).not.toContain('<img')
    expect(html).toContain('&lt;img')
  })
})
