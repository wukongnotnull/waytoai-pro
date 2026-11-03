import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { renderLoadingPlaceholder, loadingHeadHtml } from './loading-state.js'
import { renderDocument } from './document.js'

describe('critical loading resources', () => {
  it('provides the controller and CSS inline before any network stylesheet', () => {
    const html = renderDocument({ locale: 'en', seo: '<title>Title</title>', cssNames: ['ds-core'], bodyClass: 'theme-light', body: '<p>Body</p>' })
    const dom = new JSDOM(html)
    const head = dom.window.document.head
    expect(head.querySelectorAll('script[data-loading-runtime]')).toHaveLength(1)
    expect(head.querySelector('[data-loading-runtime]').hasAttribute('src')).toBe(false)
    expect(html.indexOf('data-loading-runtime')).toBeLessThan(html.indexOf('fonts-sc.css'))
    expect(head.querySelector('[data-loading-styles]').textContent).toContain('data-loading-visible')
    dom.window.close()
  })

  it('also renders in Node without Vite import transforms or a project working directory', () => {
    const url = new URL('./loading-state.js', import.meta.url).href
    const output = execFileSync(process.execPath, ['--input-type=module', '-e', `import(${JSON.stringify(url)}).then(m => console.log(m.loadingHeadHtml().includes('data-loading-runtime')))`], { cwd: tmpdir(), encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    expect(output.trim()).toBe('true')
  })

  it('keeps the Astro shell on the same inline rendering path', () => {
    const source = readFileSync(new URL('../layouts/BaseLayout.astro', import.meta.url), 'utf8')
    expect(source).toContain('set:html={loadingHeadHtml()}')
    expect(source.indexOf('set:html={loadingHeadHtml()}')).toBeLessThan(source.indexOf('<link rel="stylesheet"'))
  })

  it.each([['zh-CN', '正在加载…', '重试'], ['zh-TW', '正在載入…', '重試'], ['en', 'Loading…', 'Retry']])('renders accessible static placeholders in %s', (locale, loading, retry) => {
    const dom = new JSDOM(`<div>${renderLoadingPlaceholder(locale, 'cards')}</div>`)
    const document = dom.window.document
    expect(document.querySelector('[data-loading-message]').textContent).toBe(loading)
    expect(document.querySelector('[data-loading-message]').getAttribute('role')).toBe('status')
    expect(document.querySelector('[data-loading-retry]').textContent).toBe(retry)
    expect(document.querySelector('[data-loading-retry]').hidden).toBe(true)
    expect(document.querySelector('.loading-skeleton').getAttribute('aria-hidden')).toBe('true')
    expect(document.querySelectorAll('.loading-skeleton-block')).toHaveLength(6)
    dom.window.close()
  })

  it('reserves the same card columns as the loaded gallery at desktop and phone widths', () => {
    const styles = readFileSync(new URL('../styles/loading-state.css', import.meta.url), 'utf8')
    const gallery = readFileSync(new URL('../styles/ds/skins/motion-prompt-landing.css', import.meta.url), 'utf8')
    const columns = (css, selector) => css.match(new RegExp(selector + '\\s*\\{[^}]*grid-template-columns:([^;}]*)'))?.[1].replace(/\s+/g, '')
    expect(columns(styles, '\\.loading-feedback--cards \\.loading-skeleton')).toBe(columns(gallery, '\\.motion-prompt-landing \\.tiles'))
    expect(styles.replace(/\s+/g, '')).toContain('@media(max-width:720px){.loading-feedback--cards.loading-skeleton{grid-template-columns:minmax(0,1fr)}}')
  })

  it('hides decoration when JavaScript is disabled', () => {
    expect(loadingHeadHtml()).toContain('<noscript><style>.loading-feedback{display:none!important}</style></noscript>')
  })
})
