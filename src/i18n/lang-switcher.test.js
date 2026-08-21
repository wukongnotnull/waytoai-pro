import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { renderLangSwitcher } from './lang-switcher.js'

const here = dirname(fileURLToPath(import.meta.url))

const labels = {
  ariaLabel: '语言',
  options: [
    { locale: 'zh-CN', label: '简' },
    { locale: 'zh-TW', label: '繁' },
    { locale: 'en', label: 'EN' },
  ],
}

describe('lang switcher', () => {
  it('marks the active locale with aria-current="page"', () => {
    const html = renderLangSwitcher({ locale: 'zh-TW', pathname: '/zh-TW/vole', labels })
    expect(html).toContain('>繁</a>')
    expect(html).toMatch(/aria-current="page"[^>]*>繁</)
  })

  it('marks exactly one link, and never with the vaguer "true"', () => {
    const html = renderLangSwitcher({ locale: 'en', pathname: '/en/vole', labels })
    expect(html.match(/aria-current=/g)).toHaveLength(1)
    expect(html).not.toContain('aria-current="true"')
  })

  it('is styled by a selector that matches what it emits', () => {
    // The token and the CSS attribute selector have to move together; when this
    // switched from "true" to "page" there were two selectors to chase.
    const html = renderLangSwitcher({ locale: 'zh-CN', pathname: '/', labels })
    const token = html.match(/aria-current="([a-z]+)"/)[1]
    for (const file of [
      resolve(here, '../styles/_sections.css'),
      resolve(here, '../styles/product/product-base.css'),
    ]) {
      const css = readFileSync(file, 'utf8')
      expect(css, `${file} styles the emitted aria-current token`).toContain(
        `.lang-switcher-link[aria-current="${token}"]`
      )
    }
  })
})
