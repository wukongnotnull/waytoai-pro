import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * The contrast figures in `_variables.css` are written as comments, so nothing
 * checked them. Two things had gone wrong by the time anyone measured:
 *
 *   - `.theme-light`'s three numbers (17.5 / 6.3 / 3.8) were measured against
 *     `--swatch-ivory-light` #faf9f5, but that theme's background is
 *     `--swatch-ivory-medium` #f0eee6. The real figures are 15.87 / 5.67 / 3.49.
 *   - `.theme-tinted`'s `--accent-strong` sat at 2.93:1 on oat, under the 3.0
 *     floor for large text, and carried no comment at all.
 *
 * So this measures rather than trusts: every foreground token against its own
 * theme's `--background`, and every documented figure against the real one.
 *
 * `.theme-tinted` and `.theme-clay` live in `ds-themes.css` (design-system
 * page only). Swatches and the two public themes stay in `_variables.css`.
 * Concatenating the two files keeps one measurement pass over all four.
 */
const here = dirname(fileURLToPath(import.meta.url))
const variablesCss = readFileSync(resolve(here, '_variables.css'), 'utf8')
const dsThemesPath = resolve(here, 'ds-themes.css')
const dsThemesCss = existsSync(dsThemesPath) ? readFileSync(dsThemesPath, 'utf8') : ''
const css = `${variablesCss}\n${dsThemesCss}`

/** `--swatch-*` primitives, which are the only literals in the file. */
const swatches = Object.fromEntries(
  [...css.matchAll(/(--swatch-[a-z0-9-]+):\s*(#[0-9a-f]{3,6})\s*;/gi)].map(([, k, v]) => [k, v])
)

/** One theme's declarations plus the contrast comment on each line. */
function themeBlock(selector) {
  const body = css.match(new RegExp(`\\${selector}\\s*\\{([\\s\\S]*?)\\n\\}`))?.[1]
  if (!body) throw new Error(`no ${selector} block`)
  const decls = {}
  const documented = {}
  for (const line of body.split('\n')) {
    const decl = line.match(/(--[a-z0-9-]+):\s*var\((--swatch-[a-z0-9-]+)\)/)
    if (!decl) continue
    decls[decl[1]] = swatches[decl[2]]
    const claimed = line.match(/\/\*\s*([\d.]+):1/)
    if (claimed) documented[decl[1]] = claimed[1]
  }
  return { decls, documented }
}

function channel(c) {
  const v = c / 255
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

function luminance(hex) {
  const h = hex.slice(1)
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16))
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function contrast(fg, bg) {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a)
  return (hi + 0.05) / (lo + 0.05)
}

const THEMES = ['.theme-light', '.theme-dark', '.theme-tinted', '.theme-clay']

// WCAG 2.1 AA: 4.5:1 for body copy, 3.0:1 for large text. `--accent-strong` is
// documented as a large-text-only accent, so it is held to the lower bar; the
// decorative `--accent` carries no text and is not checked.
const FLOORS = {
  '--text': 4.5,
  '--text-muted': 4.5,
  '--link': 4.5,
  '--link-hover': 4.5,
  '--accent-strong': 3.0,
}

describe('theme contrast', () => {
  it('reads the palette out of _variables.css', () => {
    expect(Object.keys(swatches).length).toBeGreaterThan(15)
    expect(swatches['--swatch-ivory-medium']).toBe('#f0eee6')
  })

  it('keeps .theme-tinted and .theme-clay out of the shared token file', () => {
    expect(variablesCss).not.toMatch(/\.theme-tinted\s*\{/)
    expect(variablesCss).not.toMatch(/\.theme-clay\s*\{/)
  })

  it('defines those two themes in the design-system-only sheet', () => {
    expect(dsThemesCss).toMatch(/\.theme-tinted\s*\{/)
    expect(dsThemesCss).toMatch(/\.theme-clay\s*\{/)
  })

  for (const theme of THEMES) {
    const { decls, documented } = themeBlock(theme)
    const background = decls['--background']

    it(`${theme} defines an opaque --background to measure against`, () => {
      expect(background, `${theme} --background resolves to a hex swatch`).toMatch(/^#/)
    })

    for (const [token, floor] of Object.entries(FLOORS)) {
      const fg = decls[token]
      if (!fg) continue
      it(`${theme} ${token} clears ${floor}:1`, () => {
        const ratio = contrast(fg, background)
        expect(
          Number(ratio.toFixed(2)),
          `${fg} on ${background} is ${ratio.toFixed(2)}:1`
        ).toBeGreaterThanOrEqual(floor)
      })
    }

    for (const [token, claimed] of Object.entries(documented)) {
      it(`${theme} ${token} is really the ${claimed}:1 the comment claims`, () => {
        // Compared at whatever precision the comment was written to, so the
        // file can keep mixing 8.1 and 3.49. That still catches the failure
        // this was built for: 3.49 rounds to 3.5, never to the claimed 3.8.
        const places = (claimed.split('.')[1] ?? '').length
        const ratio = contrast(decls[token], background).toFixed(places)
        expect(ratio).toBe(Number(claimed).toFixed(places))
      })
    }
  }
})
