scenes.set('secant-to-tangent', (g, s, p) => {
  title(g, p, 'Secant to tangent', 'As Δx narrows, the measured slope approaches the local slope.')
  const origin = [134, 455]
  const point = (x, y) => [origin[0] + x * 75, origin[1] - y * 36]
  const fn = x => .16 * x * x + .3 * x + .4
  const a = 2.5
  const dx = lerp(4.25, .08, ease(s.t))
  const b = a + dx
  const slope = (fn(b) - fn(a)) / dx
  const curve = Array.from({ length: 121 }, (_, i) => point(i / 15, fn(i / 15)))
  for (let x = 0; x <= 8; x++) line(g, [point(x, 0), point(x, 8)], p.grid, 1)
  for (let y = 0; y <= 8; y++) line(g, [point(0, y), point(8, y)], p.grid, 1)
  line(g, [point(0, 8), origin, point(8, 0)], p.ink, 3)
  line(g, curve, p.accent, 5)
  line(g, [point(a, fn(a)), point(b, fn(a)), point(b, fn(b))], p.muted, 2)
  const x0 = .85, x1 = 7.4
  line(g, [point(x0, fn(a) + (x0 - a) * slope), point(x1, fn(a) + (x1 - a) * slope)], p.accent2, 4)
  dot(g, ...point(a, fn(a)), 9, p.accent2)
  dot(g, ...point(b, fn(b)), 9, p.accent2)
  text(g, `Δx ${dx.toFixed(2)}`, 770, 362, 24, p.muted)
  text(g, `m ${slope.toFixed(2)}`, 770, 406, 39, p.ink)
})

scenes.set('stack-call', (g, s, p) => {
  title(g, p, 'Call stack', 'Frames move down during calls and up as values return.')
  const phase = Math.min(6.999, s.t * 7)
  const step = Math.floor(phase)
  const pos = ease(phase % 1)
  const frames = step < 4 ? step + 1 : 7 - step
  const depth = [4, 3, 2, 1]
  const inputs = [6, 5, 4, 3]
  for (let i = 0; i < frames; i++) {
    const active = i === frames - 1
    const u = active ? pos : 1
    const x = 168 + (active ? lerp(36, 0, u) : 0)
    const y = 166 + i * 71
    rect(g, x, y, 587, 58, active ? p.accent : p.back, 12)
    text(g, `f(${inputs[i]})`, x + 25, y + 28, 26, active ? p.white : p.ink, { font: 'monospace' })
    text(g, step < 4 ? (active ? 'running' : `waiting for f(${inputs[i] - 1})`) : (active ? `return ${depth[i] + 3}` : 'resuming'), x + 230, y + 28, 22, active ? p.white : p.muted)
  }
  text(g, `Depth ${frames}`, 754, 473, 22, p.muted, { align: 'right' })
})

scenes.set('bucket-rate', (g, s, p) => {
  const t = s.t * 12
  const events = [[.8, 3], [1.6, 2], [3.7, 6], [5.1, 3], [6.4, 5], [8.1, 2], [9.2, 5], [10.4, 3]]
  if (s.action) events.push([6.2, Math.min(9, s.action * 2)])
  events.sort((a, b) => a[0] - b[0])
  let count = 7, prior = 0
  const accepted = []
  for (const [at, n] of events) {
    if (at > t) break
    count = Math.min(10, count + Math.floor(at) - Math.floor(prior))
    const pass = n <= count
    if (pass) count -= n
    accepted.push([at, n, pass])
    prior = at
  }
  count = Math.min(10, count + Math.floor(t) - Math.floor(prior))
  title(g, p, 'Token bucket', 'Capacity 10 · refill 1 per second · batch requests are atomic')
  for (let i = 0; i < 10; i++) {
    rect(g, 50 + i * 86, 169, 68, 71, p.grid, 9)
    if (i < count) rect(g, 50 + i * 86, 169, 68, 71, p.accent, 9)
  }
  text(g, `${count} / 10`, 50, 296, 56, p.ink)
  line(g, [[51, 431], [876, 431]], p.grid, 3)
  for (const [at, n, pass] of accepted) {
    const x = 51 + at / 12 * 825
    const color = pass ? p.accent : p.accent2
    dot(g, x, 431, 9, color)
    text(g, `${pass ? '✓' : '×'}${n}`, x, 402, 19, color, { align: 'center' })
  }
  line(g, [[51 + t / 12 * 825, 377], [51 + t / 12 * 825, 460]], p.ink, 2)
  text(g, `${t.toFixed(1)} s`, 875, 478, 19, p.muted, { align: 'right' })
})

scenes.set('chart-odometer', (g, s, p) => {
  grid(g, 44, p.grid)
  const u = progress(s.t, .04, .82)
  const points = Array.from({ length: 49 }, (_, i) => {
    const t = i / 48
    return [62 + 834 * t, 419 - 245 * t ** 1.85 - 20 * Math.sin(t * 38) * t]
  })
  const shown = points.slice(0, Math.min(points.length, 2 + Math.floor(47 * u)))
  const end = shown.at(-1)
  poly(g, [[62, 450], ...shown, [end[0], 450]], ramp(g, 150, 460, [p.soft, p.paper]))
  line(g, shown, p.accent, 6)
  dot(g, ...end, 11, p.accent2)
  text(g, 'Resolved signals', 75, 90, 28, p.muted)
  g.save()
  g.beginPath()
  g.rect(67, 116, 550, 105)
  g.clip()
  const value = lerp(3600, 84795, u)
  for (let i = 0; i < 5; i++) {
    const unit = 10 ** (4 - i)
    const v = value / unit
    const next = v % 1
    const offset = next <= .78 && unit > 1 ? 0 : progress(next, unit > 1 ? .78 : 0, unit > 1 ? .22 : 1) * 92
    text(g, Math.floor(v) % 10, 77 + i * 72, 174 - offset, 83, p.ink, { font: 'monospace' })
    text(g, (Math.floor(v) + 1) % 10, 77 + i * 72, 266 - offset, 83, p.ink, { font: 'monospace' })
  }
  g.restore()
})

scenes.set('route-capacity', (g, s, p) => {
  title(g, p, 'A narrowing passage', 'Packets queue when arrivals outpace the exit.')
  const spread = s.action % 2 ? 1.45 : 1
  const t = s.t * 1.59
  const focus = progress(s.t, .36, .3)
  const x0 = 79, x1 = 882
  const mid = 461
  const gateTime = spread > 1 ? .39 : .61
  const r = lerp(28, 92, focus * spread * .68)
  poly(g, [[x0, 151], [295, 151], [mid, 272 - r], [594, 190], [x1, 190], [x1, 357], [594, 357], [mid, 272 + r], [295, 402], [x0, 402]], p.back)
  line(g, [[x0, 151], [295, 151], [mid, 272 - r], [594, 190], [x1, 190]], p.grid, 2)
  line(g, [[x0, 402], [295, 402], [mid, 272 + r], [594, 357], [x1, 357]], p.grid, 2)
  for (let i = 0; i < 28; i++) {
    const phase = (t + 1 - i * .043 % 1) % 1
    const along = phase < .23 ? lerp(0, .38, phase / .23)
      : phase < gateTime ? lerp(.38, .54, (phase - .23) / (gateTime - .23))
      : lerp(.54, 1, (phase - gateTime) / (1 - gateTime))
    const x = lerp(x0, x1, along)
    const lane = i % 5 - 2
    const laneHeight = 43 - (43 - r / 2.5) * Math.exp(-(((x - mid) / 155) ** 2))
    dot(g, x, 272 + lane * laneHeight, 7, i % 3 === 0 ? p.accent2 : p.accent)
  }
  text(g, spread > 1 ? 'Wide channel' : 'Single channel', 480, 458, 29, p.ink, { align: 'center' })
})

scenes.set('collision-keys', (g, s, p) => {
  const steps = [1, 3, 2, 6, 5, 1, 4, 3]
  const beat = s.t * steps.length
  const pos = Math.floor(beat)
  const f = beat - pos
  const target = steps[pos % steps.length], previous = steps[(pos + 7) % 8]
  title(g, p, 'Collision keys', 'The struck bar responds at contact; the trail follows the bounce.')
  for (let i = 0; i < 8; i++) {
    const x = 115 + i * 104
    const flash = i === target ? progress(f, .73, .19) : i === previous ? 1 - progress(f, 0, .29) : 0
    rect(g, x - 33, 341, 67, 66, flash > .2 ? p.accent : p.back, 9)
    text(g, 'C D E F G A B C'.split(' ')[i], x, 380, 25, flash > .2 ? p.white : p.muted, { align: 'center' })
    if (flash > .2) arc(g, x, 354, 20 + flash * 32, Math.PI * 1.13, TAU * .95, p.accent2, 3)
  }
  const x = lerp(115 + previous * 104, 115 + target * 104, ease(f))
  dot(g, x, 328 - Math.sin(Math.PI * ease(f)) * 168, 17, p.accent2)
})

scenes.set('parallel-windows', (g, s, p) => {
  title(g, p, 'Parallel workspaces', 'A single hub opens into six independent work tracks.')
  const u = progress(s.t, .09, .49)
  rect(g, 405, 218, 150, 150, u > .7 ? p.paper : p.accent2, 23)
  const tracks = ['Index', 'Draft', 'Review', 'Format', 'Check', 'Publish']
  tracks.forEach((label, i) => {
    const col = i % 3, row = Math.floor(i / 3)
    const x = lerp(480, 210 + col * 270, u), y = lerp(293, 227 + row * 157, u)
    const w = lerp(8, 242, u), h = lerp(8, 139, u)
    rect(g, x - w / 2, y - h / 2, w, h, p.back, 13)
    if (u < .55) return
    text(g, label, x - 95, y - 38, 19, p.ink)
    for (let j = 0; j < 3; j++) {
      const n = progress(s.t, .41 + i * .038 + j * .034, .19)
      rect(g, x - 94, y - 11 + j * 21, (130 + noise(j + i) * 54) * n, 9, j === 1 ? p.accent2 : p.accent, 4)
    }
  })
})
