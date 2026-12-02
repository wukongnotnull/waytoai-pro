const params = new URLSearchParams(location.search)
const interactive = !window.MP_PREVIEW_CLOCK || params.get('interactive') === '1'
const media = matchMedia('(prefers-reduced-motion: reduce)')
const play = document.getElementById('play')
const slider = document.getElementById('slider')
const time = document.getElementById('time')
const still = document.getElementById('still')
const controls = document.getElementById('controls')
const root = document.documentElement
root.dataset.interactive = String(interactive)
controls.hidden = !interactive

const demo = mount(document.getElementById('demo'), {
  steps: STEPS,
  tabs: ['Harbor workspace'],
  label: 'Illustration workflow',
  bar: interactive,
})
let manualStill = false
let parentReduced = false
let parentPaused = false
let localPaused = false
slider.max = demo.state().total

function syncControls(state) {
  slider.value = state.elapsed
  slider.disabled = state.still
  still.checked = state.still
  time.value = `${state.elapsed.toFixed(1)} / ${state.total.toFixed(1)} s`
  play.textContent = localPaused ? 'Play' : 'Pause'
  play.disabled = state.still
  root.dataset.localPaused = String(localPaused || state.still)
}

function syncMotion() {
  const reduced = media.matches || parentReduced
  still.disabled = reduced
  root.dataset.static = String(reduced || manualStill)
  demo.setStill(reduced || manualStill)
  if (!(parentPaused || localPaused || reduced || manualStill)) demo.resume()
  else demo.pause()
}

demo.onChange(syncControls)
media.addEventListener('change', syncMotion)
window.addEventListener('message', event => {
  if (event.source !== parent || event.data?.type !== 'mp-lucian-play') return
  parentReduced = Boolean(event.data.reducedMotion)
  parentPaused = !event.data.playing
  // Switching parent playback alone must freeze the current drawn state.
  if (demo.state().still !== (parentReduced || media.matches || manualStill)) syncMotion()
  else if (parentPaused || localPaused || demo.state().still) demo.pause()
  else demo.resume()
})
play.addEventListener('click', () => {
  localPaused = !localPaused
  syncMotion()
})
slider.addEventListener('input', () => {
  const seconds = Number(slider.value)
  localPaused = true
  demo.pause()
  demo.seek(seconds)
})
still.addEventListener('change', () => {
  manualStill = still.checked
  syncMotion()
})
syncMotion()
root.dataset.previewStatus = 'ready'
