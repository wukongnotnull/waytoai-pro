import { describe, expect, it } from 'vitest'
import { LOCALES } from '../i18n/locales.js'
import { INDEXABLE_PATHS, listIndexableEntries, toSitemapXml } from '../seo/sitemap.js'
import { absoluteUrl } from '../seo/urls.js'
import {
  PAGES,
  distFileForPath,
  listEmittedPageInstances,
  pageLocales,
  redirectTargetFor,
  renderPage,
} from './registry.js'

/**
 * The hand-written half of the registry contract.
 *
 * `INDEXABLE_PATHS` is derived from the registry, so it can no longer drift on
 * its own. What can still go wrong is a page being added without anyone
 * thinking about indexing. This literal is the checkpoint: registering a page
 * fails this test until the author states, here, whether it belongs in
 * sitemap.xml. Do not regenerate it from PAGES — that would defeat the point.
 */
const EXPECTED_INVENTORY = [
  ['/motion-prompt/', true],
  ['/block-hoops/', true],
  ['/spider-turret/', true],
  ['/wukong-git-graph/', true],
  ['/wukong-animation/', true],
  ['/', true],
  ['/chronobee/', true],
  ['/chronobee/privacy/', true],
  ['/chronobee/support/', true],
  ['/vole/', true],
  ['/wukong-code/', true],
  ['/qnoto/', true],
  ['/image-inspirer/', true],
  ['/niukx/', true],
  ['/pangu-distill/', true],
  ['/vole-macos/', false],
]

describe('page registry', () => {
  it('declares every page exactly once', () => {
    expect(new Set(PAGES.map((p) => p.id)).size).toBe(PAGES.length)
    expect(new Set(PAGES.map((p) => p.path)).size).toBe(PAGES.length)
  })

  it('forces an explicit indexing decision per page', () => {
    for (const page of PAGES) {
      expect(typeof page.indexable, `page "${page.id}" must set indexable`).toBe('boolean')
    }
  })

  it('matches the reviewed page inventory', () => {
    expect(PAGES.map((p) => [p.path, p.indexable])).toEqual(EXPECTED_INVENTORY)
  })
})

describe('registry and sitemap agree', () => {
  it('indexes exactly the pages marked indexable', () => {
    const fromRegistry = PAGES.filter((p) => p.indexable).map((p) => p.path)
    expect([...INDEXABLE_PATHS].sort()).toEqual([...fromRegistry].sort())
  })

  it('emits every locale of every indexable page', () => {
    const urls = new Set(listIndexableEntries().map((e) => e.url))
    const xml = toSitemapXml()
    for (const page of PAGES.filter((p) => p.indexable)) {
      for (const locale of pageLocales(page)) {
        const url = absoluteUrl(locale, page.path)
        expect(urls, `${page.id} missing from sitemap`).toContain(url)
        expect(xml).toContain(`<loc>${url}</loc>`)
      }
    }
    expect(listIndexableEntries()).toHaveLength(
      PAGES.filter((p) => p.indexable).length * LOCALES.length
    )
  })

  it('keeps non-indexable pages out of the sitemap', () => {
    const urls = listIndexableEntries().map((e) => e.url)
    const xml = toSitemapXml()
    for (const page of PAGES.filter((p) => !p.indexable)) {
      for (const locale of pageLocales(page)) {
        expect(urls, `${page.id} leaked into sitemap`).not.toContain(
          absoluteUrl(locale, page.path)
        )
      }
      const slug = page.path.replace(/^\/|\/$/g, '')
      expect(xml).not.toContain(slug)
    }
  })
})

describe('emitted pages', () => {
  it('renders html for every locale it claims', () => {
    for (const entry of listEmittedPageInstances()) {
      const html = renderPage(entry.page, entry.locale)
      expect(typeof html, `${entry.page.id}@${entry.locale}`).toBe('string')
      expect(html.length).toBeGreaterThan(0)
    }
  })

  it('points redirect stubs at the same locale', () => {
    for (const entry of listEmittedPageInstances()) {
      if (entry.page.emit !== 'redirect') continue
      const target = redirectTargetFor(entry.page, entry.locale)
      expect(renderPage(entry.page, entry.locale)).toContain(`url=${target}`)
      if (entry.locale !== 'zh-CN') expect(target.startsWith(`/${entry.locale}/`)).toBe(true)
    }
  })

  it('maps paths onto output files', () => {
    expect(distFileForPath('/')).toBe('index.html')
    expect(distFileForPath('/en')).toBe('en/index.html')
    expect(distFileForPath('/zh-TW/chronobee/privacy')).toBe(
      'zh-TW/chronobee/privacy/index.html'
    )
    expect(distFileForPath('/design-system.html')).toBe('design-system.html')
  })
})
