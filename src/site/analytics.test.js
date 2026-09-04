import { describe, expect, it } from 'vitest'
import {
  ANALYTICS_ORIGIN,
  ANALYTICS_SCRIPT_URL,
  analyticsLoaderHtml,
  normalizeWebsiteId,
  shouldLoadAnalytics,
} from './analytics.js'

describe('analytics config', () => {
  it('pins the analytics origin and script URL', () => {
    expect(ANALYTICS_ORIGIN).toBe('https://analytics.waytoai.cn')
    expect(ANALYTICS_SCRIPT_URL).toBe('https://analytics.waytoai.cn/script.js')
  })

  it('normalizes blank website ids to null', () => {
    expect(normalizeWebsiteId(undefined)).toBeNull()
    expect(normalizeWebsiteId('')).toBeNull()
    expect(normalizeWebsiteId('  ')).toBeNull()
    expect(normalizeWebsiteId('abc-123')).toBe('abc-123')
  })

  it('loads only with an id on the production hostname', () => {
    expect(shouldLoadAnalytics({ websiteId: 'abc', hostname: 'waytoai.cn' })).toBe(true)
    expect(shouldLoadAnalytics({ websiteId: 'abc', hostname: 'www.waytoai.cn' })).toBe(false)
    expect(shouldLoadAnalytics({ websiteId: 'abc', hostname: 'localhost' })).toBe(false)
    expect(shouldLoadAnalytics({ websiteId: null, hostname: 'waytoai.cn' })).toBe(false)
  })

  it('emits an empty loader without a website id', () => {
    expect(analyticsLoaderHtml({ websiteId: null })).toBe('')
  })

  it('emits a hostname-gated loader that references Umami', () => {
    const html = analyticsLoaderHtml({ websiteId: 'abc-123' })
    expect(html).toContain('<script')
    expect(html).toContain('if (location.hostname !== "waytoai.cn") return;')
    expect(html).toContain('abc-123')
    expect(html).toContain(ANALYTICS_SCRIPT_URL)
    expect(html).toContain('data-website-id')
  })
})
