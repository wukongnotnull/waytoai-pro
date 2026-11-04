import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { JSDOM } from 'jsdom'
import { buildHomeHtml } from '../../site/build-home.js'
import { getHomeMessages } from '../../i18n/get-home-messages.js'
import { localePath } from '../../i18n/paths.js'

const pilots = { '/qnoto': 'qnoto', '/block-hoops': 'blockhoops', '/pangu-distill': 'pangu' }

it('keeps SVG coordinate pivots when component styles enter the shared homepage cascade', () => {
  const styles = ['./qnoto.css', './blockhoops.css', './pangu.css', '../../styles/ds/spotlight-stories.css']
    .map(path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^@import[^;]+;/gm, ''))
    .join('\n')
  const { window } = new JSDOM(`<style>${styles}</style>${buildHomeHtml('zh-CN')}`)
  // These pivots are authored in the containing SVG's coordinate system.
  // A shared fill-box rule would add each target's bbox offset a second time.
  for (const selector of ['.qnoto-camera', '.qnoto-note', '.qnoto-file-check', '.bh-camera', '.bh-shooting-arm', '.story-pangu__traveler']) {
    expect(window.getComputedStyle(window.document.querySelector(selector)).transformBox, selector).toBe('view-box')
  }
})

for (const locale of ['zh-CN', 'zh-TW', 'en']) {
  describe(`homepage story pilots in ${locale}`, () => {
    it('renders the work gallery without a playback control or an empty control row', () => {
      const document = new JSDOM(buildHomeHtml(locale)).window.document
      const work = document.querySelector('#work')
      expect(work.querySelector('[data-spotlight-toggle]') !== null).toBe(false)
      expect(work.querySelector('.product-motion-controls') !== null).toBe(false)
    })

    it('keeps the original three pilots inside the complete thirteen-story catalog and preserves navigation', () => {
      const document = new JSDOM(buildHomeHtml(locale)).window.document
      expect(document.querySelectorAll('#work [data-spotlight-story]')).toHaveLength(13)
      expect(document.querySelectorAll('#work .chronobee-spotlight')).toHaveLength(13)
      for (const [path, id] of Object.entries(pilots)) {
        const card = document.querySelector(`#work a[href="${localePath(locale, path)}"]`)
        const story = card.querySelector('[data-spotlight-story]')
        expect(story?.dataset.spotlightStory, path).toBe(id)
        expect(story.id).toBe(`story-${id}`)
        expect(story.getAttribute('role')).toBe('img')
        expect(story.getAttribute('aria-label')).toBeTruthy()
        expect(story.querySelector('a, button, input, textarea, [tabindex], [aria-live]')).toBeNull()
        expect(story.querySelectorAll('[data-story-part]').length).toBeGreaterThan(6)
        expect(story.querySelector('[data-motion]')).toBeNull()
        expect(card.hasAttribute('data-umami-event')).toBe(true)
        expect(card.querySelector('.product-spotlight-visual--story')).not.toBeNull()
      }
      const oldCards = [...document.querySelectorAll('#work .chronobee-spotlight')]
        .filter(card => !card.querySelector('[data-spotlight-story]'))
      expect(oldCards).toHaveLength(0)
    })

    it('ships four localized, short plot captions and a complete static accessible description for each pilot', () => {
      const document = new JSDOM(buildHomeHtml(locale)).window.document
      const { home } = getHomeMessages(locale)
      for (const id of Object.values(pilots)) {
        const story = document.querySelector(`[data-spotlight-story="${id}"]`)
        expect(story, id).not.toBeNull()
        const captions = [...story.querySelectorAll('.story-caption')].map(node => node.textContent.trim())
        expect(captions).toHaveLength(4)
        expect(captions.every(caption => caption.length > 3 && caption.length < 90)).toBe(true)
        expect(story.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0)
        expect(story.textContent).not.toMatch(/undefined|\[object Object\]/)
      }
      expect(home.products.stories).toBeTruthy()
    })
  })
}
