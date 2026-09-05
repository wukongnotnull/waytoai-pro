import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { DS_SKIN_NAMES } from './ds-css.js'

/**
 * Replaces token-parity.test.js.
 *
 * That file existed because product pages loaded `public/css/chronobee-doc.css`
 * straight out of `publicDir`, outside the Vite graph, so it could not
 * `@import` the token layer and carried a hand-copied duplicate of 119 custom
 * properties instead. The test compared 185 token/context pairs to keep the two
 * copies from drifting — and it earned its keep: it caught real drift and a
 * real dangling reference.
 *
 * Product pages now load `ds-core.css`, which imports `_variables.css` and
 * `ds/product-shell.css`. There is no second token copy to drift.
 *
 * What still needs guarding, and is guarded below:
 *   - the mirror does not grow back (no shared token redeclared here);
 *   - no product stylesheet references a token nothing defines. A missing
 *     definition is silent: the declaration just drops. `--gap-xs` was lost
 *     that way once. This check is deliberately as strict as the old one;
 *   - `:lang(zh)` still wins over `:root`. Same specificity, so source order
 *     decides, and `--measure-*` was clobbered exactly this way before.
 */
const here = dirname(fileURLToPath(import.meta.url))
const productDir = resolve(here, 'ds/skins')
const variablesCss = readFileSync(resolve(here, '_variables.css'), 'utf8')
const productShellRaw = readFileSync(resolve(here, 'ds/product-shell.css'), 'utf8')
const dsCoreRaw = readFileSync(resolve(here, 'ds-core.css'), 'utf8')

const productSkinFiles = DS_SKIN_NAMES.filter((name) => name.endsWith('-landing') || name === 'product-chrome').map(
  (name) => `${name}.css`
)

/**
 * What the browser actually receives: Vite inlines `@import` at the point of
 * declaration, so a plain textual splice reproduces the cascade order.
 * Sass entries are skipped; they do not define DS tokens.
 */
function inlineImports(css, fromDir) {
  return css.replace(/@import\s+['"]([^'"]+)['"]\s*;/g, (_whole, spec) => {
    if (spec.endsWith('.scss')) return ''
    return readFileSync(resolve(fromDir, spec), 'utf8')
  })
}

const dsCore = inlineImports(dsCoreRaw, here)

function declaredTokens(css) {
  return new Set(
    [...css.matchAll(/(--[a-z0-9-]+)\s*:\s*[^;{}]+[;}]/gi)].map((m) => m[1])
  )
}

/** Rule blocks in source order, with `@media`-style wrappers kept as context. */
function parseBlocks(css) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const blocks = []
  const walk = (start, end, atRules) => {
    let buf = ''
    let j = start
    while (j < end) {
      if (src[j] !== '{') {
        buf += src[j]
        j++
        continue
      }
      let depth = 1
      let k = j + 1
      while (k < end && depth > 0) {
        if (src[k] === '{') depth++
        else if (src[k] === '}') depth--
        k++
      }
      const selector = buf.trim().replace(/\s+/g, ' ')
      if (/^@(media|supports|layer|container)\b/.test(selector)) {
        walk(j + 1, k - 1, atRules.concat(selector))
      } else if (!selector.startsWith('@')) {
        const decls = [
          ...src.slice(j + 1, k - 1).matchAll(/(--[a-z0-9-]+)\s*:\s*([^;{}]+)(?:;|$)/gi),
        ].map(([, name, value]) => [name, value.trim().replace(/\s+/g, ' ')])
        blocks.push({ selector, atRules, decls, index: j })
      }
      buf = ''
      j = k
    }
  }
  walk(0, src.length, [])
  return blocks
}

describe('product-shell.css takes its tokens from _variables.css', () => {
  it('does not import or restate the token layer', () => {
    expect(productShellRaw).not.toMatch(/@import/)
    expect(dsCoreRaw).toMatch(/@import\s+['"]_variables\.css['"]\s*;/)
  })

  it('redeclares nothing _variables.css already owns', () => {
    const shared = [...declaredTokens(productShellRaw)].filter((token) =>
      declaredTokens(variablesCss).has(token)
    )
    expect(
      shared,
      'these are already in _variables.css; delete them from product-shell.css'
    ).toEqual([])
  })

  it('keeps only the product layout constants of its own', () => {
    expect([...declaredTokens(productShellRaw)].sort()).toEqual([
      '--bs-gutter-x',
      '--bs-gutter-y',
      '--rail',
      '--shell',
      '--shell-doc',
      '--shell-landing',
    ])
  })

  it('defaults --shell to the doc width', () => {
    expect(productShellRaw).toMatch(/--shell-doc:\s*52rem/)
    expect(productShellRaw).toMatch(/--shell-landing:\s*60rem/)
    expect(productShellRaw).toMatch(/--shell:\s*var\(--shell-doc\)/)
  })
})

describe('every var() a product page reads has a definition', () => {
  it('covers the remaining product skins', () => {
    for (const file of productSkinFiles) {
      expect(existsSync(resolve(productDir, file)), file).toBe(true)
    }
  })

  it('no product stylesheet references an undefined token', () => {
    const baseTokens = declaredTokens(dsCore)
    for (const file of productSkinFiles) {
      const css = readFileSync(resolve(productDir, file), 'utf8')
      const own = declaredTokens(css)
      const referenced = [...css.matchAll(/var\(\s*(--[a-z0-9-]+)\s*\)/g)].map((m) => m[1])
      const undef = [
        ...new Set(referenced.filter((t) => !own.has(t) && !baseTokens.has(t))),
      ]
      expect(undef, `${file} references tokens nothing defines`).toEqual([])
    }
  })

  it('checks a meaningful number of references, so a parser slip cannot pass it', () => {
    const referenced = new Set()
    for (const file of productSkinFiles) {
      const css = readFileSync(resolve(productDir, file), 'utf8')
      for (const m of css.matchAll(/var\(\s*(--[a-z0-9-]+)/g)) referenced.add(m[1])
    }
    expect(referenced.size).toBeGreaterThanOrEqual(80)
  })
})

describe('Chinese typography overrides survive the cascade', () => {
  it(':lang(zh) is declared after the :root that sets --lh-*', () => {
    const rootLh = dsCore.indexOf('--lh-tight:')
    const langZh = dsCore.indexOf(':lang(zh) {')
    expect(rootLh, 'defines --lh-tight').toBeGreaterThan(-1)
    expect(langZh, 'defines :lang(zh)').toBeGreaterThan(rootLh)
  })

  it('no later :root redeclares anything :lang(zh) overrides', () => {
    const blocks = parseBlocks(dsCore)
    const langBlock = blocks.find((b) => b.selector === ':lang(zh)')
    expect(langBlock, 'defines :lang(zh)').toBeTruthy()

    const overridden = new Set(langBlock.decls.map(([token]) => token))
    const clobbered = []
    for (const block of blocks) {
      if (block.index <= langBlock.index) continue
      if (!block.selector.split(',').some((s) => s.trim() === ':root')) continue
      for (const [token] of block.decls) if (overridden.has(token)) clobbered.push(token)
    }
    expect(clobbered, 'a later :root would win and undo the Chinese metrics').toEqual([])
  })

  it('zeroes negative tracking and loosens leading', () => {
    const block = variablesCss.match(/:lang\(zh\)\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(block, '_variables.css defines :lang(zh)').not.toBe('')
    expect(block).toMatch(/--ls-tight:\s*0;/)
    expect(block).toMatch(/--ls-tighter:\s*0;/)
    expect(block).toMatch(/--lh-normal:\s*1\.65;/)
    expect(block).toMatch(/--lh-tight:\s*1\.25;/)
    expect(block).toMatch(/--measure-body:\s*36em/)
  })

  it('swaps to Traditional glyph forms for zh-TW', () => {
    const block = dsCore.match(/html\[lang="zh-TW"\]\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(block, 'defines html[lang="zh-TW"]').not.toBe('')
    expect(block).toMatch(/'Noto Sans TC'/)
    expect(block).toMatch(/'Noto Serif TC'/)
  })
})

describe('showcase-only themes stay off the product pages', () => {
  it('does not ship .theme-tinted or .theme-clay in the shared token file', () => {
    expect(variablesCss).not.toMatch(/\.theme-tinted\s*\{/)
    expect(variablesCss).not.toMatch(/\.theme-clay\s*\{/)
  })

  it('does not define those themes in product-shell', () => {
    expect(productShellRaw).not.toMatch(/\.theme-tinted\s*\{/)
    expect(productShellRaw).not.toMatch(/\.theme-clay\s*\{/)
  })

  it('still defines them in the design-system-only sheet', () => {
    const dsThemesPath = resolve(here, 'ds-themes.css')
    const dsThemes = existsSync(dsThemesPath) ? readFileSync(dsThemesPath, 'utf8') : ''
    expect(dsThemes).toMatch(/\.theme-tinted\s*\{/)
    expect(dsThemes).toMatch(/\.theme-clay\s*\{/)
    for (const token of ['--background', '--text', '--text-muted', '--accent-strong']) {
      expect(dsThemes, `${token} still declared`).toMatch(new RegExp(`${token}:`))
    }
  })
})

describe('the flat-paper conventions hold', () => {
  const flat = ['ds/product-shell.css', ...productSkinFiles.map((f) => `ds/skins/${f}`)]

  it('no box-shadow and no gradients', () => {
    for (const file of flat) {
      const css = readFileSync(resolve(here, file), 'utf8')
      expect(css, `${file} has no box-shadow`).not.toMatch(/box-shadow\s*:/)
      expect(css, `${file} has no gradient`).not.toMatch(/(linear|radial)-gradient/)
    }
  })

  it('no frosted glass', () => {
    for (const file of ['ds/product-shell.css', 'ds/skins/product-chrome.css', 'ds/skins/chronobee-landing.css']) {
      const css = readFileSync(resolve(here, file), 'utf8')
      expect(css, file).not.toMatch(/backdrop-filter/)
    }
  })

  it('no references to the retired token names', () => {
    const legacy =
      /var\(--(bg-primary|bg-secondary|bg-tertiary|bg-inverse|accent-hover|accent-light|accent-dark|accent-muted|text-primary|text-secondary|text-inverse|border-default|border-accent|surface-overlay|shadow-|font-display|font-body|ease-out[,)])/
    for (const file of ['ds/product-shell.css', 'ds/skins/product-chrome.css', 'ds/skins/chronobee-landing.css']) {
      const css = readFileSync(resolve(here, file), 'utf8')
      expect(css, file).not.toMatch(legacy)
    }
  })
})
