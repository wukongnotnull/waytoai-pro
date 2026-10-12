// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { initCopyButtons } from './copy-button.js'

function button(label = '复制命令') {
  document.body.innerHTML = `<button type="button" data-copy="npm i" data-copied-label="已复制">${label}</button>`
  return document.querySelector('button')
}

afterEach(() => {
  document.body.innerHTML = ''
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('initCopyButtons', () => {
  it('restores the original label after a second click during the copied state', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const btn = button()
    initCopyButtons()

    btn.click()
    await Promise.resolve()
    expect(btn.textContent).toBe('已复制')
    expect(btn.getAttribute('aria-live')).toBe('polite')

    btn.click()
    await Promise.resolve()
    expect(btn.textContent).toBe('已复制')

    vi.advanceTimersByTime(1600)
    expect(btn.textContent).toBe('复制命令')
    expect(writeText).toHaveBeenCalledTimes(2)
    expect(writeText).toHaveBeenCalledWith('npm i')
  })
})
