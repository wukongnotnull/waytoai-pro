import { afterEach, describe, expect, it, vi } from 'vitest'
import { JSDOM } from 'jsdom'
import { samples } from '../../../scripts/motion-components/catalog.mjs'
import inputLock from '../../../scripts/motion-components/input-lock.json' with { type: 'json' }
import { renderMotionPromptBody } from './build-landing.js'

const originalRepos = ['showheyohtaki/motion-prompt', 'Seokwoooo/lucian-uxui-prompt']
const footerLinks = html => [...new JSDOM(html).window.document.querySelectorAll('#mp-credit-links a')].map(a => ({
  name: a.textContent.replace('↗', '').trim(),
  href: a.href,
}))

afterEach(() => {
  vi.doUnmock('../../../scripts/motion-components/catalog.mjs')
  vi.doUnmock('../../../scripts/motion-components/input-lock.json')
  vi.resetModules()
})

async function renderWithSources(entries, sources) {
  vi.resetModules()
  vi.doMock('../../../scripts/motion-components/catalog.mjs', () => ({ samples: entries }))
  vi.doMock('../../../scripts/motion-components/input-lock.json', () => ({ default: { sources } }))
  const { renderMotionPromptBody: render } = await import('./build-landing.js')
  return render('en').html
}

describe('Motion Prompt footer source repositories', () => {
  it.each(['zh-CN', 'zh-TW', 'en'])('credits every repository actually used by the current samples in %s', locale => {
    const repos = [...originalRepos, ...new Set(samples.map(sample => inputLock.sources[sample.pack].repo)), 'Vincentwei1021/video-shotcraft']
    const html = renderMotionPromptBody(locale).html
    expect(footerLinks(html)).toEqual(repos.map(repo => ({ name: repo, href: 'https://github.com/' + repo })))
    const doc = new JSDOM(html).window.document
    expect(doc.querySelector('#mp-credit-label').textContent).toBe({ 'zh-CN': '感谢', 'zh-TW': '感謝', en: 'Thanks to' }[locale])
    expect(doc.querySelector('#mp-credit-motion-prompt').href).toBe('https://github.com/' + originalRepos[0])
    expect(doc.querySelector('#mp-credit-web-motion').href).toBe('https://github.com/' + originalRepos[1])
    expect(doc.querySelector('#mp-credit-links').getAttribute('aria-labelledby')).toBe('mp-credit-label')
  })

  it('automatically credits a new used pack, deduplicates repositories, and excludes lock-only candidates', async () => {
    const html = await renderWithSources([{ pack: 'new-pack' }, { pack: 'new-pack' }, { pack: 'alias' }, { pack: 'base-alias' }], {
      'new-pack': { repo: 'new-org/ui-effects' },
      alias: { repo: 'NEW-ORG/UI-EFFECTS' },
      'base-alias': { repo: 'SHOWHEYOHTAKI/MOTION-PROMPT' },
      candidate: { repo: 'candidate/not-imported' },
    })
    expect(footerLinks(html)).toEqual([...originalRepos, 'new-org/ui-effects', 'Vincentwei1021/video-shotcraft'].map(repo => ({ name: repo, href: 'https://github.com/' + repo })))
    expect(html).not.toContain('candidate/not-imported')
    expect(html).not.toContain('ColorlibHQ/velora-ui')
  })

  it('rejects a used pack without a locked repository instead of silently omitting its credit', async () => {
    await expect(renderWithSources([{ pack: 'unlocked' }], {})).rejects.toThrow(/locked source.*unlocked/i)
  })

  it('rejects a repository outside the expected owner/repository contract', async () => {
    await expect(renderWithSources([{ pack: 'bad' }], { bad: { repo: 'https://unrelated.example/path' } })).rejects.toThrow(/repository.*bad/i)
  })
})
