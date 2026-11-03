import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { renderQnotoStory } from './qnoto.js'
import { qnotoTimeline } from './qnoto.timeline.js'
import { homeStories as simplified } from '../../i18n/zh-CN/home-stories.js'
import { homeStories as traditional } from '../../i18n/zh-TW/home-stories.js'
import { homeStories as english } from '../../i18n/en/home-stories.js'

const copy = {
  label: '工作中悬停刘海，记下灵感，停笔保存到本机 Markdown，再继续工作。',
  steps: ['一个念头，先留住', '悬停刘海，直接写', '停笔，已存入本机', '收回笔记，继续工作'],
  sample: '剧情示意', workspace: '工作稿', workspaceLine: '把想法做成可以试的小作品',
  noteTitle: '随手记', noteText: '先做一个小原型', saved: '停笔自动保存',
  file: 'idea.md', local: '本机 Markdown', idea: '有个想法',
}
const documentFor = (messages = copy) => new JSDOM(renderQnotoStory(messages)).window.document
const track = part => qnotoTimeline.tracks.find(item => item.part === part)
const firstVisible = (part, after = -1) => track(part).keyframes.find(frame => frame.opacity === 1 && frame.offset > after).offset
const opacityAt = (part, offset) => {
  const frames = track(part).keyframes
  const after = frames.find(frame => frame.offset > offset) || frames.at(-1)
  const before = [...frames].reverse().find(frame => frame.offset <= offset) || frames[0]
  if (before.offset === after.offset) return before.opacity
  return before.opacity + (after.opacity - before.opacity) * (offset - before.offset) / (after.offset - before.offset)
}
const opacityAtMs = (part, ms) => opacityAt(part, ms / qnotoTimeline.duration)

describe('Qnoto story', () => {
  it('keeps the scene, edge metadata and full-width captions inside a fixed landscape frame', () => {
    const document = documentFor()
    const svg = document.querySelector('.qnoto-stage > svg')
    expect(svg.getAttribute('width')).toBe('100%')
    expect(svg.getAttribute('height')).toBe('100%')
    expect(svg.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet')

    const css = readFileSync(new URL('./qnoto.css', import.meta.url), 'utf8')
    const styled = new JSDOM(`<style>${css}</style>${renderQnotoStory(copy)}`).window
    const styleOf = selector => styled.getComputedStyle(styled.document.querySelector(selector))
    expect(styleOf('.story-qnoto').minHeight).toBe('0px')
    expect(styleOf('.qnoto-stage').position).toBe('absolute')
    expect(styleOf('.qnoto-stage').height).toBe('auto')
    expect(styleOf('.qnoto-scene-meta').position).toBe('absolute')
    const captions = styleOf('.qnoto-caption')
    expect(captions.position).toBe('absolute')
    expect(captions.left).toBe('0px')
    expect(captions.bottom).toBe('0px')
    expect(captions.width).toBe('100%')
    expect(captions.maxWidth).toBe('none')
    expect(captions.minHeight).toBe('0px')
    expect(captions.marginTop).toBe('0px')
    expect(document.querySelector('.qnoto-paperwork,.qnoto-desk-line')).toBeNull()
  })

  it('contains every camera pose and the complete saved-file proof without cropping the action', () => {
    const document = documentFor()
    const [x, y, width, height] = document.querySelector('.qnoto-stage > svg').getAttribute('viewBox').split(/\s+/).map(Number)
    for (const frame of track('scene-camera').keyframes) {
      const [, dx, dy, scale] = frame.transform.match(/translate\(([-.\d]+)px, ([-.\d]+)px\) scale\(([-.\d]+)\)/).map(Number)
      // The complete monitor contains the notch, new-note control, both papers and pointer.
      expect(27 * scale + dx).toBeGreaterThanOrEqual(x)
      expect(19 * scale + dy).toBeGreaterThanOrEqual(y)
      expect(573 * scale + dx).toBeLessThanOrEqual(x + width)
      expect(297 * scale + dy).toBeLessThanOrEqual(y + height)
    }
    const proof = document.querySelector('.qnoto-proof-paper')
    expect(Number(proof.getAttribute('x')) + Number(proof.getAttribute('width'))).toBeLessThanOrEqual(x + width)
    expect(Number(proof.getAttribute('y')) + Number(proof.getAttribute('height'))).toBeLessThanOrEqual(y + height)
  })

  it('reserves separate text bands so metadata and captions cannot overlap the monitor or saved file', () => {
    const css = readFileSync(new URL('./qnoto.css', import.meta.url), 'utf8')
    const styled = new JSDOM(`<style>${css}</style>${renderQnotoStory(copy)}`).window
    const styleOf = selector => styled.getComputedStyle(styled.document.querySelector(selector))
    const scene = styleOf('.qnoto-stage')
    const top = Number.parseFloat(scene.top === 'auto' ? scene.inset : scene.top)
    const bottom = Number.parseFloat(scene.bottom === 'auto' ? scene.inset : scene.bottom)
    expect(top).toBeGreaterThanOrEqual(14)
    expect(bottom).toBeGreaterThanOrEqual(20)
    expect(styleOf('.qnoto-scene-meta').height).toBe('14px')
    expect(styleOf('.qnoto-caption').height).toBe('20px')

    const [, viewY, viewWidth, viewHeight] = styled.document.querySelector('.qnoto-stage > svg').getAttribute('viewBox').split(/\s+/).map(Number)
    for (const [frameWidth, frameHeight] of [[304, 197], [550, 360]]) {
      const stageHeight = frameHeight - top - bottom
      const scale = Math.min(frameWidth / viewWidth, stageHeight / viewHeight)
      const sceneTop = top + (stageHeight - viewHeight * scale) / 2
      const screenY = y => sceneTop + (y - viewY) * scale
      for (const frame of track('scene-camera').keyframes) {
        const [, , dy, zoom] = frame.transform.match(/translate\(([-.\d]+)px, ([-.\d]+)px\) scale\(([-.\d]+)\)/).map(Number)
        expect(screenY(19 * zoom + dy)).toBeGreaterThanOrEqual(14)
        expect(screenY(297 * zoom + dy)).toBeLessThanOrEqual(frameHeight - 20)
      }
      expect(screenY(363)).toBeLessThanOrEqual(frameHeight - 20)
    }
  })

  it('uses the taller mobile frame for readable note text and a complete caption line', () => {
    const css = readFileSync(new URL('./qnoto.css', import.meta.url), 'utf8')
    const variables = readFileSync(new URL('../../styles/_variables.css', import.meta.url), 'utf8')
    const minimumPixels = value => {
      const token = value.match(/^var\((--[\w-]+)\)$/)?.[1]
      if (token) return minimumPixels(variables.match(new RegExp(`${token}:\\s*([^;]+);`))[1].trim())
      // Use the fluid type token's minimum to guarantee readability at every viewport.
      if (value.startsWith('clamp(')) return minimumPixels(value.match(/^clamp\(([^,]+),/)[1].trim())
      return Number.parseFloat(value) * (value.endsWith('rem') ? 16 : 1)
    }
    const styled = new JSDOM(`<style>${css}</style>${renderQnotoStory(copy)}`).window
    const styleOf = selector => styled.getComputedStyle(styled.document.querySelector(selector))
    const caption = styleOf('.qnoto-caption')
    const captionFont = minimumPixels(caption.fontSize)
    expect(captionFont).toBeGreaterThanOrEqual(13)
    expect(Number.parseFloat(caption.height)).toBeGreaterThanOrEqual(Math.ceil(captionFont * Number.parseFloat(caption.lineHeight)))
    const scene = styleOf('.qnoto-stage')
    const [, , viewWidth, viewHeight] = styled.document.querySelector('.qnoto-stage > svg').getAttribute('viewBox').split(/\s+/).map(Number)
    const scale = Math.min(304 / viewWidth, (197 - Number.parseFloat(scene.top) - Number.parseFloat(scene.bottom)) / viewHeight)
    const noteFont = minimumPixels(styleOf('.qnoto-note-writing').fontSize)
    expect(noteFont * 1.14 * scale).toBeGreaterThanOrEqual(13.5)
  })

  it('is a single localized illustration with a work context and no nested interaction', () => {
    const document = documentFor()
    const root = document.querySelector('#story-qnoto')
    expect(root.matches('.spotlight-story.story-qnoto[data-spotlight-story="qnoto"][role="img"]')).toBe(true)
    expect(root.getAttribute('aria-label')).toBe(copy.label)
    expect(root.querySelector('a,button,input,textarea,select,[tabindex]')).toBeNull()
    expect(root.querySelector('[data-motion]')).toBeNull()
    for (const node of root.querySelectorAll(':scope > *')) expect(node.getAttribute('aria-hidden')).toBe('true')
    expect(root.querySelector('.qnoto-workspace').textContent).toContain(copy.workspaceLine)
    expect(root.querySelector('.qnoto-note').textContent).toContain(copy.noteText)
    expect(root.querySelector('.qnoto-file-proof').textContent).toContain(copy.file)
    expect(root.querySelector('.qnoto-file-proof').closest('.qnoto-note')).toBeNull()
    expect([...root.querySelectorAll('.qnoto-caption span')].map(node => node.textContent)).toEqual(copy.steps)
  })

  it('escapes the label and all supplied scene and caption strings', () => {
    const unsafe = '\"><img src=x onerror=alert(1)>&'
    const messages = Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, Array.isArray(value) ? value.map(() => unsafe) : unsafe]))
    const document = documentFor(messages)
    expect(document.querySelector('img,script,[onerror]')).toBeNull()
    expect(document.querySelector('[role="img"]').getAttribute('aria-label')).toBe(unsafe)
    expect(document.querySelector('.qnoto-note-typed').textContent).toBe(unsafe)
    expect(document.querySelector('.qnoto-file-proof').textContent).toContain(unsafe)
  })

  it('reserves enough paper space for the actual idea copy in all three languages', () => {
    for (const stories of [simplified, traditional, english]) {
      const messages = stories['notch-hover']
      const document = documentFor(messages)
      const text = document.querySelector('.qnoto-idea-text')
      const frame = text.parentElement
      // The 24-unit type uses full em CJK glyphs; this Latin phrase fits within .7em per glyph.
      const widthBudget = Array.from(messages.idea).reduce((sum, letter) => sum + (/\p{Script=Han}/u.test(letter) ? 24 : 16.8), 0)
      expect(Number(frame.getAttribute('width')), messages.idea).toBeGreaterThanOrEqual(widthBudget)
      expect(Number(frame.getAttribute('height')), messages.idea).toBeGreaterThanOrEqual(54)
      expect(text.textContent).toBe(messages.idea)
    }
  })

  it('places one zero-width caret after each input segment and only shows the current segment caret', () => {
    const document = documentFor(english['notch-hover'])
    const chunks = [...document.querySelectorAll('.qnoto-note-typed > span')]
    expect(chunks).toHaveLength(6)
    expect(document.querySelectorAll('.qnoto-note-caret')).toHaveLength(6)
    expect(chunks.map(node => node.textContent).join('')).toBe(english['notch-hover'].noteText)
    chunks.forEach((chunk, index) => {
      expect(chunk.lastElementChild?.matches(`.qnoto-note-caret[data-story-part="note-caret-${index}"]`)).toBe(true)
      expect(firstVisible(`note-caret-${index}`)).toBeGreaterThanOrEqual(firstVisible(`note-type-${index}`))
      const currentTime = firstVisible(`note-type-${index}`) + .012
      const visibleCarets = chunks.map((_, caret) => opacityAt(`note-caret-${caret}`, currentTime))
      expect(visibleCarets[index]).toBe(1)
      expect(visibleCarets.filter(value => value > 0)).toHaveLength(1)
    })
    for (let index = 0; index < 6; index++) {
      expect(opacityAtMs(`note-caret-${index}`, 3600)).toBe(0)
      expect(opacityAtMs(`note-caret-${index}`, 6350)).toBe(0)
    }
    const css = readFileSync(new URL('./qnoto.css', import.meta.url), 'utf8')
    expect(css).toMatch(/\.qnoto-note-caret\s*\{[^}]*width:\s*0[;\s]/s)
    // An atomic inline-block caret would insert a line-break opportunity inside English words.
    expect(css).toMatch(/\.qnoto-note-caret\s*\{[^}]*display:\s*inline;/s)
  })

  it('keeps the previous note intact until a visible new-note action changes the whole paper', () => {
    const document = documentFor()
    const oldPage = document.querySelector('[data-story-part="old-page"]')
    const newPage = document.querySelector('[data-story-part="new-page"]')
    expect(oldPage).not.toBeNull()
    expect(newPage).not.toBeNull()
    expect(document.querySelector('[data-story-part="new-note-action"] path')).not.toBeNull()
    expect(oldPage.querySelector('.qnoto-note-retained').textContent).toBe(copy.noteText)
    expect(newPage.querySelector('.qnoto-note-typed').textContent).toBe(copy.noteText)
    expect(opacityAtMs('note-panel', 2900)).toBe(1)
    expect(opacityAtMs('old-page', 2900)).toBe(1)
    expect(opacityAtMs('new-page', 2900)).toBe(0)
    expect(firstVisible('new-note-focus') * 12000).toBeGreaterThan(2900)
    const pressed = track('new-note-action').keyframes.find(frame => frame.transform === 'scale(.86)')
    expect(opacityAt('old-page', pressed.offset)).toBe(1)
    expect(opacityAt('new-page', pressed.offset)).toBe(0)
    expect(opacityAtMs('old-page', 3600)).toBe(0)
    expect(opacityAtMs('new-page', 3600)).toBe(1)
    for (let index = 0; index < 6; index++) expect(opacityAtMs(`note-type-${index}`, 3600)).toBe(0)
    expect(firstVisible('note-type-0') * 12000).toBeGreaterThan(3600)
    const oldMotion = track('old-page').keyframes.find(frame => frame.opacity === 0 && frame.offset > .2)
    expect(oldMotion.transform).not.toBe('translate(0px, 0px)')
    // The pointer deliberately rests on the notch before the note starts opening.
    const arrived = track('pointer').keyframes.find(frame => frame.transform === 'translate(298px, 42px) scale(1)')
    const opening = track('note-panel').keyframes.find(frame => frame.opacity > 0)
    expect((opening.offset - arrived.offset) * 12000).toBeGreaterThanOrEqual(200)
  })

  it('never erases a written segment while the note is visible and resets papers only behind a closed panel', () => {
    expect(track('new-page')).toBeTruthy()
    for (let index = 0; index < 6; index++) {
      const frames = track(`note-type-${index}`).keyframes
      for (let frame = 1; frame < frames.length; frame++) {
        if (frames[frame].opacity >= frames[frame - 1].opacity) continue
        expect(opacityAt('note-panel', frames[frame - 1].offset)).toBe(0)
        expect(opacityAt('note-panel', frames[frame].offset)).toBe(0)
      }
    }
    const resets = track('old-page').keyframes.filter(frame => frame.opacity === 1 && frame.offset > .5)
    expect(resets.length).toBeGreaterThan(0)
    for (const frame of resets) expect(opacityAt('note-panel', frame.offset)).toBe(0)
  })

  it('stops typing, transfers the note, confirms saving, then retracts before work resumes', () => {
    expect(track('save-transfer')).toBeTruthy()
    const typed = firstVisible('note-type-5')
    const transferred = firstVisible('save-transfer')
    const confirmed = firstVisible('file-check', typed)
    expect((transferred - typed) * 12000).toBeGreaterThanOrEqual(500)
    expect(confirmed).toBeGreaterThan(transferred)
    const closing = track('note-panel').keyframes.find(frame => frame.offset > confirmed && frame.transform !== 'translateY(0px) scale(1)')
    expect((closing.offset - confirmed) * 12000).toBeGreaterThanOrEqual(600)
    const closed = track('note-panel').keyframes.find(frame => frame.offset > confirmed && frame.opacity === 0).offset
    const resumed = firstVisible('work-resumed', confirmed)
    expect(resumed).toBeGreaterThan(closed)
    expect((1 - resumed) * 12000).toBeGreaterThanOrEqual(2000)
  })

  it('starts the saved paper at the camera-transformed note edge and lands at the file icon', () => {
    const transfer = track('save-transfer')
    const source = transfer.keyframes.find(frame => frame.offset > 0)
    const camera = [...track('scene-camera').keyframes].reverse().find(frame => frame.offset <= source.offset)
    const [, cameraX, cameraY, zoom] = camera.transform.match(/translate\(([-.\d]+)px, ([-.\d]+)px\) scale\(([-.\d]+)\)/).map(Number)
    const [, sourceX, sourceY] = source.transform.match(/translate\(([-.\d]+)px, ([-.\d]+)px\)/).map(Number)
    // The note's existing lower accent is centered at (432, 232) in its camera group.
    expect(Math.abs(sourceX - (432 * zoom + cameraX))).toBeLessThan(1)
    expect(Math.abs(sourceY - (232 * zoom + cameraY))).toBeLessThan(1)
    const landing = transfer.keyframes.find(frame => frame.offset > firstVisible('save-transfer') && frame.opacity === 0)
    expect(landing.transform).toContain('translate(250px, 334px)')
  })

  it('carries the complete saved-file evidence across the loop until the next new note', () => {
    for (const part of ['save-proof', 'file-check']) {
      for (const ms of [0, 500, 2900, 11500, 12000]) expect(opacityAtMs(part, ms), `${part} at ${ms}`).toBe(1)
      expect(opacityAtMs(part, 3650)).toBe(0)
    }
    const document = documentFor()
    expect(document.querySelector('.qnoto-monitor').hasAttribute('data-story-part')).toBe(false)
    expect(opacityAtMs('workspace', 11500)).toBe(1)
    expect(opacityAtMs('workspace', 0)).toBe(1)
  })

  it('uses one closed twelve-second timeline and resolves every animated part', () => {
    const document = documentFor()
    expect(qnotoTimeline.duration).toBe(12000)
    // A nonlinear effect-level easing would shift this track's act boundaries against the shared captions.
    expect(qnotoTimeline.tracks.every(item => !item.easing || item.easing === 'linear')).toBe(true)
    expect(qnotoTimeline.tracks).toHaveLength(33)
    expect(new Set(qnotoTimeline.tracks.map(item => item.part)).size).toBe(qnotoTimeline.tracks.length)
    for (const item of qnotoTimeline.tracks) {
      expect(document.querySelectorAll(`[data-story-part="${item.part}"]`).length, item.part).toBeGreaterThan(0)
      expect(item.keyframes[0].offset, item.part).toBe(0)
      expect(item.keyframes.at(-1).offset, item.part).toBe(1)
      let previous = -1
      for (const frame of item.keyframes) {
        expect(frame.offset, item.part).toBeGreaterThanOrEqual(previous)
        expect(frame.offset, item.part).toBeGreaterThanOrEqual(0)
        expect(frame.offset, item.part).toBeLessThanOrEqual(1)
        expect(Object.keys(frame).every(key => ['offset', 'opacity', 'transform'].includes(key)), item.part).toBe(true)
        previous = frame.offset
      }
      const { offset: firstOffset, ...first } = item.keyframes[0]
      const { offset: lastOffset, ...last } = item.keyframes.at(-1)
      expect(first, item.part).toEqual(last)
    }
  })

  it('makes the idea and notch recognizable early, then saves after typing and before returning to work', () => {
    expect(firstVisible('inspiration') * qnotoTimeline.duration).toBeLessThanOrEqual(2500)
    expect(firstVisible('note-panel') * qnotoTimeline.duration).toBeLessThanOrEqual(3000)
    const lastTyped = firstVisible('note-type-5')
    const saved = firstVisible('save-proof', lastTyped)
    const resumed = firstVisible('work-resumed', saved)
    expect(saved).toBeGreaterThan(lastTyped)
    expect(resumed).toBeGreaterThan(saved)
    expect(resumed).toBeLessThanOrEqual(10 / 12)
    const proof = track('save-proof').keyframes
    expect(proof.some(frame => frame.offset >= 0.96 && frame.opacity === 1)).toBe(true)
    expect(documentFor().querySelector('.qnoto-note-retained').textContent).toBe(copy.noteText)
    expect(track('old-page').keyframes.some(frame => frame.offset > firstVisible('note-panel') && frame.opacity === 1)).toBe(true)
  })

  it('keeps captions separate and a complete static note and local-file result without extra clocks or resources', () => {
    const css = readFileSync(new URL('./qnoto.css', import.meta.url), 'utf8')
    const js = readFileSync(new URL('./qnoto.js', import.meta.url), 'utf8')
    const document = documentFor()
    const captions = document.querySelectorAll('.qnoto-caption > span')
    expect(captions).toHaveLength(4)
    expect(css).toMatch(/\.story-qnoto \.qnoto-caption > span\s*\{[^}]*opacity:\s*0/s)
    expect(css).toMatch(/\.story-qnoto \.qnoto-caption > span:last-child\s*\{[^}]*opacity:\s*1/s)
    expect(css).toMatch(/\.story-qnoto \.qnoto-note-typed\s*\{[^}]*opacity:\s*1/s)
    expect(css).not.toMatch(/@keyframes|animation\s*:|(?:box|text)-shadow|gradient\(/)
    expect(js).not.toMatch(/setInterval|requestAnimationFrame|https?:\/\/|<iframe|<image/)
    expect(document.querySelector('[src],[href]')).toBeNull()
  })
})
