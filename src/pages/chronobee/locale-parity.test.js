import { describe, expect, it } from 'vitest'
import { LOCALES } from '../../i18n/locales.js'
import { getChronoBeeMessages } from '../../i18n/get-chronobee-messages.js'
import { buildChronoBeePrivacy } from './build-privacy.js'
import { buildChronoBeeSupport } from './build-support.js'
import { buildChronoBeeLanding } from './build-landing.js'

function countMatches(html, re) {
  return (html.match(re) || []).length
}

describe('Chrono Bee locale structural parity', () => {
  it('privacy pages share the same h2 count across locales', () => {
    const counts = LOCALES.map((locale) =>
      countMatches(buildChronoBeePrivacy(locale), /<h2[\s>]/g)
    )
    expect(new Set(counts).size).toBe(1)
    expect(counts[0]).toBeGreaterThanOrEqual(12)
  })

  it('support pages share FAQ details count across locales', () => {
    const counts = LOCALES.map((locale) =>
      countMatches(buildChronoBeeSupport(locale), /<details>/g)
    )
    expect(new Set(counts).size).toBe(1)
    expect(counts[0]).toBeGreaterThanOrEqual(8)
  })

  it('landing FAQ details count matches across locales', () => {
    const counts = LOCALES.map((locale) =>
      countMatches(buildChronoBeeLanding(locale), /<details>/g)
    )
    expect(new Set(counts).size).toBe(1)
  })

  it('each locale catalog exposes articleHtml for privacy and support', () => {
    for (const locale of LOCALES) {
      const m = getChronoBeeMessages(locale)
      expect(m.chronobeePrivacy.articleHtml.length).toBeGreaterThan(500)
      expect(m.chronobeeSupport.articleHtml.length).toBeGreaterThan(500)
    }
  })
})
