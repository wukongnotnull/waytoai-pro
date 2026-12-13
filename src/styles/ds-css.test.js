import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  ALL_DS_CSS_NAMES,
  DS_CORE_NAME,
  DS_SKIN_NAMES,
  dsCssHref,
  dsCssLinks,
  rewriteDsCssHrefs,
} from './ds-css.js'

const here = dirname(fileURLToPath(import.meta.url))
const hashed = new Map(ALL_DS_CSS_NAMES.map((name) => [name, `/assets/${name}-abc12345.css`]))

describe('ds-css registry', () => {
  it('exposes ds-core and the approved skins', () => {
    expect(DS_CORE_NAME).toBe('ds-core')
    expect(DS_SKIN_NAMES).toEqual([
      'motion-prompt-landing',
      'blockhoops-landing',
      'spider-turret-landing',
      'wukong-git-graph-landing',
      'wukong-animation-landing',
      'home',
      'showcase',
      'product-chrome',
      'chronobee-landing',
      'qnoto-landing',
      'vole-landing',
      'wukong-code-landing',
      'image-inspirer-landing',
      'niukx-landing',
      'pangu-distill-landing',
    ])
  })

  it('builds core+skin hrefs under /styles/', () => {
    expect(dsCssHref('ds-core')).toBe('/styles/ds-core.css')
    expect(dsCssHref('vole-landing')).toBe('/styles/vole-landing.css')
    expect(dsCssLinks(['ds-core', 'vole-landing'])).toContain('href="/styles/ds-core.css"')
  })

  it('every declared name is a file that exists', () => {
    expect(existsSync(resolve(here, 'ds-core.css'))).toBe(true)
    for (const name of DS_SKIN_NAMES) {
      expect(existsSync(resolve(here, `ds/skins/${name}.css`)), name).toBe(true)
    }
  })

  it('refuses a name that has no stylesheet', () => {
    expect(() => dsCssHref('chronobee-doc')).toThrow(/unknown design-system stylesheet/)
  })
})

describe('build-time rewrite to hashed URLs', () => {
  it('swaps every source href for its hashed build output', () => {
    const html = `<head>${dsCssLinks(['ds-core', 'vole-landing'])}</head>`
    const out = rewriteDsCssHrefs(html, hashed)
    expect(out).toContain('href="/assets/ds-core-abc12345.css"')
    expect(out).toContain('href="/assets/vole-landing-abc12345.css"')
    expect(out).not.toContain('/styles/ds-core.css')
  })

  it('leaves fonts and other hrefs alone', () => {
    const html =
      '<link href="/styles/fonts/fonts-sc.css" rel="stylesheet">' +
      '<img src="/images/qnoto/logo.webp"><link href="/favicon.svg">'
    expect(rewriteDsCssHrefs(html, hashed)).toBe(html)
  })

  it('throws rather than shipping an href with no build output behind it', () => {
    const html = dsCssLinks(['ds-core'])
    expect(() => rewriteDsCssHrefs(html, new Map())).toThrow(/no build output/)
  })
})
