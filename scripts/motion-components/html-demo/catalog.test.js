import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { galleryData, galleryLocales } from '../../../src/site/motion-prompt/gallery-data.js'
import { htmlDemo } from './catalog.mjs'

const ref = 'mengto--scrubbable-product-demo'
const read = path => readFileSync(`public${path}`, 'utf8')

describe('HTML product walkthrough', () => {
  it.each(galleryLocales)('publishes a local, versioned detail in %s', locale => {
    const { index, assets } = galleryData(locale)
    const entries = index.elements.filter(entry => entry.ref === ref)
    expect(entries).toHaveLength(1)
    const detail = JSON.parse(assets.find(asset => asset.url === entries[0].detailUrl).content)
    expect(detail.taxonomy.path).toEqual(['media', 'playback'])
    expect(detail.name[locale]).toBe(htmlDemo.name[locale])
    expect(detail.spec[locale]).toEqual(htmlDemo.spec[locale])
    expect(detail.collectionUrl).toBe('https://prompt-motion.com/mengto-a7f4679')
    expect(detail.runtime).toBe('HTML / CSS / JavaScript')
    expect(detail.provenance.url).toContain('409b4d04c98559bbd9d3344260e3a0878df30d43')
    expect(read(detail.provenance.licenseUrl)).toContain('Copyright (c) 2026 Meng To')
    const preview = read(detail.previewUrl)
    const project = read(detail.codeUrl)
    expect(preview).not.toMatch(/(?:src|href)="https?:/)
    expect(preview).toContain('/motion-prompt/lucian/clock.js?v=')
    expect(project).not.toContain('/motion-prompt/lucian/clock.js')
    expect(project).toContain('===== LICENSES.txt =====')
    const portableHtml = project.split('===== index.html =====\n')[1].split('\n\n===== LICENSES.txt =====')[0]
    expect(preview.replace(/<script src="\/motion-prompt\/lucian\/clock.js\?v=[a-f0-9]+"><\/script>/, '')).toBe(portableHtml)
  })
})
