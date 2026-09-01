import { existsSync, readFileSync } from 'node:fs'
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

function rsyncDeletesLiveDocroot(source) {
  return rsyncCommands(source).some((command) => {
    if (!/(?:^|\s)--delete(?:\s|$)/.test(command)) return false
    return /:\$\{DEPLOY_PATH\}\/?["'\s]*$/.test(command)
  })
}

describe('official Deploy cannot leave the live site half-updated', () => {
  it('gives the Deploy job more than 15 minutes for a cold 33MB CJK-font rsync', () => {
    expect(jobTimeoutMinutes(namedJob(workflow, 'ci'))).toBe(15)
    expect(jobTimeoutMinutes(namedJob(workflow, 'deploy'))).toBe(45)
  })

  it('does not rsync --delete into the live nginx docroot', () => {
    expect(rsyncDeletesLiveDocroot(resolveSyncSource())).toBe(false)
  })

  it('stages the new tree, then atomically swaps it onto the live path', () => {
    const source = resolveSyncSource()
    expect(source).toMatch(/waytoai-pro\.next/)
    expect(source).toMatch(/mv --exchange/)
    expect(source).toMatch(/\$\{DEPLOY_PATH\}|\$live/)
  })
})
