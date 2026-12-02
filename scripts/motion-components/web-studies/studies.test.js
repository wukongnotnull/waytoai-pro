import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { galleryData, galleryLocales } from '../../../src/site/motion-prompt/gallery-data.js'

const ref = 'web-studies--control-morph'
const read = url => readFileSync(`public${url}`, 'utf8')

describe('original Prompt Motion studies', () => {
  it.each(galleryLocales)('publishes the original control morph with separate reference and implementation credit in %s', locale => {
    const { index, assets } = galleryData(locale)
    const item = index.elements.find(entry => entry.ref === ref)
    expect(item).toBeDefined()
    expect(item.taxonomy.path).toEqual(['navigation', 'switching'])
    const detail = JSON.parse(assets.find(asset => asset.url === item.detailUrl).content)
    expect(detail.name[locale]).toBeTruthy()
    expect(detail.provenance.url).toBe(detail.codeUrl)
    expect(detail.provenance.licenseUrl).toBe('/motion-prompt/components/licenses/web-studies.txt')
    expect(detail.provenance.reference).toBe('https://prompt-motion.com/twoclipping-5cba86')
    expect(detail.originalStudy.version).toMatch(/^[0-9a-f]{64}$/)
    expect(read(detail.previewUrl)).not.toMatch(/\b(?:src|href)="https?:/)
    expect(read(detail.codeUrl)).toContain('===== index.html =====')
    expect(read(detail.provenance.licenseUrl)).toContain('Permission is hereby granted')
  })
})
