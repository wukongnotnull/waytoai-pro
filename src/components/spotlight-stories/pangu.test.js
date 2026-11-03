import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { renderPanguStory } from './pangu.js'
import { panguTimeline } from './pangu.timeline.js'

const copy = {
  label: '从长期主义材料提炼有边界的框架，再调整路线并保留目标。',
  steps: ['阅读材料，提取判断', '形成模型，保留边界', '新问题：原路受阻', '调用模型，改路不改目标'],
  sample: '剧情示意', materialTitle: '长期主义',
  materialWords: ['时间与复利', '坚持目标', '路径可以调整'],
  rule: '坚持 ≠ 不改地图', boundary: '启发式 · 有边界', skill: 'SKILL.md',
  question: '这条路走不通了？', goal: '同一个目标', blocked: '原路受阻',
  reroute: '调整路径', framework: '可激活的思维框架',
}
const documentFor = (messages = copy) => new JSDOM(renderPanguStory(messages)).window.document
const track = part => panguTimeline.tracks.find(item => item.part === part)
const firstVisible = part => track(part).keyframes.find(frame => Number(frame.opacity) > 0)?.offset
const firstFullyVisible = part => track(part).keyframes.find(frame => Number(frame.opacity) === 1)?.offset
const opacityAt = (part, offset) => {
  const frames = track(part).keyframes
  return frames.filter(frame => frame.offset <= offset && frame.opacity !== undefined).at(-1)?.opacity
}

describe('Pangu story', () => {
  it('keeps the thinking rule, its boundary, and the Skill attribution readable in one card', () => {
    const document = documentFor()
    const model = document.querySelector('[data-story-part="model"]')
    expect(model, 'a model card must be more than an abstract distillation line').not.toBeNull()
    expect(model.textContent).toContain(copy.rule)
    expect(model.textContent).toContain(copy.boundary)
    expect(model.textContent).toContain(copy.skill)
    expect(model.textContent).toContain(copy.framework)
    copy.materialWords.forEach(word => expect(document.querySelector('[data-story-part="material"]').textContent).toContain(word))
  })

  it('shows a specific blocked route and a new route toward the same permanent goal', () => {
    const document = documentFor()
    expect(document.querySelector('[data-story-part="question"]').textContent).toContain(copy.question)
    expect(document.querySelector('[data-story-part="blocked"]').textContent).toContain(copy.blocked)
    expect(document.querySelectorAll('[data-pangu-goal]')).toHaveLength(1)
    expect(document.querySelector('[data-pangu-goal]').textContent).toContain(copy.goal)
    expect(document.querySelector('[data-pangu-origin]')).not.toBeNull()
    expect(document.querySelector('[data-story-part="route-old"]')).not.toBeNull()
    expect(document.querySelectorAll('[data-pangu-reroute]')).toHaveLength(3)
    expect(document.querySelector('[data-story-part="reached"]').textContent).toContain(copy.reroute)
    expect(panguTimeline.tracks.some(item => item.part === 'goal')).toBe(false)
  })

  it('extracts the model before the problem and invokes it after the obstruction, before rerouting', () => {
    expect(firstVisible('reading')).toBeLessThanOrEqual(2 / 12)
    expect(firstVisible('model')).toBeLessThan(firstVisible('question'))
    expect(firstVisible('question')).toBeLessThan(firstVisible('blocked'))
    expect(firstVisible('blocked')).toBeLessThan(firstVisible('invoke'))
    expect(firstVisible('invoke')).toBeLessThan(firstVisible('route-new-1'))
    expect(firstVisible('route-new-1')).toBeLessThan(firstVisible('route-new-2'))
    expect(firstVisible('route-new-2')).toBeLessThan(firstVisible('route-new-3'))
    for (const part of ['model', 'map', 'blocked', 'route-new-1', 'route-new-2', 'route-new-3', 'reached', 'caption-4']) {
      expect(opacityAt(part, 0.75), `${part}: result begins by 9 seconds`).toBe(1)
      expect(opacityAt(part, 0.925), `${part}: result remains until 11.1 seconds`).toBe(1)
    }
  })

  it('reads and extracts the first and third source passages before revealing the rule and boundary', () => {
    const document = documentFor()
    for (const [number, sourceIndex] of [[1, 0], [2, 2]]) {
      const excerpt = document.querySelector(`[data-story-part="extract-${number}"]`)
      expect(excerpt.textContent).toBe(copy.materialWords[sourceIndex])
      expect(excerpt.dataset.panguSourceIndex).toBe(String(sourceIndex))
      expect(excerpt.closest('[data-story-part="model"]')).not.toBeNull()
      const readingPart = sourceIndex === 0 ? 'reading' : 'reading-route'
      expect(document.querySelector(`[data-story-part="${readingPart}"]`).closest('[data-pangu-source-index]').dataset.panguSourceIndex).toBe(String(sourceIndex))
      expect(firstVisible(readingPart)).toBeLessThan(firstVisible(`extract-${number}`))
      expect(firstFullyVisible(`extract-${number}`)).toBeLessThan(firstVisible('rule'))
      expect(firstFullyVisible(`extract-${number}`)).toBeLessThan(firstVisible('boundary'))
    }
    expect(document.querySelector('[data-story-part="rule"]').textContent).toBe(copy.rule)
    expect(document.querySelector('[data-story-part="boundary"]').textContent).toContain(copy.boundary)
  })

  it('calls the same Skill only after the traveler stops and keeps a judgment beat before a new route', () => {
    const document = documentFor()
    const invocation = document.querySelector('[data-story-part="invoke"]')
    expect(invocation.textContent).toContain(copy.skill)
    const stop = track('traveler').keyframes.find(frame => frame.transform === 'translate(118px, -12px)')
    expect(stop.offset).toBeLessThan(firstVisible('invoke'))
    expect(firstFullyVisible('blocked')).toBeLessThan(firstVisible('invoke'))
    expect(firstFullyVisible('rule-focus')).toBeLessThan(firstVisible('route-new-1'))
    expect(firstVisible('route-new-1') - firstFullyVisible('invoke')).toBeGreaterThanOrEqual(0.03)
    expect(opacityAt('route-old', 0.65)).toBeLessThan(opacityAt('route-old', 0.5))
  })

  it('reroutes directly from the obstruction without returning the traveler to the origin', () => {
    const document = documentFor()
    const paths = [...document.querySelectorAll('[data-pangu-reroute] path')].map(path => path.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number))
    expect(paths).toEqual([[218, 138, 166, 198], [166, 198, 325, 179], [325, 179, 405, 118]])
    const frames = track('traveler').keyframes
    const blockedIndex = frames.findIndex(frame => frame.transform === 'translate(118px, -12px)')
    const arrivalIndex = frames.findIndex(frame => frame.transform === 'translate(305px, -32px)')
    expect(frames.slice(blockedIndex, arrivalIndex).map(frame => frame.transform)).not.toContain('translate(0px, 0px)')
    expect(frames.slice(blockedIndex, arrivalIndex).find(frame => frame.transform !== 'translate(118px, -12px)').transform).toBe('translate(66px, 48px)')
    expect(frames[arrivalIndex].offset).toBeLessThanOrEqual(0.75)
    expect(document.querySelectorAll('[data-pangu-goal]')).toHaveLength(1)
    expect(panguTimeline.tracks.some(item => /goal/.test(item.part))).toBe(false)
  })

  it('keeps the table and source paper visible across the loop while the result archives after its hold', () => {
    const document = documentFor()
    expect(document.querySelector('.story-pangu__table').hasAttribute('data-story-part')).toBe(false)
    expect(track('material').keyframes.every(frame => frame.opacity >= 0.24)).toBe(true)
    for (const part of ['model', 'map']) {
      const frames = track(part).keyframes
      const archive = frames.find(frame => frame.offset > 0.925 && frame.opacity === 0)
      expect(archive, `${part} archives at the end of this turn`).toBeTruthy()
      expect(archive.transform).not.toBe(frames.find(frame => frame.offset === 0.925).transform)
    }
    expect(track('material').keyframes[0]).toMatchObject({ opacity: 1, transform: track('material').keyframes.at(-1).transform })
  })

  it('uses one accessible image with no nested product interactions and escapes every message', () => {
    const document = documentFor()
    const story = document.querySelector('.spotlight-story.story-pangu')
    expect(story.id).toBe('story-pangu')
    expect(story.dataset.spotlightStory).toBe('pangu')
    expect(story.getAttribute('role')).toBe('img')
    expect(story.getAttribute('aria-label')).toBe(copy.label)
    expect(story.querySelector('a, button, input, [tabindex], [data-motion]')).toBeNull()
    expect(story.querySelector('[data-story-part="model"]').closest('[aria-hidden="true"]')).not.toBeNull()
    expect(story.querySelector('[data-story-part="caption-1"]').closest('[aria-hidden="true"]')).not.toBeNull()
    expect(story.querySelectorAll('.story-caption')).toHaveLength(4)
    expect(story.textContent).toContain(copy.sample)
    const attack = `<img src=x onerror="alert(1)"> & 'quoted'`
    const escaped = documentFor(Object.fromEntries(Object.keys(copy).map(key => [key, Array.isArray(copy[key]) ? copy[key].map(() => attack) : attack])))
    expect(escaped.querySelector('img, script')).toBeNull()
    expect(escaped.querySelector('[role="img"]').getAttribute('aria-label')).toBe(attack)
    expect(escaped.querySelector('[data-story-part="model"]').textContent).toContain(attack)
  })

  it('targets existing parts on a single legal transform/opacity timeline with closed or hidden resets', () => {
    const document = documentFor()
    expect(panguTimeline.duration).toBe(12000)
    expect(panguTimeline.tracks).toHaveLength(23)
    const parts = panguTimeline.tracks.map(item => item.part)
    expect(new Set(parts).size).toBe(parts.length)
    for (const item of panguTimeline.tracks) {
      expect(item.easing === undefined || item.easing === 'linear').toBe(true)
      expect(document.querySelector(`[data-story-part="${item.part}"]`), item.part).not.toBeNull()
      expect(item.keyframes[0].offset).toBe(0)
      expect(item.keyframes.at(-1).offset).toBe(1)
      item.keyframes.forEach((frame, index) => {
        expect(Object.keys(frame).every(key => ['offset', 'transform', 'opacity'].includes(key)), item.part).toBe(true)
        if (index) expect(frame.offset, item.part).toBeGreaterThan(item.keyframes[index - 1].offset)
      })
      const first = item.keyframes[0]
      const last = item.keyframes.at(-1)
      expect(last.opacity === 0 && first.opacity === 0 || first.opacity === last.opacity && first.transform === last.transform, item.part).toBe(true)
    }
  })

  it('keeps responsive type in base declarations and small text on semantic ink colors', () => {
    const css = readFileSync(new URL('./pangu.css', import.meta.url), 'utf8')
    expect(css.slice(css.indexOf('@media'))).not.toMatch(/font(?:-size)?:/)
    expect(css).not.toMatch(/color:\s*var\(--accent(?:-strong)?\)/)
    expect(css).toMatch(/\.story-pangu__blocked text\s*\{[^}]*fill:\s*var\(--text\)/s)
  })

  it('uses the landscape frame for the scene and an internal 36px caption row', () => {
    const css = readFileSync(new URL('./pangu.css', import.meta.url), 'utf8')
    const declaration = name => css.match(new RegExp(`\\.story-pangu__${name}\\s*\\{([^}]*)\\}`))[1]
    expect(declaration('presentation')).toMatch(/height:\s*100%/)
    expect(declaration('presentation')).toMatch(/display:\s*grid/)
    expect(declaration('presentation')).toMatch(/grid-template-rows:\s*minmax\(0,\s*1fr\)\s+36px/)
    expect(declaration('scene')).toMatch(/min-height:\s*0/)
    expect(css).not.toMatch(/(?:min-)?height:\s*(?:390|410|420)px|aspect-ratio:\s*6\s*\/\s*5/)
    expect(declaration('caption')).toMatch(/font-size:\s*13px/)
    expect(declaration('rule')).toMatch(/font-size:\s*clamp\(14px,/)
    expect(declaration('captions')).toMatch(/min-height:\s*0/)
  })

  it('uses the extra three-to-two height for larger rules, source passages and limits', () => {
    const css = readFileSync(new URL('./pangu.css', import.meta.url), 'utf8')
    const declaration = selector => css.match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`))[1]
    const minimum = selector => Number(declaration(selector).match(/font-size:\s*clamp\(([\d.]+)px,/)?.[1])
    expect(minimum('\\.story-pangu__rule')).toBeGreaterThanOrEqual(14)
    expect(minimum('\\.story-pangu__paper strong')).toBeGreaterThanOrEqual(11)
    for (const part of ['passage', 'extract', 'framework', 'boundary']) {
      expect(minimum(`\\.story-pangu__${part}`), part).toBeGreaterThanOrEqual(9)
    }
  })

  it('keeps the internal caption footer compact after the shared homepage styles load', () => {
    const styles = ['./pangu.css', '../../styles/ds/spotlight-stories.css']
      .map(path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^@import[^;]+;/gm, ''))
      .join('\n')
    const { window } = new JSDOM(`<style>${styles}</style>${renderPanguStory(copy)}`)
    const footer = window.getComputedStyle(window.document.querySelector('.story-pangu__captions'))
    expect(footer.minHeight, 'shared captions cannot restore the old 3.5rem minimum').toBe('0px')
    expect(footer.height).toBe('36px')
    expect(footer.marginTop).toBe('0px')
    expect(footer.paddingTop).toBe('0px')
    const caption = window.getComputedStyle(window.document.querySelector('.story-pangu__caption'))
    expect(caption.fontSize, 'the shared serif captions cannot enlarge the 13px footer text').toBe('13px')
    expect(caption.lineHeight).toBe('1.2')
  })

  it('keeps the full map, permanent goal and reached label inside both landscape scene sizes', () => {
    const css = readFileSync(new URL('./pangu.css', import.meta.url), 'utf8')
    const declaration = name => css.match(new RegExp(`\\.story-pangu__${name}\\s*\\{([^}]*)\\}`))[1]
    const percent = (name, property) => Number(declaration(name).match(new RegExp(`${property}:\\s*(-?[\\d.]+)%`))?.[1] ?? NaN) / 100
    for (const [width, height] of [[304, 197], [550, 361]]) {
      const sceneHeight = height - 36
      const mapWidth = width * percent('map', 'width')
      const mapLeft = width * (1 - percent('map', 'width') - percent('map', 'right'))
      const mapTop = sceneHeight * percent('map', 'top')
      const modelRight = width * (percent('model', 'left') + percent('model', 'width'))
      expect(mapLeft, `${width}px map begins inside the frame`).toBeGreaterThan(0)
      expect(mapLeft + mapWidth, `${width}px map ends inside the frame`).toBeLessThanOrEqual(width)
      expect(mapTop + mapWidth * 280 / 500, `${width}px complete SVG clears the caption`).toBeLessThanOrEqual(sceneHeight)
      expect(mapLeft + mapWidth * 100 / 500 - modelRight, `${width}px traveler and route clear the rule card`).toBeGreaterThan(16)
      expect(percent('question', 'width') + percent('model', 'left') + percent('model', 'width'), 'question occupies the other half').toBeLessThan(1)
    }
    expect(declaration('reached')).toMatch(/bottom:\s*0/)
    expect(declaration('sample')).toMatch(/top:\s*0/)
    expect(declaration('sample')).toMatch(/left:\s*0/)
  })

  it('joins the Skill call to the first reroute turn while its label stays below the road', () => {
    const document = documentFor()
    const invocation = document.querySelector('[data-story-part="invoke"]')
    const arrow = invocation.querySelector('[data-pangu-invoke-compact]')
    expect(arrow, 'the call points to the reroute rather than outside the frame').not.toBeNull()
    const tip = arrow.getAttribute('d').match(/-?[\d.]+/g).map(Number).slice(-2)
    const turn = document.querySelector('[data-story-part="route-new-1"] path').getAttribute('d')
      .match(/-?[\d.]+/g).map(Number).slice(-2)
    const viewBox = invocation.getAttribute('viewBox').split(/\s+/).map(Number)
    const css = readFileSync(new URL('./pangu.css', import.meta.url), 'utf8')
    const declaration = name => css.match(new RegExp(`\\.story-pangu__${name}\\s*\\{([^}]*)\\}`))[1]
    const fraction = (name, property) => Number(declaration(name).match(new RegExp(`${property}:\\s*(-?[\\d.]+)%`))?.[1] ?? NaN) / 100
    for (const [width, height] of [[304, 197], [550, 361]]) {
      const sceneHeight = height - 36
      const callWidth = fraction('invocation', 'width') * width
      const scale = callWidth / viewBox[2]
      const callTop = fraction('invocation', 'top') * sceneHeight
      const actual = [width * (1 - fraction('invocation', 'width') - fraction('invocation', 'right')) + (tip[0] - viewBox[0]) * scale, callTop + tip[1] * scale]
      const mapScale = fraction('map', 'width') * width / 500
      const target = [width * (1 - fraction('map', 'width') - fraction('map', 'right')) + turn[0] * mapScale,
        fraction('map', 'top') * sceneHeight + turn[1] * mapScale]
      expect(Math.hypot(actual[0] - target[0], actual[1] - target[1])).toBeLessThan(0.01)
      expect(callTop + Number(invocation.querySelector('rect').getAttribute('y')) * scale - target[1], 'call label clears the road').toBeGreaterThan(10)
      expect(callTop + viewBox[3] * scale, 'the whole call stays above captions').toBeLessThan(sceneHeight)
    }
  })

  it('makes the static fallback a single result composition without independent animation clocks', () => {
    const css = readFileSync(new URL('./pangu.css', import.meta.url), 'utf8')
    expect(css).not.toMatch(/@keyframes|animation:|linear-gradient|box-shadow|#[0-9a-f]{3,8}\b/i)
    expect(css).toMatch(/\.story-pangu__caption\s*\{[^}]*opacity:\s*0/s)
    expect(css).toMatch(/\.story-pangu__caption--4\s*\{[^}]*opacity:\s*1/s)
    expect(css).toMatch(/\.story-pangu__rule\s*\{[^}]*overflow-wrap:\s*anywhere/s)
  })
})
