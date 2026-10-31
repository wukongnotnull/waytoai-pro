import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { JSDOM } from 'jsdom'
import { readAudioPreference } from './preferences.js'

beforeEach(() => { vi.stubGlobal('window', new JSDOM('', { url: 'https://waytoai.cn' }).window) })
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })
describe('visitor audio choice', () => {
  it('starts silent even when a previous visit enabled both audio options', () => {
    window.localStorage.setItem('unit06-audio', '{"sfx":true,"music":true}')
    window.localStorage.setItem('spider-turret-audio', '{"sfx":true,"music":true}')
    expect(readAudioPreference()).toEqual({ sfx: false, music: false })
  })
  it('keeps choices within the current visit and starts the next visit silent', () => {
    const currentVisit = readAudioPreference()
    currentVisit.sfx = true
    currentVisit.music = true
    expect(readAudioPreference()).toEqual({ sfx: false, music: false })
    expect(currentVisit).toEqual({ sfx: true, music: true })
    expect(window.localStorage.getItem('spider-turret-audio')).toBeNull()
  })
  it('does not access browser storage', () => {
    const storage = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => { throw new Error('denied') })
    expect(readAudioPreference()).toEqual({ sfx: false, music: false })
    expect(storage).not.toHaveBeenCalled()
  })
})
