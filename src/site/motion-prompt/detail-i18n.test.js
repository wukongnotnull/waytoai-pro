import { describe, it, expect } from 'vitest'
import { JSDOM } from 'jsdom'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import detailTranslations from './detail-translations.json' with { type: 'json' }
import detailGuides from './detail-guides.json' with { type: 'json' }
import guideUi from './detail-guide-ui.json' with { type: 'json' }
import { create } from 'fontkit'
import { renderMotionPromptBody } from './build-landing.js'
import { galleryData } from './gallery-data.js'

const read = name => readFileSync(new URL(`../../../public/motion-prompt/assets/${name}.js`, import.meta.url), 'utf8')
function catalog(locale) {
  const page = renderMotionPromptBody(locale)
  const dom = new JSDOM(`<html lang="${locale}"><body>${page.html}</body></html>`, {
    url: `https://waytoai.cn/${locale === 'en' ? 'en/' : locale === 'zh-TW' ? 'zh-TW/' : ''}motion-prompt`, runScripts: 'outside-only',
  })
  const data = galleryData(locale)
  dom.window.eval(data.entry.content)
  dom.window.eval(read('adapter'))
  // Keep the historical 392-item translation scope, now using exported details.
  const entries = data.index.elements.filter(e => /^(?:L)?\d+$/.test(e.id)).map(e => JSON.parse(data.assets.find(a => a.url === e.detailUrl).content))
  return { dom, entries, prompt: dom.window.MP_PROMPT }
}
const numbers = s => (s.match(/\d+(?:\.\d+)?/g) || []).sort()

describe('localized detail content', () => {
  it.each([['zh-CN', 'sc'], ['zh-TW', 'tc']])('covers all detail prose with the site serif and its supplement (%s)', (locale, family) => {
    const text = JSON.stringify([...Object.values(detailTranslations), ...Object.values(detailGuides)].map(entry => entry[locale]).concat(guideUi[locale]))
    const chars = new Set([...text].filter(c => /[\u3400-\u9fff]/.test(c)).map(c => c.codePointAt(0)))
    const shared = create(readFileSync(new URL(`../../styles/fonts/cjk/noto-serif-${family}-400.woff2`, import.meta.url)))
    const supplement = create(readFileSync(new URL(`../../../public/motion-prompt/fonts/guide-serif-${family}-400.woff2`, import.meta.url)))
    const covered = new Set([...shared.characterSet, ...supplement.characterSet])
    expect([...chars].filter(c => !covered.has(c)).map(c => String.fromCodePoint(c))).toEqual([])
  })
  it.each(['zh-CN', 'zh-TW', 'en'])('limits the editorial pilot to the approved locale and sample (%s)', locale => {
    const { dom, entries, prompt } = catalog(locale)
    const pilot = entries.filter(entry => entry.guide)
    expect(pilot.map(entry => entry.id)).toEqual(locale === 'zh-CN' ? ['L373'] : [])
    const entry = entries.find(entry => entry.id === 'L373')
    const text = prompt(entry, 'Examples', locale)
    if (locale === 'zh-CN') expect(text).toContain('仅采用波浪效果')
    else expect(text).not.toContain('仅采用波浪效果')
    dom.window.close()
  })
  it.each(['zh-CN', 'zh-TW', 'en'])('includes the backlighting character and adaptation dependencies in %s prompts', locale => {
    const { dom, entries, prompt } = catalog(locale)
    const entry = entries.find(e => e.id === '097')
    const text = prompt(entry, 'Photo', locale)
    expect(text).toContain(guideUi[locale].backlightingNote)
    expect(text).toContain('/characters/young-man-six-views.webp')
    expect(text).toContain('/assets/character.js')
    expect(text).toContain('82%')
    expect(text).toContain('3.5px')
    expect(prompt(entries.find(e => e.id === '098'), 'Photo', locale)).toContain(guideUi[locale].photoCharacterNote)
    expect(prompt(entries.find(e => e.id === '108'), 'Photo', locale)).not.toContain('/characters/young-man-six-views.webp')
    dom.window.close()
  })
  it.each(['zh-CN', 'zh-TW'])('provides real %s descriptions and specifications for every sample', locale => {
    const { dom, entries } = catalog(locale)
    expect(entries).toHaveLength(392)
    for (const entry of entries) {
      const original = Object.fromEntries(['name', 'meaning', 'ask', 'summary', 'spec', 'use'].map(field => [field, entry[field].en]))
      expect(detailTranslations[entry.id].source, `${entry.id} source fingerprint`).toBe(createHash('sha256').update(JSON.stringify(original)).digest('hex'))
      for (const field of ['name', 'meaning', 'summary', 'use', 'ask']) {
        expect(entry[field][locale], `${entry.id} ${field}`).toMatch(/[\u3400-\u9fff]/)
        expect(entry[field][locale], `${entry.id} ${field}`).not.toMatch(/[\u3040-\u30ff]/)
      }
      expect(entry.spec[locale], entry.id).toHaveLength(entry.spec.en.length)
      entry.spec[locale].forEach((line, i) => {
        expect(line, `${entry.id} spec ${i}`).toMatch(/[\u3400-\u9fff]/)
        expect(line).not.toBe(entry.spec.en[i])
        expect(line).not.toMatch(/[\u3040-\u30ff]/)
        expect(numbers(line), `${entry.id} spec ${i} numeric parameters`).toEqual(numbers(entry.spec.en[i]))
        const calls = entry.spec.en[i].match(/\b[A-Za-z_][\w.-]*(?=\()/g) || []
        for (const call of calls) expect(line, `${entry.id} function ${call}`).toContain(call)
      })
    }
    dom.window.close()
  })
  it.each([['zh-CN', 'sc'], ['zh-TW', 'tc']])('covers every translated CJK glyph without changing shared fonts (%s)', (locale, family) => {
    const text = JSON.stringify([...Object.values(detailTranslations), ...Object.values(detailGuides)].map(entry => entry[locale]).concat(guideUi[locale]))
    const chars = new Set([...text].filter(c => /[\u3400-\u9fff]/.test(c)).map(c => c.codePointAt(0)))
    for (const weight of [400, 500, 700]) {
      const shared = create(readFileSync(new URL(`../../styles/fonts/cjk/noto-sans-${family}-${weight}.woff2`, import.meta.url)))
      const supplement = create(readFileSync(new URL(`../../../public/motion-prompt/fonts/detail-${family}-${weight}.woff2`, import.meta.url)))
      const covered = new Set([...shared.characterSet, ...supplement.characterSet])
      expect([...chars].filter(c => !covered.has(c)).map(c => String.fromCodePoint(c))).toEqual([])
    }
  })
  it('injects only the current locale and keeps English descriptions unchanged', () => {
    const { dom, entries } = catalog('en')
    expect(dom.window.document.querySelector('#mp-detail-messages')).toBeNull()
    expect(Object.keys(entries[0].summary)).toEqual(['en'])
    const raw = new JSDOM('', { runScripts: 'outside-only' })
    for (const name of ['catalog', 'lucian-catalog']) raw.window.eval(read(name))
    const original = raw.window.MP_CATALOG.elements
    for (const entry of entries) {
      const source = original.find(e => e.id === entry.id)
      for (const field of ['name', 'meaning', 'ask', 'summary', 'spec', 'use']) expect(entry[field].en).toEqual(source[field].en)
    }
    raw.window.close(); dom.window.close()
  })
  it.each(['zh-CN', 'zh-TW', 'en'])('copies specifications in the current language (%s)', locale => {
    const { dom, entries, prompt } = catalog(locale)
    for (const id of ['001', 'L201', '174']) {
      const entry = entries.find(e => e.id === id)
      const text = prompt(entry, locale === 'en' ? 'Examples' : '示例', locale)
      expect(text).toContain(entry.spec[locale][0])
      expect(text).toContain(entry.meaning[locale])
      expect(text).toContain(entry.codeUrl)
      if (locale !== 'en') {
        expect(text).not.toMatch(/Original specification \(English\)|Reference code:|Working HTML\/CSS\/JS:|Character image:|Sky image:|Demo:/)
      }
    }
    dom.window.close()
  })
})
