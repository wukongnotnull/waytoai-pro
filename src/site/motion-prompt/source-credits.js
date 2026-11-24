import { samples } from '../../../scripts/motion-components/catalog.mjs'
import inputLock from '../../../scripts/motion-components/input-lock.json' with { type: 'json' }
import shotcraft from '../../../scripts/motion-shotcraft/manifest.json' with { type: 'json' }
import { escapeHtml, escapeAttr } from '../../components/html.js'

const originalSources = [
  { id: 'mp-credit-motion-prompt', repo: 'showheyohtaki/motion-prompt' },
  { id: 'mp-credit-web-motion', repo: 'Seokwoooo/lucian-uxui-prompt' },
]

export function sourceCreditsFor(entries, lock) {
  const credits = [...originalSources]
  const repos = new Set(credits.map(source => source.repo.toLowerCase()))
  for (const pack of new Set(entries.map(sample => sample.pack))) {
    const repo = lock?.sources?.[pack]?.repo
    if (!repo) throw new Error('Missing locked source repository for pack: ' + pack)
    if (typeof repo !== 'string' || !/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repo)) throw new Error('Invalid repository for source pack: ' + pack)
    if (repos.has(repo.toLowerCase())) continue
    repos.add(repo.toLowerCase())
    credits.push({ repo })
  }
  return credits
}

export function renderSourceCredits(entries = [...samples, { pack: 'shotcraft' }], lock = { sources: { ...inputLock.sources, shotcraft: { repo: shotcraft.repo } } }) {
  return sourceCreditsFor(entries, lock).map(({ id, repo }) => `<a${id ? ` id="${id}"` : ''} href="${escapeAttr('https://github.com/' + repo)}" rel="noopener">${escapeHtml(repo)}<span aria-hidden="true">↗</span></a>`).join('\n')
}
