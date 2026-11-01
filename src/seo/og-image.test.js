import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { LOCALES } from '../i18n/locales.js'
import { PAGES, pageLocales, renderPage } from '../site/registry.js'
import { buildHomeSeo } from './home-seo.js'
import { OG_IMAGES, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, ogImageUrl } from './og-image.js'
import { SITE_ORIGIN } from './site.js'

const here = dirname(fileURLToPath(import.meta.url))
const publicDir = resolve(here, '../../public')

describe('Open Graph images', () => {
  it('every registered card is a file that exists', () => {
    // og:image pointing at a 404 is worse than none: the scraper caches the
    // failure and the link renders blank rather than falling back to text.
    for (const [key, path] of Object.entries(OG_IMAGES)) {
      const file = resolve(publicDir, path.replace(/^\//, ''))
      expect(existsSync(file), `${key} -> public${path}`).toBe(true)
    }
  })

  it('every card is 1200x630, the size the meta tags claim', () => {
    for (const [key, path] of Object.entries(OG_IMAGES)) {
      const buf = readFileSync(resolve(publicDir, path.replace(/^\//, '')))
      // PNG IHDR: 8-byte signature, 4-byte length, "IHDR", then width, height.
      expect(buf.subarray(12, 16).toString('latin1'), `${key} is a PNG`).toBe('IHDR')
      expect(buf.readUInt32BE(16), `${key} width`).toBe(OG_IMAGE_WIDTH)
      expect(buf.readUInt32BE(20), `${key} height`).toBe(OG_IMAGE_HEIGHT)
    }
  })

  it('no card is heavy enough to slow a share preview', () => {
    // The hand-made vole.png was 869 KB for a flat 1200x630 illustration.
    for (const [key, path] of Object.entries(OG_IMAGES)) {
      const kb = statSync(resolve(publicDir, path.replace(/^\//, ''))).size / 1024
      expect(kb, `${key} is ${kb.toFixed(0)} KB`).toBeLessThan(150)
    }
  })

  it('emits absolute URLs, since scrapers do not resolve relative ones', () => {
    for (const key of Object.keys(OG_IMAGES)) {
      expect(ogImageUrl(key)).toMatch(/^https:\/\//)
      expect(ogImageUrl(key)).toBe(`${SITE_ORIGIN}${OG_IMAGES[key]}`)
    }
  })

  it('refuses an unregistered key instead of emitting a broken tag', () => {
    expect(() => ogImageUrl('chronobee-privacy')).toThrow(/no Open Graph image/)
  })
})

describe('every indexable page carries a large share card', () => {
  const rendered = []
  for (const page of PAGES.filter((p) => p.indexable)) {
    for (const locale of pageLocales(page)) {
      const html = page.emit === 'html-input' ? buildHomeSeo(locale) : renderPage(page, locale)
      rendered.push({ id: `${page.id}/${locale}`, html })
    }
  }

  it('covers all 42 indexable URLs', () => {
    expect(rendered).toHaveLength(14 * LOCALES.length)
  })

  it.each(rendered.map((r) => r.id))('%s has an absolute og:image', (id) => {
    const { html } = rendered.find((r) => r.id === id)
    const url = html.match(/property="og:image" content="([^"]+)"/)?.[1]
    expect(url, 'og:image is present').toBeTruthy()
    expect(url, 'og:image is absolute').toMatch(/^https:\/\/waytoai\.cn\/og\/[a-z-]+\.png$/)
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain(`property="og:image:width" content="${OG_IMAGE_WIDTH}"`)
    expect(html).toContain('property="og:image:alt"')
    expect(html).toContain('name="twitter:image:alt"')
  })

  it.each(rendered.map((r) => r.id))('%s points at a file on disk', (id) => {
    const { html } = rendered.find((r) => r.id === id)
    const url = html.match(/property="og:image" content="([^"]+)"/)[1]
    const file = resolve(publicDir, url.replace(`${SITE_ORIGIN}/`, ''))
    expect(existsSync(file), url).toBe(true)
  })
})

describe('the card generator uses the real palette', () => {
  const variables = readFileSync(resolve(here, '../styles/_variables.css'), 'utf8')
  const generator = readFileSync(resolve(here, 'og/build-og-images.mjs'), 'utf8')

  // rsvg has no custom properties, so the generator inlines hex literals.
  // If a swatch is retuned, these are the copies that would silently drift.
  it.each([
    ['PAPER', '--swatch-ivory-medium'],
    ['CARD', '--swatch-ivory-light'],
    ['INK', '--swatch-slate-dark'],
    ['MUTED', '--swatch-slate-light'],
    ['ACCENT', '--swatch-accent'],
  ])('%s matches %s', (constName, token) => {
    const inGenerator = generator.match(new RegExp(`const ${constName} = '(#[0-9a-f]{6})'`))?.[1]
    const inTokens = variables.match(new RegExp(`${token}:\\s*(#[0-9a-f]{6})`))?.[1]
    expect(inTokens, `${token} is defined`).toBeTruthy()
    expect(inGenerator, `${constName} is defined`).toBe(inTokens)
  })

  it('lists Image Inspirer and Pangu Distill on the home card', () => {
    const home = generator.match(/file: 'home\.png'[\s\S]*?meta: '([^']+)'/)?.[1]
    expect(home).toContain('Image Inspirer')
    expect(home).toContain('Pangu Distill')
    expect(home).toContain('NiukX')
  })

  it('includes an Image Inspirer card with an English one-liner', () => {
    expect(generator).toContain("file: 'image-inspirer.png'")
    expect(generator).toContain('See it. Learn it. Adapt it.')
    expect(generator).toMatch(/motif:\s*'gallery'/)
  })

  it('includes a NiukX card with a constellation motif', () => {
    expect(generator).toContain("file: 'niukx.png'")
    expect(generator).toContain('Let everyone have their own social network')
    expect(generator).toMatch(/motif:\s*'constellation'/)
  })

  it('includes a Pangu Distill card', () => {
    expect(generator).toContain("file: 'pangu-distill.png'")
    expect(generator).toContain('Extract runnable thinking frameworks from anything')
    expect(generator).toMatch(/motif:\s*'terminal'/)
  })
})
