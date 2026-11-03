import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { JSDOM } from 'jsdom'
import { renderMotionPromptBody } from './build-landing.js'

const digest = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 12)

describe('gallery loading protocol cache compatibility', () => {
  for (const locale of ['zh-CN', 'zh-TW', 'en']) {
    it.each(['site', 'lucian'])(`binds the %s script URL to its actual contents (${locale})`, name => {
      const dom = new JSDOM(renderMotionPromptBody(locale).html, { url: 'https://waytoai.cn/motion-prompt' })
      const path = `/motion-prompt/assets/${name}.js`
      const script = [...dom.window.document.querySelectorAll('script[data-mp-script]')]
        .find(element => new URL(element.src).pathname === path)
      expect(script, 'the existing local script and order remain available').toBeDefined()
      const url = new URL(script.src)
      const actual = readFileSync(new URL(`../../../public${path}`, import.meta.url))
      expect(url.searchParams.get('v')).toBe(digest(actual))
      expect(url.origin).toBe('https://waytoai.cn')
      dom.window.close()
    })
  }
})
