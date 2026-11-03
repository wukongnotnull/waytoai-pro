import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { platformsRenderers } from './platforms.js'
import { platformsTimelines } from './platforms.timelines.js'
import { platformsStories as zhCN } from '../../i18n/zh-CN/home-stories-platforms.js'
import { platformsStories as zhTW } from '../../i18n/zh-TW/home-stories-platforms.js'
import { platformsStories as en } from '../../i18n/en/home-stories-platforms.js'

const ids = { constellation: 'niukx', knowledge: 'knowledge', community: 'community' }
const parse = (visual, copy = zhCN[visual]) => new JSDOM(platformsRenderers[visual](copy)).window.document
const track = (id, part) => {
  const value = platformsTimelines[id].tracks.find(item => item.part === part)
  expect(value, `${id}:${part}`).toBeDefined()
  return value
}
const visibleAt = (id, part) => track(id, part).keyframes.find(frame => frame.opacity === 1).offset
const lastTransformAt = (id, part, offset) => [...track(id, part).keyframes].reverse().find(frame => frame.offset <= offset).transform

for (const [locale, messages] of Object.entries({ 'zh-CN': zhCN, 'zh-TW': zhTW, en })) {
  describe(`platform stories in ${locale}`, () => {
    it('renders three distinct accessible scenes with four localized captions and no nested interaction', () => {
      expect(Object.keys(messages)).toEqual(Object.keys(ids))
      for (const [visual, id] of Object.entries(ids)) {
        const document = parse(visual, messages[visual])
        const story = document.querySelector(`#story-${id}.story-extended.story-${id}`)
        expect(story, id).not.toBeNull()
        expect(story.getAttribute('role')).toBe('img')
        expect(story.getAttribute('aria-label')).toBe(messages[visual].label)
        expect(story.dataset.spotlightStory).toBe(id)
        expect(story.querySelector('button, a, input, textarea, [tabindex], [aria-live], [data-motion]')).toBeNull()
        expect([...story.children].every(child => child.getAttribute('aria-hidden') === 'true')).toBe(true)
        expect([...story.querySelectorAll('.story-caption')].map(el => el.textContent)).toEqual(messages[visual].steps)
        expect(story.querySelector('.story-extended__stage > svg').getAttribute('viewBox')).toBe('0 0 600 320')
      }
    })

    it('escapes every localized field, including category names', () => {
      const unsafe = '<img src=x onerror="alert(1)">'
      for (const visual of Object.keys(ids)) {
        const copy = Object.fromEntries(Object.entries(messages[visual]).map(([key, value]) => [key, Array.isArray(value) ? value.map(() => unsafe) : unsafe]))
        const document = parse(visual, copy)
        expect(document.querySelector('img, script')).toBeNull()
        expect(document.querySelector('[role="img"]').getAttribute('aria-label')).toBe(unsafe)
        expect(document.querySelectorAll('.story-caption')).toHaveLength(4)
        expect([...document.querySelectorAll('.story-caption')].every(el => el.textContent === unsafe)).toBe(true)
      }
    })
  })
}

it('gives every real motion part one closed 12-second transform/opacity track', () => {
  for (const [visual, id] of Object.entries(ids)) {
    const document = parse(visual)
    const timeline = platformsTimelines[id]
    expect(timeline.duration).toBe(12000)
    expect(timeline.tracks.length).toBeGreaterThan(10)
    const parts = [...document.querySelectorAll('[data-story-part]')].map(el => el.dataset.storyPart)
    const targets = timeline.tracks.map(item => item.part)
    expect(new Set(parts).size).toBe(parts.length)
    expect(new Set(targets).size).toBe(targets.length)
    expect([...parts].sort()).toEqual([...targets].sort())
    for (const { part, keyframes, easing } of timeline.tracks) {
      expect(!easing || easing === 'linear', part).toBe(true)
      expect(keyframes[0].offset, part).toBe(0)
      expect(keyframes.at(-1).offset, part).toBe(1)
      expect(keyframes.map(frame => frame.offset), part).toEqual(keyframes.map(frame => frame.offset).sort((a, b) => a - b))
      expect(keyframes.every(frame => Object.keys(frame).every(key => ['offset', 'transform', 'opacity'].includes(key))), part).toBe(true)
      const first = keyframes[0], last = keyframes.at(-1)
      expect(first.opacity === 0 && last.opacity === 0 || JSON.stringify(first) === JSON.stringify({ ...last, offset: 0 }), part).toBe(true)
    }
  }
})

it('forms a NiukX space before a post arrives, then brings replies from people into that same space', () => {
  const document = parse('constellation')
  expect(document.querySelectorAll('[data-niukx-person]')).toHaveLength(4)
  expect(document.querySelector('[data-niukx-space] [data-story-part="post"]')).not.toBeNull()
  expect(visibleAt('niukx', 'room')).toBeLessThan(visibleAt('niukx', 'post'))
  expect(visibleAt('niukx', 'post')).toBeLessThan(visibleAt('niukx', 'reply-1'))
  expect(visibleAt('niukx', 'reply-1')).toBeLessThan(visibleAt('niukx', 'reply-2'))
  expect(visibleAt('niukx', 'reply-2')).toBeLessThan(visibleAt('niukx', 'connections'))
  expect(lastTransformAt('niukx', 'post', .60)).toBe('translate(190px, 130px) scale(1)')
  expect(lastTransformAt('niukx', 'reply-1', .70)).toBe('translate(190px, 200px) scale(1)')
  expect(lastTransformAt('niukx', 'reply-2', .75)).toBe('translate(302px, 200px) scale(1)')
})

it('opens a public case before applying its steps and never animates away the member lock', () => {
  const document = parse('knowledge')
  expect(document.querySelector('[data-knowledge-access="public"] [data-knowledge-source="case"]')).not.toBeNull()
  const locked = document.querySelector('[data-knowledge-access="member"][data-knowledge-locked]')
  expect(locked).not.toBeNull()
  expect(locked.closest('[data-story-part]')).toBeNull()
  expect(document.querySelectorAll('[data-knowledge-source]')).toHaveLength(3)
  expect(visibleAt('knowledge', 'source-focus')).toBeLessThan(visibleAt('knowledge', 'open-case'))
  expect(visibleAt('knowledge', 'open-case')).toBeLessThan(visibleAt('knowledge', 'takeaway'))
  expect(lastTransformAt('knowledge', 'takeaway', .76)).toBe('translate(456px, 142px)')
  expect(visibleAt('knowledge', 'check-1')).toBeGreaterThan(.76)
  expect(visibleAt('knowledge', 'check-1')).toBeLessThan(visibleAt('knowledge', 'check-2'))
  expect(visibleAt('knowledge', 'check-2')).toBeLessThan(visibleAt('knowledge', 'check-3'))
})

it('turns a concrete community question into one action and sends feedback only after trying it', () => {
  const document = parse('community')
  expect(document.querySelectorAll('[data-community-person]')).toHaveLength(2)
  expect(document.querySelector('[data-community-action] [data-story-part="action-check"]')).not.toBeNull()
  expect(visibleAt('community', 'question')).toBeLessThan(visibleAt('community', 'answer'))
  expect(visibleAt('community', 'answer')).toBeLessThan(visibleAt('community', 'action'))
  expect(lastTransformAt('community', 'action', .76)).toBe('translate(440px, 204px) scale(1)')
  expect(visibleAt('community', 'action-check')).toBeGreaterThan(.76)
  expect(visibleAt('community', 'action-check')).toBeLessThan(visibleAt('community', 'feedback'))
  expect(lastTransformAt('community', 'feedback', .92)).toBe('translate(20px, 105px) scale(1)')
  expect(document.querySelector('time')).toBeNull()
})

it('keeps environmental artwork continuous and leaves complete static results without a local runtime', () => {
  const css = readFileSync(new URL('./platforms.css', import.meta.url), 'utf8')
  const renderer = readFileSync(new URL('./platforms.js', import.meta.url), 'utf8')
  expect(css).toMatch(/\.plat-initial[^}]*opacity:\s*0/s)
  expect(css).toMatch(/\.plat-transient[^}]*opacity:\s*0/s)
  for (const [visual, id] of Object.entries(ids)) {
    const document = parse(visual)
    expect(document.querySelector('[data-platform-environment]')).not.toBeNull()
    expect(document.querySelector('[data-platform-environment]').closest('[data-story-part]')).toBeNull()
    expect(document.querySelectorAll('[data-platform-result]').length, id).toBeGreaterThan(0)
  }
  expect(css).not.toMatch(/@keyframes|animation:|gradient\(|box-shadow|drop-shadow/)
  expect(renderer).not.toMatch(/setInterval|requestAnimationFrame|(?:src|href)=["']https?:\/\//)
})

it('uses defined site tokens and large authored text for the main labels', () => {
  const css = readFileSync(new URL('./platforms.css', import.meta.url), 'utf8')
  const tokens = readFileSync(new URL('../../styles/_variables.css', import.meta.url), 'utf8')
  for (const [, token] of css.matchAll(/var\((--[\w-]+)\)/g)) expect(tokens.includes(`${token}:`), token).toBe(true)
  expect(css).toMatch(/\.plat-label\s*\{[^}]*font-size:\s*30px/s)
  expect(css).toMatch(/\.plat-detail\s*\{[^}]*font-size:\s*28px/s)
})
