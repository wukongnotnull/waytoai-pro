import { describe, expect, it } from 'vitest'
import { JSDOM } from 'jsdom'
import { renderStoryFrame } from './frame.js'
import { show, storySequence } from './sequence.js'

describe('extended story shell and synchronized sequence', () => {
  it('keeps an accessible static composition, four captions and escaped localized copy inside one shell', () => {
    const copy = { label: 'A "story" <demo>', sample: '<sample>', product: 'A&B', steps: ['One', 'Two', 'Three', '<done>'] }
    const document = new JSDOM(renderStoryFrame('example', copy, '<svg viewBox="0 0 600 320"></svg>')).window.document
    const story = document.querySelector('#story-example')
    expect(story?.getAttribute('aria-label')).toBe(copy.label)
    expect(story?.dataset.spotlightStory).toBe('example')
    expect(story?.getAttribute('role')).toBe('img')
    expect(story?.querySelector('.story-extended__stage svg')).not.toBeNull()
    expect([...document.querySelectorAll('.story-caption')].map(x => x.textContent)).toEqual(copy.steps)
    expect(document.querySelector('sample, done')).toBeNull()
    expect(story?.querySelector('a,button,input,[tabindex],[aria-live]')).toBeNull()
  })

  it('gives all four acts one twelve-second clock with closed opacity windows and no overlapping held captions', () => {
    const plot = storySequence([show('result', .7)])
    expect(plot.duration).toBe(12000)
    expect(plot.tracks.map(t => t.part)).toEqual(['result', 'caption-1', 'caption-2', 'caption-3', 'caption-4'])
    for (const track of plot.tracks) {
      expect(track.keyframes[0]).toEqual({ offset: 0, opacity: 0 })
      expect(track.keyframes.at(-1)).toEqual({ offset: 1, opacity: 0 })
      track.keyframes.slice(1).forEach((f, i) => expect(f.offset).toBeGreaterThan(track.keyframes[i].offset))
    }
    const captions = plot.tracks.slice(1).map(t => t.keyframes.filter(f => f.opacity === 1).map(f => f.offset))
    captions.slice(1).forEach((times, i) => expect(times[0]).toBeGreaterThan(captions[i].at(-1)))
    expect(captions.at(-1).at(-1) - captions.at(-1)[0]).toBeGreaterThan(.19)
  })
})
