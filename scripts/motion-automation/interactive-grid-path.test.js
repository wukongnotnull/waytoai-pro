import { describe, expect, it } from 'vitest'
import { isGridPathCell } from '../vendor/motion-components/animata/animata/background/grid-path.ts'

describe('Interactive Grid selected path', () => {
  it('keeps every cell in the selected row or column, regardless of grid parity', () => {
    const selected = { x: 48, y: 72 }

    expect(isGridPathCell(selected, { x: 48, y: 120 })).toBe(true)
    expect(isGridPathCell(selected, { x: 96, y: 72 })).toBe(true)
    expect(isGridPathCell(selected, { x: 96, y: 120 })).toBe(false)
  })
})
