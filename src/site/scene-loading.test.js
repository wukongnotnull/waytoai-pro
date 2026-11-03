import { afterEach, expect, it, vi } from 'vitest'
import { JSDOM } from 'jsdom'
import { initializeSceneLoading } from './scene-loading.js'

let dom
afterEach(() => { dom?.window.close(); vi.unstubAllGlobals() })
function setup() {
  dom = new JSDOM('<main data-locale="en"><div data-scene-loading-host></div><button id="control">Control</button><button id="manualBtn">Help</button></main>')
  vi.stubGlobal('window', dom.window)
  const controls = []
  dom.window.WayToAILoading = { mount: vi.fn((host, options) => { const state = {ready:vi.fn(),fail:vi.fn(),reset:vi.fn(),destroy:vi.fn(),options}; controls.push(state); return state }) }
  return { root:dom.window.document.querySelector('main'), controls }
}
const flush = () => new Promise(resolve => setTimeout(resolve, 0))
it('waits for the real first frame and rebuilds only the failed region, cancelling the previous attempt', async () => {
  const {root,controls}=setup(), attempts=[], dispose=vi.fn()
  const initialize=vi.fn((root, life)=>{attempts.push(life);life.cleanup(dispose)})
  const load=vi.fn(async()=>({initialize})), scene=initializeSceneLoading(root,{load,initialize:(module,root,life)=>module.initialize(root,life)})
  await flush()
  expect(controls[0].ready).not.toHaveBeenCalled()
  attempts[0].ready()
  expect(controls[0].ready).toHaveBeenCalledOnce()
  attempts[0].fail()
  expect(controls[0].fail).toHaveBeenCalledOnce()
  expect(root.querySelector('#control').disabled).toBe(true)
  expect(root.querySelector('#manualBtn').disabled).toBe(false)
  const oldHost = root.querySelector('[data-scene-loading-host]')
  oldHost.tabIndex = -1; oldHost.focus()
  controls[0].options.retry()
  await flush()
  expect(root.ownerDocument.activeElement).toBe(root.querySelector('[data-scene-loading-host]'))
  expect(dispose).toHaveBeenCalledOnce()
  expect(attempts[0].signal.aborted).toBe(true)
  expect(initialize).toHaveBeenCalledTimes(2)
  expect(root.querySelector('#control').disabled).toBe(false)
  attempts[0].ready()
  expect(controls[1].ready).not.toHaveBeenCalled()
  attempts[1].ready()
  expect(controls[1].ready).toHaveBeenCalledOnce()
  scene.destroy()
  expect(dispose).toHaveBeenCalledTimes(2)
})
it('reports a module failure and offers a real reload retry when the native module map caches that failure', async () => {
  const {root,controls}=setup(), reload=vi.fn()
  initializeSceneLoading(root,{load:async()=>{throw Error('network')},initialize:vi.fn(),reload})
  await flush()
  expect(controls[0].fail).toHaveBeenCalledOnce()
  controls[0].options.retry()
  expect(reload).toHaveBeenCalledOnce()
})
it('disposes a departed page and restores the scene on a cached pageshow', async () => {
  const {root,controls}=setup(), life=[]
  initializeSceneLoading(root,{load:async()=>({}),initialize:(_,__,attempt)=>life.push(attempt)})
  await flush()
  dom.window.dispatchEvent(new dom.window.PageTransitionEvent('pagehide'))
  expect(life[0].signal.aborted).toBe(true)
  expect(controls[0].destroy).toHaveBeenCalledOnce()
  dom.window.dispatchEvent(new dom.window.PageTransitionEvent('pageshow',{persisted:true}))
  await flush()
  expect(life).toHaveLength(2)
})
