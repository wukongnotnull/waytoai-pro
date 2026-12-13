import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { PAGES } from './registry.js'
import { PRODUCT } from './product-pages.js'

const here = dirname(fileURLToPath(import.meta.url))
const BUILDER_FILES = {
  'motion-prompt-landing': 'motion-prompt/build-landing.js',
  'blockhoops-landing': 'blockhoops/build-landing.js',
  'spider-turret-landing': 'spider-turret/build-landing.js',
  'wukong-git-graph-landing': 'wukong-git-graph/build-landing.js',
  'wukong-animation-landing': 'wukong-animation/build-landing.js',
  'chronobee-landing': 'chronobee/build-landing.js',
  'chronobee-privacy': 'chronobee/build-privacy.js',
  'chronobee-support': 'chronobee/build-support.js',
  'qnoto-landing': 'qnoto/build-landing.js',
  'vole-landing': 'vole/build-landing.js',
  'wukong-code-landing': 'wukong-code/build-landing.js',
  'image-inspirer-landing': 'image-inspirer/build-landing.js',
  'niukx-landing': 'niukx/build-landing.js',
  'pangu-distill-landing': 'pangu-distill/build-landing.js',
}

function cssNamesFromBuilder(src) {
  const matches = [...src.matchAll(/cssNames:\s*\[([^\]]+)\]/g)]
  const last = matches.at(-1)?.[1]
  if (!last) throw new Error('builder has no cssNames list')
  return last.split(',').map((part) => part.replace(/['"\s]/g, '')).filter(Boolean)
}

describe('Astro product page coverage', () => {
  it('maps every registry builder page to a PRODUCT entry', () => {
    const builderIds = PAGES.filter((page) => page.emit === 'builder').map((page) => page.id)
    for (const id of builderIds) {
      expect(PRODUCT[id], `missing PRODUCT entry for "${id}"`).toBeDefined()
    }
    expect(Object.keys(PRODUCT).sort()).toEqual(builderIds.sort())
  })

  it('keeps PRODUCT.cssNames equal to each builder renderDocument list', () => {
    for (const id of Object.keys(PRODUCT)) {
      const src = readFileSync(resolve(here, BUILDER_FILES[id]), 'utf8')
      expect(PRODUCT[id].cssNames, id).toEqual(cssNamesFromBuilder(src))
    }
  })

  it('lists every PRODUCT stylesheet plus shared chrome in the asset-urls table', () => {
    const src = readFileSync(resolve(here, 'asset-urls.js'), 'utf8')
    const names = new Set(['fonts-sc', 'fonts-tc', 'ds-core', 'home'])
    for (const product of Object.values(PRODUCT)) {
      for (const name of product.cssNames) names.add(name)
    }
    for (const name of names) {
      expect(src, name).toMatch(new RegExp(`(?:^|\\n)\\s*'?${name}'?:\\s`))
    }
  })
})
