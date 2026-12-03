import { existsSync, readFileSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const workflowPath = resolve(root, '.github/workflows/ci-cd.yml')
const workflow = readFileSync(workflowPath, 'utf8')

function namedJob(yaml, jobId) {
  const jobsAt = yaml.search(/^jobs:\s*$/m)
  if (jobsAt < 0) throw new Error('workflow has no jobs: mapping')
  const jobsYaml = yaml.slice(jobsAt)
  const start = jobsYaml.search(new RegExp(`^  ${jobId}:\\s*$`, 'm'))
  if (start < 0) throw new Error(`job '${jobId}' not found`)
  const rest = jobsYaml.slice(start + `  ${jobId}:\n`.length)
  const next = rest.search(/^  [A-Za-z0-9_-]+:\s*$/m)
  return rest.slice(0, next < 0 ? undefined : next)
}

function jobTimeoutMinutes(jobYaml) {
  const match = jobYaml.match(/^[ ]{4}timeout-minutes:\s*(\d+)\s*$/m)
  return match ? Number(match[1]) : null
}

function jobStepRun(jobYaml, stepName) {
  const start = jobYaml.indexOf(`- name: ${stepName}`)
  if (start < 0) throw new Error(`step '${stepName}' not found`)
  const after = jobYaml.slice(start)
  const runAt = after.search(/^\s+run:\s*\|?\s*$/m)
  if (runAt < 0) throw new Error(`step '${stepName}' has no run: block`)
  const body = after.slice(runAt)
  const indented = body.match(/^\s+run:\s*\|\s*\n((?:[ ]{10}.*\n?)*)/m)
  if (!indented) throw new Error(`step '${stepName}' run block is not a literal scalar`)
  return indented[1].replace(/^ {10}/gm, '')
}

function resolveSyncSource() {
  const run = jobStepRun(namedJob(workflow, 'deploy'), 'Sync dist to server')
  const scriptMatch = run.match(/(?:^|\s)(?:bash\s+)?(scripts\/deploy-sync\.sh)\b/m)
  if (!scriptMatch) return run
  const scriptPath = resolve(root, scriptMatch[1])
  if (!existsSync(scriptPath)) {
    throw new Error(`workflow calls ${scriptMatch[1]} but the file is missing`)
  }
  return readFileSync(scriptPath, 'utf8')
}

function rsyncCommands(source) {
  const commands = []
  const lines = source.split('\n')
  let current = null
  for (const raw of lines) {
    const line = raw.replace(/#.*$/, '').trimEnd()
    const trimmed = line.trim()
    if (current) {
      current += ` ${trimmed.replace(/\\$/, '').trim()}`
      if (!trimmed.endsWith('\\')) {
        commands.push(current.replace(/\s+/g, ' ').trim())
        current = null
      }
      continue
    }
    if (!trimmed.startsWith('rsync ')) continue
    const body = trimmed.replace(/\\$/, '').trim()
    if (trimmed.endsWith('\\')) current = body
    else commands.push(body)
  }
  if (current) commands.push(current.replace(/\s+/g, ' ').trim())
  return commands
}

function rsyncTokens(command) {
  return command.match(/(?:[^\s"']+|"(?:\\.|[^"])*"|'(?:\\.|[^'])*')+/g) ?? []
}

function unquote(token) {
  if (
    (token.startsWith('"') && token.endsWith('"')) ||
    (token.startsWith("'") && token.endsWith("'"))
  ) {
    return token.slice(1, -1)
  }
  return token
}

function rsyncDestination(command) {
  const tokens = rsyncTokens(command)
  return unquote(tokens[tokens.length - 1] ?? '')
}

function destLooksLive(dest) {
  return /(?:\$\{DEPLOY_PATH\}|\$DEPLOY_PATH|\$live|\/var\/www\/waytoai-pro)\/?$/.test(
    dest,
  )
}

function destLooksStage(dest) {
  return /(?:waytoai-pro\.next|\$\{STAGE_NAME\}|\$STAGE_NAME)/.test(dest)
}

function isRemoteRsync(command) {
  return /[\w.-]+@[\w.-]+:/.test(command) || /(?:^|\s)-e\s/.test(command)
}

function hasDelete(command) {
  return /(?:^|\s)--delete(?:-after|-before|-during)?(?:\s|$)/.test(command)
}

describe('official Deploy cannot leave the live site half-updated', () => {
  it('publishes provenance and reuses only a verified artifact before skipping checks', () => {
    const changes = namedJob(workflow, 'changes'), build = namedJob(workflow, 'build')
    expect(changes).toContain('actions: read')
    expect(changes).toContain('pull-requests: read')
    expect(changes).toContain('node scripts/ci/promotion.mjs select')
    expect(changes).toContain("if: steps.promotion.outputs.reuse == 'true'")
    expect(changes).toContain('artifact_run_id: ${{ steps.promotion.outputs.artifact_run_id }}')
    expect(changes).toContain('scripts/ci/*.node.mjs')
    for (const job of ['build', 'browser', 'ci-node20']) {
      expect(namedJob(workflow, job)).toContain("needs.changes.outputs.reuse != 'true'")
    }
    expect(build).toContain('id: dist')
    expect(build).toContain('node scripts/ci/promotion.mjs manifest')
    expect(build).toContain('DIST_ARTIFACT_ID: ${{ steps.dist.outputs.artifact-id }}')
    expect(build).toContain('DIST_ARTIFACT_DIGEST: ${{ steps.dist.outputs.artifact-digest }}')
    expect(build).toContain('name: release-metadata')
    expect(build).toContain('path: .audit/release-manifest.json')
  })

  it('gives CI jobs enough time for full validation and a cold 33MB CJK-font rsync', () => {
    expect(jobTimeoutMinutes(namedJob(workflow, 'ci-node20'))).toBe(15)
    expect(jobTimeoutMinutes(namedJob(workflow, 'build'))).toBe(15)
    expect(jobTimeoutMinutes(namedJob(workflow, 'browser'))).toBe(20)
    expect(jobTimeoutMinutes(namedJob(workflow, 'deploy'))).toBe(45)
  })

  it('runs Node 20 compatibility only when the scope requires it', () => {
    const node20 = namedJob(workflow, 'ci-node20')
    expect(node20).toMatch(/node-version:\s*'20\.19\.0'/)
    expect(node20).toMatch(/run:\s*npm ci/)
    expect(node20).toContain('run: npx vitest run --maxWorkers=1 && npm run test:blockhoops')
    expect(node20).toContain('NODE_OPTIONS: --max-old-space-size=4096')
    expect(node20).toMatch(/run:\s*npm run build/)
    expect(node20).toContain("needs.changes.outputs.compatibility == 'true'")
    expect(namedJob(workflow, 'deploy')).not.toMatch(/node-version:\s*'20\.19\.0'/)
    expect(namedJob(workflow, 'deploy')).toContain('needs: [changes, ci]')
    expect(namedJob(workflow, 'deploy')).toContain("needs.changes.outputs.build == 'true'")
    expect(namedJob(workflow, 'deploy')).toContain("!cancelled() && needs.ci.result == 'success'")
  })

  it('always reports the stable gate and fails closed on required job results', () => {
    const gate = namedJob(workflow, 'ci')
    expect(gate).toContain('name: Test & Build')
    expect(gate).toContain('if: always()')
    expect(gate).toContain('needs: [changes, build, browser, ci-node20]')
    expect(gate).toContain('NEEDS_JSON: ${{ toJSON(needs) }}')
    expect(gate).toContain('node scripts/ci/changes.mjs --gate')
    expect(workflow).not.toContain('paths-ignore:')
  })

  it('classifies the complete diff and runs site tests without Motion browser fixtures', () => {
    const changes = namedJob(workflow, 'changes'), build = namedJob(workflow, 'build')
    expect(changes).toContain('fetch-depth: 0')
    expect(changes).toContain('node scripts/ci/changes.mjs')
    expect(changes).toContain('inputs.full_validation')
    expect(build).toContain("needs.changes.outputs.build == 'true'")
    expect(build).toContain("needs.changes.outputs.scope == 'site'")
    expect(build).toContain('npx vitest run src')
    expect(build).toContain('npm run test:blockhoops')
    expect(build).toContain("needs.changes.outputs.blockhoops == 'true'")
    expect(build).toContain("needs.changes.outputs.scope == 'full'")
    expect(build).toContain('run: npx vitest run --maxWorkers=1 && npm run test:blockhoops')
    expect(build.match(/run: npm run test:i18n-dist/g)).toHaveLength(1)
  })

  it('parallelizes complete browser coverage against one shared artifact', () => {
    const browser = namedJob(workflow, 'browser')
    expect(browser).toContain("needs.changes.outputs.motion == 'true'")
    expect(browser).toContain('needs: [changes, build]')
    expect(browser).toContain('fail-fast: false')
    expect(browser).toContain('actions/download-artifact@v7')
    expect(browser).toContain('name: dist')
    expect(browser).toContain('cp dist/motion-prompt/components/catalog.json public/motion-prompt/components/catalog.json')
    expect(browser).not.toContain('npm run build')
    for (const suite of ['baseline', 'reduced', 'copy', 'daily-cn', 'daily-en', 'daily-tw']) expect(browser).toContain(`suite: ${suite}`)
    for (const locale of ['cn', 'en', 'zh-TW']) expect(browser).toContain(`locale: ${locale}`)
    expect(browser).toContain('MOTION_DAILY_LOCALES: ${{ matrix.locale }}')
    expect(browser).not.toContain('MOTION_DAILY_WIDTHS:')
    expect(browser).not.toContain('MOTION_DAILY_MODES:')
    expect(browser).toContain('name: browser-evidence-${{ matrix.suite }}')
  })

  it('decodes artifact reference text like browser fetch without altering the served bytes', async () => {
    const cwd = mkdtempSync(resolve(tmpdir(), 'ci-reference-'))
    const file = 'motion-prompt/code/primitives--toolbar-dynamic.txt'
    try {
      for (const tree of ['dist', 'public']) for (const folder of ['code', 'components']) {
        mkdirSync(resolve(cwd, tree, 'motion-prompt', folder), { recursive: true })
      }
      writeFileSync(resolve(cwd, 'dist/motion-prompt/components/catalog.json'), '[]\n')
      for (const bom of ['', '\ufeff']) {
        const bytes = Buffer.from(bom + '参考代码 😀\r\nconst marker = "\ufeff";\n')
        writeFileSync(resolve(cwd, 'dist', file), bytes)
        execFileSync('bash', ['-eu', '-c', jobStepRun(namedJob(workflow, 'browser'), 'Use reference data from the tested build')], { cwd })
        expect(readFileSync(resolve(cwd, 'public', file), 'utf8')).toBe(await new Response(bytes).text())
        expect(readFileSync(resolve(cwd, 'dist', file)).equals(bytes)).toBe(true)
      }
      expect(readFileSync(resolve(cwd, 'public/motion-prompt/components/catalog.json'), 'utf8')).toBe('[]\n')
    } finally { rmSync(cwd, { recursive: true, force: true }) }
  })

  it('keeps official Deploy host, user, path, and SSH secrets unchanged', () => {
    expect(workflow).toMatch(/^ {2}DEPLOY_HOST:\s*118\.25\.83\.245\s*$/m)
    expect(workflow).toMatch(/^ {2}DEPLOY_USER:\s*ubuntu\s*$/m)
    expect(workflow).toMatch(/^ {2}DEPLOY_PATH:\s*\/var\/www\/waytoai-pro\s*$/m)
    expect(workflow).toMatch(/secrets\.SSH_PRIVATE_KEY/)
    expect(workflow).toMatch(/secrets\.SSH_KNOWN_HOSTS/)
    expect(jobStepRun(namedJob(workflow, 'deploy'), 'Sync dist to server')).toMatch(
      /scripts\/deploy-sync\.sh/,
    )
  })

  it('does not rsync --delete into the live nginx docroot over the WAN', () => {
    const liveWanDeletes = rsyncCommands(resolveSyncSource()).filter((command) => {
      if (!hasDelete(command) || !isRemoteRsync(command)) return false
      return destLooksLive(rsyncDestination(command))
    })
    expect(liveWanDeletes).toEqual([])
  })

  it('does not publish with mv --exchange', () => {
    expect(resolveSyncSource()).not.toMatch(/\bmv\b[\s\S]{0,80}--exchange\b/)
  })

  it('stages the new tree, then publishes into the existing docroot', () => {
    const source = resolveSyncSource()
    expect(source).toMatch(/waytoai-pro\.next/)
    expect(source).toMatch(/\$stage\/index\.html/)

    const commands = rsyncCommands(source)
    const wanStage = commands.filter(
      (command) => isRemoteRsync(command) && destLooksStage(rsyncDestination(command)),
    )
    expect(wanStage.length).toBeGreaterThan(0)
    expect(wanStage.every(hasDelete)).toBe(true)

    const localLive = commands.filter(
      (command) => !isRemoteRsync(command) && destLooksLive(rsyncDestination(command)),
    )
    expect(localLive.length).toBeGreaterThan(0)

    const htmlCheckAt = source.search(/\$stage\/index\.html/)
    const firstLiveAt = source.search(/rsync\b[^\n]*\$live/)
    expect(htmlCheckAt).toBeGreaterThan(-1)
    expect(firstLiveAt).toBeGreaterThan(htmlCheckAt)

    const liveDeletes = localLive.filter(hasDelete)
    expect(liveDeletes.length).toBeGreaterThan(0)
    expect(liveDeletes.every((command) => command.includes('--delete-after'))).toBe(
      true,
    )
  })

  it('keeps the staging tree after publish so the next WAN rsync is incremental', () => {
    const source = resolveSyncSource()
    expect(source).not.toMatch(/rm\s+-rf\s+"\$stage"/)
    expect(source).not.toMatch(/rm\s+-rf\s+\$stage\b/)
    expect(source).toMatch(/\$stage\/index\.html/)
  })

  it('compares WAN rsync by checksum so CI artifact mtimes do not resend fonts', () => {
    const wanStage = rsyncCommands(resolveSyncSource()).filter(
      (command) => isRemoteRsync(command) && destLooksStage(rsyncDestination(command)),
    )
    expect(wanStage.length).toBeGreaterThan(0)
    expect(wanStage.every((command) => command.includes('--checksum'))).toBe(true)
  })

  it('does not zlib-compress already-compressed WAN assets', () => {
    const wanStage = rsyncCommands(resolveSyncSource()).filter(
      (command) => isRemoteRsync(command) && destLooksStage(rsyncDestination(command)),
    )
    expect(wanStage.length).toBeGreaterThan(0)
    expect(
      wanStage.every((command) => {
        const skip = command.match(/--skip-compress=(\S+)/)
        if (!skip) return false
        const list = skip[1].toLowerCase()
        return ['woff', 'woff2', 'png', 'jpg', 'jpeg', 'webp'].every((ext) =>
          list.split('/').includes(ext),
        )
      }),
    ).toBe(true)
  })

  it('does not reintroduce gzip on in the versioned nginx vhost', () => {
    const vhost = readFileSync(resolve(root, 'deploy/nginx/waytoai-pro.conf'), 'utf8')
    expect(vhost).not.toMatch(/^\s*gzip\s+on\s*;/m)
  })
})
