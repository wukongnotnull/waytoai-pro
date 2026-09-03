import { describe, expect, it } from 'vitest'
import { PAGES } from './registry.js'
import { PRODUCT } from './product-pages.js'

describe('Astro product page coverage', () => {
  it('maps every registry builder page to a PRODUCT entry', () => {
    const builderIds = PAGES.filter((page) => page.emit === 'builder').map((page) => page.id)
    for (const id of builderIds) {
      expect(PRODUCT[id], `missing PRODUCT entry for "${id}"`).toBeDefined()
    }
    expect(Object.keys(PRODUCT).sort()).toEqual(builderIds.sort())
  })
})
