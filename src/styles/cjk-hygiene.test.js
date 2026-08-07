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

describe('CJK hygiene: Hero / 关于区引文统一衬线', () => {
  it('不再加载霞鹜文楷', () => {
    expect(variables).not.toMatch(/LXGW WenKai/)
    expect(variables).not.toMatch(/lxgw-wenkai/)
    expect(variables).not.toMatch(/--font-quote/)
    expect(variables).not.toMatch(/@font-face/)
  })

  it('hero 副标与描述同用衬线栈与同一字号；about 描述用更小字号并提高对比', () => {
    const sub = sections.match(/\.hero-subtitle\s*\{([^}]+)\}/)?.[1] ?? ''
    const desc = sections.match(/\.hero-description\s*\{([^}]+)\}/)?.[1] ?? ''
    const about = components.match(/\.about-content p\s*\{([^}]+)\}/)?.[1] ?? ''
    const product = components.match(/\.product-lede\s*\{([^}]+)\}/)?.[1] ?? ''
    for (const [name, block] of [
      ['hero-subtitle', sub],
      ['hero-description', desc],
    ]) {
      expect(block, name).toMatch(/font-family:\s*var\(--font-serif\)/)
      expect(block, name).toMatch(/font-size:\s*var\(--fs-para-m\)/)
    }
    expect(about).toMatch(/font-family:\s*var\(--font-serif\)/)
    expect(about).toMatch(/font-size:\s*var\(--fs-para-xs\)/)
    expect(about).toMatch(/color:\s*var\(--text\)/)
    expect(product).toMatch(/font-family:\s*var\(--font-serif\)/)
    expect(product).toMatch(/font-size:\s*var\(--fs-para-xs\)/)
  })
})
