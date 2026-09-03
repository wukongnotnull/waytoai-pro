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

  it('puts a check inside completed todo boxes only', () => {
    const html = renderMarkdownPreview('- [ ] 闪过的任务\n- [x] 点一下就打勾')
    expect(html).toMatch(
      /qn-md-todo is-done"><span class="qn-md-box"><span class="qn-md-check"><\/span>/
    )
    expect(html).toMatch(/qn-md-todo"><span class="qn-md-box"><\/span>闪过的任务/)
    expect(html.match(/qn-md-check/g)).toHaveLength(1)
  })

  it('renders dash lists with a disc class and keeps ordered items separate', () => {
    const html = renderMarkdownPreview('- 一篇一篇\n1. 第一件')
    expect(html).toContain('qn-md-ul')
    expect(html).toContain('一篇一篇')
    expect(html).not.toMatch(/qn-md-ul[^>]*>- /)
    expect(html).toContain('qn-md-li')
    expect(html).toContain('第一件')
  })
})
