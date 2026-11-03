import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, mkdirSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { classifyChanges, changedPaths, validationSucceeded } from './changes.mjs'

test('documentation avoids install, build, browser and deployment work', () => {
  assert.deepEqual(classifyChanges(['AGENTS.md', 'docs/deploy.md', 'README.md']), {
    scope: 'docs', build: false, motion: false, compatibility: false, blockhoops: false,
  })
})

test('home and isolated product changes retain site tests/build but omit Motion checks', () => {
  for (const file of ['src/site/home-client.js', 'src/components/product-spotlight.js',
    'src/styles/ds/skins/home.css', 'src/i18n/en/home.js',
    'src/site/qnoto/notebook.js', 'src/styles/ds/skins/chronobee.css']) {
    assert.deepEqual(classifyChanges([file]), {
      scope: 'site', build: true, motion: false, compatibility: false, blockhoops: false,
    }, file)
  }
})

test('Motion and shared runtime changes keep complete runtime coverage without duplicate Node build', () => {
  for (const file of ['src/site/motion-prompt/scene.js', 'public/motion-prompt/components/catalog.json',
    'scripts/motion-automation/daily.mjs', 'src/components/layout.js', 'src/styles/ds/tokens.css',
    'src/site/document.js', 'src/i18n/en/common.js', 'src/pages/index.astro']) {
    assert.deepEqual(classifyChanges([file]), {
      scope: 'full', build: true, motion: true, compatibility: false, blockhoops: true,
    }, file)
  }
})

test('toolchain changes, unknown inputs and explicit full validation retain Node compatibility', () => {
  for (const file of ['package-lock.json', '.nvmrc', 'astro.config.mjs',
    '.github/workflows/ci-cd.yml', 'scripts/ci/changes.mjs', 'new-build-tool.config']) {
    assert.equal(classifyChanges([file]).compatibility, true, file)
    assert.equal(classifyChanges([file]).scope, 'full', file)
  }
  assert.equal(classifyChanges(['docs/deploy.md'], { full: true }).compatibility, true)
  assert.equal(classifyChanges([]).scope, 'full')
})

test('mixed paths cannot let a documentation or home change hide shared or motion changes', () => {
  assert.equal(classifyChanges(['README.md', 'src/site/home-client.js', 'src/site/motion-prompt/scene.js']).motion, true)
  assert.equal(classifyChanges(['src/site/motion-prompt/README.md']).build, false)
  // Runtime MDX and exported reference text are not documentation-only changes.
  assert.equal(classifyChanges(['src/pages/new.mdx']).motion, true)
  assert.equal(classifyChanges(['public/motion-prompt/code/primitives--toolbar-dynamic.txt']).motion, true)
  assert.equal(classifyChanges(['src/site/blockhoops/render/block.js']).blockhoops, true)
  assert.equal(classifyChanges(['src/site/blockhoops/render/block.js']).motion, false)
})

test('real Git comparisons include deletions/rename origins and fail closed on missing history', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'ci-scope-'))
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
  try {
    git('init', '-q'); git('config', 'user.name', 'CI fixture'); git('config', 'user.email', 'ci@example.invalid')
    mkdirSync(join(cwd, 'src/site/motion-prompt'), { recursive: true })
    writeFileSync(join(cwd, 'src/site/motion-prompt/scene.js'), 'export const scene = true\n')
    git('add', '.'); git('commit', '-qm', 'base')
    const base = git('rev-parse', 'HEAD')
    git('mv', 'src/site/motion-prompt/scene.js', 'README.md'); git('commit', '-qm', 'rename')
    const sha = git('rev-parse', 'HEAD')
    for (const [eventName, event] of [['push', { before: base }], ['pull_request', { pull_request: { base: { sha: base } } }]]) {
      const paths = changedPaths({ cwd, sha, eventName, event })
      assert.deepEqual(paths.sort(), ['README.md', 'src/site/motion-prompt/scene.js'])
      assert.equal(classifyChanges(paths).motion, true)
    }
    assert.equal(changedPaths({ cwd, sha, eventName: 'push', event: { before: 'f'.repeat(40) } }), null)
    assert.equal(changedPaths({ cwd, sha, eventName: 'push', event: { before: '0'.repeat(40) } }), null)
    assert.equal(changedPaths({ cwd, sha, eventName: 'workflow_dispatch', event: {} }), null)
    const eventPath = join(cwd, 'event.json'), output = join(cwd, 'outputs')
    writeFileSync(eventPath, JSON.stringify({ before: base }))
    const result = spawnSync(process.execPath, [resolve('scripts/ci/changes.mjs')], { cwd,
      env: { ...process.env, GITHUB_EVENT_PATH: eventPath, GITHUB_EVENT_NAME: 'push', GITHUB_SHA: sha,
        FULL_VALIDATION: 'false', GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: join(cwd, 'summary') }, encoding: 'utf8' })
    assert.equal(result.status, 0, result.stderr)
    assert.match(readFileSync(output, 'utf8'), /scope=full\nbuild=true\nmotion=true\ncompatibility=false\n/)
  } finally { rmSync(cwd, { recursive: true, force: true }) }
})

test('summary accepts expected skips only and blocks every required failure/cancellation', () => {
  for (const paths of [['README.md'], ['src/site/home-client.js'], ['src/site/motion-prompt/scene.js'], ['package.json']]) {
    const plan = classifyChanges(paths)
    const needs = { changes: { result: 'success', outputs: Object.fromEntries(Object.entries(plan).map(([k, v]) => [k, String(v)])) } }
    for (const [job, enabled] of [['build', plan.build], ['browser', plan.motion], ['ci-node20', plan.compatibility]]) needs[job] = { result: enabled ? 'success' : 'skipped' }
    assert.equal(validationSucceeded(needs), true)
    for (const job of Object.keys(needs)) for (const failure of ['failure', 'cancelled', ...(needs[job].result === 'success' ? ['skipped'] : [])]) {
      const broken = structuredClone(needs); broken[job].result = failure
      assert.equal(validationSucceeded(broken), false, `${plan.scope}/${job}/${failure}`)
    }
  }
  assert.equal(validationSucceeded({}), false)
})

test('verified promotion permits expected skips but never failed preparation or unexpected jobs', () => {
  const needs = { changes: { result: 'success', outputs: {
    scope: 'full', build: 'true', motion: 'true', compatibility: 'true', reuse: 'true', artifact_run_id: '123',
  } }, build: { result: 'skipped' }, browser: { result: 'skipped' }, 'ci-node20': { result: 'skipped' } }
  assert.equal(validationSucceeded(needs), true)
  for (const job of Object.keys(needs)) {
    const bad = structuredClone(needs); bad[job].result = 'failure'
    assert.equal(validationSucceeded(bad), false)
  }
  for (const patch of [{ artifact_run_id: '' }, { build: 'false' }, { scope: 'docs' }, { reuse: 'invalid' }]) {
    const bad = structuredClone(needs); Object.assign(bad.changes.outputs, patch)
    assert.equal(validationSucceeded(bad), false)
  }
})
