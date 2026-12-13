import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))

function pageLevelRepeatGrids(css) {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '')
  return [...stripped.matchAll(/grid-template-columns\s*:\s*repeat\s*\(\s*[3-9]\s*,/g)]
}

const pageColumnSkins = [
  'wukong-git-graph-landing.css',
  'wukong-animation-landing.css',
  'product-chrome.css',
  'chronobee-landing.css',
  'qnoto-landing.css',
  'vole-landing.css',
  'wukong-code-landing.css',
  'image-inspirer-landing.css',
  'niukx-landing.css',
  'pangu-distill-landing.css',
]

describe.each(pageColumnSkins)('%s page columns', (skin) => {
  it('does not use repeat(N≥3) CSS grid for page columns', () => {
    const css = readFileSync(resolve(here, 'ds/skins', skin), 'utf8')
    expect(pageLevelRepeatGrids(css)).toHaveLength(0)
  })
})
