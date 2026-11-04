import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { buildHomeHtml } from '../../site/build-home.js'

const styles = ['./qnoto.css', './blockhoops.css', './pangu.css', '../../styles/ds/spotlight-stories.css', '../../styles/ds/spotlight-visuals.css']
  .map(path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^@import[^;]+;/gm, ''))
  .join('\n')
const homeStyles = readFileSync(new URL('../../styles/ds/skins/home.css', import.meta.url), 'utf8')
  .replace(/^@import[^;]+;/gm, '')

for (const locale of ['zh-CN', 'zh-TW', 'en']) {
  describe(`${locale} work illustration frames`, () => {
    it('gives all thirteen illustrations a border-box 3:2 frame without a competing minimum height', () => {
      const { window } = new JSDOM(`<style>${styles}</style>${buildHomeHtml(locale)}`)
      const frames = [...window.document.querySelectorAll('#work .product-spotlight-visual')]
      expect(frames).toHaveLength(13)
      for (const frame of frames) {
        const style = window.getComputedStyle(frame)
        expect(style.aspectRatio, frame.dataset.spotlightVisual).toBe('3 / 2')
        expect(style.boxSizing).toBe('border-box')
        expect(parseFloat(style.minHeight)).toBe(0)
        expect(style.position).toBe('relative')
      }
    })

    it('contains all thirteen narratives without allowing their intrinsic height to resize the frame', () => {
      const { window } = new JSDOM(`<style>${styles}</style>${buildHomeHtml(locale)}`)
      const stories = [...window.document.querySelectorAll('[data-spotlight-story]')]
      expect(stories.length).toBe(13)
      for (const story of stories) {
        const style = window.getComputedStyle(story)
        expect(style.position, story.id).toBe('absolute')
        expect(style.width, story.id).toBe('auto')
        expect(style.height, story.id).toBe('auto')
        expect(parseFloat(style.minHeight)).toBe(0)
        expect(style.inset).toBe('var(--space-2)')
        expect(story.closest('.product-spotlight-visual')).not.toBeNull()
        expect(story.querySelectorAll('.story-caption')).toHaveLength(4)
      }
    })

    it('applies the wide, caption-free profile to every home card while keeping shared frames unchanged', () => {
      const { window } = new JSDOM(`<style>${styles}\n${homeStyles}</style><div id="home-root">${buildHomeHtml(locale)}</div>`)
      const frames = [...window.document.querySelectorAll('#work .product-spotlight-visual')]
      expect(frames).toHaveLength(13)
      for (const frame of frames) {
        expect(window.getComputedStyle(frame).aspectRatio, frame.dataset.spotlightVisual).toBe('2.18 / 1')
      }
      const chrome = window.document.querySelectorAll('#work :is(.story-extended__meta, .story-extended__captions, .qnoto-scene-meta, .qnoto-caption, .bh-mode, .bh-sample, .bh-captions, .story-pangu__sample, .story-pangu__captions)')
      expect(chrome.length).toBeGreaterThan(25)
      for (const element of chrome) expect(window.getComputedStyle(element).display).toBe('none')
      expect(window.getComputedStyle(window.document.querySelector('.bh-scoreboard')).display).not.toBe('none')
      const sharedFrame = frames[0].cloneNode(true)
      window.document.body.append(sharedFrame)
      expect(window.getComputedStyle(sharedFrame).aspectRatio).toBe('3 / 2')
    })
  })
}
