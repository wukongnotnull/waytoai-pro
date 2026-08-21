import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const read = (p) => readFileSync(resolve(here, p), 'utf8')

const variables = read('_variables.css')
const components = read('_components.css')
const sections = read('_sections.css')
// product-base.css no longer restates the token layer; it imports it. The
// `:lang(zh)` block the product pages get is the one below, inlined by Vite.
const productBase = read('product/product-base.css')

/**
 * 取出某个选择器名下的声明块内容（同名选择器可能有多个块，全部返回）。
 *
 * 整文件 toMatch 只能证明「这串字出现过」，证明不了它在哪个块里。
 * --measure-* 就是从这个缝里漏的：声明被挪到 :lang(zh) 之后的 :root 里，
 * 中文覆写整个失效，而「文件里有没有 --measure-hero:」这种断言照绿不误。
 *
 * product-tokens.test.js 里有个更全的解析器（认 @media 嵌套、拆选择器列表）。
 * 没有抽成公共模块：vitest 里跨 test 文件 import 会把对方的用例重复注册一遍，
 * 而本仓库也没有 test helper 模块的先例。这里只需要顶层块，够用。
 */
function declBlocks(css, selector) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const blocks = []
  let i = 0
  while (i < src.length) {
    const open = src.indexOf('{', i)
    if (open === -1) break
    let depth = 1
    let close = open + 1
    while (close < src.length && depth > 0) {
      if (src[close] === '{') depth++
      else if (src[close] === '}') depth--
      close++
    }
    const sel = src.slice(i, open).trim().replace(/\s+/g, ' ')
    if (sel.split(',').some((s) => s.trim() === selector)) {
      blocks.push(src.slice(open + 1, close - 1))
    }
    i = close
  }
  return blocks
}

describe('CJK hygiene: spacing & measure', () => {
  it('_variables.css :lang(zh) sets text-spacing-trim / text-autospace / line-break', () => {
    const block = variables.match(/:lang\(zh\)\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(block).toMatch(/text-spacing-trim:\s*trim-start/)
    expect(block).toMatch(/text-autospace:\s*normal/)
    expect(block).toMatch(/line-break:\s*strict/)
  })

  it('_variables.css :lang(zh) 用 em 重设测字宽', () => {
    const block = variables.match(/:lang\(zh\)\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(block).toMatch(/--measure-title:\s*\d+em/)
    expect(block).toMatch(/--measure-body:\s*\d+em/)
    expect(block).toMatch(/--measure-hero:\s*\d+em/)
  })

  it('产品页也能拿到这些覆写——product-base.css 引入的正是同一份', () => {
    // 以前这里对 chronobee-doc.css 重跑一遍同样的断言，因为那是手抄的第二份。
    // 现在只需要证明它没有另起炉灶。
    expect(productBase).toMatch(/@import\s+['"]\.\.\/_variables\.css['"]\s*;/)
    expect(productBase, '不许再抄一份 :lang(zh)').not.toMatch(/:lang\(zh\)\s*\{/)
  })

  it(':root 声明三个 --measure-* 的拉丁默认值，不再用硬编码 ch 当 hero 测字宽', () => {
    // 旧写法是 expect(variables).toMatch(/--measure-hero:\s*/)——整文件子串匹配，
    // 声明挪去 .theme-light、挪进 :lang(zh)、甚至只剩注释都照绿。
    // 上面那条查 :lang(zh) 里的 em 覆写，这条查 :root 里的 ch 默认值，两边成对。
    // 「:root 的声明必须排在 :lang(zh) 之前」由 product-tokens.test.js 的顺序断言守。
    const roots = declBlocks(variables, ':root')
    expect(roots.length, '_variables.css 应有 :root 块').toBeGreaterThan(0)

    for (const token of ['--measure-title', '--measure-body', '--measure-hero']) {
      const declared = roots.some((block) =>
        new RegExp(`${token}:\\s*[^;]+;`).test(block)
      )
      expect(declared, `${token} 必须由 :root 声明拉丁默认值`).toBe(true)
    }

    expect(sections).not.toMatch(/\.hero-description\s*\{[^}]*max-width:\s*40ch/)
    expect(sections).not.toMatch(/\.hero-description\s*\{/)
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

  it('hero 副标用衬线栈；about 描述用更小字号并提高对比', () => {
    const sub = sections.match(/\.hero-subtitle\s*\{([^}]+)\}/)?.[1] ?? ''
    const about = components.match(/\.about-content p\s*\{([^}]+)\}/)?.[1] ?? ''
    const product = components.match(/\.product-lede\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(sub).toMatch(/font-family:\s*var\(--font-serif\)/)
    expect(sub).toMatch(/font-size:\s*var\(--fs-para-m\)/)
    expect(about).toMatch(/font-family:\s*var\(--font-serif\)/)
    expect(about).toMatch(/font-size:\s*var\(--fs-para-xs\)/)
    expect(about).toMatch(/color:\s*var\(--text\)/)
    expect(product).toMatch(/font-family:\s*var\(--font-serif\)/)
    expect(product).toMatch(/font-size:\s*var\(--fs-para-xs\)/)
  })
})
