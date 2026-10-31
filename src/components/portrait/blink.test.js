import { expect, test } from 'vitest'
import { blinkAmount } from './blink.mjs'

test('a blink reaches and holds full closure before reopening', () => {
 expect(blinkAmount(-1)).toBe(0)
 expect(blinkAmount(0)).toBe(0)
 expect(blinkAmount(35)).toBe(.5)
 for (const age of [70, 100, 129]) expect(blinkAmount(age)).toBe(1)
 expect(blinkAmount(195)).toBe(.5)
 expect(blinkAmount(260)).toBe(0)
 expect(blinkAmount(1000)).toBe(0)
})
