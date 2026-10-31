import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { JSDOM } from 'jsdom'
import { readAudioPreference, saveAudioPreference } from './preferences.js'

beforeEach(() => { vi.stubGlobal('window', new JSDOM('', { url: 'https://waytoai.cn' }).window) })
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })
describe('visitor audio choice', () => {
  it('starts silent and does not reuse the original demo’s enabled defaults', () => {
    window.localStorage.setItem('unit06-audio', '{"sfx":true,"music":true}')
    expect(readAudioPreference()).toEqual({ sfx: false, music: false })
  })
  it('remembers independently selected effects and music', () => {
    saveAudioPreference({ sfx: true, music: false })
    expect(readAudioPreference()).toEqual({ sfx: true, music: false })
  })
  it('ignores malformed preferences instead of treating strings as enabled', () => {
    window.localStorage.setItem('spider-turret-audio', '{"sfx":"false","music":1}')
    expect(readAudioPreference()).toEqual({ sfx: false, music: false })
    window.localStorage.setItem('spider-turret-audio', 'broken')
    expect(readAudioPreference()).toEqual({ sfx: false, music: false })
  })
  it('works when the browser denies access to storage', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => { throw new Error('denied') })
    expect(readAudioPreference()).toEqual({ sfx: false, music: false })
    expect(() => saveAudioPreference({ sfx: true, music: false })).not.toThrow()
  })
})
