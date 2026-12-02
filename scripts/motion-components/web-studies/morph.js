const controlsDemo = [
  { name: 'Save draft', w: 268, h: 108, r: 52 },
  { name: 'Choose a view', w: 480, h: 116, r: 28 },
  { name: 'Tune signal', w: 512, h: 144, r: 32 },
  { name: 'Signal history', w: 512, h: 254, r: 26 },
  { name: 'Find a command', w: 494, h: 218, r: 34 },
  { name: 'Draft saved', w: 347, h: 94, r: 45 },
]

scenes.set('control-morph', (g, s, p) => {
  grid(g, 36, p.grid)
  const phases = controlsDemo.length
  const phase = s.t * phases
  const index = (Math.floor(phase) + s.action) % phases
  const a = controlsDemo[index]
  const b = controlsDemo[(index + 1) % phases]
  const t = progress(phase % 1, .57, .38)
  const w = lerp(a.w, b.w, t), h = lerp(a.h, b.h, t)
  g.shadowColor = '#14294650'
  g.shadowBlur = 32
  g.shadowOffsetY = 15
  rect(g, 480 - w / 2, 261 - h / 2, w, h, p.back, lerp(a.r, b.r, t))
  g.shadowBlur = 0
  g.shadowOffsetY = 0
  g.globalAlpha = Math.abs(1 - t * 2)
  const active = t < .5 ? index : (index + 1) % phases
  const inks = [p.ink, p.accent, p.accent2]
  if (active === 1) {
    for (const [i, label] of ['Map', 'Table', 'Files'].entries()) {
      rect(g, 274 + i * 138, 230, 136, 62, i === 1 ? p.accent : p.soft, 20)
      text(g, label, 342 + i * 138, 262, 23, i === 1 ? p.white : p.ink, { align: 'center' })
    }
  } else if (active === 2) {
    rect(g, 296, 271, 367, 13, p.soft, 7)
    rect(g, 296, 271, 228, 13, p.accent, 7)
    dot(g, 524, 278, 19, p.accent)
    text(g, 'Signal level', 294, 235, 22, p.ink)
  } else if (active === 3) {
    const heights = [33, 80, 54, 104, 123, 86, 137]
    text(g, 'Signal history', 278, 184, 22, p.ink)
    heights.forEach((n, i) => rect(g, 280 + i * 59, 346 - n, 42, n, inks[i % 3], 7))
  } else if (active === 4) {
    rect(g, 274, 180, 412, 54, p.soft, 13)
    text(g, 'Search workspace…', 296, 205, 22, p.ink)
    text(g, '↳ Create a board', 299, 267, 20, p.ink)
    text(g, '↳ Export a note', 299, 308, 20, p.muted)
  } else {
    text(g, `${active === 5 ? '✓  ' : ''}${controlsDemo[active].name}`, 480, 262, 34, p.ink, { align: 'center' })
  }
  g.globalAlpha = 1
  for (let i = 0; i < phases; i++) dot(g, 405 + i * 30, 461, i === active ? 7 : 4, i === active ? p.accent : p.muted)
})

const raceCurves = [
  ['Linear', t => t], ['Smooth', ease], ['Expo', t => t === 1 ? 1 : 1 - 2 ** (-9 * t)],
  ['Back', t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2],
  ['Elastic', t => t === 0 || t === 1 ? t : 1 - Math.cos(TAU * t * 2.5) * 2 ** (-7 * t)],
  ['Bounce', t => {
    if (t < 1 / 2.75) return 7.5625 * t * t
    if (t < 2 / 2.75) return 7.5625 * (t - 1.5 / 2.75) ** 2 + .75
    if (t < 2.5 / 2.75) return 7.5625 * (t - 2.25 / 2.75) ** 2 + .9375
    return 7.5625 * (t - 2.625 / 2.75) ** 2 + .984375
  }],
]

scenes.set('easing-tracks', (g, s, p) => {
  title(g, p, 'Same distance. Different timing.', 'All six tracks share one playhead.')
  const t = clamp(s.t / .82)
  raceCurves.forEach(([name, curve], i) => {
    const y = 163 + i * 55
    text(g, name, 48, y, 23, p.ink)
    const color = i % 2 ? p.accent : p.accent2
    const graph = Array.from({ length: 38 }, (_, j) => [188 + j * 1.9, y + 16 - 28 * curve(j / 37)])
    line(g, graph, color, 2.5)
    line(g, [[306, y], [839, y]], p.grid, 3)
    dot(g, 306 + 533 * curve(t), y, 10, color)
  })
  line(g, [[839, 140], [839, 456]], p.accent2, 1)
})

scenes.set('truchet-wave', (g, s, p) => {
  const origin = s.pointer || [480 + 180 * Math.sin(s.t * TAU), 243]
  for (let y = -1; y < 10; y++) for (let x = -1; x < 17; x++) {
    const size = 60, px = x * size, py = y * size
    const d = Math.hypot(px + 30 - origin[0], py + 30 - origin[1])
    const wave = .5 + .5 * Math.sin(d * .027 - s.t * TAU * 2)
    const ink = wave > .69 ? p.accent : wave > .44 ? p.accent2 : p.grid
    const reverse = noise(x + 16 * y) > .5
    rect(g, px, py, 60, 60, wave > .82 ? p.soft : p.paper)
    if (reverse) {
      arc(g, px + size, py, 30, Math.PI / 2, Math.PI, ink, 9)
      arc(g, px, py + size, 30, -Math.PI / 2, 0, ink, 9)
    } else {
      arc(g, px, py, 30, 0, Math.PI / 2, ink, 9)
      arc(g, px + size, py + size, 30, Math.PI, Math.PI * 1.5, ink, 9)
    }
  }
  dot(g, ...origin, 8, p.ink)
})

scenes.set('aperture-print', (g, s, p) => {
  const open = progress(s.t, .04, .25)
  const print = progress(s.t, .34, .4)
  const exit = progress(s.t, .8, .17)
  const cx = 480, cy = 256
  grid(g, 40, p.grid)
  const y = lerp(255, 397, print) + 215 * exit
  if (y < H + 130) {
    g.save()
    g.translate(cx, y)
    g.rotate(lerp(0, -.13, print))
    rect(g, -106, -118, 212, 246, p.white, 7)
    rect(g, -89, -101, 178, 177, ramp(g, -101, 76, ['#ffd1a6', '#df7875', '#5f5a91']), 4)
    dot(g, 33, -48, 27, '#fff0c4')
    poly(g, [[-89, 74], [-89, 34], [-41, -22], [14, 46], [47, 12], [89, 51], [89, 76]], '#413d69')
    rect(g, -57, 98, 103, 4, '#878fa0', 2)
    g.restore()
  }
  const r = 161 - 61 * print
  dot(g, cx, cy - 35 * print, r + 19, p.back)
  g.save()
  g.translate(cx, cy - 35 * print)
  g.beginPath()
  g.arc(0, 0, r, 0, TAU)
  g.clip()
  rect(g, -r, -r, r * 2, r * 2, p.accent2)
  for (let i = 0; i < 7; i++) {
    g.rotate(TAU / 7)
    const shift = 96 * Math.sin(Math.PI * open * .95) + 40 * print
    poly(g, [[-32, -shift], [r + 22, -r - 12], [r + 33, r], [28, 95 - shift]], i % 2 ? p.paper : p.soft)
    line(g, [[-32, -shift], [r + 22, -r - 12]], p.grid, 2)
  }
  g.restore()
})

scenes.set('kinematic-ball', (g, s, p) => {
  title(g, p, 'Contact and recovery', 'The graph and onion skins share a timebase.')
  grid(g, 36, p.grid)
  const yAt = q => 348 - 172 * Math.abs(Math.sin(Math.PI * q * 2)) * (1 - .39 * q)
  for (let i = 8; i > 0; i--) {
    const q = clamp(s.t - i * .026)
    g.globalAlpha = .27 - .024 * i
    dot(g, 99 + q * 477, yAt(q), 21, p.accent)
  }
  g.globalAlpha = 1
  const y = yAt(s.t), squash = ease((y - 310) / 38)
  g.fillStyle = p.accent
  g.beginPath()
  g.ellipse(99 + s.t * 477, y, 28 + squash * 12, 28 - squash * 13, 0, 0, TAU)
  g.fill()
  line(g, [[74, 369], [600, 369]], p.ink, 2)
  rect(g, 646, 166, 262, 221, p.back, 14)
  text(g, 'Height / time', 679, 200, 20, p.ink)
  const graph = Array.from({ length: 71 }, (_, i) => [678 + 194 * i / 70, 348 - (348 - yAt(i / 70)) * .63])
  line(g, graph, p.grid, 2)
  line(g, graph.slice(0, Math.floor(s.t * 70) + 1), p.accent2, 4)
  dot(g, 678 + 194 * s.t, 348 - (348 - y) * .63, 7, p.accent2)
})

scenes.set('poster-pressure', (g, s, p) => {
  const pulse = Math.sin(Math.PI * ease(s.t))
  const d = pulse * 93
  g.strokeStyle = p.ink
  g.lineWidth = 3
  g.beginPath()
  g.moveTo(162, 127)
  g.bezierCurveTo(304, 127 - d * .78, 656, 127 - d * .78, 798, 127)
  g.bezierCurveTo(798 + d, 183, 798 + d, 357, 798, 413)
  g.bezierCurveTo(656, 413 + d * .78, 304, 413 + d * .78, 162, 413)
  g.bezierCurveTo(162 - d, 357, 162 - d, 183, 162, 127)
  g.closePath()
  g.stroke()
  text(g, 'PRESS', 480, 263, 113 + pulse * 66, p.accent, { align: 'center', weight: 850 })
  text(g, `${Math.round(pulse * 100)}%`, 480, 482, 21, p.muted, { align: 'center' })
})

scenes.set('typographic-carrier', (g, s, p) => {
  const phase = s.t * 4
  const k = Math.floor(phase) % 4
  const f = phase % 1
  const x = lerp(197, 770, progress(f, .16, .63))
  if (k === 0) {
    text(g, 'begin', 462, 259, 139, p.ink, { align: 'center', weight: 790, font: 'Georgia' })
    dot(g, x, 381, 18, p.accent)
  } else if (k === 1) {
    text(g, 'trace', 459, 261, 142, p.ink, { align: 'center', italic: true, font: 'Georgia' })
    line(g, [[194, 358], [x, 358]], p.accent, 10)
    dot(g, x, 358, 14, p.accent)
  } else if (k === 2) {
    text(g, 'circle', 467, 260, 127, p.ink, { align: 'center', font: 'Georgia' })
    const a = TAU * f
    arc(g, 480, 270, 204, 0, a, p.accent, 4)
    dot(g, 480 + Math.cos(a) * 204, 270 + Math.sin(a) * 204, 14, p.accent)
  } else {
    text(g, 'settle', 468, 263, 130, p.ink, { align: 'center', font: 'Georgia' })
    dot(g, lerp(734, 197, ease(f)), lerp(294, 381, ease(f)), 18, p.accent)
  }
})
