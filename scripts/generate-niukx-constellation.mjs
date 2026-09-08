import { writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'

const W = 2000
const H = 780
const BG = '#f0eee6'
const INK = '#141413'
const CLAY = '#c6613f'
const KRAFT = '#d4a27f'

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(20260908)

function gauss(mean, sigma) {
  const u = 1 - rand()
  const v = rand()
  const n = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
  return mean + n * sigma
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function dist(a, b) {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return Math.hypot(dx, dy)
}

const hubs = [
  { x: 280, y: 260, sigma: 130, count: 46, weight: 1.15 },
  { x: 980, y: 230, sigma: 168, count: 72, weight: 1.45 },
  { x: 1640, y: 300, sigma: 140, count: 52, weight: 1.2 },
  { x: 620, y: 520, sigma: 110, count: 32, weight: 0.95 },
  { x: 1320, y: 540, sigma: 108, count: 30, weight: 0.9 },
  { x: 1880, y: 520, sigma: 88, count: 18, weight: 0.8 },
]

const nodes = []

for (const hub of hubs) {
  nodes.push({ x: hub.x, y: hub.y, hub: true })
  let placed = 0
  let guard = 0
  while (placed < hub.count && guard < hub.count * 20) {
    guard += 1
    const x = clamp(gauss(hub.x, hub.sigma), 48, W - 48)
    const y = clamp(gauss(hub.y, hub.sigma * 0.82), 40, H - 40)
    if (nodes.some((n) => dist(n, { x, y }) < 14)) continue
    nodes.push({ x, y, hub: false })
    placed += 1
  }
}

const bridges = [
  [0, 1, 11],
  [1, 2, 11],
  [0, 3, 7],
  [1, 3, 8],
  [1, 4, 8],
  [2, 4, 7],
  [2, 5, 6],
  [3, 4, 6],
  [4, 5, 5],
]

for (const [from, to, count] of bridges) {
  const a = hubs[from]
  const b = hubs[to]
  for (let i = 1; i <= count; i += 1) {
    const t = i / (count + 1)
    const x = clamp(a.x + (b.x - a.x) * t + gauss(0, 36), 48, W - 48)
    const y = clamp(a.y + (b.y - a.y) * t + gauss(0, 32), 40, H - 40)
    if (nodes.some((n) => dist(n, { x, y }) < 13)) continue
    nodes.push({ x, y, hub: false })
  }
}

const edges = new Set()
function addEdge(i, j) {
  if (i === j) return
  const key = i < j ? `${i}-${j}` : `${j}-${i}`
  edges.add(key)
}

function nearest(index, k, maxDist) {
  return nodes
    .map((n, j) => ({ j, d: dist(nodes[index], n) }))
    .filter((item) => item.j !== index && item.d < maxDist)
    .sort((a, b) => a.d - b.d)
    .slice(0, k)
}

nodes.forEach((_, i) => {
  const k = nodes[i].hub ? 8 : 4
  const maxDist = nodes[i].hub ? 260 : 128
  for (const item of nearest(i, k, maxDist)) addEdge(i, item.j)
})

for (const [from, to] of [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [4, 5],
]) {
  addEdge(from, to)
}

const degree = nodes.map(() => 0)
for (const key of edges) {
  const [i, j] = key.split('-').map(Number)
  degree[i] += 1
  degree[j] += 1
}

const dust = []
for (let i = 0; i < 340; i += 1) {
  dust.push({
    x: 30 + rand() * (W - 60),
    y: 24 + rand() * (H - 48),
    r: 0.6 + rand() * 1.6,
    o: 0.12 + rand() * 0.28,
  })
}

const lines = [...edges].map((key) => {
  const [i, j] = key.split('-').map(Number)
  const d = dist(nodes[i], nodes[j])
  const spine = nodes[i].hub && nodes[j].hub
  const opacity = spine ? 0.82 : clamp(0.28 + (1 - d / 260) * 0.4, 0.2, 0.62)
  const width = spine ? 1.85 : d < 80 ? 1.25 : 0.95
  const color = spine || degree[i] + degree[j] > 8 ? CLAY : KRAFT
  return { i, j, opacity, width, color }
})

const circles = nodes.map((n, i) => {
  const r = n.hub ? 11 + degree[i] * 0.55 : clamp(2.6 + degree[i] * 0.85, 2.6, 8.5)
  return { ...n, r }
})

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>
  ${dust
    .map(
      (d) =>
        `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r.toFixed(2)}" fill="${INK}" fill-opacity="${d.o.toFixed(2)}"/>`
    )
    .join('\n  ')}
  ${lines
    .map((e) => {
      const a = nodes[e.i]
      const b = nodes[e.j]
      return `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${e.color}" stroke-opacity="${e.opacity.toFixed(2)}" stroke-width="${e.width}" stroke-linecap="round"/>`
    })
    .join('\n  ')}
  ${circles
    .map(
      (n) =>
        `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r.toFixed(2)}" fill="${INK}"/>`
    )
    .join('\n  ')}
</svg>
`

const svgPath = resolve(process.cwd(), 'public/images/niukx/constellation.svg')
const pngPath = resolve(process.cwd(), 'public/images/niukx/constellation.png')
writeFileSync(svgPath, svg)
const converted = spawnSync('rsvg-convert', ['-w', String(W), '-h', String(H), '-o', pngPath, svgPath], {
  encoding: 'utf8',
})
if (converted.status !== 0) {
  throw new Error(converted.stderr || 'rsvg-convert failed')
}
console.log(`nodes=${nodes.length} edges=${edges.size} -> ${pngPath}`)
