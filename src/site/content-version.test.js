import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { describe, expect, it } from 'vitest'

describe('public asset content versions in native Node', () => {
  it.each(['src/site/content-version.mjs', '.astro/chunks/prerender/content-version.mjs'])(
    'reads current bytes without stale hash caching from %s', relative => {
      const root = mkdtempSync(join(tmpdir(), 'loading-asset-version-'))
      try {
        const helper = join(root, relative), asset = join(root, 'public/probe.js')
        mkdirSync(dirname(helper), { recursive: true })
        mkdirSync(dirname(asset), { recursive: true })
        copyFileSync(new URL('./content-version.js', import.meta.url), helper)
        writeFileSync(asset, 'first release')
        const code = `
          import { writeFileSync } from 'node:fs';
          import { versionedPublicAsset } from ${JSON.stringify(pathToFileURL(helper).href)};
          const first = versionedPublicAsset('/probe.js');
          const repeat = versionedPublicAsset('/probe.js');
          writeFileSync(${JSON.stringify(asset)}, 'next release');
          const next = versionedPublicAsset('/probe.js');
          console.log(JSON.stringify({first,repeat,next}));
        `
        const relocated = relative.startsWith('.astro/')
        const output = execFileSync(process.execPath, ['--input-type=module', '-e', code], {
          cwd: relocated ? root : tmpdir(), encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
        })
        const result = JSON.parse(output)
        expect(result.first).toMatch(/^\/probe\.js\?v=[a-f0-9]{12}$/)
        expect(result.repeat).toBe(result.first)
        expect(result.next).not.toBe(result.first)
        expect(new URL(result.next, 'https://waytoai.cn').pathname).toBe('/probe.js')
      } finally { rmSync(root, { recursive: true, force: true }) }
    },
  )
})
