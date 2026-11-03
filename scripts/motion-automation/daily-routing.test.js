import { beforeEach, expect, it, vi } from 'vitest'
import { checkDaily } from './daily-checks.mjs'

const handlers = vi.hoisted(() => ({ kokonut: vi.fn(), affectui: vi.fn() }))
vi.mock('./kokonut-checks.mjs', () => ({ checkKokonut: handlers.kokonut }))
vi.mock('./affectui-checks.mjs', () => ({ checkAffectui: handlers.affectui }))

beforeEach(() => {
  for (const handler of Object.values(handlers)) handler.mockReset().mockResolvedValue(undefined)
})

it.each(['kokonut', 'affectui'])('delegates the complete %s check before seeking old input controls', async pack => {
  const page = {}, frame = { locator: vi.fn(() => ({ first: () => ({}) })) }
  const entry = { pack, slug: 'dedicated-control', ref: pack + '--dedicated-control' }
  await checkDaily(page, frame, entry)
  expect(handlers[pack]).toHaveBeenCalledExactlyOnceWith(page, frame, entry)
  expect(frame.locator).not.toHaveBeenCalled()
})

it.each(['kokonut', 'affectui'])('propagates a failed %s product assertion without reporting a passing route', async pack => {
  const failure = new Error(pack + ' actual visible terminal failed')
  handlers[pack].mockRejectedValue(failure)
  const entry = { pack, slug: 'dedicated-control', ref: pack + '--dedicated-control' }
  await expect(checkDaily({}, { locator: () => ({ first: () => ({}) }) }, entry)).rejects.toBe(failure)
})

it('rejects an unsupported pack before reading any existing controls, even when its slug matches an old check', async () => {
  const frame = { locator: vi.fn(() => { throw new Error('DOM must not be consulted for unsupported sources') }) }
  await expect(checkDaily({}, frame, { pack: 'unknown-source', slug: 'strength', ref: 'unknown-source--strength' })).rejects.toThrow(/unsupported.*pack.*unknown-source/i)
  expect(frame.locator).not.toHaveBeenCalled()
})
