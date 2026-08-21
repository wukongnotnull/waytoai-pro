/**
 * Turn a failed `gh` invocation into a diagnosis a human can act on.
 *
 * The Qnoto dmg sync used to let every one of these surface as the same raw
 * execFileSync stack trace, which says nothing about which of four unrelated
 * problems you have. The matchers below are written against output captured
 * from gh 2.86.0:
 *
 *   gh not installed      spawn ENOENT
 *   gh not authenticated  exit 4, "To get started with GitHub CLI, please run:  gh auth login"
 *                         exit 1, "gh: Bad credentials (HTTP 401)"
 *   network unreachable   exit 1, 'Get "https://api.github.com/...": dial tcp ... connection refused'
 *   no dmg in the release  raised by pickLatestDmgAsset, not by gh
 */

export const GH_AUTH_EXIT_CODE = 4

export const SYNC_FAILURE = {
  GH_MISSING: 'gh-missing',
  GH_UNAUTHENTICATED: 'gh-unauthenticated',
  NETWORK_UNREACHABLE: 'network-unreachable',
  NO_DMG_ASSET: 'no-dmg-asset',
  GH_FAILED: 'gh-failed',
}

const NETWORK_SIGNS = [
  'dial tcp',
  'no such host',
  'connection refused',
  'network is unreachable',
  'i/o timeout',
  'tls handshake timeout',
  'proxyconnect',
  'certificate is not trusted',
  'context deadline exceeded',
  'eof',
]

const AUTH_SIGNS = [
  'gh auth login',
  'bad credentials',
  'requires authentication',
  'http 401',
  'must be authenticated',
  'gh_token',
]

/**
 * @param {{ spawnError?: { code?: string }, exitCode?: number|null, signal?: string|null, stderr?: string }} result
 * @returns {{ kind: string, summary: string, hint: string[] }}
 */
export function classifyGhFailure(result = {}) {
  const { spawnError, exitCode, signal, stderr = '' } = result
  const text = String(stderr).toLowerCase()

  if (spawnError?.code === 'ENOENT') {
    return {
      kind: SYNC_FAILURE.GH_MISSING,
      summary: 'GitHub CLI (gh) is not installed, or is not on PATH.',
      hint: [
        'Install it:  brew install gh   (macOS)',
        '             https://github.com/cli/cli#installation   (other platforms)',
        'Then authenticate:  gh auth login',
      ],
    }
  }

  if (spawnError) {
    return {
      kind: SYNC_FAILURE.GH_FAILED,
      summary: `Could not run gh: ${spawnError.code ?? spawnError.message ?? 'unknown spawn error'}.`,
      hint: ['Check that gh is executable and that PATH is what you expect.'],
    }
  }

  // gh reserves exit 4 for authentication problems; the 401 path exits 1.
  if (exitCode === GH_AUTH_EXIT_CODE || AUTH_SIGNS.some((s) => text.includes(s))) {
    return {
      kind: SYNC_FAILURE.GH_UNAUTHENTICATED,
      summary: 'GitHub CLI (gh) is installed but not authenticated.',
      hint: [
        'Sign in:  gh auth login',
        'Or export a token with public_repo scope:  export GH_TOKEN=…',
        'Check what gh currently sees:  gh auth status',
      ],
    }
  }

  if (NETWORK_SIGNS.some((s) => text.includes(s))) {
    return {
      kind: SYNC_FAILURE.NETWORK_UNREACHABLE,
      summary: 'Could not reach api.github.com.',
      hint: [
        'Check your connection, VPN, or proxy (HTTPS_PROXY / HTTP_PROXY).',
        'Verify by hand:  gh api rate_limit',
      ],
    }
  }

  if (signal) {
    return {
      kind: SYNC_FAILURE.GH_FAILED,
      summary: `gh was terminated by signal ${signal}.`,
      hint: ['Re-run the sync:  npm run sync:qnoto-dmg'],
    }
  }

  return {
    kind: SYNC_FAILURE.GH_FAILED,
    summary: `gh exited with code ${exitCode}.`,
    hint: ['Re-run the same call by hand to see the full output:  gh api rate_limit'],
  }
}

/** The one failure that is not gh's fault: the release itself has no dmg. */
export function noDmgAssetFailure(error) {
  return {
    kind: SYNC_FAILURE.NO_DMG_ASSET,
    summary: error?.message ?? 'Latest Qnoto release has no dmg asset',
    hint: [
      'The upstream release exists but publishes no .dmg, so there is nothing to ship.',
      'Check what it does publish:  gh release view --repo wukongnotnull/Qnoto',
      'This needs fixing upstream in wukongnotnull/Qnoto, not here.',
    ],
  }
}

/**
 * Render a diagnosis for the terminal.
 *
 * `strict` (prebuild) states that the build is stopping; the optional path
 * (predev) states what the dev server will do instead, which depends on
 * whether a previously synced dmg is sitting on disk.
 */
export function formatSyncFailure(failure, { strict, existingFile = null } = {}) {
  const lines = []
  lines.push(`${strict ? '✖' : '⚠'} Qnoto dmg sync failed: ${failure.summary}`)
  for (const hint of failure.hint) lines.push(`    ${hint}`)
  lines.push('')
  if (strict) {
    lines.push('  Refusing to build: the site would ship a download button that 404s.')
    lines.push('  (scripts/assert-i18n-dist.mjs also requires downloads/qnoto.dmg.)')
  } else if (existingFile) {
    lines.push(`  Continuing with the dmg already at ${existingFile.path} (${existingFile.description}).`)
    lines.push('  It may be out of date. `npm run build` will still refuse to use a stale or missing file.')
  } else {
    lines.push('  Continuing without a dmg — the Qnoto download button will 404 in dev.')
    lines.push('  `npm run build` will fail until this is fixed.')
  }
  return lines.join('\n')
}
