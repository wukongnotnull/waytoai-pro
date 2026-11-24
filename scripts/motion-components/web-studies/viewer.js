const root = document.documentElement
const interactive = !window.MP_PREVIEW_CLOCK || new URLSearchParams(location.search).get('interactive') === '1'
const canvas = document.querySelector('canvas')
const controls = document.getElementById('controls')
const play = document.getElementById('play')
const range = document.getElementById('range')
const trigger = document.getElementById('trigger')
const reset = document.getElementById('reset')
const painter = scenes.get(study.slug)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const context = canvas.getContext('2d')
const state = { t: motion.matches ? study.still : 0, action: 0, pointer: null }
let parentPlaying = !window.MP_PREVIEW_CLOCK
let parentReduced = false
let localPlaying = true
let frame = 0
let last = null
let onScreen = true

root.dataset.interactive = String(interactive)
controls.hidden = !interactive
trigger.hidden = !study.action
trigger.textContent = study.action || ''

function draw() {
  context.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0)
  context.clearRect(0, 0, W, H)
  rect(context, 0, 0, W, H, study.palette.paper)
  context.save()
  painter(context, state, study.palette)
  context.restore()
  range.value = String(Math.round(state.t * 1000))
  canvas.dataset.position = range.value
}

function resize() {
  const box = canvas.getBoundingClientRect()
  const dpr = Math.min(devicePixelRatio || 1, 2)
  const width = Math.max(1, Math.round(box.width * dpr))
  const height = Math.max(1, Math.round(box.height * dpr))
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }
  draw()
}

function tick(now) {
  frame = 0
  if (last !== null) state.t = (state.t + (now - last) / (study.seconds * 1000)) % 1
  last = now
  draw()
  sync()
}

function sync() {
  const animate = localPlaying && parentPlaying && !motion.matches && !parentReduced && onScreen && !document.hidden
  root.dataset.static = String(motion.matches || parentReduced)
  play.disabled = motion.matches || parentReduced
  play.textContent = localPlaying ? 'Pause' : 'Play'
  play.setAttribute('aria-label', localPlaying ? 'Pause animation' : 'Play animation')
  if (animate && !frame) frame = requestAnimationFrame(tick)
  if (!animate) {
    cancelAnimationFrame(frame)
    frame = 0
    last = null
  }
}

function applyMotion() {
  if (motion.matches || parentReduced) {
    state.t = study.still
    draw()
  }
  sync()
}

if (!context || !painter) {
  canvas.hidden = true
  controls.hidden = true
  document.getElementById('fallback').hidden = false
  root.dataset.previewStatus = 'failed'
} else {
  resize()
  new ResizeObserver(resize).observe(canvas)
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    sync()
  }).observe(canvas)
  window.addEventListener('message', event => {
    if (event.source !== parent || event.data?.type !== 'mp-lucian-play') return
    const reducedChanged = parentReduced !== Boolean(event.data.reducedMotion)
    parentPlaying = Boolean(event.data.playing)
    parentReduced = Boolean(event.data.reducedMotion)
    if (reducedChanged) applyMotion()
    else sync()
  })
  document.addEventListener('visibilitychange', sync)
  motion.addEventListener('change', applyMotion)
  play.addEventListener('click', () => { localPlaying = !localPlaying; sync() })
  range.addEventListener('input', () => {
    localPlaying = false
    state.t = Number(range.value) / 1000
    draw()
    sync()
  })
  trigger.addEventListener('click', () => {
    localPlaying = false
    state.action += 1
    state.t = study.still
    draw()
    sync()
  })
  reset.addEventListener('click', () => {
    state.t = motion.matches || parentReduced ? study.still : 0
    state.action = 0
    state.pointer = null
    last = null
    draw()
  })
  if (study.pointer && interactive) {
    const change = event => {
      const box = canvas.getBoundingClientRect()
      state.pointer = [clamp((event.clientX - box.x) / box.width) * W, clamp((event.clientY - box.y) / box.height) * H]
      draw()
    }
    canvas.addEventListener('pointermove', change)
    canvas.addEventListener('pointerleave', () => { state.pointer = null; draw() })
  }
  root.dataset.previewStatus = 'ready'
  sync()
}
