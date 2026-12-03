import { describe, it, expect } from 'vitest'
import { JSDOM } from 'jsdom'
import { PAGES } from '../registry.js'
import { localePath } from '../../i18n/paths.js'
import { samples } from '../../../scripts/motion-components/catalog.mjs'
import inputLock from '../../../scripts/motion-components/input-lock.json' with { type: 'json' }
import shotcraft from '../../../scripts/motion-shotcraft/manifest.json' with { type: 'json' }

for (const locale of ['zh-CN', 'zh-TW', 'en']) {
  describe(`Motion Prompt ${locale}`, () => {
    it('registers a localized gallery with site navigation and local resources', () => {
      const page = PAGES.find(p => p.id === 'motion-prompt-landing')
      expect(page, 'Motion Prompt route must exist').toBeDefined()
      const doc = new JSDOM(page.build(locale)).window.document
      expect(doc.documentElement.lang).toBe(locale)
      expect(doc.querySelectorAll('h1')).toHaveLength(1)
      expect(doc.querySelector('.doc-topbar')).not.toBeNull()
      expect(doc.querySelector('#gallery')).not.toBeNull()
      for (const id of ['mp-topbar','mp-topbar-inner','mp-brand','mp-home-link','mp-product-link','mp-language','mp-main','mp-tools','mp-tools-inner','mp-search-controls','mp-search-field','mp-search-label','mp-filter-meta','mp-results','mp-footer','mp-credits','mp-credit-label','mp-credit-links','mp-credit-motion-prompt','mp-credit-web-motion','d-bar','d-nav','d-body','d-head','d-preview','d-content','d-copy-region','d-copy-actions']) {
        expect(doc.getElementById(id), id).not.toBeNull()
      }
      const ids = Array.from(doc.querySelectorAll('[id]')).map(el=>el.id)
      expect(new Set(ids).size).toBe(ids.length)
      expect(doc.querySelector('#subcats').getAttribute('aria-label')).toBeTruthy()
      expect(doc.querySelector('#subcats').getAttribute('aria-label')).not.toMatch(/[\u3040-\u30ff]/)
      expect(doc.querySelector('#q').getAttribute('aria-controls')).toBe('grid')
      expect(doc.querySelectorAll('[role="toolbar"]')).toHaveLength(0)
      expect(doc.querySelector('#grid').hasAttribute('aria-live')).toBe(false)
      expect(doc.querySelector('#detail')).not.toBeNull()
      expect(doc.querySelector('#tray')).toBeNull()
      expect(doc.querySelector('#facet-panel')).toBeNull()
      expect(doc.querySelector('#filter-status')).toBeNull()
      expect(doc.querySelector('#d-pick')).toBeNull()
      expect(doc.querySelector('link[rel="canonical"]').href).toBe(`https://waytoai.cn${localePath(locale, '/motion-prompt/')}`)
      expect(doc.querySelector('.hero')).toBeNull()
      expect(doc.querySelector('#how')).toBeNull()
      expect(doc.querySelector('.mp-nav')).toBeNull()
      expect(doc.querySelector('main > section').id).toBe('gallery')
      const siteScript = [...doc.querySelectorAll('script[src]')].map(script => new URL(script.src, 'https://waytoai.cn'))
        .find(url => url.pathname === '/motion-prompt/assets/site.js')
      expect(siteScript).toBeDefined()
      expect(siteScript.searchParams.get('v')).toMatch(/^[a-f0-9]{12}$/)
      expect(Array.from(doc.querySelectorAll('.foot a')).map(a => a.href)).toEqual([
        'https://github.com/showheyohtaki/motion-prompt',
        'https://github.com/Seokwoooo/lucian-uxui-prompt',
        ...new Set([...samples.map(sample => 'https://github.com/' + inputLock.sources[sample.pack].repo), 'https://github.com/' + shotcraft.repo]),
      ])
      expect(doc.querySelector('[href="found.html"]')).toBeNull()
      expect(doc.querySelector('noscript').textContent).not.toMatch(/[\u3040-\u30ff]/)
    })
  })
}

// Verify the actual vendored registry and every pack, rather than a second hand-written inventory.
import { readFileSync, existsSync } from 'node:fs'
import vm from 'node:vm'
const vendor = new URL('../../../public/motion-prompt/', import.meta.url)
const read = path => readFileSync(new URL(path, vendor), 'utf8')

describe('local motion library', () => {
  it('registers all 192 real drawing functions and their local code/spec helpers', () => {
    const context = vm.createContext({ window: {}, document: { createElement: () => ({ getContext: () => ({}) }) } })
    vm.runInContext(read('assets/runtime.js'), context)
    context.MotionPrompt = context.window.MotionPrompt
    vm.runInContext(read('assets/catalog.js'), context)
    const catalog = context.window.MP_CATALOG
    expect(catalog.elements).toHaveLength(192)
    expect(catalog.packs).toHaveLength(8)
    expect(new Set(catalog.elements.map(e => e.id)).size).toBe(192)
    for (const pack of catalog.packs) {
      vm.runInContext(read(`packs/${pack.pack}/pack.js`), context)
      expect(context.window.MotionPrompt.packs[pack.pack].cells).toHaveLength(24)
      expect(existsSync(new URL(`api/v1/kit/${pack.pack}.js`, vendor))).toBe(true)
    }
    for (const entry of catalog.elements) {
      expect(typeof context.window.MotionPrompt.packs[entry.pack].cells[+entry.no - 1]).toBe('function')
      expect(entry.name['zh-Hans']).toBeTruthy()
      expect(entry.name['zh-Hant']).toBeTruthy()
      expect(read(`api/v1/en/e/${entry.id}.txt`)).toContain('MIT License')
    }
  })
  it.each(['zh-CN', 'zh-TW', 'en'])('generates local prompt links and correctly localized names for %s', locale => {
    const context = vm.createContext({ window: {}, document: { documentElement: { lang: locale } }, location: { origin: 'https://waytoai.cn', pathname: locale === 'en' ? '/en/motion-prompt' : locale === 'zh-TW' ? '/zh-TW/motion-prompt' : '/motion-prompt' } })
    vm.runInContext(read('assets/catalog.js'), context)
    vm.runInContext(read('assets/adapter.js'), context)
    const catalog = context.window.MP_CATALOG
    const first = catalog.elements[0]
    expect(first.name[locale]).toBe(first.name[locale === 'zh-CN' ? 'zh-Hans' : locale === 'zh-TW' ? 'zh-Hant' : 'en'])
    const prompt = context.window.MP_PROMPT(first, catalog.packs[0].title[locale], locale)
    expect(prompt).toContain(`https://waytoai.cn${context.location.pathname}#motion--pop-in`)
    expect(prompt).toContain('https://waytoai.cn/motion-prompt/code/motion--pop-in.txt')
    expect(first.spec[locale]).toEqual(first.spec.en)
  })
})

import { buildHomeHtml } from '../build-home.js'

it.each(['zh-CN', 'zh-TW', 'en'])('links to the localized Motion Prompt gallery from the homepage work section (%s)', locale => {
  const doc = new JSDOM(buildHomeHtml(locale)).window.document
  const card = doc.querySelector(`#work a.chronobee-spotlight[href="${localePath(locale, '/motion-prompt/')}"]`)
  expect(card).not.toBeNull()
  expect(card.querySelector('h3').textContent).toBe('Motion Prompt')
  expect(card.getAttribute('data-umami-event')).toBe('cta-product-motion-prompt')
})

import { renderProductTopbar } from '../product-topbar.js'
import { common } from '../../i18n/zh-CN/common.js'
it('adds optional topbar identifiers without changing other product markup', () => {
  const options = { locale:'zh-CN', productPath:'/vole/', shellClass:'vole-shell', brandHomeLabel:'AI之道', productLabel:'Vole', langSwitcher:common.langSwitcher }
  const original = renderProductTopbar(options)
  expect(original).not.toMatch(/\bid=/)
  expect(renderProductTopbar({...options,idPrefix:'mp'}).replace(/ id="[^"]*"/g,'')).toBe(original)
})
