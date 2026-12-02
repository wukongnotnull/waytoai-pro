import { afterEach, expect, it } from 'vitest'
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { createServer } from 'node:http'
import { exportPopularity, loadCatalogRefs } from './popularity.mjs'

const now = Date.parse('2026-11-03T01:00:00.000Z')
const start = now - 30 * 86400000
const websiteId = 'f722ce70-08df-4e28-86e9-b61db7a3aec8'
const refs = ['ui--accordion', 'motion--fade-in']
const dirs = []
afterEach(async () => { await Promise.all(dirs.splice(0).map(dir => rm(dir, { recursive: true, force: true }))) })
async function output() { const dir = await mkdtemp(join(tmpdir(), 'motion-popularity-')); dirs.push(dir); return join(dir, 'popularity.json') }
function event(id, ref = refs[0], kind = 'prompt', date = now - 1000) {
  return { websiteId, eventId: id, eventName: 'motion-copy', eventProperties: [
    { dataKey: 'ref', dataType: 1, stringValue: ref, numberValue: null, dateValue: null, createdAt: new Date(date).toISOString() },
    { dataKey: 'kind', dataType: 1, stringValue: kind, numberValue: null, dateValue: null, createdAt: new Date(date).toISOString() },
  ] }
}
function api(rows, inspect = () => {}) {
  return async (url, options) => {
    inspect(new URL(url), options)
    if (new URL(url).pathname === '/api/auth/login') return Response.json({ token: 'private-fixture-token' })
    const page = Number(new URL(url).searchParams.get('page'))
    const pageSize = Number(new URL(url).searchParams.get('pageSize'))
    return Response.json({ data: rows.slice((page - 1) * pageSize, page * pageSize), count: rows.length, page, pageSize })
  }
}
const config = { baseUrl: 'http://127.0.0.1:3000', websiteId, username: 'fixture-reader', password: 'fixture-secret' }
const run = (file, fetchImpl, extra = {}) => exportPopularity({ ...config, outputPath: file, knownRefs: refs, now, fetchImpl, ...extra })

it('authenticates and sums both copy kinds across pages and languages in an exact rolling window', async () => {
  const file = await output(), calls = []
  const rows = [event('1'), event('2', refs[0], 'code'), event('3', refs[1]), event('4', 'unknown--ref'), event('5', refs[0], 'view'), event('6', refs[0], 'prompt', start - 1), event('7', refs[0], 'prompt', now + 1), event('8', refs[1], 'code', start)]
  const snapshot = await run(file, api(rows, (url, options) => calls.push({ url, options })), { pageSize: 3 })
  expect(snapshot).toEqual({ version: 1, generatedAt: new Date(now).toISOString(), windowDays: 30, scores: { [refs[0]]: 2, [refs[1]]: 2 } })
  expect(JSON.parse(await readFile(file, 'utf8'))).toEqual(snapshot)
  expect(JSON.parse(calls[0].options.body)).toEqual({ username: config.username, password: config.password })
  for (const { url, options } of calls.slice(1)) {
    expect(url.pathname).toBe(`/api/websites/${websiteId}/event-data`)
    expect(Object.fromEntries(url.searchParams)).toEqual({ startAt: String(start), endAt: String(now), event: 'motion-copy', page: expect.any(String), pageSize: '3' })
    expect(options.headers.Authorization).toBe('Bearer private-fixture-token')
    expect(options.signal).toBeInstanceOf(AbortSignal)
    expect(options.redirect).toBe('error')
  }
  expect((await readdir(join(file, '..')))).toEqual(['popularity.json'])
  expect(await readFile(file, 'utf8')).not.toMatch(/private|fixture|eventId|websiteId|eventProperties/)
})

it('writes real zero scores on an empty API response without inventing prior copies', async () => {
  const file = await output()
  expect(await run(file, api([]))).toEqual({ version: 1, generatedAt: new Date(now).toISOString(), windowDays: 30, scores: { [refs[0]]: 0, [refs[1]]: 0 } })
})

it('loads both a source checkout and the active published artifact, including future additions', async () => {
  const sourceRefs = await loadCatalogRefs(process.cwd())
  expect(sourceRefs.length).toBeGreaterThan(392)
  expect(new Set(sourceRefs).size).toBe(sourceRefs.length)
  const file = await output(), root = join(file, '..')
  await mkdir(join(root, 'motion-prompt/assets'), { recursive: true })
  const put = (name, body) => writeFile(join(root, 'motion-prompt/assets', name + '.js'), body)
  await put('catalog', 'window.MP_CATALOG={elements:[{pack:"ui",slug:"accordion"}]}')
  await put('lucian-catalog', 'window.MP_CATALOG.elements.push({pack:"motion",slug:"fade-in"})')
  await put('components-catalog', 'window.MP_CATALOG.elements.push({ref:"new--daily-component"})')
  await put('shotcraft-catalog', 'window.MP_CATALOG.elements.push({ref:"shotcraft--flash-cut"})')
  expect(await loadCatalogRefs(root)).toEqual([...refs, 'new--daily-component', 'shotcraft--flash-cut'])
  await put('components-catalog', 'window.MP_CATALOG.elements.push({ref:"new--tomorrow-component"})')
  expect(await loadCatalogRefs(root)).toEqual([...refs, 'new--tomorrow-component', 'shotcraft--flash-cut'])
})

it('uses real loopback HTTP for authentication and the pinned paged event-data response', async () => {
  const received = [], rows = [event('http-1'), event('http-2', refs[0], 'code'), event('http-3', refs[1])]
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost'); let body = ''
    for await (const chunk of req) body += chunk
    received.push({ path: url.pathname, query: Object.fromEntries(url.searchParams), auth: req.headers.authorization, body })
    res.setHeader('Content-Type', 'application/json')
    if (url.pathname === '/api/auth/login') res.end(JSON.stringify({ token: 'loopback-token' }))
    else {
      const page = Number(url.searchParams.get('page')), pageSize = Number(url.searchParams.get('pageSize'))
      res.end(JSON.stringify({ data: rows.slice((page - 1) * pageSize, page * pageSize), count: rows.length, page, pageSize }))
    }
  })
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve) })
  try {
    const result = await run(await output(), fetch, { baseUrl: `http://127.0.0.1:${server.address().port}`, pageSize: 2 })
    expect(result.scores).toEqual({ [refs[0]]: 2, [refs[1]]: 1 })
    expect(received).toHaveLength(3)
    expect(JSON.parse(received[0].body)).toEqual({ username: config.username, password: config.password })
    expect(received[1].auth).toBe('Bearer loopback-token')
    expect(received[2].query).toMatchObject({ page: '2', event: 'motion-copy', startAt: String(start), endAt: String(now) })
  } finally { await new Promise(resolve => server.close(resolve)) }
})

it.each([
  ['HTTP failure', async () => new Response('secret response must not reach logs', { status: 503 })],
  ['invalid JSON', async () => new Response('not json')],
  ['missing token', async () => Response.json({ user: {} })],
  ['malformed pagination', api([], () => {}), { pageSize: 0 }],
  ['unknown website response', api([{ ...event('1'), websiteId: 'another-site' }])],
  ['unexpected event', api([{ ...event('1'), eventName: 'another-event' }])],
  ['malformed properties', api([{ ...event('1'), eventProperties: null }])],
  ['invalid time', api([{ ...event('1'), eventProperties: [{ dataKey: 'ref', stringValue: refs[0], dataType: 1, createdAt: 'bad' }] }])],
  ['duplicate event pagination', api([event('same'), event('same')]), { pageSize: 1 }],
])('keeps the byte-identical last good file after %s', async (_label, fetchImpl, extra) => {
  const file = await output(), lastGood = '{"last":"good"}\n'
  await writeFile(file, lastGood)
  await expect(run(file, fetchImpl, extra)).rejects.toThrow()
  expect(await readFile(file, 'utf8')).toBe(lastGood)
  expect(await readdir(join(file, '..'))).toEqual(['popularity.json'])
})

it('rejects drifting counts, truncated pages and unbounded results instead of publishing partial totals', async () => {
  for (const response of [
    page => ({ data: [event(String(page))], count: page === 1 ? 2 : 3, page, pageSize: 1 }),
    page => ({ data: [], count: 1, page, pageSize: 1 }),
    page => ({ data: [event(String(page))], count: 500001, page, pageSize: 1 }),
  ]) {
    const file = await output()
    const fetchImpl = async url => new URL(url).pathname.endsWith('/login') ? Response.json({ token: 'secret' }) : Response.json(response(Number(new URL(url).searchParams.get('page'))))
    await expect(run(file, fetchImpl, { pageSize: 1 })).rejects.toThrow()
  }
})

it('aborts a stalled request and keeps the previous snapshot', async () => {
  const file = await output(); await writeFile(file, 'last-good')
  const fetchImpl = (_url, { signal }) => new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(signal.reason), { once: true }))
  await expect(run(file, fetchImpl, { requestTimeoutMs: 15 })).rejects.toThrow(/request failed/i)
  expect(await readFile(file, 'utf8')).toBe('last-good')
})

it('refuses missing credentials, unsafe HTTP and invalid refs before any request', async () => {
  for (const extra of [{ username: '' }, { password: '' }, { websiteId: 'wrong' }, { baseUrl: 'http://analytics.example.com' }, { knownRefs: ['__proto__'] }, { knownRefs: [refs[0], refs[0]] }]) {
    await expect(run(await output(), () => { throw new Error('must not request') }, extra)).rejects.toThrow(/configuration/i)
  }
})

it('the CLI exits nonzero for missing server configuration without printing credentials', () => {
  const child = spawnSync(process.execPath, ['scripts/motion-sorting/popularity.mjs'], { encoding: 'utf8', env: { PATH: process.env.PATH, UMAMI_PASSWORD: 'never-log-this-secret' } })
  expect(child.status).toBe(1)
  expect(child.stderr).toMatch(/configuration/i)
  expect(child.stderr).not.toContain('never-log-this-secret')
})

it('ships an hourly isolated job and an exact persistent-data route with a bootstrap fallback', async () => {
  const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8')
  const service = await read('deploy/motion-popularity/motion-popularity.service')
  const timer = await read('deploy/motion-popularity/motion-popularity.timer')
  const nginx = await read('deploy/nginx/waytoai-pro.conf')
  expect(service).toContain('User=motion-popularity')
  expect(service).toContain('EnvironmentFile=/etc/motion-popularity.env')
  expect(service).toContain('ReadWritePaths=/var/lib/motion-popularity')
  expect(service).toContain('TimeoutStartSec=150')
  expect(timer).toContain('OnCalendar=hourly')
  expect(timer).toContain('Persistent=true')
  expect(nginx).toMatch(/location = \/motion-prompt\/popularity\.json\s*\{[^}]*root \/var\/lib;[^}]*try_files \/motion-popularity\/popularity\.json @motion_popularity_bootstrap;/s)
  expect(nginx).toMatch(/location @motion_popularity_bootstrap\s*\{[^}]*root \/var\/www\/waytoai-pro;[^}]*try_files \/motion-prompt\/popularity\.json =404;/s)
  expect(nginx.match(/Cache-Control "no-cache"/g)?.length).toBeGreaterThanOrEqual(2)
})
