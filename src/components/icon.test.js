import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { ICONS, renderIcon } from './icon.js'

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/** Every file under src/ that renders or styles a page. */
function sourceFiles(dir = srcDir, found = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'coverage') continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) sourceFiles(full, found)
    else if (/\.(js|mjs|css|html)$/.test(entry) && !entry.endsWith('.test.js')) found.push(full)
  }
  return found
}

describe('renderIcon', () => {
  it('renders a decorative icon by default', () => {
    const html = renderIcon('github')
    expect(html).toContain('class="icon"')
    expect(html).toContain('viewBox="0 0 496 512"')
    expect(html).toContain(`<path d="${ICONS.github.path}"/>`)
    // Beside a text label the icon adds nothing to announce, and an SVG in the
    // tab order is an IE-era focus trap.
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('focusable="false"')
    expect(html).not.toContain('aria-label')
    expect(html).not.toContain('role=')
  })

  it('takes an accessible name when the icon is a control\u2019s only content', () => {
    const html = renderIcon('weixin', { label: '微信公众号' })
    expect(html).toContain('role="img" aria-label="微信公众号"')
    expect(html).not.toContain('aria-hidden')
  })

  it('escapes the label', () => {
    const html = renderIcon('book', { label: `" onload="alert(1)` })
    expect(html).toContain('&quot;')
    expect(html).not.toContain('onload="alert(1)"')
  })

  it('sizes in em so the stylesheets keep controlling icon size via font-size', () => {
    // 496/512 wide, so a default icon is 1em tall and slightly narrower.
    expect(renderIcon('github')).toContain('width="0.9688em" height="1em"')
  })

  it('scales both axes together, never distorting the artwork', () => {
    // What fa-2x used to mean.
    expect(renderIcon('github', { size: 2 })).toContain('width="1.9375em" height="2em"')
    expect(renderIcon('newspaper', { size: 3 })).toContain('width="3em" height="3em"')
  })

  it('throws on an unknown name instead of emitting a blank hole', () => {
    expect(() => renderIcon('fab fa-github')).toThrow(/unknown icon "fab fa-github"/)
    expect(() => renderIcon('githbu')).toThrow(/unknown icon "githbu"/)
  })
})

describe('the icon set', () => {
  it.each(Object.entries(ICONS))('%s has usable path data', (name, { width, path }) => {
    expect(width).toBeGreaterThan(0)
    expect(width).toBeLessThanOrEqual(640)
    expect(path).toMatch(/^M/)
    // Path data goes into an attribute unescaped, so it must not need escaping.
    expect(path).not.toMatch(/["&<>]/)
  })

  it('carries the CC BY attribution the artwork\u2019s licence requires', () => {
    const source = readFileSync(join(srcDir, 'components/icon.js'), 'utf8')
    expect(source).toContain('Font Awesome Free')
    expect(source).toContain('CC BY 4.0')
    expect(source).toContain('creativecommons.org/licenses/by/4.0/')
  })

  it('holds every name the catalogs and social data ask for', () => {
    const named = new Set()
    for (const file of ['data/social.js', 'i18n/zh-CN/home.js', 'i18n/zh-TW/home.js', 'i18n/en/home.js']) {
      for (const [, name] of readFileSync(join(srcDir, file), 'utf8').matchAll(/icon: '([^']+)'/g)) {
        named.add(name)
      }
    }
    expect(named.size).toBeGreaterThan(0)
    expect([...named].filter((name) => !Object.hasOwn(ICONS, name))).toEqual([])
  })

  it('has no unused entries, so the paths cannot quietly accumulate', () => {
    const allSource = sourceFiles()
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n')
      // Don't let icon.js's own keys count as usage.
      .replace(readFileSync(join(srcDir, 'components/icon.js'), 'utf8'), '')
    const unused = Object.keys(ICONS).filter((name) => !allSource.includes(`'${name}'`))
    expect(unused).toEqual([])
  })

  it('leaves no Font Awesome class behind in the source', () => {
    const offenders = sourceFiles().filter((file) =>
      /class="[^"]*\bfa[bsr]?[\s"]|\bfa-(solid|regular|brands|[a-z]+\s*")/.test(
        readFileSync(file, 'utf8')
      )
    )
    expect(offenders.map((file) => file.slice(srcDir.length + 1))).toEqual([])
  })
})
