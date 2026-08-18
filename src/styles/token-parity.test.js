import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * Chrono Bee 页面是构建时静态输出、从 /css/ 直接加载的，走不到 Vite 的 CSS 管道，
 * 所以 public/css/chronobee-doc.css 必须自带一份 token 层。
 * 这个测试是防止两份定义漂移的唯一保障：改一边不改另一边就会红。
 */
const here = dirname(fileURLToPath(import.meta.url))
const mainCss = readFileSync(resolve(here, '_variables.css'), 'utf8')
const mirrorCss = readFileSync(
  resolve(here, '../../public/css/chronobee-doc.css'),
  'utf8'
)

/** 抽出 `--name: value;` 形式的声明，忽略注释与空白差异 */
function extractDecls(css, prefix) {
  const out = new Map()
  const re = new RegExp(`(--${prefix}[a-z0-9-]*)\\s*:\\s*([^;]+);`, 'gi')
  for (const [, name, value] of css.matchAll(re)) {
    // 同名多次出现时以首次为准（主题类里的语义 token 会重复出现）
    if (!out.has(name)) out.set(name, value.trim().replace(/\s+/g, ' '))
  }
  return out
}

function expectParity(prefix) {
  const main = extractDecls(mainCss, prefix)
  const mirror = extractDecls(mirrorCss, prefix)

  expect(main.size, `main should define --${prefix}* tokens`).toBeGreaterThan(0)

  for (const [name, value] of mirror) {
    expect(main.has(name), `${name} exists in _variables.css`).toBe(true)
    expect(mirror.get(name), `${name} value matches _variables.css`).toBe(
      main.get(name)
    )
    expect(value).toBe(main.get(name))
  }
}

describe('token parity: _variables.css ↔ chronobee-doc.css', () => {
  it('原语色板一致', () => {
    expectParity('swatch-')
  })

  it('字体栈一致', () => {
    expectParity('font-')
  })

  it('字重、行高、字距一致', () => {
    expectParity('fw-')
    expectParity('lh-')
    expectParity('ls-')
  })

  it('形状与描边一致', () => {
    expectParity('radius-')
    expectParity('border-w')
    expectParity('focus-')
  })

  it('中文排印修正块一致', () => {
    // 负字距归零 + 更松行高，两份必须同步，否则 Chrono Bee 的中文会回到拉丁度量
    for (const [name, css] of [
      ['_variables.css', mainCss],
      ['chronobee-doc.css', mirrorCss],
    ]) {
      const block = css.match(/:lang\(zh\)\s*\{([^}]+)\}/)?.[1] ?? ''
      expect(block, `${name} defines :lang(zh)`).not.toBe('')
      expect(block, `${name} zeroes negative tracking`).toMatch(/--ls-tight:\s*0;/)
      expect(block, `${name} zeroes negative tracking`).toMatch(/--ls-tighter:\s*0;/)
      expect(block, `${name} loosens body leading`).toMatch(/--lh-normal:\s*1\.65;/)
      expect(block, `${name} loosens display leading`).toMatch(/--lh-tight:\s*1\.25;/)
      expect(block, `${name} trims CJK punctuation`).toMatch(/text-spacing-trim:\s*trim-start/)
      expect(block, `${name} enables autospace`).toMatch(/text-autospace:\s*normal/)
      expect(block, `${name} uses strict line-break`).toMatch(/line-break:\s*strict/)
      expect(block, `${name} uses em measures`).toMatch(/--measure-body:\s*36em/)
    }
  })

  it('繁体字形覆写一致', () => {
    for (const [name, css] of [
      ['_variables.css', mainCss],
      ['chronobee-doc.css', mirrorCss],
    ]) {
      const block = css.match(/html\[lang="zh-TW"\]\s*\{([^}]+)\}/)?.[1] ?? ''
      expect(block, `${name} defines html[lang="zh-TW"]`).not.toBe('')
      expect(block, `${name} swaps sans to TC`).toMatch(/'Noto Sans TC'/)
      expect(block, `${name} swaps serif to TC`).toMatch(/'Noto Serif TC'/)
    }
  })

  it(':lang(zh) 后置于定义 --lh-* 的 :root，否则同特异性会被覆盖', () => {
    for (const [name, css] of [
      ['_variables.css', mainCss],
      ['chronobee-doc.css', mirrorCss],
    ]) {
      const rootLh = css.indexOf('--lh-tight:')
      const langZh = css.indexOf(':lang(zh) {')
      expect(rootLh, `${name} defines --lh-tight`).toBeGreaterThan(-1)
      expect(langZh, `${name} defines :lang(zh) rule`).toBeGreaterThan(-1)
      expect(langZh, `${name}: :lang(zh) must come after :root`).toBeGreaterThan(rootLh)
    }
  })

  it('镜像文件覆盖了 Chrono Bee 实际用到的全部原语色板', () => {
    const mirrorSwatches = extractDecls(mirrorCss, 'swatch-')
    const landingCss = readFileSync(
      resolve(here, '../../public/css/chronobee-landing.css'),
      'utf8'
    )
    const used = new Set(
      [...`${mirrorCss}${landingCss}`.matchAll(/var\((--swatch-[a-z0-9-]+)/g)].map(
        (m) => m[1]
      )
    )
    for (const token of used) {
      expect(mirrorSwatches.has(token), `${token} is defined`).toBe(true)
    }
  })
})

describe('Chrono Bee 遵守零阴影零渐变约定', () => {
  const landingCss = readFileSync(
    resolve(here, '../../public/css/chronobee-landing.css'),
    'utf8'
  )
  const qnotoLandingCss = readFileSync(
    resolve(here, '../../public/css/qnoto-landing.css'),
    'utf8'
  )

  it('两个文件都不含 box-shadow 与渐变', () => {
    for (const [name, css] of [
      ['chronobee-doc.css', mirrorCss],
      ['chronobee-landing.css', landingCss],
      ['qnoto-landing.css', qnotoLandingCss],
    ]) {
      expect(css, `${name} has no box-shadow`).not.toMatch(/box-shadow\s*:/)
      expect(css, `${name} has no gradient`).not.toMatch(/(linear|radial)-gradient/)
    }
  })

  it('不再使用毛玻璃', () => {
    expect(mirrorCss).not.toMatch(/backdrop-filter/)
    expect(landingCss).not.toMatch(/backdrop-filter/)
  })

  it('不再引用已删除的旧 token', () => {
    const legacy =
      /var\(--(bg-primary|bg-secondary|bg-tertiary|bg-inverse|accent-hover|accent-light|accent-dark|accent-muted|text-primary|text-secondary|text-inverse|border-default|border-accent|surface-overlay|shadow-|font-display|font-body|ease-out[,)])/
    expect(mirrorCss).not.toMatch(legacy)
    expect(landingCss).not.toMatch(legacy)
  })
})
