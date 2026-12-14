import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { creationRenderers } from './creation.js'
import { creationTimelines } from './creation.timelines.js'
import { creationStories as cn } from '../../i18n/zh-CN/home-stories-creation.js'
import { creationStories as tw } from '../../i18n/zh-TW/home-stories-creation.js'
import { creationStories as en } from '../../i18n/en/home-stories-creation.js'

const mappings = { features: 'motion-prompt', 'spider-turret': 'spider-turret', 'prompt-board': 'image-inspirer', 'wukong-animation': 'wukong-animation' }
const documentFor = (visual, copy = cn[visual]) => {
  const html = creationRenderers[visual]?.(copy)
  expect(html, `${visual} has a real scene renderer`).toBeTruthy()
  return new JSDOM(html).window.document
}
const plotFor = visual => {
  const plot = creationTimelines[mappings[visual]]
  expect(plot, `${visual} has a plot`).toBeDefined()
  return plot
}
const track = (visual, part) => {
  const found = plotFor(visual).tracks.find(item => item.part === part)
  expect(found, part).toBeDefined()
  return found
}
const visibleAt = (visual, part) => track(visual, part).keyframes.find(frame => Number(frame.opacity) > 0)?.offset
const changeAt = (visual, part) => {
  const frames = track(visual, part).keyframes
  return frames.find(frame => frame.transform !== undefined && frame.transform !== frames[0].transform)?.offset
}

describe('creation story catalog', () => {
  it('registers four distinct creation stories and complete matching three-language copy', () => {
    expect(Object.keys(creationRenderers).sort()).toEqual(Object.keys(mappings).sort())
    expect(Object.keys(creationTimelines).sort()).toEqual(Object.values(mappings).sort())
    for (const visual of Object.keys(mappings)) {
      expect(Object.keys(tw[visual]).sort()).toEqual(Object.keys(cn[visual]).sort())
      expect(Object.keys(en[visual]).sort()).toEqual(Object.keys(cn[visual]).sort())
    }
  })

  for (const [locale, copies] of Object.entries({ 'zh-CN': cn, 'zh-TW': tw, en })) {
    for (const [visual, id] of Object.entries(mappings)) {
      it(`${locale} ${id}: preserves the one-image, four-act and closed timeline contract`, () => {
        const copy = copies[visual]
        const document = documentFor(visual, copy)
        const story = document.querySelector(`#story-${id}.spotlight-story.story-extended.story-${id}`)
        expect(story?.getAttribute('role')).toBe('img')
        expect(story.getAttribute('aria-label')).toBe(copy.label)
        expect(story.dataset.spotlightStory).toBe(id)
        expect(story.querySelector('a,button,input,textarea,[tabindex],[aria-live],[data-motion]')).toBeNull()
        expect([...story.children].every(child => child.getAttribute('aria-hidden') === 'true')).toBe(true)
        expect(copy.steps).toHaveLength(4)
        copy.steps.forEach((step, index) => expect(story.querySelector(`[data-story-part="caption-${index + 1}"]`).textContent).toContain(step))
        const plot = plotFor(visual)
        expect(plot.duration).toBe(12000)
        expect(new Set(plot.tracks.map(item => item.part)).size).toBe(plot.tracks.length)
        expect(story.querySelectorAll('[data-story-part]').length).toBe(plot.tracks.length)
        for (const item of plot.tracks) {
          expect(story.querySelectorAll(`[data-story-part="${item.part}"]`), item.part).toHaveLength(1)
          expect(item.easing === undefined || item.easing === 'linear').toBe(true)
          expect(item.keyframes[0].offset).toBe(0)
          expect(item.keyframes.at(-1).offset).toBe(1)
          item.keyframes.forEach((frame, index) => {
            expect(Object.keys(frame).every(key => ['offset', 'opacity', 'transform'].includes(key))).toBe(true)
            if (index) expect(frame.offset).toBeGreaterThan(item.keyframes[index - 1].offset)
          })
          const { offset: firstOffset, ...first } = item.keyframes[0]
          const { offset: lastOffset, ...last } = item.keyframes.at(-1)
          expect(first.opacity === 0 && last.opacity === 0 || JSON.stringify(first) === JSON.stringify(last), item.part).toBe(true)
        }
      })
    }
  }

  it('Motion Prompt selects the same motion sample before copying, then reuses its orbit on the new canvas', () => {
    const document = documentFor('features')
    expect([...document.querySelectorAll('[data-creation-motion]')].map(node => node.dataset.creationMotion)).toEqual(['orbit', 'orbit'])
    expect(document.querySelector('[data-creation-motion="orbit"]').closest('[data-story-part="mp-gallery"]')).not.toBeNull()
    expect(visibleAt('features', 'mp-selection')).toBeLessThan(visibleAt('features', 'mp-prompt'))
    expect(visibleAt('features', 'mp-prompt')).toBeLessThan(changeAt('features', 'mp-transfer'))
    expect(changeAt('features', 'mp-transfer')).toBeLessThan(visibleAt('features', 'mp-result'))
    expect(new Set(track('features', 'mp-result-orbiter').keyframes.map(frame => frame.transform)).size).toBeGreaterThan(3)
    expect(document.querySelector('[data-story-part="mp-prompt"]').textContent).toContain(cn.features.pattern)
  })

  it('Spider Turret moves four joints, follows a target, and explodes the same robot before reassembly', () => {
    const document = documentFor('spider-turret')
    expect(document.querySelectorAll('[data-creation-robot]')).toHaveLength(1)
    const limbs = [...document.querySelectorAll('[data-creation-limb]')]
    expect(limbs).toHaveLength(4)
    for (const limb of limbs) {
      expect(limb.closest('[data-creation-robot]')).not.toBeNull()
      const frames = track('spider-turret', limb.dataset.storyPart).keyframes
      expect(frames.some(frame => /rotate\(/.test(frame.transform))).toBe(true)
      const exploded = frames.find(frame => frame.offset > .75 && /translate\((?!0px, 0px)/.test(frame.transform))
      expect(exploded).toBeTruthy()
      expect(frames.at(-1).transform).toBe(frames[0].transform)
    }
    expect(changeAt('spider-turret', 'st-head')).toBeGreaterThan(changeAt('spider-turret', 'st-leg-1'))
    expect(visibleAt('spider-turret', 'st-target')).toBeLessThan(changeAt('spider-turret', 'st-target'))
    expect(track('spider-turret', 'st-shell').keyframes.some(frame => frame.offset > .75 && frame.transform === 'translateY(-44px)')).toBe(true)
    expect(document.querySelectorAll('[data-story-action="fire"]')).toHaveLength(0)
  })

  it('Image Inspirer changes the style of a selected city, keeping the subject through prompt and original result', () => {
    const document = documentFor('prompt-board')
    expect(document.querySelectorAll('[data-creation-subject="city"]')).toHaveLength(3)
    expect(visibleAt('prompt-board', 'ic-gallery')).toBeLessThan(visibleAt('prompt-board', 'ic-selection'))
    expect(visibleAt('prompt-board', 'ic-selection')).toBeLessThan(visibleAt('prompt-board', 'ic-prompt-before'))
    expect(visibleAt('prompt-board', 'ic-prompt-before')).toBeLessThan(visibleAt('prompt-board', 'ic-prompt-after'))
    expect(visibleAt('prompt-board', 'ic-prompt-after')).toBeLessThan(visibleAt('prompt-board', 'ic-result'))
    expect(document.querySelector('[data-story-part="ic-prompt-before"]').textContent).toContain(cn['prompt-board'].before)
    expect(document.querySelector('[data-story-part="ic-prompt-after"]').textContent).toContain(cn['prompt-board'].after)
    expect(document.querySelector('[data-creation-variant="paper-city"]')).not.toBeNull()
  })

  it('keeps complete static results and only the last caption in the shared style cascade', () => {
    const styles = ['./creation.css', '../../styles/ds/spotlight-stories.css', '../../styles/ds/spotlight-catalog.css']
      .map(path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^@import[^;]+;/gm, ''))
      .join('\n')
    for (const [visual, parts] of Object.entries({ features: ['mp-gallery', 'mp-selection', 'mp-result', 'mp-link'], 'spider-turret': ['st-guides', 'st-parts-label'], 'prompt-board': ['ic-gallery', 'ic-selection', 'ic-result'], 'wukong-animation': ['wa-script', 'wa-board', 'wa-strip', 'wa-result', 'wa-check'] })) {
      const { window } = new JSDOM(`<style>${styles}</style>${creationRenderers[visual](en[visual])}`)
      for (const part of parts) {
        const node = window.document.querySelector(`[data-story-part="${part}"]`)
        for (let current = node; current?.parentElement; current = current.parentElement) {
          expect(window.getComputedStyle(current).opacity, `${visual} static ${part}`).not.toBe('0')
        }
      }
      const visibleCaptions = [...window.document.querySelectorAll('.story-caption')]
        .filter(node => window.getComputedStyle(node).opacity !== '0')
      expect(visibleCaptions.map(node => node.dataset.storyPart)).toEqual(['caption-4'])
      const picture = window.document.querySelector('.story-extended__stage > svg')
      expect(picture.getAttribute('viewBox')).toBe('0 0 600 320')
      expect(picture.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet')
    }
  })

  it('escapes all copy and uses authored geometry without a separate animation runtime or remote assets', () => {
    const unsafe = '<img src=x onerror="alert(1)"> & test'
    for (const visual of Object.keys(mappings)) {
      const copy = Object.fromEntries(Object.entries(cn[visual]).map(([key, value]) => [key, Array.isArray(value) ? value.map(() => unsafe) : unsafe]))
      const document = documentFor(visual, copy)
      expect(document.querySelector('img,script,iframe,image,button,input')).toBeNull()
      expect(document.querySelector('[role="img"]').getAttribute('aria-label')).toBe(unsafe)
      expect(document.querySelector('[src],[href]')).toBeNull()
    }
    const js = readFileSync(new URL('./creation.js', import.meta.url), 'utf8')
    const css = readFileSync(new URL('./creation.css', import.meta.url), 'utf8')
    expect(js).not.toMatch(/setInterval|requestAnimationFrame|fetch\(|<iframe|https?:\/\//)
    expect(css).not.toMatch(/@keyframes|animation:|gradient\(|box-shadow|#[a-f\d]{3,8}\b/i)
    expect(css).toMatch(/\.creation-key\s*\{[^}]*font-size:\s*28px/s)
  })
})
