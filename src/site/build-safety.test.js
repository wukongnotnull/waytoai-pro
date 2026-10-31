import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { buildSafety } from './build-safety.js'

describe('development-only design system', () => {
  it.each(['build', 'preview', 'sync'])('does not register the gallery for %s', command => {
    const routes = []
    buildSafety().hooks['astro:config:setup']({ command, injectRoute: route => routes.push(route) })
    expect(routes).toEqual([])
  })

  it('keeps the existing development URL outside the production pages directory', () => {
    const routes = []
    buildSafety().hooks['astro:config:setup']({ command: 'dev', injectRoute: route => routes.push(route) })
    expect(routes).toHaveLength(1)
    expect(routes[0].pattern).toBe('/design-system.html')
    expect(existsSync(routes[0].entrypoint)).toBe(true)
    expect(existsSync('src/pages/design-system.html.astro')).toBe(false)
  })
})
