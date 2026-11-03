import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { JSDOM } from 'jsdom'
import { renderBlockhoopsStory } from './blockhoops.js'
import { blockhoopsTimeline } from './blockhoops.timeline.js'

const copy = {
  label: '调整传球偏好，AI球队通过两次传导创造出手机会。',
  sample: '剧情示意', steps: ['持球受阻', '调整传球偏好', '接应 · 连续传导', '创造出手机会'],
  passing: '传球偏好', before: '持球', after: '传导', play: '4v4 街区球场',
  leftTeam: 'SPARKS', rightTeam: 'TIDES', score: '03 : 02', ai: 'AI 自动运行',
}
const parse = (messages = copy) => new JSDOM(renderBlockhoopsStory(messages)).window.document
const track = part => blockhoopsTimeline.tracks.find(value => value.part === part)
const translation = transform => {
  const [, x, y] = transform.match(/translate\(([-\d.]+)(?:px)?[,\s]+([-\d.]+)(?:px)?\)/)
  return [Number(x), Number(y)]
}
const pointAt = (part, offset) => translation(track(part).keyframes.find(frame => frame.offset === offset).transform)
const movementStartsAt = part => {
  const frames = track(part).keyframes
  const first = frames.findIndex(frame => frame.transform !== 'translate(0px, 0px)')
  return frames[first - 1].offset
}

describe('Block Hoops story', () => {
  it('shows an accessible 4v4 miniature with a passing control and no nested interaction', () => {
    const document = parse()
    const story = document.querySelector('#story-blockhoops.spotlight-story.story-blockhoops')
    expect(story).not.toBeNull()
    expect(story.dataset.spotlightStory).toBe('blockhoops')
    expect(story.getAttribute('role')).toBe('img')
    expect(story.getAttribute('aria-label')).toBe(copy.label)
    expect(story.querySelectorAll('[data-story-player]')).toHaveLength(8)
    expect(story.querySelectorAll('[data-story-team="sparks"]')).toHaveLength(4)
    expect(story.querySelectorAll('[data-story-team="tides"]')).toHaveLength(4)
    expect(story.querySelector('[data-story-part="passing-knob"]')).not.toBeNull()
    expect(story.querySelector('[data-story-part="pointer"]')).not.toBeNull()
    expect(story.querySelector('a, button, input, [tabindex], [data-motion]')).toBeNull()
    expect([...story.children].every(child => child.getAttribute('aria-hidden') === 'true')).toBe(true)
    expect(story.textContent).toContain(copy.ai)
    expect(story.textContent).toContain(copy.score)
  })

  it('escapes every copy field and leaves four localized captions outside SVG', () => {
    const unsafe = '<img src=x onerror="x">'
    const messages = Object.fromEntries(Object.keys(copy).map(key => [key, key === 'steps' ? Array(4).fill(unsafe) : unsafe]))
    const document = parse(messages)
    expect(document.querySelector('img')).toBeNull()
    expect(document.querySelector('[role="img"]').getAttribute('aria-label')).toBe(unsafe)
    const captions = [...document.querySelectorAll('[data-story-caption]')]
    expect(captions).toHaveLength(4)
    expect(captions.every(caption => !caption.closest('svg') && caption.textContent === unsafe)).toBe(true)
  })

  it('fits the complete court beside its information in the shared landscape frame', () => {
    const story = parse().querySelector('.story-blockhoops')
    const sidebar = story.querySelector('.bh-sidebar')
    expect(sidebar).not.toBeNull()
    expect(sidebar.querySelector('.bh-header')).not.toBeNull()
    expect(sidebar.querySelector('.bh-controls')).not.toBeNull()
    expect(story.querySelector('.bh-captions')).not.toBeNull()
    expect(story.querySelector('.bh-stage').parentElement).toBe(story)
    const court = story.querySelector('.bh-stage > svg')
    expect(court.getAttribute('viewBox')).toBe('0 0 600 360')
    expect(court.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet')
    expect(court.getAttribute('width')).toBe('600')
    expect(court.getAttribute('height')).toBe('360')
    const css = readFileSync(new URL('./blockhoops.css', import.meta.url), 'utf8')
    expect(css).toMatch(/\.story-blockhoops\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*2fr\)\s+minmax\(0,\s*1fr\)/s)
    expect(css).toMatch(/\.story-blockhoops \.bh-stage > svg\s*\{[^}]*height:\s*100%/s)
    expect(css).toMatch(/\.bh-captions\s*\{[^}]*min-height:\s*0/s)
    expect(css).not.toMatch(/overflow:\s*(?:clip|hidden)|aspect-ratio:\s*5\s*\/\s*3/)
    expect(blockhoopsTimeline.tracks).toHaveLength(28)
  })

  it('uses the extra 3:2 height for a full-width readable caption instead of squeezing it into the control column', () => {
    const css = ['./blockhoops.css', '../../styles/ds/spotlight-stories.css']
      .map(path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^@import[^;]+;/gm, ''))
      .join('\n')
    const { window } = new JSDOM(`<style>${css}</style>${renderBlockhoopsStory(copy)}`)
    const story = window.document.querySelector('.story-blockhoops')
    const captions = story.querySelector('.bh-captions')
    expect(captions.parentElement.classList.contains('story-blockhoops')).toBe(true)
    expect(captions.getAttribute('aria-hidden')).toBe('true')
    expect(window.getComputedStyle(captions).gridColumn).toBe('1 / -1')
    expect(window.getComputedStyle(story).gridTemplateRows).toBe('minmax(0, 1fr) auto')
    // jsdom does not resolve cqi font sizes; the browser verifies the rendered size.
    expect(css).toMatch(/\.story-blockhoops \.bh-caption\s*\{[^}]*font-size:\s*clamp\(13px,/s)
    expect(css).toMatch(/\.bh-control-scale\s*\{[^}]*font-size:\s*clamp\(9px,/s)
    expect(captions.querySelectorAll('[data-story-caption]')).toHaveLength(4)
  })

  it('contains only the passing panel’s empty transformed wrappers without clipping the court or captions', () => {
    const story = parse().querySelector('.story-blockhoops')
    const controls = story.querySelector('.bh-controls')
    expect(controls.querySelector('[data-story-part="passing-knob"] i')).not.toBeNull()
    expect(controls.querySelector('[data-story-part="pointer"] svg')).not.toBeNull()
    expect(controls.querySelector('.bh-stage, .bh-captions')).toBeNull()
    const css = readFileSync(new URL('./blockhoops.css', import.meta.url), 'utf8')
    expect(css).toMatch(/\.bh-controls\s*\{[^}]*contain:\s*paint/s)
    const painted = [...css.matchAll(/([^{}]+)\{[^{}]*contain:\s*paint[^{}]*\}/g)].map(match => match[1].trim())
    expect(painted).toEqual(['.bh-controls'])
    expect(css).toMatch(/\.bh-slider-knob\s*\{[^}]*inset:\s*0/s)
    expect(css).toMatch(/\.bh-pointer\s*\{[^}]*inset:\s*0/s)
  })

  it('keeps the passing heading whole and lets the AI status move to another line when space is tight', () => {
    const css = readFileSync(new URL('./blockhoops.css', import.meta.url), 'utf8')
    const { window } = new JSDOM(`<style>${css}</style>${renderBlockhoopsStory(copy)}`)
    const heading = window.document.querySelector('.bh-control-heading')
    expect(window.getComputedStyle(heading).flexWrap).toBe('wrap')
    expect(window.getComputedStyle(heading.querySelector('strong')).whiteSpace).toBe('nowrap')
    expect(window.getComputedStyle(heading.querySelector('.bh-ai')).whiteSpace).toBe('nowrap')
  })

  it('keeps one basketball through two passes and changes passing before the first teammate moves', () => {
    const document = parse()
    const passes = [...document.querySelectorAll('[data-story-action="pass"]')]
    expect(passes.map(node => [node.dataset.passFrom, node.dataset.passTo])).toEqual([
      ['sparks-1', 'sparks-2'], ['sparks-2', 'sparks-3'],
    ])
    expect(document.querySelectorAll('.bh-ball')).toHaveLength(1)
    expect(document.querySelector('.bh-ball').dataset.storyPart).toBe('ball')
    expect(track('passing-knob').keyframes.find(frame => frame.offset === .34).transform).toContain('78%')
    const receiver = track('player-sparks-2').keyframes
    expect(receiver.filter(frame => frame.offset <= .35).every(frame => frame.transform === 'translate(0px, 0px)')).toBe(true)
    expect(movementStartsAt('player-sparks-2')).toBeGreaterThan(.34)
    expect(track('player-sparks-3').keyframes.filter(frame => frame.offset <= .51).every(frame => frame.transform === 'translate(0px, 0px)')).toBe(true)
    expect(movementStartsAt('player-sparks-3')).toBeGreaterThan(.51)
    expect(pointAt('ball', .445)).toEqual([250, 230])
    expect(pointAt('ball', .51)).toEqual([331, 180])
    expect(pointAt('ball', .60)).toEqual([331, 180])
    expect(pointAt('ball', .68)).toEqual([438, 218])
    expect(pointAt('ball', .71)).toEqual([438, 218])
    expect(document.querySelector('[data-story-part="score"]')).toBeNull()
  })

  it('lands the ball at each actual receiving hand, with a readable catch before each next action', () => {
    const document = parse()
    for (const [playerId, arrival, leaves] of [['sparks-1', .015, .445], ['sparks-2', .51, .60], ['sparks-3', .68, .71]]) {
      const player = document.querySelector(`[data-story-player="${playerId}"]`)
      const hand = player.querySelector(`[data-story-hand="${playerId}"]`)
      expect(hand, playerId).not.toBeNull()
      const [x, y] = translation(player.getAttribute('transform'))
      const movement = [...track(`player-${playerId}`).keyframes].reverse().find(frame => frame.offset <= arrival)
      const [dx, dy] = translation(movement.transform)
      const contact = [x + dx + Number(hand.getAttribute('cx')), y + dy + Number(hand.getAttribute('cy'))]
      expect(pointAt('ball', arrival), playerId).toEqual(contact)
      expect(pointAt('ball', leaves), `${playerId} holds the catch`).toEqual(contact)
      expect((leaves - arrival) * blockhoopsTimeline.duration).toBeGreaterThanOrEqual(350)
    }
    const ball = track('ball').keyframes
    expect(ball.filter(frame => frame.offset >= .015 && frame.offset <= .98).every(frame => frame.opacity === 1)).toBe(true)
    const cues = ['owner-1', 'owner-2', 'open-shot'].map(part => track(part).keyframes.filter(frame => frame.opacity === 1))
    expect(cues.every(frames => frames.length >= 2)).toBe(true)
    expect(cues[1][0].offset).toBeGreaterThan(cues[0][0].offset)
    expect(cues[2][0].offset).toBeGreaterThan(cues[1][0].offset)
  })

  it('holds the complete result for two seconds and gives every caption an exclusive time window', () => {
    expect(blockhoopsTimeline.duration).toBe(12000)
    const shot = track('ball').keyframes
    const settled = shot.find(frame => frame.offset === .81)
    const held = shot.find(frame => frame.offset === .98)
    expect(held.transform).toBe(settled.transform)
    expect(held.opacity).toBe(1)
    expect((held.offset - settled.offset) * blockhoopsTimeline.duration).toBeGreaterThanOrEqual(2000)
    for (const part of ['camera', 'open-shot', 'caption-4']) {
      const frames = track(part).keyframes
      const value = [...frames].reverse().find(frame => frame.offset <= .98)
      expect(value.opacity, part).toBe(1)
    }
    for (let step = 0; step <= 1000; step++) {
      const time = step / 1000
      const active = [1, 2, 3, 4].filter(index => {
        const frames = track(`caption-${index}`).keyframes
        const frame = [...frames].reverse().find(value => value.offset <= time)
        const next = frames.find(value => value.offset > time)
        const alpha = next ? frame.opacity + (next.opacity - frame.opacity) * ((time - frame.offset) / (next.offset - frame.offset)) : frame.opacity
        return alpha > 0
      })
      expect(active.length).toBeLessThanOrEqual(1)
    }
  })

  it('keeps the neighborhood, court and hoops visible across the cycle while motion resets', () => {
    const document = parse()
    for (const environment of document.querySelectorAll('.bh-neighborhood, .bh-court-fill, .bh-hoop')) {
      const ancestor = environment.closest('[data-story-part]')
      expect(ancestor.dataset.storyPart).toBe('camera')
      expect(track(ancestor.dataset.storyPart).keyframes.every(frame => frame.opacity === 1)).toBe(true)
    }
    expect(track('camera').keyframes[0].transform).toBe(track('camera').keyframes.at(-1).transform)
    expect(track('ball').keyframes.at(-1).opacity).toBe(0)
    expect(track('ball').keyframes[0].transform).toBe(track('ball').keyframes.at(-1).transform)
    expect(blockhoopsTimeline.tracks.every(value => !value.easing || value.easing === 'linear')).toBe(true)
  })

  it('targets real parts, animates only transform/opacity, and resets invisibly', () => {
    const document = parse()
    expect(blockhoopsTimeline.tracks.length).toBeGreaterThan(15)
    for (const { part, keyframes } of blockhoopsTimeline.tracks) {
      expect(document.querySelector(`[data-story-part="${part}"]`), part).not.toBeNull()
      expect(keyframes[0].offset).toBe(0)
      expect(keyframes.at(-1).offset).toBe(1)
      expect(keyframes.map(frame => frame.offset)).toEqual(keyframes.map(frame => frame.offset).sort((a, b) => a - b))
      keyframes.forEach(frame => expect(Object.keys(frame).every(key => ['offset', 'transform', 'opacity'].includes(key))).toBe(true))
      const first = keyframes[0]
      const last = keyframes.at(-1)
      expect((first.opacity === 0 && last.opacity === 0) || JSON.stringify(first) === JSON.stringify({ ...last, offset: 0 }), part).toBe(true)
    }
  })

  it('keeps a complete static composition with a single final caption and no local animation runtime', () => {
    const css = readFileSync(new URL('./blockhoops.css', import.meta.url), 'utf8')
    const renderer = readFileSync(new URL('./blockhoops.js', import.meta.url), 'utf8')
    expect(css).toMatch(/\.bh-caption\s*\{[^}]*opacity:\s*0/s)
    expect(css).toMatch(/\.bh-caption-result\s*\{[^}]*opacity:\s*1/s)
    expect(css).not.toMatch(/@keyframes|animation:|gradient\(|box-shadow|drop-shadow/)
    expect(renderer).not.toMatch(/setInterval|requestAnimationFrame|(?:src|href)=["']https?:\/\//)
    expect(css).toContain('var(--accent)')
  })

  it('uses defined design tokens so scoreboard and captions keep their intended text size', () => {
    const css = readFileSync(new URL('./blockhoops.css', import.meta.url), 'utf8')
    const definitions = readFileSync(new URL('../../styles/_variables.css', import.meta.url), 'utf8') +
      readFileSync(new URL('./blockhoops.js', import.meta.url), 'utf8')
    for (const [, token] of css.matchAll(/var\((--[\w-]+)\)/g)) {
      expect(definitions.includes(`${token}:`), token).toBe(true)
    }
  })
})
