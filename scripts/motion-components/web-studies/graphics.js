scenes.set('registration-ink', (g, s, p) => {
  const t = progress(s.t, .06, .65)
  const shift = (1 - t) * 87 + (s.action % 3 - 1) * 14
  for (let i = 0; i < 1750; i++) dot(g, noise(i * 2 + 1) * W, noise(i * 3 + 7) * H, .6 + noise(i) * 1.3, '#886d5042')
  g.globalCompositeOperation = 'multiply'
  dot(g, 404 - shift, 264 - shift * .1, 143, '#e78a95')
  dot(g, 562 + shift, 283 + shift * .26, 143, '#68aac8')
  for (let y = 127; y < 425; y += 9) for (let x = 256; x < 720; x += 9) {
    if (Math.hypot(x - (404 - shift), y - 264) < 143 && Math.hypot(x - (562 + shift), y - 283) < 143) dot(g, x, y, 1.8, '#99709970')
  }
  g.globalCompositeOperation = 'source-over'
  text(g, 'Two passes', 480, 68, 36, p.ink, { align: 'center', font: 'Georgia' })
  text(g, `Registration offset ${Math.round(shift)} px`, 480, 468, 20, p.ink, { align: 'center' })
})

scenes.set('phosphor-trace', (g, s, p) => {
  grid(g, 48, p.grid, 24)
  line(g, [[48, 270], [911, 270]], p.soft, 2)
  line(g, [[480, 46], [480, 486]], p.soft, 2)
  const harmonic = s.action % 3 + 2
  const phase = TAU * s.t
  const signal = t => [480 + 279 * Math.sin(t * harmonic), 270 + 153 * Math.sin(t * 3 + phase)]
  for (let i = 23; i >= 0; i--) {
    const q = phase - i / 24 * 3
    const points = Array.from({ length: 15 }, (_, j) => signal(q - j * .009))
    const green = i > 14 ? '#4d9c88' : i > 5 ? '#7fdcb2' : '#a7f7be'
    g.globalAlpha = (1 - i / 25) ** 1.5
    line(g, points, green, 9 - i / 5)
  }
  g.globalAlpha = 1
  dot(g, ...signal(phase), 5, '#e6ffbb')
  text(g, `X:${harmonic} Y:3`, 60, 71, 22, p.accent, { font: 'monospace' })
})

scenes.set('escape-rings', (g, s, p) => {
  const t = Math.max(.001, s.t) * 12
  const at = Math.floor(t)
  const phase = t - at
  const angle = t * 1.92 + .14
  const radii = Array.from({ length: 12 }, (_, i) => 43 + i * 15.1)
  const gap = .39
  radii.forEach((r, i) => {
    if (i < at) return
    const head = (i + 1) * 1.92 + .14 - gap / 2
    arc(g, 480, 275, r, head + gap, head + TAU, i === at ? p.accent2 : p.grid, i === at ? 5 : 2.5)
    if (i === at) dot(g, 480 + r * Math.cos(head + gap), 275 + r * Math.sin(head + gap), 5, p.accent2)
  })
  for (let i = 0; i < 13; i++) {
    const delay = i * .019
    const direction = angle - delay * 4
    const r = 28 + t * 15.1 - 9 * Math.sin(Math.PI * clamp(phase - delay))
    g.globalAlpha = .4 - i * .025
    dot(g, 480 + r * Math.cos(direction), 275 + r * Math.sin(direction), 9, p.accent)
  }
  g.globalAlpha = 1
  const r = 28 + t * 15.1 - 9 * Math.sin(phase * Math.PI)
  dot(g, 480 + r * Math.cos(angle), 275 + r * Math.sin(angle), 11, p.accent)
  text(g, `${Math.min(12, at)} / 12 rings cleared`, 480, 498, 22, p.ink, { align: 'center' })
})

scenes.set('wireframe-fill', (g, s, p) => {
  const count = 11
  const q = progress(s.t, .04, .58)
  const solid = progress(s.t, .61, .29)
  const points = Array.from({ length: count }, (_, i) => {
    const a = (i / count - .25) * TAU
    const r = i % 2 ? 129 : 197
    return [480 + Math.cos(a) * r, 270 + Math.sin(a) * r]
  })
  grid(g, 40, p.grid)
  g.globalAlpha = solid * .84
  poly(g, points, p.accent)
  g.globalAlpha = 1 - .73 * solid
  points.forEach((point, i) => {
    const next = points[(i + 1) % count]
    const edge = ease(clamp(q * count - i))
    if (edge > 0) line(g, [point, [lerp(point[0], next[0], edge), lerp(point[1], next[1], edge)]], p.accent2, 4)
    const spoke = progress(q, .25 + i * .035, .23)
    if (spoke > 0) line(g, [point, [lerp(point[0], 480, spoke), lerp(point[1], 270, spoke)]], p.muted, 2)
    if (edge > 0) dot(g, ...point, 6 + 3 * (1 - edge), p.accent2)
  })
  g.globalAlpha = 1
})

scenes.set('liquid-measure', (g, s, p) => {
  const phases = [0, 1, 2].map(i => progress(s.t, .12 + i * .25, .17))
  const amount = phases.reduce((sum, value) => sum + value * 62, 0)
  const index = Math.min(2, Math.floor((s.t + .1) / .25))
  const swatches = ['#3b80a2', '#529aa4', '#a6b76a']
  const active = s.t > .12 + index * .25 && s.t < .29 + index * .25
  title(g, p, 'Measured pours', 'The fill surface rises to a numbered mark after each pour.')
  g.save()
  g.beginPath()
  g.moveTo(373, 207); g.lineTo(406, 445); g.lineTo(554, 445); g.lineTo(587, 207); g.closePath(); g.clip()
  rect(g, 373, 207, 215, 240, p.soft)
  let y = 445
  phases.forEach((value, i) => {
    const h = value * 62
    y -= h
    rect(g, 373, y, 218, h, swatches[i])
    if (h > 4) line(g, [[377, y + 1], [585, y + 1]], '#e7f8eb85', 3)
  })
  if (active) line(g, [[497, 205], [480, 445 - amount]], swatches[index], 10)
  g.restore()
  line(g, [[373, 207], [406, 445], [554, 445], [587, 207]], p.ink, 5)
  for (let i = 1; i <= 3; i++) {
    const mark = 445 - i * 62
    line(g, [[584, mark], [638, mark]], p.muted, 2)
    text(g, `${i * 40} ml`, 651, mark, 23, p.muted)
  }
  g.save(); g.translate(496, 181); g.rotate(active ? -.68 : .12)
  rect(g, -6, -97, 54, 86, swatches[index], 10)
  rect(g, 8, -12, 28, 28, swatches[index], 4)
  g.restore()
})

scenes.set('flock-stream', (g, s, p) => {
  const focus = s.pointer || [485, 268]
  for (let i = 0; i < 215; i++) {
    const h = noise(i * 5 + 2), lag = noise(i + 5)
    const t = (2 + s.t * 2 - h * 1.8) % 1
    const x = lerp(-42, W + 42, t)
    const bend = .43 + .35 * Math.sin(s.t * TAU)
    const base = 269 + 103 * Math.sin((x / W + bend) * TAU) + (lag - .5) * 148
    const dx = focus[0] - x, dy = focus[1] - base
    const field = 1 / (1 + Math.hypot(dx, dy) / 93)
    const y = lerp(base, focus[1], .42 * field)
    const color = i % 5 === 0 ? p.accent2 : p.accent
    g.globalAlpha = Math.sin(Math.PI * t) * (.34 + .6 * lag)
    line(g, [[x - 12 - lag * 35, y - Math.cos(x * .0069 + bend * 4) * 9], [x, y]], color, 2.7 + lag * 4.5)
  }
  g.globalAlpha = 1
})

scenes.set('stamped-pass', (g, s, p) => {
  const entry = progress(s.t, .02, .26)
  const stamp = progress(s.t, .42, .22)
  const settle = progress(s.t, .54, .12)
  g.save(); g.translate(480, lerp(589, 260, entry)); g.rotate(lerp(-.27, -.047, entry))
  rect(g, -331, -145, 662, 290, p.back, 23)
  rect(g, -331, -145, 662, 58, p.accent, 17)
  text(g, 'NORTH PIER', -305, -115, 21, p.white, { font: 'monospace' })
  text(g, 'SAT – 09:30', 302, -115, 20, p.white, { align: 'right', font: 'monospace' })
  text(g, 'Studio Visit', -273, -25, 49, p.ink, { font: 'Georgia' })
  text(g, 'CHECK-IN   /   BAY 04', -272, 38, 21, p.muted, { font: 'monospace' })
  for (let i = 0; i < 17; i++) rect(g, 151 + i * 7, 50, i % 4 === 0 ? 4 : 2, 43, p.ink)
  if (stamp > 0) {
    g.save(); g.translate(99, 30); g.rotate(-.22 - (1 - stamp) * .7)
    g.globalAlpha = stamp
    const scale = lerp(1.49, 1, settle); g.scale(scale, scale)
    g.strokeStyle = p.accent2; g.lineWidth = 5; g.strokeRect(-122, -33, 244, 66)
    text(g, 'CHECKED IN', 0, 1, 31, p.accent2, { align: 'center', weight: 800, font: 'monospace' })
    g.restore()
  }
  g.restore()
})
