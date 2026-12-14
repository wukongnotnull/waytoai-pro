import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { buildHomeHtml } from '../../site/build-home.js'
import { getHomeMessages } from '../../i18n/get-home-messages.js'
import { getSpotlightStoryTimeline } from './timelines.js'

const ids = {
  features: 'motion-prompt', blockhoops: 'blockhoops', 'spider-turret': 'spider-turret',
  'git-graph': 'git-graph', 'notch-hover': 'qnoto', tape: 'chronobee', 'plan-apply': 'vole',
  'engineering-pipeline': 'wukong-code', 'prompt-board': 'image-inspirer',
  constellation: 'niukx', 'distill-layers': 'pangu', knowledge: 'knowledge', community: 'community',
  'wukong-animation': 'wukong-animation',
}

for (const locale of ['zh-CN', 'zh-TW', 'en']) {
  describe(`${locale} complete narrative catalog`, () => {
    it('gives every original card a localized, non-interactive narrative with a stable deep link', () => {
      const document = new JSDOM(buildHomeHtml(locale)).window.document
      const cards = [...document.querySelectorAll('#work .chronobee-spotlight')]
      const { home } = getHomeMessages(locale)
      expect(cards.length).toBe(14)
      expect(Object.keys(home.products.stories).sort()).toEqual(Object.keys(ids).sort())
      for (const card of cards) {
        const frame = card.querySelector('[data-spotlight-visual]')
        const visual = frame.dataset.spotlightVisual
        const story = frame.querySelector('[data-spotlight-story]')
        expect(story?.dataset.spotlightStory, visual).toBe(ids[visual])
        expect(story?.id, visual).toBe(`story-${ids[visual]}`)
        expect(story.getAttribute('aria-label')).toBe(home.products.stories[visual].label)
        expect(story.querySelector('a,button,input,textarea,[tabindex],[aria-live],[data-motion]')).toBeNull()
        expect(story.querySelectorAll('.story-caption').length).toBe(4)
        expect(story.textContent).not.toMatch(/undefined|\[object Object\]/)
        expect(card.hasAttribute('data-umami-event')).toBe(true)
      }
    })

    it('registers every animated part exactly once on a closed twelve-second timeline', () => {
      const document = new JSDOM(buildHomeHtml(locale)).window.document
      for (const [visual, id] of Object.entries(ids)) {
        const plot = getSpotlightStoryTimeline(id)
        expect(plot, id).toBeDefined()
        expect(plot.duration, id).toBe(12000)
        expect(new Set(plot.tracks.map(t => t.part)).size, id).toBe(plot.tracks.length)
        const story = document.querySelector(`#story-${id}`)
        const parts = [...story.querySelectorAll('[data-story-part]')].map(e => e.dataset.storyPart)
        expect([...parts].sort(), id).toEqual(plot.tracks.map(t => t.part).sort())
        for (const track of plot.tracks) {
          expect(track.easing ?? 'linear').toBe('linear')
          const first = track.keyframes[0], last = track.keyframes.at(-1)
          expect(first.offset).toBe(0)
          expect(last.offset).toBe(1)
          track.keyframes.forEach((f, i) => {
            expect(Object.keys(f).every(k => ['offset', 'opacity', 'transform'].includes(k))).toBe(true)
            if (i) expect(f.offset).toBeGreaterThan(track.keyframes[i - 1].offset)
          })
          const hiddenReset = first.opacity === 0 && last.opacity === 0
          expect(hiddenReset || first.opacity === last.opacity && first.transform === last.transform, `${visual}/${track.part}`).toBe(true)
        }
      }
    })
  })
}
