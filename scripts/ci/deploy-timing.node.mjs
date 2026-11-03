import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const deploy = resolve('scripts/deploy-sync.sh')
function runFixture(failPhase = '') {
  const cwd = mkdtempSync(join(tmpdir(), 'deploy-timing-'))
  for (const directory of ['bin', 'scripts', 'dist/assets', 'remote', 'live']) mkdirSync(join(cwd, directory), { recursive: true })
  writeFileSync(join(cwd, 'dist/index.html'), 'new page')
  writeFileSync(join(cwd, 'dist/assets/app.js'), 'new asset')
  writeFileSync(join(cwd, 'live/index.html'), 'previous page')
  writeFileSync(join(cwd, 'scripts/check-artifact-safety.mjs'), `
import { appendFileSync } from 'node:fs';
appendFileSync(process.env.FIXTURE_LOG, JSON.stringify({command:'check'})+'\\n');
if(process.env.FAIL_PHASE==='artifact_check') process.exit(19);
`)
  writeFileSync(join(cwd, 'bin/ssh'), `#!${process.execPath}
import { readFileSync, appendFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const args=process.argv.slice(2), script=readFileSync(0,'utf8').replaceAll('$HOME','$FIXTURE_REMOTE');
const phase=script.includes('stage/index.html')?'publish':'prepare';
appendFileSync(process.env.FIXTURE_LOG,JSON.stringify({command:'ssh',phase,args})+'\\n');
if(process.env.FAIL_PHASE==='ssh_prepare'&&phase==='prepare') process.exit(22);
const result=spawnSync('bash',['-c',args.at(-1)],{input:script,encoding:'utf8'});
process.stdout.write(result.stdout??'');process.stderr.write(result.stderr??'');process.exit(result.status??1);
`, { mode: 0o755 })
  writeFileSync(join(cwd, 'bin/rsync'), `#!${process.execPath}
import { appendFileSync, cpSync } from 'node:fs';
import { join } from 'node:path';
const args=process.argv.slice(2),wan=args.at(-1).includes('@');
const phase=wan?'wan_sync':args.includes('--delete-after')?'final':'assets';
appendFileSync(process.env.FIXTURE_LOG,JSON.stringify({command:'rsync',phase,args})+'\\n');
if(process.env.FAIL_PHASE===phase)process.exit(phase==='wan_sync'?23:24);
const target=wan?join(process.env.FIXTURE_REMOTE,'waytoai-pro.next'):args.at(-1);
cpSync(args.at(-2),target,{recursive:true,filter:source=>phase!=='assets'||!source.endsWith('.html')});
if(args.includes('--stats'))console.log('Total transferred file size: 18 bytes\\nTotal bytes sent: 123\\nTotal bytes received: 45');
`, { mode: 0o755 })
  const result = spawnSync('bash', [deploy], { cwd, encoding: 'utf8', env: { ...process.env,
    PATH: `${join(cwd, 'bin')}:${process.env.PATH}`, DEPLOY_HOST: 'example.invalid', DEPLOY_USER: 'fixture',
    DEPLOY_PATH: join(cwd, 'live'), FIXTURE_REMOTE: join(cwd, 'remote'), FIXTURE_LOG: join(cwd, 'commands.jsonl'),
    FAIL_PHASE: failPhase, GITHUB_STEP_SUMMARY: join(cwd, 'summary.md') } })
  const timings = result.stdout.split('\n').map(line => /^DEPLOY_TIMING scope=(runner|server) phase=(\w+) seconds=(\d+) exit_code=(\d+)$/.exec(line))
    .filter(Boolean).map(([, scope, phase, seconds, exitCode]) => ({ scope, phase, seconds: Number(seconds), exitCode: Number(exitCode) }))
  return { cwd, result, timings, commands: readFileSync(join(cwd, 'commands.jsonl'), 'utf8').trim().split('\n').map(JSON.parse),
    summary: existsSync(join(cwd, 'summary.md')) ? readFileSync(join(cwd, 'summary.md'), 'utf8') : '',
    close: () => rmSync(cwd, { recursive: true, force: true }) }
}

test('deploy reports all timed phases and transfer stats while preserving staging and publish order', () => {
  const f = runFixture()
  try {
    assert.equal(f.result.status, 0, f.result.stderr)
    assert.deepEqual(f.timings.filter(t => t.scope === 'runner').map(t => t.phase),
      ['artifact_check', 'ssh_prepare', 'wan_sync', 'remote_publish', 'total'])
    assert.deepEqual(f.timings.filter(t => t.scope === 'server').map(t => t.phase), ['assets', 'final'])
    assert(f.timings.every(t => t.exitCode === 0 && t.seconds >= 0))
    assert.deepEqual(f.commands.map(c => c.command + (c.phase ? '/' + c.phase : '')),
      ['check', 'ssh/prepare', 'rsync/wan_sync', 'ssh/publish', 'rsync/assets', 'rsync/final'])
    const wan = f.commands.find(c => c.phase === 'wan_sync')
    for (const argument of ['--checksum', '--delete', '--stats']) assert(wan.args.includes(argument))
    assert(f.commands.filter(c => c.command === 'ssh').every(c => c.args.includes('StrictHostKeyChecking=yes')))
    assert.match(f.result.stdout, /Total bytes sent: 123/)
    for (const phase of ['artifact_check', 'ssh_prepare', 'wan_sync', 'remote_publish', 'total']) assert(f.summary.includes(phase))
    assert.equal(readFileSync(join(f.cwd, 'live/index.html'), 'utf8'), 'new page')
    assert(existsSync(join(f.cwd, 'remote/waytoai-pro.next/index.html')))
  } finally { f.close() }
})

for (const [phase, status, lastCommand] of [['artifact_check', 19, 'check'], ['ssh_prepare', 22, 'ssh'],
  ['wan_sync', 23, 'rsync'], ['assets', 24, 'rsync'], ['final', 24, 'rsync']]) {
  test(`failure at ${phase} records its original status and stops later work`, () => {
    const f = runFixture(phase)
    try {
      assert.equal(f.result.status, status, f.result.stderr)
      assert.equal(f.commands.at(-1).command, lastCommand)
      assert.equal(f.timings.at(-1)?.phase, 'total')
      assert.equal(f.timings.at(-1)?.exitCode, status)
      const failed = f.timings.find(t => t.phase === phase)
      assert.equal(failed?.exitCode, status)
      assert(f.summary.includes(`| ${status} |`))
      if (['artifact_check', 'ssh_prepare', 'wan_sync'].includes(phase)) {
        assert(!f.commands.some(c => c.phase === 'publish'))
        assert.equal(readFileSync(join(f.cwd, 'live/index.html'), 'utf8'), 'previous page')
      }
      if (phase === 'assets') assert(!f.commands.some(c => c.phase === 'final'))
    } finally { f.close() }
  })
}
