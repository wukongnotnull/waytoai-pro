import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { flattenLegacyHtmlPage } from './preserve-legacy-html-page.js'

describe('flattenLegacyHtmlPage', () => {
  it('rewrites design-system.html/index.html into a file', () => {
    const dir = mkdtempSync(join(tmpdir(), 'legacy-html-'))
    mkdirSync(join(dir, 'design-system.html'))
    writeFileSync(join(dir, 'design-system.html', 'index.html'), '<html>ds</html>')
    try {
      flattenLegacyHtmlPage(dir)
      const artifact = join(dir, 'design-system.html')
      expect(statSync(artifact).isFile()).toBe(true)
      expect(readFileSync(artifact, 'utf8')).toBe('<html>ds</html>')
    } finally {
      rmSync(dir, { recursive: true })
    }
  })
})
