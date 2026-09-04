import { describe, expect, it } from 'vitest'
import { DEFAULT_LOCALE, LOCALES } from '../i18n/locales.js'
import { localePath } from '../i18n/paths.js'
import { PAGES, listPageInstances } from './registry.js'
import { astroStaticPaths, matchPage, pathFromSlug } from './routes.js'

describe('pathFromSlug', () => {
  it('joins rest params the way Astro [...slug] provides them', () => {
    expect(pathFromSlug(undefined)).toBe('/')
    expect(pathFromSlug('qnoto')).toBe('/qnoto')
    expect(pathFromSlug('en/qnoto')).toBe('/en/qnoto')
    expect(pathFromSlug('zh-TW/chronobee/privacy')).toBe('/zh-TW/chronobee/privacy')
    expect(pathFromSlug(['en', 'qnoto'])).toBe('/en/qnoto')
    expect(pathFromSlug(['zh-TW', 'chronobee', 'privacy'])).toBe('/zh-TW/chronobee/privacy')
  })
})

describe('matchPage', () => {
  it('maps slashless URLs onto registry pages', () => {
    expect(matchPage('/').page.id).toBe('home')
    expect(matchPage('/').locale).toBe(DEFAULT_LOCALE)
    expect(matchPage('/en').page.id).toBe('home')
    expect(matchPage('/en').locale).toBe('en')
    expect(matchPage('/qnoto').page.id).toBe('qnoto-landing')
    expect(matchPage('/zh-TW/qnoto').locale).toBe('zh-TW')
    expect(matchPage('/privacy').page.id).toBe('site-privacy')
    expect(matchPage('/en/privacy').page.id).toBe('site-privacy')
    expect(matchPage('/chronobee/privacy').page.id).toBe('chronobee-privacy')
    expect(matchPage('/en/vole-macos').page.id).toBe('vole-macos-redirect')
    expect(matchPage('/not-a-page')).toBeNull()
  })
})

describe('astroStaticPaths', () => {
  it('emits every registry HTML page except / and design-system', () => {
    const paths = astroStaticPaths()
    const slugs = paths.map((p) => p.params.slug).sort()
    const expected = listPageInstances()
      .filter((e) => e.page.id !== 'design-system' && e.path !== '/')
      .map((e) => e.path.replace(/^\//, ''))
      .sort()
    expect(slugs).toEqual(expected)
    expect(paths.some((p) => p.params.slug === 'en/qnoto')).toBe(true)
    expect(paths.some((p) => p.props.pageId === 'home' && p.props.locale === 'en')).toBe(true)
  })

  it('covers every locale the registry claims', () => {
    for (const page of PAGES.filter((p) => p.id !== 'design-system' && p.path !== '/')) {
      for (const locale of page.localized === false ? [DEFAULT_LOCALE] : LOCALES) {
        const slug = localePath(locale, page.path).replace(/^\//, '')
        expect(astroStaticPaths().some((p) => p.params.slug === slug)).toBe(true)
      }
    }
  })
})
