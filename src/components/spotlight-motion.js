import { getSpotlightStoryTimeline } from './spotlight-stories/timelines.js'

const mounted = new WeakMap()
const cycle = (start, ...poses) => [start, ...poses, { ...start }]

// Original cyclic motion studies. Matching first/last poses avoid loop seams;
// only transform and opacity change, leaving the complete static art underneath.
const studies = {
  rise: cycle({ transform: 'none', opacity: 1 },
    { transform: 'translateY(-8px)', opacity: 1, offset: .42 },
    { transform: 'translateY(2px)', opacity: 1, offset: .72 }),
  slide: cycle({ transform: 'none', opacity: 1 },
    { transform: 'translateX(12px)', opacity: 1, offset: .45 }),
  grow: cycle({ transform: 'scaleX(.4)', opacity: .45 },
    { transform: 'scaleX(1)', opacity: 1, offset: .4 },
    { transform: 'scaleX(1)', opacity: 1, offset: .65 }),
  unfold: cycle({ transform: 'translateY(-6px) scaleY(.76)', opacity: .45 },
    { transform: 'none', opacity: 1, offset: .32 },
    { transform: 'none', opacity: 1, offset: .72 }),
  bounce: cycle({ transform: 'none' },
    { transform: 'translate(20px, -30px) rotate(45deg)', offset: .26 },
    { transform: 'translate(35px, 0) rotate(75deg)', offset: .48 },
    { transform: 'translate(15px, -12px) rotate(35deg)', offset: .7 }),
  aim: cycle({ transform: 'rotate(-12deg)' },
    { transform: 'rotate(12deg)', offset: .5 }),
  settle: cycle({ transform: 'translateY(2px) rotate(-1deg)' },
    { transform: 'translateY(-2px) rotate(1deg)', offset: .52 }),
  node: cycle({ transform: 'scale(.85)', opacity: .6 },
    { transform: 'scale(1.25)', opacity: 1, offset: .45 }),
  connect: cycle({ opacity: .25 }, { opacity: 1, offset: .45 }),
  page: cycle({ transform: 'rotate(-8deg) scaleX(.85)', opacity: .7 },
    { transform: 'rotate(5deg) scaleX(1)', opacity: 1, offset: .5 }),
  reply: cycle({ transform: 'translateY(4px) scale(.96)', opacity: .6 },
    { transform: 'translateY(-6px) scale(1.03)', opacity: 1, offset: .48 }),
  orbit: cycle({ transform: 'translate(0, 0) rotate(-8deg)' },
    { transform: 'translate(30px, -10px) rotate(12deg)', offset: .3 },
    { transform: 'translate(-24px, 8px) rotate(-16deg)', offset: .72 }),
  flip: cycle({ transform: 'scaleX(1) rotate(-8deg)' },
    { transform: 'scaleX(.12) rotate(22deg)', offset: .35 },
    { transform: 'scaleX(1) rotate(10deg)', offset: .65 }),
  scan: cycle({ transform: 'rotate(-12deg)', opacity: .45 },
    { transform: 'rotate(12deg)', opacity: 1, offset: .5 }),
  radar: cycle({ transform: 'scale(.65)', opacity: 0 },
    { transform: 'scale(.72)', opacity: .85, offset: .15 },
    { transform: 'scale(1.5)', opacity: 0, offset: .82 },
    { transform: 'scale(.65)', opacity: 0, offset: .98 }),
  'travel-git': cycle({ transform: 'translate(0, 0)', opacity: 0 },
    { transform: 'translate(0, 0)', opacity: 1, offset: .04 },
    { transform: 'translate(40px, -16px)', opacity: 1, offset: .16 },
    { transform: 'translate(80px, -32px)', opacity: 1, offset: .28 },
    { transform: 'translate(240px, -32px)', opacity: 1, offset: .66 },
    { transform: 'translate(280px, -16px)', opacity: 1, offset: .78 },
    { transform: 'translate(320px, 0)', opacity: 1, offset: .9 },
    { transform: 'translate(320px, 0)', opacity: 0, offset: .94 },
    { transform: 'translate(0, 0)', opacity: 0, offset: .99 }),
  'travel-network': cycle({ transform: 'translate(0, 0)', opacity: 0 },
    { transform: 'translate(0, 0)', opacity: 1, offset: .06 },
    { transform: 'translate(110px, 7px)', opacity: 1, offset: .48 },
    { transform: 'translate(172px, -30px)', opacity: 1, offset: .84 },
    { transform: 'translate(172px, -30px)', opacity: 0, offset: .9 },
    { transform: 'translate(0, 0)', opacity: 0, offset: .99 }),
  'travel-distill': cycle({ transform: 'translate(0, 0)', opacity: 0 },
    { transform: 'translate(0, 0)', opacity: 1, offset: .06 },
    { transform: 'translate(50px, 0)', opacity: 1, offset: .3 },
    { transform: 'translate(140px, 0)', opacity: 1, offset: .66 },
    { transform: 'translate(195px, 0)', opacity: 1, offset: .86 },
    { transform: 'translate(195px, 0)', opacity: 0, offset: .92 },
    { transform: 'translate(0, 0)', opacity: 0, offset: .99 }),
  'travel-distill-top': cycle({ transform: 'translate(0, 0)', opacity: 0 },
    { transform: 'translate(0, 0)', opacity: 1, offset: .06 },
    { transform: 'translate(50px, 0)', opacity: 1, offset: .3 },
    { transform: 'translate(140px, 28px)', opacity: 1, offset: .66 },
    { transform: 'translate(195px, 28px)', opacity: 1, offset: .86 },
    { transform: 'translate(195px, 28px)', opacity: 0, offset: .92 },
    { transform: 'translate(0, 0)', opacity: 0, offset: .99 }),
  'travel-distill-bottom': cycle({ transform: 'translate(0, 0)', opacity: 0 },
    { transform: 'translate(0, 0)', opacity: 1, offset: .06 },
    { transform: 'translate(50px, 0)', opacity: 1, offset: .3 },
    { transform: 'translate(140px, -28px)', opacity: 1, offset: .66 },
    { transform: 'translate(195px, -28px)', opacity: 1, offset: .86 },
    { transform: 'translate(195px, -28px)', opacity: 0, offset: .92 },
    { transform: 'translate(0, 0)', opacity: 0, offset: .99 }),
  transfer: cycle({ transform: 'translateX(0)', opacity: 0 },
    { transform: 'translateX(0)', opacity: 1, offset: .12 },
    { transform: 'translateX(var(--transfer-distance, 4rem))', opacity: 1, offset: .68 },
    { transform: 'translateX(var(--transfer-distance, 4rem))', opacity: 0, offset: .8 },
    { transform: 'translateX(0)', opacity: 0, offset: .99 }),
  cursor: cycle({ opacity: .2 }, { opacity: 1, offset: .5 }),
}

/** Shared loop playback; static art remains when JS/WAAPI is unavailable. */
export function initSpotlightMotion(root = document) {
  if (!root) return () => {}
  if (mounted.has(root)) return mounted.get(root)

  const doc = root.ownerDocument || root
  const view = doc.defaultView
  const Observer = view?.IntersectionObserver
  const preference = view?.matchMedia?.('(prefers-reduced-motion: reduce)')
  const toggle = root.querySelector('[data-spotlight-toggle]')
  const toggleLabel = toggle?.querySelector('[data-spotlight-toggle-label]')
  const records = [...root.querySelectorAll('[data-spotlight-visual]')].map(visual => {
    const story = visual.querySelector('[data-spotlight-story]')
    const plot = getSpotlightStoryTimeline(story?.dataset.spotlightStory)
    return {
      visual, story, plot,
      card: visual.closest('.chronobee-spotlight'),
      parts: [...visual.querySelectorAll(plot ? '[data-story-part]' : '[data-motion]')],
      visible: !Observer,
      requested: false,
      animations: [],
    }
  }).filter(record => record.card && record.parts.some(part => typeof part.animate === 'function'))
  if (!records.length) {
    if (toggle) toggle.hidden = true
    return () => {}
  }

  let disposed = false
  let manuallyPaused = false
  const byVisual = new Map(records.map(record => [record.visual, record]))

  function updateControl() {
    if (!toggle) return
    toggle.hidden = disposed || !!preference?.matches
    toggle.setAttribute('aria-pressed', String(manuallyPaused))
    if (toggleLabel) {
      toggleLabel.textContent = manuallyPaused ? toggle.dataset.playLabel : toggle.dataset.pauseLabel
    }
  }

  function cancel(record) {
    record.animations.forEach(animation => animation.cancel())
    record.animations = []
  }

  function createLoops(record) {
    if (record.plot) {
      for (const track of record.plot.tracks) {
        for (const part of record.story.querySelectorAll(`[data-story-part="${track.part}"]`)) {
          if (typeof part.animate !== 'function') continue
          const animation = part.animate(track.keyframes, {
            duration: record.plot.duration,
            delay: 0,
            easing: track.easing || 'linear',
            iterations: Infinity,
            fill: 'none',
          })
          // Pause at the same origin before sync() starts every plot track together.
          animation.pause()
          animation.currentTime = 0
          record.animations.push(animation)
        }
      }
      return
    }
    for (const part of record.parts) {
      if (typeof part.animate !== 'function') continue
      const name = part.dataset.motion
      const step = Math.max(0, Math.min(6, Number(part.dataset.motionStep) || 0))
      const animation = part.animate(studies[name] || studies.rise, {
        duration: name === 'bounce' ? 3000 : name === 'cursor' ? 2400 : 4200,
        delay: -step * 220,
        easing: name?.startsWith('travel-') ? 'linear' : 'cubic-bezier(.45, 0, .25, 1)',
        iterations: Infinity,
        fill: 'none',
      })
      record.animations.push(animation)
    }
  }

  function replay(record) {
    if (disposed || manuallyPaused || preference?.matches || doc.hidden) return
    record.requested = true
    if (!record.plot) {
      cancel(record)
      createLoops(record)
    }
    sync(record)
  }

  function sync(record) {
    if (disposed) return
    if (preference?.matches) {
      cancel(record)
      return
    }
    const active = record.visible && !doc.hidden && !manuallyPaused
    if (active && !record.animations.length && (Observer || record.requested)) createLoops(record)
    for (const animation of record.animations) {
      if (active && animation.playState === 'paused') animation.play()
      if (!active && animation.playState === 'running') animation.pause()
    }
  }

  const syncAll = () => {
    updateControl()
    records.forEach(sync)
  }
  const onToggle = () => {
    if (disposed || preference?.matches) return
    manuallyPaused = !manuallyPaused
    syncAll()
  }
  const observer = Observer ? new Observer(entries => {
    if (disposed) return
    for (const entry of entries) {
      const record = byVisual.get(entry.target)
      if (!record) continue
      record.visible = entry.isIntersecting
      sync(record)
    }
  }, { threshold: .25 }) : null

  for (const record of records) {
    record.onPointer = event => {
      if (event.pointerType !== 'touch') replay(record)
    }
    record.onFocus = () => replay(record)
    record.card.addEventListener('pointerenter', record.onPointer)
    record.card.addEventListener('focusin', record.onFocus)
    observer?.observe(record.visual)
  }
  doc.addEventListener('visibilitychange', syncAll)
  preference?.addEventListener?.('change', syncAll)
  toggle?.addEventListener('click', onToggle)
  updateControl()

  const dispose = () => {
    if (disposed) return
    disposed = true
    observer?.disconnect()
    doc.removeEventListener('visibilitychange', syncAll)
    preference?.removeEventListener?.('change', syncAll)
    toggle?.removeEventListener('click', onToggle)
    for (const record of records) {
      cancel(record)
      record.card.removeEventListener('pointerenter', record.onPointer)
      record.card.removeEventListener('focusin', record.onFocus)
    }
    updateControl()
    mounted.delete(root)
  }
  mounted.set(root, dispose)
  return dispose
}
