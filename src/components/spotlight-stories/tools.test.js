import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { openSync } from 'fontkit'
import { describe, expect, it } from 'vitest'
import { toolsRenderers } from './tools.js'
import { toolsTimelines } from './tools.timelines.js'
import { toolsStories as simplified } from '../../i18n/zh-CN/home-stories-tools.js'
import { toolsStories as traditional } from '../../i18n/zh-TW/home-stories-tools.js'
import { toolsStories as english } from '../../i18n/en/home-stories-tools.js'

const ids = { 'git-graph': 'git-graph', tape: 'chronobee', 'plan-apply': 'vole', 'engineering-pipeline': 'wukong-code' }
const documentFor = (visual, copy = simplified[visual]) => new JSDOM(toolsRenderers[visual](copy)).window.document
const track = (id, part) => toolsTimelines[id].tracks.find(item => item.part === part)
const visibleAt = (id, part) => track(id, part).keyframes.find(frame => frame.opacity === 1)?.offset
const styles = () => ['./tools.css', '../../styles/ds/spotlight-stories.css', '../../styles/ds/spotlight-catalog.css']
  .map(path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^@import[^;]+;/gm, '')).join('\n')
const inter = openSync(new URL('../../../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2', import.meta.url).pathname)
const textWidth = (text, size) => /\p{Script=Han}/u.test(text) ? Array.from(text).length * size :
  inter.layout(text).positions.reduce((sum, item) => sum + item.xAdvance, 0) / inter.unitsPerEm * size

describe('four original tool stories', () => {
  it('provides the exact visual-to-story mapping and the same copy schema in three languages', () => {
    expect(Object.keys(toolsRenderers).sort()).toEqual(Object.keys(ids).sort())
    expect(Object.keys(toolsTimelines).sort()).toEqual(Object.values(ids).sort())
    for (const copy of [traditional, english]) for (const visual of Object.keys(ids)) {
      expect(Object.keys(copy[visual]).sort()).toEqual(Object.keys(simplified[visual]).sort())
      expect(copy[visual].steps).toHaveLength(4)
    }
  })

  for (const [locale, copies] of Object.entries({ 'zh-CN': simplified, 'zh-TW': traditional, en: english })) {
    for (const [visual, id] of Object.entries(ids)) {
      it(`${id}/${locale} preserves one accessible image, the complete clock and one static result`, () => {
        const copy = copies[visual]
        const document = documentFor(visual, copy)
        const root = document.querySelector(`#story-${id}`)
        expect(root).not.toBeNull()
        expect(root.matches(`.spotlight-story.story-extended.story-${id}[data-spotlight-story="${id}"][role="img"]`)).toBe(true)
        expect(root.getAttribute('aria-label')).toBe(copy.label)
        expect([...root.children].every(child => child.getAttribute('aria-hidden') === 'true')).toBe(true)
        expect(root.querySelector('a,button,input,textarea,select,[tabindex],[aria-live],[data-motion]')).toBeNull()
        expect([...root.querySelectorAll('.story-caption')].map(node => node.textContent)).toEqual(copy.steps)
        const svg = root.querySelector('.tools-scene')
        expect(svg.getAttribute('viewBox')).toBe('0 0 600 320')
        expect(svg.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet')
        const plot = toolsTimelines[id]
        expect(plot.duration).toBe(12000)
        const parts = [...root.querySelectorAll('[data-story-part]')].map(node => node.dataset.storyPart).sort()
        expect(parts).toEqual(plot.tracks.map(item => item.part).sort())
        expect(new Set(parts).size).toBe(parts.length)
        for (const item of plot.tracks) {
          expect(item.easing === undefined || item.easing === 'linear').toBe(true)
          expect(item.keyframes[0].offset).toBe(0)
          expect(item.keyframes.at(-1).offset).toBe(1)
          item.keyframes.forEach((frame, index) => {
            expect(Object.keys(frame).every(key => ['offset', 'opacity', 'transform'].includes(key))).toBe(true)
            if (index) expect(frame.offset).toBeGreaterThan(item.keyframes[index - 1].offset)
          })
          const { offset: start, ...first } = item.keyframes[0]
          const { offset: end, ...last } = item.keyframes.at(-1)
          expect(first).toEqual(last)
        }
        const window = new JSDOM(`<style>${styles()}</style>${toolsRenderers[visual](copy)}`).window
        const captions = [...window.document.querySelectorAll('.story-caption')]
        expect(captions.map(node => window.getComputedStyle(node).opacity)).toEqual(['0', '0', '0', '1'])
        const result = window.document.querySelector('[data-tools-result]')
        expect(result).not.toBeNull()
        expect(Number(window.getComputedStyle(result).opacity || 1)).toBe(1)
      })
    }
  }

  it('escapes every supplied field and uses only authored SVG/DOM with no extra runtime', () => {
    const attack = '"><img src=x onerror="alert(1)">&'
    for (const visual of Object.keys(ids)) {
      const copy = Object.fromEntries(Object.entries(simplified[visual]).map(([key, value]) => [key, Array.isArray(value) ? value.map(() => attack) : attack]))
      const document = documentFor(visual, copy)
      expect(document.querySelector('img,script,iframe,image,[onerror],[src],[href]')).toBeNull()
      expect(document.querySelector('[role="img"]').getAttribute('aria-label')).toBe(attack)
      expect(document.querySelectorAll('.story-caption')).toHaveLength(4)
    }
    const js = readFileSync(new URL('./tools.js', import.meta.url), 'utf8')
    const css = readFileSync(new URL('./tools.css', import.meta.url), 'utf8')
    expect(js).not.toMatch(/setInterval|requestAnimationFrame|MutationObserver|https?:\/\//)
    expect(css).not.toMatch(/@keyframes|animation\s*:|gradient\(|(?:box|text)-shadow/)
    expect(css).toMatch(/\.tools-scene text\s*\{[^}]*font-size:\s*28px/s)
  })

  it('traces a feature branch before selecting its commit and revealing that same commit diff', () => {
    const document = documentFor('git-graph')
    expect(visibleAt('git-graph', 'graph')).toBeLessThan(visibleAt('git-graph', 'feature-branch'))
    expect(visibleAt('git-graph', 'feature-branch')).toBeLessThan(visibleAt('git-graph', 'commit-selected'))
    expect(visibleAt('git-graph', 'commit-selected')).toBeLessThan(visibleAt('git-graph', 'file-diff'))
    expect(visibleAt('git-graph', 'file-diff')).toBeLessThan(visibleAt('git-graph', 'merge-link'))
    const selected = document.querySelector('[data-story-part="commit-selected"]')
    const diff = document.querySelector('[data-story-part="file-diff"]')
    expect(selected.dataset.commit).toBe(diff.dataset.commit)
    expect(document.querySelector('[data-readonly]').textContent).toBe(simplified['git-graph'].readonly)
    expect(track('git-graph', 'trace-dot').keyframes.some(frame => frame.transform === 'translate(220px, 125px)')).toBe(true)
  })

  it('times a task before moving its recorded block into the day and reviewing categories', () => {
    const document = documentFor('tape')
    expect(visibleAt('chronobee', 'active-task')).toBeLessThan(visibleAt('chronobee', 'elapsed-time'))
    const block = track('chronobee', 'recorded-block')
    const landed = block.keyframes.find(frame => frame.transform === 'translate(225px, 250px)' && frame.opacity === 1)
    expect(landed.offset).toBeGreaterThan(visibleAt('chronobee', 'elapsed-time'))
    expect(landed.offset).toBeLessThan(visibleAt('chronobee', 'time-review'))
    expect(document.querySelector('[data-day-timeline] [data-story-part="recorded-block"]')).not.toBeNull()
    expect(document.querySelector('[data-story-part="recorded-block"]').textContent).toContain(simplified.tape.focus)
    expect(document.querySelector('[data-local-first]').textContent).toBe(simplified.tape.local)
    expect(track('chronobee', 'clock-hand').keyframes.some(frame => frame.transform === 'rotate(270deg)')).toBe(true)
  })

  it('fits the current task inside the clock, below its elapsed time and clear of the day timeline', () => {
    for (const copies of [simplified, traditional, english]) {
      const document = documentFor('tape', copies.tape)
      const clock = document.querySelector('.tc-clock')
      const label = document.querySelector('[data-story-part="active-task"] text')
      const centerY = Number(clock.getAttribute('cy'))
      const baseline = Number(label.getAttribute('y'))
      const farthestY = Math.max(Math.abs(baseline - 28 - centerY), Math.abs(baseline + 5 - centerY))
      const cornerRadius = Math.hypot(textWidth(label.textContent, 28) / 2, farthestY)
      expect(cornerRadius, label.textContent).toBeLessThanOrEqual(Number(clock.getAttribute('r')) - 2)
      const timeBaseline = Number(document.querySelector('[data-story-part="elapsed-time"] text').getAttribute('y'))
      expect(baseline - 28).toBeGreaterThanOrEqual(timeBaseline + 11)
      const review = document.querySelector('[data-story-part="time-review"] rect')
      const reviewTop = Number(review.getAttribute('y'))
      const reviewBottom = reviewTop + Number(review.getAttribute('height'))
      const localBaseline = Number(document.querySelector('[data-local-first]').getAttribute('y'))
      expect(localBaseline + 5).toBeLessThanOrEqual(reviewTop - 4)
      expect(reviewBottom + 20).toBeLessThanOrEqual(250)
    }
  })

  it('reviews the plan before applying it, keeps the protected project and moves candidates into recoverable trash', () => {
    const document = documentFor('plan-apply')
    expect(visibleAt('vole', 'cleanup-plan')).toBeLessThan(visibleAt('vole', 'plan-reviewed'))
    expect(visibleAt('vole', 'plan-reviewed')).toBeLessThan(visibleAt('vole', 'apply-reviewed-plan'))
    for (const part of ['candidate-cache', 'candidate-logs']) {
      const frames = track('vole', part).keyframes
      const startsMoving = frames.find(frame => frame.offset > .7 && frame.transform !== frames[0].transform)
      expect(startsMoving.offset).toBeGreaterThan(visibleAt('vole', 'apply-reviewed-plan'))
      const hold = frames.find(frame => frame.offset === .97)
      const arrived = frames.find(frame => frame.opacity === 1 && frame.transform === hold.transform)
      expect((hold.offset - arrived.offset) * toolsTimelines.vole.duration, `${part} stays visibly in trash`).toBeGreaterThanOrEqual(1000)
      const candidate = document.querySelector(`[data-story-part="${part}"]`)
      expect(candidate.dataset.destination).toBe('trash')
      expect(candidate.dataset.recoverable).toBe('true')
    }
    expect(document.querySelector('[data-kept-project]').hasAttribute('data-story-part')).toBe(false)
    expect(document.querySelector('[data-trash]').textContent).toContain(simplified['plan-apply'].recoverable)
    expect(document.querySelector('[data-story-part="cleanup-plan"]').textContent).toContain('plan.json')
  })

  it('contains the full keep-project label with padding and leaves room below the recoverable result', () => {
    for (const copies of [simplified, traditional, english]) {
      const document = documentFor('plan-apply', copies['plan-apply'])
      const kept = document.querySelector('[data-kept-project]')
      const frame = kept.querySelector('rect')
      const label = kept.querySelector('text')
      const right = Number(frame.getAttribute('x')) + Number(frame.getAttribute('width'))
      expect(Number(label.getAttribute('x')) + textWidth(label.textContent, 28) + 12).toBeLessThanOrEqual(right)
      expect(right + 10).toBeLessThanOrEqual(230)
      const result = document.querySelector('[data-trash] text')
      expect(Number(result.getAttribute('y')) + 4).toBeLessThanOrEqual(317)
      const font = copies === english ? inter : openSync(new URL(`../../styles/fonts/cjk/noto-sans-${copies === traditional ? 'tc' : 'sc'}-400.woff2`, import.meta.url).pathname)
      const glyphs = font.layout(result.textContent).glyphs
      const baseline = Number(result.getAttribute('y'))
      const inkTop = baseline - Math.max(...glyphs.map(glyph => glyph.bbox.maxY)) * 28 / font.unitsPerEm
      const inkBottom = baseline - Math.min(...glyphs.map(glyph => glyph.bbox.minY)) * 28 / font.unitsPerEm
      const outline = document.querySelector('[data-trash] .tool-panel').getAttribute('d')
      const trashBottom = Number(outline.match(/^M[\d.]+ ([\d.]+)/)[1]) + Number(outline.match(/v([\d.]+)/)[1])
      expect(trashBottom + 3, `${result.textContent}: label clears the trash border`).toBeLessThanOrEqual(inkTop)
      expect(inkBottom + 4, `${result.textContent}: label clears the scene edge`).toBeLessThanOrEqual(320)
      expect(247 + 36 + 2, 'unchanged paper icons fit inside the tray').toBeLessThanOrEqual(trashBottom)
    }
  })

  it('fails the same export test before implementation, passes it afterward, then reviews and verifies', () => {
    const document = documentFor('engineering-pipeline')
    for (const [before, after] of [['acceptance-spec', 'test-failed'], ['test-failed', 'implementation'], ['implementation', 'test-passed'], ['test-passed', 'review-verified']]) {
      expect(visibleAt('wukong-code', before), `${before} before ${after}`).toBeLessThan(visibleAt('wukong-code', after))
    }
    const failed = document.querySelector('[data-story-part="test-failed"]')
    const passed = document.querySelector('[data-story-part="test-passed"]')
    expect(failed.closest('[data-test-id]')).toBe(passed.closest('[data-test-id]'))
    expect(passed.closest('[data-test-id]').dataset.testId).toBe('export-file')
    expect(document.querySelector('[data-story-part="implementation"]').dataset.implements).toBe('export-file')
    expect(document.querySelector('[data-story-part="review-verified"]').textContent).toContain(simplified['engineering-pipeline'].reviewed)
    expect(document.body.textContent).not.toMatch(/自动上线|自动部署|Auto.?deploy/i)
  })
})
