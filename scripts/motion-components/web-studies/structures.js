scenes.set('time-cards', (g, s, p) => {
  const names = [['1821', 'First weather log', 'Handwritten observations'], ['1874', 'Nautical atlas', 'Coastlines plotted by hand'], ['1931', 'Radio reports', 'Signals reach the mainland'], ['2008', 'Tide sensors', 'Measurements stream live']]
  const phase = s.t * 4
  const at = (Math.floor(phase) + s.action) % 4
  const amount = progress(phase % 1, .03, .2)
  title(g, p, 'Coastal records', 'Four milestones on a common timeline.')
  const [year, name, detail] = names[at]
  const x = lerp(226, 112, amount)
  rect(g, x, 147, 740, 234, p.back, 20)
  rect(g, x + 25, 173, 190, 184, at % 2 ? p.accent2 : p.accent, 13)
  text(g, year, x + 119, 266, 57, p.white, { align:'center', font:'Georgia' })
  text(g, name, x + 244, 229, 41, p.ink, { font:'Georgia' })
  text(g, detail, x + 246, 291, 22, p.muted)
  line(g, [[99, 436], [867, 436]], p.grid, 3)
  names.forEach(([label], i) => {
    const px = 112 + i * 245
    dot(g, px, 436, i === at ? 10 : 6, i === at ? p.accent2 : p.muted)
    text(g, label, px, 480, 19, p.muted, { align:'center', font:'monospace' })
  })
})

scenes.set('dimension-build', (g, s, p) => {
  const at = s.t * 4
  const phase = Math.floor(at)
  const f = ease(at % 1)
  const length = clamp(at - .4, 0, 1) * 214
  const rise = clamp(at - 1, 0, 1) * 174
  const depth = clamp(at - 2, 0, 1) * 114
  const a = [339, 383], b = [339 + length, 383], c = [339 + length, 383 - rise], d = [339, 383 - rise]
  const shift = ([x,y]) => [x + depth, y - depth * .61]
  grid(g, 39, p.grid)
  title(g, p, ['Point to line', 'Line to surface', 'Surface to solid', 'Solid rotates'][phase] || 'Point to line', 'Watch a new dimension appear before the next one begins.')
  if (phase === 3) { g.translate(480, 270); g.rotate(Math.sin(f * TAU) * .22); g.translate(-480, -270) }
  if (depth > 0) {
    poly(g, [d,c,shift(c),shift(d)], p.soft)
    poly(g, [b,c,shift(c),shift(b)], p.back)
    line(g, [d,shift(d),shift(c),shift(b),b], p.accent2, 3)
  }
  if (rise > 0) poly(g, [a,b,c,d], p.accent)
  if (length > 0) line(g, [a,b,c,d,a], p.accent2, 4)
  ;[a,b,c,d].forEach(([x,y]) => dot(g, x, y, 7, p.ink))
})

scenes.set('bezier-lab', (g, s, p) => {
  title(g, p, 'Control point → trajectory', 'Move the pointer, or switch control points with the button.')
  const [x, y] = s.pointer ?? [481 + Math.sin(s.t * TAU) * 115, 281 + Math.cos(s.t * TAU) * 81]
  const a = [98, 432], b = [clamp(x, 180, 730), clamp(y, 145, 427)], c = [658, 173], d = [864, 152]
  const first = s.action % 2 ? c : b
  const second = s.action % 2 ? b : c
  const pt = t => [0, 1].map(axis => {
    const m = 1 - t
    return m ** 3 * a[axis] + 3 * m * m * t * first[axis] + 3 * m * t * t * second[axis] + t ** 3 * d[axis]
  })
  line(g, [a, first, second, d], p.grid, 2)
  line(g, Array.from({ length: 81 }, (_, i) => pt(i / 80)), p.accent, 5)
  dot(g, ...first, 10, p.accent2)
  dot(g, ...second, 10, p.accent2)
  dot(g, ...pt(s.t), 12, p.ink)
  text(g, 'P₁', first[0] - 12, first[1] - 22, 18, p.muted)
  text(g, 'P₂', second[0] - 12, second[1] - 22, 18, p.muted)
})

scenes.set('point-atlas', (g, s, p) => {
  const t = progress(s.t, .09, .74)
  const hubs = [[309, 219], [465, 261], [704, 164], [661, 368], [249, 354]]
  title(g, p, 'A city from moments', 'An even lattice resolves into five activity clusters.')
  for (let i = 0; i < 216; i++) {
    const [hx, hy] = hubs[i % hubs.length]
    const angle = noise(i * 2 + 31) * TAU, r = 83 * noise(i * 5 + 41) ** .8
    const angle2 = (i % 9) * .06
    const e = progress(t, angle2, .54)
    const x = lerp(83 + i % 24 * 34, hx + Math.cos(angle) * r, e)
    const y = lerp(179 + Math.floor(i / 24) * 35, hy + Math.sin(angle) * r, e)
    dot(g, x, y, lerp(3.3, 4.4 + noise(i) * 2.4, e), i % 5 < 2 ? p.accent : p.accent2)
  }
})

scenes.set('shadow-stage', (g, s, p) => {
  const curtain = progress(s.t, .03, .2) * (1 - progress(s.t, .79, .19))
  const light = g.createRadialGradient(520, 237, 32, 520, 237, 423)
  light.addColorStop(0, '#eed0aa'); light.addColorStop(1, '#a76f6b')
  rect(g, 66, 59, 833, 424, light, 32)
  const x = lerp(150, 805, ease(s.t))
  const bird = [[-57, 9], [-17, -3], [-27, -27], [6, -6], [35, -20], [21, 0], [61, 10], [30, 14], [1, 30]]
  g.save(); g.translate(x, 217 + 33 * Math.sin(s.t * TAU)); g.scale(1, 1 + Math.sin(s.t * TAU * 7) * .36); poly(g, bird, '#573745'); g.restore()
  const skyline = Array.from({ length: 32 }, (_, i) => [i * 32, 403 - 41 * Math.sin(i * .51 + s.t)])
  poly(g, [...skyline, [W, H], [0, H]], '#654054')
  rect(g, 0, 0, 960, 43, '#2d1e3b')
  rect(g, 0, 469, 960, 71, '#2d1e3b')
  for (let i = 0; i < 10; i++) {
    const w = lerp(440, 48, curtain)
    const color = i % 2 ? '#67334c' : '#502b49'
    rect(g, i * w / 11, 42, w / 8, 430, color, 14)
    rect(g, 960 - i * w / 11 - w / 8, 42, w / 8, 430, color, 14)
  }
})
