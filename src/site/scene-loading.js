// A scene owns its first-frame signal and resources. Retrying replaces only its
// local DOM so old control handlers cannot act on a new simulation.
export function initializeSceneLoading(root, { load, initialize, prepare = () => {}, reload = () => window.location.reload() }) {
  const original = root.innerHTML
  let controller, current, generation = 0, departed = false, destroyed = false, moduleFailed = false
  function release() {
    if (!current) return
    current.abort.abort()
    current.cleanups.splice(0).reverse().forEach(cleanup => { try { cleanup() } catch {} })
    current = null
  }
  function start(rebuild = false) {
    if (destroyed) return
    const restoreFocus = rebuild && root.contains(root.ownerDocument.activeElement)
    const id = ++generation
    release()
    controller?.destroy()
    if (rebuild) root.innerHTML = original
    root.dataset.ready = 'false'
    const prepared = prepare(root)
    const host = root.querySelector('[data-scene-loading-host]')
    const attempt = { abort: new window.AbortController(), cleanups: [] }
    current = attempt
    if (typeof prepared === 'function') attempt.cleanups.push(prepared)
    const active = () => !destroyed && id === generation && !attempt.abort.signal.aborted
    controller = window.WayToAILoading.mount(host, { kind: 'media', retry: () => moduleFailed ? reload() : start(true) })
    if (restoreFocus) { host.tabIndex = -1; host.focus({ preventScroll: true }) }
    const ready = () => {
      if (!active()) return
      root.dataset.ready = 'true'
      controller.ready()
    }
    const fail = detail => {
      if (!active()) return
      root.dataset.ready = 'false'
      controller.fail(typeof detail === 'string' ? detail : undefined)
      root.querySelectorAll('button, #dial').forEach(control => {
        if (control.id === 'manualBtn' || control.closest('#spiderManual') || control.closest('[data-loading-feedback]')) return
        control.setAttribute('aria-disabled', 'true')
        if (control.tagName === 'BUTTON') control.disabled = true
        else control.tabIndex = -1
      })
      release()
    }
    Promise.resolve().then(load).then(module => {
      if (!active()) return
      moduleFailed = false
      try {
        return Promise.resolve(initialize(module, root, { signal: attempt.abort.signal, cleanup: fn => attempt.cleanups.push(fn), ready, fail })).catch(fail)
      } catch { fail() }
    }, () => { if (active()) { moduleFailed = true; fail() } })
  }
  function pagehide() {
    departed = true
    generation++
    release()
    controller?.destroy()
  }
  function pageshow(event) {
    if (event.persisted && departed && !destroyed) { departed = false; start(true) }
  }
  window.addEventListener('pagehide', pagehide)
  window.addEventListener('pageshow', pageshow)
  start()
  return { destroy() {
    destroyed = true
    pagehide()
    window.removeEventListener('pagehide', pagehide)
    window.removeEventListener('pageshow', pageshow)
  } }
}

// Procedural scenes share textures across many meshes; release each GPU object once.
export function disposeSceneResources(renderer, scene, controls) {
  controls?.dispose()
  const resources = new Set()
  scene?.traverse(object => {
    if (object.geometry) resources.add(object.geometry)
    for (const material of (Array.isArray(object.material) ? object.material : [object.material])) {
      if (!material) continue
      resources.add(material)
      Object.values(material).forEach(value => { if (value?.isTexture) resources.add(value) })
    }
  })
  if (scene?.environment) resources.add(scene.environment)
  resources.forEach(resource => resource.dispose())
  renderer?.dispose()
}
