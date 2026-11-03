// @vitest-environment jsdom
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { beforeAll, describe, expect, it } from 'vitest'

/**
 * The `/design-system` showcase had no test.
 *
 * It hardcodes token and theme-class names and paints a swatch per entry with
 * `background: var(--token)`. A renamed or deleted token does not fail
 * anything — `var()` with no definition just drops the declaration, so the
 * swatch renders as an empty box and the gallery quietly starts lying about
 * what the design system contains.
 *
 * It also cannot be imported in bare Node: it imports a `.css` file and calls
 * `mount()` at module scope. Hence a jsdom environment, a `#ds-root` planted
 * first, and Vite's transform doing the CSS import.
 */
const here = dirname(fileURLToPath(import.meta.url))
const variables = readFileSync(resolve(here, '../styles/_variables.css'), 'utf8')
const dsThemesPath = resolve(here, '../styles/ds-themes.css')
const dsThemes = existsSync(dsThemesPath) ? readFileSync(dsThemesPath, 'utf8') : ''
const themeSources = `${variables}\n${dsThemes}`

let root

beforeAll(async () => {
  document.body.innerHTML = '<div id="ds-root"></div>'
  await import('./design-system.js')
  root = document.querySelector('#ds-root')
})

/** Tokens the shared sheet or the design-system-only themes define. */
const defined = new Set(
  [...themeSources.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1])
)

describe('design system showcase', () => {
  it('mounts something', () => {
    expect(root.innerHTML.length).toBeGreaterThan(1000)
  })

  it('renders every section the page navigates to', () => {
    for (const id of ['tokens', 'themes', 'type', 'buttons', 'cards', 'layout', 'i18n', 'motion']) {
      expect(root.querySelector(`#${id}`), `#${id}`).toBeTruthy()
    }
  })

  it('every token it paints a swatch with is defined in the token sheets', () => {
    const swatches = [...root.querySelectorAll('.ds-swatch-color')]
    expect(swatches.length, 'the palette and semantic grids both render').toBeGreaterThan(20)

    const missing = []
    for (const el of swatches) {
      const token = el.getAttribute('style')?.match(/var\((--[a-z0-9-]+)\)/)?.[1]
      if (!token) missing.push(`unparseable swatch: ${el.getAttribute('style')}`)
      else if (!defined.has(token)) missing.push(token)
    }
    expect(missing, 'these would render as empty boxes').toEqual([])
  })

  it('every token name it prints as a label is defined too', () => {
    // The caption under each swatch is the token name as text. If it and the
    // painted var() ever disagree, the gallery is mislabelling itself.
    const labels = [...root.querySelectorAll('.ds-swatch-meta')].map((el) =>
      el.textContent.trim().match(/^(--[a-z0-9-]+)/)?.[1]
    )
    expect(labels.length).toBeGreaterThan(20)
    expect(labels.filter((t) => !t || !defined.has(t))).toEqual([])
  })

  it('each swatch label matches the token it actually paints', () => {
    for (const swatch of root.querySelectorAll('.ds-swatch')) {
      const painted = swatch
        .querySelector('.ds-swatch-color')
        .getAttribute('style')
        .match(/var\((--[a-z0-9-]+)\)/)[1]
      expect(swatch.querySelector('.ds-swatch-meta').textContent).toContain(painted)
    }
  })

  it('every theme tile names a class the token sheets actually define', () => {
    const tiles = [...root.querySelectorAll('.ds-theme-tile')]
    expect(tiles).toHaveLength(4)
    for (const tile of tiles) {
      const theme = [...tile.classList].find((c) => c.startsWith('theme-'))
      expect(theme, 'tile carries a theme class').toBeTruthy()
      expect(themeSources, `.${theme} is defined`).toContain(`.${theme} {`)
    }
  })

  it('loads .theme-tinted and .theme-clay from the design-system-only sheet', () => {
    expect(variables).not.toMatch(/\.theme-tinted\s*\{/)
    expect(variables).not.toMatch(/\.theme-clay\s*\{/)
    expect(dsThemes).toMatch(/\.theme-tinted\s*\{/)
    expect(dsThemes).toMatch(/\.theme-clay\s*\{/)
  })

  it('shows all three button variants, so a dropped variant is visible', () => {
    const labels = [...root.querySelectorAll('#buttons .btn')].map((b) => b.textContent.trim())
    expect(labels).toContain('Primary')
    expect(labels).toContain('Secondary')
    expect(labels).toContain('Tertiary')
  })

  it('stays on zh-CN and links unprefixed paths', () => {
    // The showcase is root-only in the registry (`localized: false`).
    expect(root.innerHTML).toContain('href="/qnoto"')
    expect(root.innerHTML).not.toContain('href="/zh-TW/qnoto"')
  })

  it('gives work illustrations the full width of compact specimen cards', () => {
    const style = document.createElement('style')
    style.textContent = ['../styles/_components.css', '../styles/ds-showcase.css']
      .map(path => readFileSync(resolve(here, path), 'utf8')).join('\n')
    document.head.append(style)
    try {
      const card = root.querySelector('.ds-card-grid > .chronobee-spotlight')
      expect(card.querySelector('.product-spotlight-visual')).not.toBeNull()
      expect(getComputedStyle(card).gridTemplateColumns).toBe('minmax(0, 1fr)')
    } finally {
      style.remove()
    }
  })
})
