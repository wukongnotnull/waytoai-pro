import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const read = (p) => readFileSync(resolve(here, p), 'utf8')

const variables = read('_variables.css')
const components = read('_components.css')
const sections = read('_sections.css')
const chronobee = read('../../public/css/chronobee-doc.css')

describe('CJK hygiene: spacing & measure', () => {
  for (const [name, css] of [
    ['_variables.css', variables],
    ['chronobee-doc.css', chronobee],
  ]) {
    it(`${name} :lang(zh) sets text-spacing-trim / text-autospace / line-break`, () => {
      const block = css.match(/:lang\(zh\)\s*\{([^}]+)\}/)?.[1] ?? ''
      expect(block).toMatch(/text-spacing-trim:\s*trim-start/)
      expect(block).toMatch(/text-autospace:\s*normal/)
      expect(block).toMatch(/line-break:\s*strict/)
    })

    it(`${name} :lang(zh) 用 em 重设测字宽`, () => {
      const block = css.match(/:lang\(zh\)\s*\{([^}]+)\}/)?.[1] ?? ''
      expect(block).toMatch(/--measure-title:\s*\d+em/)
      expect(block).toMatch(/--measure-body:\s*\d+em/)
      expect(block).toMatch(/--measure-hero:\s*\d+em/)
    })
  }

  it('root 声明 --measure-hero，hero 用它而不是硬编码 ch', () => {
    expect(variables).toMatch(/--measure-hero:\s*/)
    expect(sections).toMatch(/max-width:\s*var\(--measure-hero\)/)
    expect(sections).not.toMatch(/\.hero-description\s*\{[^}]*max-width:\s*40ch/)
  })

  it('统计数字用 tabular-nums', () => {
    const block = components.match(/\.stat-item h4\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(block).toMatch(/font-variant-numeric:\s*tabular-nums/)
  })
})

describe('CJK hygiene: 使命/愿景文楷', () => {
  it('声明 --font-quote 与自托管 @font-face', () => {
    expect(variables).toMatch(/--font-quote:/)
    expect(variables).toMatch(/@font-face/)
    expect(variables).toMatch(/lxgw-wenkai-sc-quote\.woff2/)
    expect(variables).toMatch(/lxgw-wenkai-tc-quote\.woff2/)
  })

  it('about 段落走 quote 栈（中文由 :lang(zh) 换文楷）', () => {
    const block = components.match(/\.about-content p\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(block).toMatch(/font-family:\s*var\(--font-quote\)/)
    expect(variables).toMatch(/:lang\(zh\)[\s\S]*?--font-quote:\s*'LXGW WenKai'/)
    expect(variables).toMatch(
      /html\[lang="zh-TW"\][\s\S]*?--font-quote:\s*'LXGW WenKai TC'/
    )
  })

  it('公共目录有文楷子集文件', () => {
    const root = resolve(here, '../..')
    for (const file of [
      'public/fonts/lxgw-wenkai-sc-quote.woff2',
      'public/fonts/lxgw-wenkai-tc-quote.woff2',
    ]) {
      const buf = readFileSync(resolve(root, file))
      expect(buf.byteLength, file).toBeGreaterThan(1024)
      expect(buf.byteLength, `${file} stays subset-sized`).toBeLessThan(80_000)
    }
  })
})
