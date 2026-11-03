import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { dev, preview } from 'astro'
import config from '../../../astro.config.mjs'

const code = readFileSync(new URL('../../../public/motion-prompt/code/web-motion--underline-styles.txt', import.meta.url), 'utf8')
const fixtures = {
  '/motion-prompt/code/web-motion--underline-styles.txt': code,
  '/motion-prompt/lucian/code/373.txt': code,
  '/motion-prompt/api/v1/zh-CN/e/1.txt': '// 中文注释：保持原文 · 繁體中文 — 공통 테마 토큰\n',
  '/motion-prompt/components/licenses/fixture.txt': 'Copyright © 示例作者\n',
  '/motion-prompt/assets/fixture.css': 'body { color: red; }\n',
  '/unrelated.txt': 'unrelated text\n',
}

describe.each(['dev', 'preview'])('Motion Prompt text encoding on Astro %s', (mode) => {
  let root, server, base

  beforeAll(async () => {
    root = mkdtempSync(join(tmpdir(), 'motion-text-encoding-'))
    mkdirSync(join(root, 'src/dev'), { recursive: true })
    writeFileSync(join(root, 'src/dev/design-system.astro'), '<html><body>fixture</body></html>')
    for (const output of ['public', 'dist']) {
      for (const [path, text] of Object.entries(fixtures)) {
        const file = join(root, output, path)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, text)
      }
    }
    const dir = pathToFileURL(join(root, 'dist') + '/')
    const completeBuild = async () => {
      for (const integration of config.integrations) {
        await integration.hooks['astro:build:done']?.({ dir, logger: { info() {} } })
      }
    }
    // Exercise the actual build hook, including repeated builds against the same output.
    await completeBuild()
    await completeBuild()
    const options = { ...config, root: pathToFileURL(root + '/'), configFile: false,
      logLevel: 'silent', server: { host: '127.0.0.1', port: 0 } }
    if (mode === 'dev') {
      server = await dev(options)
    } else {
      server = await preview(options)
    }
    base = `http://127.0.0.1:${mode === 'dev' ? server.address.port : server.server.address().port}`
  })

  afterAll(async () => {
    if (server) await server.stop()
    if (root) rmSync(root, { recursive: true, force: true })
  })

  it.each(Object.keys(fixtures).filter(path => path.startsWith('/motion-prompt/') && path.endsWith('.txt')))(
    'declares UTF-8 and preserves the decoded source of %s', async (path) => {
      const response = await fetch(base + path + '?download=1')
      expect(response.status).toBe(200)
      if (mode === 'dev') expect(response.headers.get('content-type')).toBe('text/plain; charset=utf-8')
      const actual = Buffer.from(await response.arrayBuffer())
      const expected = Buffer.from(fixtures[path])
      expect(actual).toEqual(mode === 'preview' ? Buffer.concat([Buffer.from('\ufeff'), expected]) : expected)
      const decoded = await (await fetch(base + path)).text()
      expect(decoded).toBe(fixtures[path])
      expect(readFileSync(join(root, 'public', path))).toEqual(expected)
    },
  )

  it('preserves HEAD, ETag revalidation and byte ranges on reference code', async () => {
    const url = base + '/motion-prompt/code/web-motion--underline-styles.txt'
    const head = await fetch(url, { method: 'HEAD' })
    expect(head.status).toBe(200)
    if (mode === 'dev') expect(head.headers.get('content-type')).toBe('text/plain; charset=utf-8')
    const expected = Buffer.from((mode === 'preview' ? '\ufeff' : '') + code)
    expect(head.headers.get('content-length')).toBe(String(expected.length))
    expect(await head.text()).toBe('')
    const etag = head.headers.get('etag')
    expect(etag).toBeTruthy()
    const cached = await fetch(url, { headers: { 'If-None-Match': etag } })
    expect(cached.status).toBe(304)
    const range = await fetch(url, { headers: { Range: 'bytes=0-63' } })
    expect(range.status).toBe(206)
    expect(Buffer.from(await range.arrayBuffer())).toEqual(expected.subarray(0, 64))
  })

  it('keeps non-text MIME types, unrelated text and missing-file status', async () => {
    const css = await fetch(base + '/motion-prompt/assets/fixture.css')
    expect(css.headers.get('content-type')).toMatch(/^text\/css\b/)
    expect(await css.text()).toBe(fixtures['/motion-prompt/assets/fixture.css'])
    expect(readFileSync(join(root, 'dist/motion-prompt/assets/fixture.css'), 'utf8')).toBe(fixtures['/motion-prompt/assets/fixture.css'])
    const unrelated = await fetch(base + '/unrelated.txt')
    expect(unrelated.headers.get('content-type')).toBe('text/plain')
    expect(readFileSync(join(root, 'dist/unrelated.txt'), 'utf8')).toBe(fixtures['/unrelated.txt'])
    expect((await fetch(base + '/motion-prompt/code/missing.txt')).status).toBe(404)
  })
})
