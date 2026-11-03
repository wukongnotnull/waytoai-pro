import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const fullPlan = () => ({ scope: 'full', build: true, motion: true, compatibility: true, blockhoops: true })
// Only known non-runtime documents and isolated product inputs may narrow coverage.
const documentation = path => path.startsWith('docs/') || /(^|\/)(README|AGENTS|CLAUDE)\.md$/.test(path)
const products = 'qnoto|chronobee|vole|wukong-code|wukong-git-graph|niukx|pangu-distill|image-inspirer|spider-turret|blockhoops'
const isolated = [
  new RegExp(`^src/site/(${products})/`),
  new RegExp(`^src/i18n/(en|zh-CN|zh-TW)/(home|home-stories|${products})\\.js$`),
  new RegExp(`^src/styles/ds/skins/(home|${products})\\.css$`),
  /^src\/site\/(build-home|home-[\w-]+|hero-carousel)\.(?:js|test\.js)$/,
  /^src\/components\/(product-card|product-spotlight|spotlight-motion)\.(?:js|test\.js)$/,
  /^src\/components\/spotlight-stories\//,
  /^src\/styles\/ds\/spotlight-[\w-]+\.css$/,
]

export function classifyChanges(paths, { full = false } = {}) {
  if (full || !paths.length) return fullPlan()
  const inputs = paths.filter(path => !documentation(path))
  if (!inputs.length) return { scope: 'docs', build: false, motion: false, compatibility: false, blockhoops: false }
  const siteOnly = inputs.every(path => isolated.some(pattern => pattern.test(path)))
  // Toolchain / unrecognized inputs need both supported Node versions. Known
  // runtime trees still get full coverage, but do not duplicate Node builds.
  const compatibility = inputs.some(path => !/^(src|public)\//.test(path)
    && !/^scripts\/(motion-automation|motion-components|motion-sorting|vendor)\//.test(path))
  return { scope: siteOnly ? 'site' : 'full', build: true, motion: !siteOnly, compatibility,
    blockhoops: !siteOnly || inputs.some(path => path.includes('blockhoops')) }
}

export function changedPaths({ cwd = process.cwd(), eventName, event, sha }) {
  const base = eventName === 'pull_request' ? event.pull_request?.base?.sha
    : eventName === 'push' ? event.before : undefined
  if (!base || !/^[a-f0-9]{40,64}$/.test(base) || /^0+$/.test(base)
    || !sha || !/^[a-f0-9]{40,64}$/.test(sha)) return null
  try {
    // No rename detection: both the deleted source and added destination must
    // participate in classification. Compare the exact tested merge checkout.
    return execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', base, sha, '--'],
      { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).split('\0').filter(Boolean)
  } catch { return null }
}

export function validationSucceeded(needs) {
  const plan = needs.changes?.outputs
  if (needs.changes?.result !== 'success' || !['docs', 'site', 'full'].includes(plan?.scope)) return false
  if (!['true', 'false'].includes(plan.build) || !['true', 'false'].includes(plan.motion)
    || !['true', 'false'].includes(plan.compatibility)) return false
  if (plan.reuse !== undefined && !['true', 'false'].includes(plan.reuse)) return false
  const reused = plan.reuse === 'true'
  if (reused && (plan.scope === 'docs' || plan.build !== 'true' || !/^[1-9]\d*$/.test(plan.artifact_run_id))) return false
  return [['build', plan.build], ['browser', plan.motion], ['ci-node20', plan.compatibility]]
    .every(([job, enabled]) => needs[job]?.result === (!reused && enabled === 'true' ? 'success' : 'skipped'))
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (process.argv.includes('--gate')) {
    if (!validationSucceeded(JSON.parse(process.env.NEEDS_JSON))) {
      console.error('A required validation job failed, was cancelled, or was unexpectedly skipped.')
      process.exitCode = 1
    }
  } else {
    const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))
    const paths = changedPaths({ eventName: process.env.GITHUB_EVENT_NAME, event, sha: process.env.GITHUB_SHA })
    const forced = process.env.FULL_VALIDATION === 'true'
    const plan = classifyChanges(paths ?? [], { full: forced })
    const reason = forced ? 'Explicit full validation' : paths?.length ? 'Changed-path classification' : 'Missing or empty comparison; conservative full validation'
    console.log(JSON.stringify({ ...plan, reason, changedPaths: paths }, null, 2))
    if (process.env.GITHUB_OUTPUT) for (const [key, value] of Object.entries(plan)) appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`)
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,
      `## Validation scope\n\n${reason}. Scope: **${plan.scope}**; build: ${plan.build}; Motion browser: ${plan.motion}; Node 20: ${plan.compatibility}.\n`)
  }
}
