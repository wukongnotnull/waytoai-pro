import { describe, expect, it } from 'vitest'
import {
  GH_AUTH_EXIT_CODE,
  SYNC_FAILURE,
  classifyGhFailure,
  formatSyncFailure,
  noDmgAssetFailure,
} from './gh-diagnostics.js'

/**
 * Every string below was captured from gh 2.86.0 rather than invented, so
 * these tests fail if the classifier drifts away from what gh actually says.
 */
const REAL_OUTPUT = {
  noAuthConfigured: {
    exitCode: 4,
    stderr:
      'To get started with GitHub CLI, please run:  gh auth login\n' +
      'Alternatively, populate the GH_TOKEN environment variable with a GitHub API authentication token.',
  },
  badCredentials: {
    exitCode: 1,
    stderr: '{\n  "message": "Bad credentials",\n  "status": "401"\n}gh: Bad credentials (HTTP 401)',
  },
  proxyRefused: {
    exitCode: 1,
    stderr:
      'Get "https://api.github.com/repos/wukongnotnull/Qnoto/releases/latest": ' +
      'proxyconnect tcp: dial tcp 127.0.0.1:9: connect: connection refused',
  },
  dnsFailure: {
    exitCode: 1,
    stderr: 'Get "https://api.github.com/repos/x/y/releases/latest": dial tcp: lookup api.github.com: no such host',
  },
}

describe('classifyGhFailure: the four failure modes are told apart', () => {
  it('gh not installed → ENOENT from spawn', () => {
    const f = classifyGhFailure({ spawnError: { code: 'ENOENT' } })
    expect(f.kind).toBe(SYNC_FAILURE.GH_MISSING)
    expect(f.summary).toMatch(/not installed/i)
    expect(f.hint.join('\n')).toMatch(/brew install gh/)
  })

  it('gh not authenticated → exit 4 with the "gh auth login" prompt', () => {
    const f = classifyGhFailure(REAL_OUTPUT.noAuthConfigured)
    expect(f.kind).toBe(SYNC_FAILURE.GH_UNAUTHENTICATED)
    expect(f.summary).toMatch(/not authenticated/i)
    expect(f.hint.join('\n')).toMatch(/gh auth login/)
  })

  it('gh authenticated with a dead token → HTTP 401 is still an auth problem', () => {
    expect(classifyGhFailure(REAL_OUTPUT.badCredentials).kind).toBe(SYNC_FAILURE.GH_UNAUTHENTICATED)
  })

  it('network unreachable → transport errors, not auth errors', () => {
    for (const sample of [REAL_OUTPUT.proxyRefused, REAL_OUTPUT.dnsFailure]) {
      const f = classifyGhFailure(sample)
      expect(f.kind).toBe(SYNC_FAILURE.NETWORK_UNREACHABLE)
      expect(f.summary).toMatch(/api\.github\.com/)
      expect(f.hint.join('\n')).toMatch(/proxy/i)
    }
  })

  it('no dmg in the release → attributed upstream, not to the local machine', () => {
    const f = noDmgAssetFailure(new Error('Latest Qnoto release has no dmg asset'))
    expect(f.kind).toBe(SYNC_FAILURE.NO_DMG_ASSET)
    expect(f.hint.join('\n')).toMatch(/wukongnotnull\/Qnoto/)
  })

  it('the four modes produce four distinct kinds', () => {
    const kinds = new Set([
      classifyGhFailure({ spawnError: { code: 'ENOENT' } }).kind,
      classifyGhFailure(REAL_OUTPUT.noAuthConfigured).kind,
      classifyGhFailure(REAL_OUTPUT.proxyRefused).kind,
      noDmgAssetFailure(new Error('no dmg')).kind,
    ])
    expect(kinds.size).toBe(4)
  })

  it('falls back to a described exit code rather than a bare stack trace', () => {
    const f = classifyGhFailure({ exitCode: 7, stderr: 'something new gh started printing' })
    expect(f.kind).toBe(SYNC_FAILURE.GH_FAILED)
    expect(f.summary).toMatch(/exited with code 7/)
  })

  it('uses gh’s documented auth exit code', () => {
    expect(GH_AUTH_EXIT_CODE).toBe(4)
  })
})

describe('formatSyncFailure: prebuild stops, predev keeps going', () => {
  const failure = classifyGhFailure({ spawnError: { code: 'ENOENT' } })

  it('strict (prebuild) says the build is being refused', () => {
    const out = formatSyncFailure(failure, { strict: true })
    expect(out).toContain('✖')
    expect(out).toMatch(/Refusing to build/)
    expect(out).toMatch(/404/)
  })

  it('optional (predev) with a previously synced dmg says it is carrying on', () => {
    const out = formatSyncFailure(failure, {
      strict: false,
      existingFile: { path: 'public/downloads/qnoto.dmg', description: '2.6 MB, synced earlier' },
    })
    expect(out).toContain('⚠')
    expect(out).toMatch(/Continuing with the dmg already at public\/downloads\/qnoto\.dmg/)
    expect(out).toMatch(/2\.6 MB/)
    expect(out).not.toMatch(/Refusing to build/)
  })

  it('optional (predev) with no dmg still continues, and says what breaks', () => {
    const out = formatSyncFailure(failure, { strict: false, existingFile: null })
    expect(out).toMatch(/Continuing without a dmg/)
    expect(out).toMatch(/download button will 404 in dev/)
    expect(out).not.toMatch(/Refusing to build/)
  })

  it('always leads with the diagnosis and the fix', () => {
    const out = formatSyncFailure(failure, { strict: true })
    expect(out.split('\n')[0]).toMatch(/gh\) is not installed/)
    expect(out).toMatch(/gh auth login/)
  })
})
