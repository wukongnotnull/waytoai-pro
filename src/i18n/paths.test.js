import { describe, expect, it } from 'vitest'
import {
  localePath,
  detectLocaleFromPath,
  switchLocalePath,
  stripLocalePrefix,
} from './paths.js'

describe('localePath', () => {
  it('omits prefix for default locale', () => {
    expect(localePath('zh-CN', '/')).toBe('/')
    expect(localePath('zh-CN', '/chronobee/')).toBe('/chronobee')
    expect(localePath('zh-CN', '/chronobee')).toBe('/chronobee')
    expect(localePath('zh-CN', '/chronobee/privacy/')).toBe('/chronobee/privacy')
  })

  it('prefixes non-default locales', () => {
    expect(localePath('en', '/')).toBe('/en')
    expect(localePath('zh-TW', '/chronobee/')).toBe('/zh-TW/chronobee')
    expect(localePath('en', '/chronobee/support/')).toBe('/en/chronobee/support')
  })
})

describe('detectLocaleFromPath', () => {
  it('detects prefixed and default paths', () => {
    expect(detectLocaleFromPath('/')).toBe('zh-CN')
    expect(detectLocaleFromPath('/chronobee/')).toBe('zh-CN')
    expect(detectLocaleFromPath('/en/')).toBe('en')
    expect(detectLocaleFromPath('/en')).toBe('en')
    expect(detectLocaleFromPath('/en/chronobee/privacy/')).toBe('en')
    expect(detectLocaleFromPath('/zh-TW/chronobee/')).toBe('zh-TW')
  })
})

describe('switchLocalePath', () => {
  it('rewrites locale while keeping page path', () => {
    expect(switchLocalePath('/chronobee/privacy/', 'en')).toBe('/en/chronobee/privacy')
    expect(switchLocalePath('/en/chronobee/', 'zh-CN')).toBe('/chronobee')
    expect(switchLocalePath('/en/chronobee', 'zh-CN')).toBe('/chronobee')
    expect(switchLocalePath('/zh-TW/', 'en')).toBe('/en')
    expect(switchLocalePath('/en/', 'zh-TW')).toBe('/zh-TW')
    expect(switchLocalePath('/en', 'zh-TW')).toBe('/zh-TW')
  })
})

describe('stripLocalePrefix', () => {
  it('strips known prefixes', () => {
    expect(stripLocalePrefix('/en/chronobee/')).toBe('/chronobee')
    expect(stripLocalePrefix('/en/chronobee')).toBe('/chronobee')
    expect(stripLocalePrefix('/zh-TW/')).toBe('/')
    expect(stripLocalePrefix('/zh-TW')).toBe('/')
    expect(stripLocalePrefix('/about')).toBe('/about')
  })
})
