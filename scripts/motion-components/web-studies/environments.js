function hills(g, ground, color, phase, height, seed) {
  const points = Array.from({ length: 26 }, (_, i) => {
    const x = -70 + i * 43
    const y = ground - height * ((Math.sin(x * .006 + phase + seed) + 1) * .42 + noise(i + seed) * .16)
    return [x, y]
  })
  poly(g, [...points, [W, H], [0, H]], color)
}

scenes.set('rail-window', (g, s, p) => {
  const seasonColors = [
    ['#9fc3d5', '#ffd7b6', '#64749d', '#567574', '#365b52'],
    ['#83c4df', '#e6e7bb', '#658ba0', '#5c946d', '#30665a'],
    ['#c8b6bf', '#ffe3ab', '#887a89', '#b78053', '#744552'],
    ['#87a0cb', '#e6e7fa', '#7e8eaf', '#adb9cf', '#5b738d'],
  ]
  const season = (Math.floor(s.t * 4) + s.action) % 4
  const colors = seasonColors[season]
  rect(g, 48, 49, 864, 404, p.back, 69)
  g.save()
  g.beginPath(); g.roundRect(68, 68, 824, 365, 49); g.clip()
  rect(g, 0, 0, W, H, ramp(g, 64, 380, colors.slice(0, 2)))
  dot(g, 658 - 55 * s.t, 131, 31, '#fff2c5')
  for (let i = 0; i < 3; i++) hills(g, 285 + i * 55, colors[i + 2], TAU * s.t * (i + 1), 93, i + 2)
  for (let i = 0; i < 14; i++) {
    const x = (i * 86 + W - s.t * W * 3 % W) % W
    const height = 34 + 38 * noise(i + 4)
    line(g, [[x, 413], [x, 403 - height]], colors[4], 5)
    poly(g, [[x, 400 - height], [x - height * .31, 389], [x + height * .31, 389]], colors[4])
  }
  line(g, [[73, 423], [886, 423]], '#e9f0fb48', 3)
  g.restore()
  rect(g, 460, 68, 14, 365, p.back)
  rect(g, 41, 452, 878, 18, p.accent2, 7)
  text(g, ['Spring', 'Summer', 'Autumn', 'Winter'][season], 480, 500, 24, p.ink, { align: 'center' })
})

scenes.set('river-twilight', (g, s) => {
  const night = .5 - .5 * Math.cos(s.t * TAU)
  g.fillStyle = ramp(g, 0, 350, [`hsl(${220 + 15 * night}, ${48 + 14 * night}%, ${64 - 49 * night}%)`, `hsl(${24 + 178 * night}, ${52 - 2 * night}%, ${80 - 48 * night}%)`])
  g.fillRect(0, 0, W, H)
  dot(g, 187 + s.t * 584, 115 + 118 * night, 38 - 9 * night, night > .4 ? '#f0f3fd' : '#ffe3ac')
  for (let i = 0; i < 58; i++) {
    g.globalAlpha = night * (.3 + noise(i) * .6)
    dot(g, noise(i + 4) * W, noise(i * 5 + 2) * 235, 1.3, '#f7f2ec')
  }
  g.globalAlpha = 1
  hills(g, 337, `hsl(230,32%,${52 - night * 28}%)`, .4, 76, 3)
  hills(g, 358, `hsl(226,33%,${38 - night * 22}%)`, 1.3, 71, 7)
  rect(g, 0, 350, W, H - 350, ramp(g, 350, H, [`hsl(219,28%,${55 - night * 32}%)`, `hsl(225,46%,${35 - night * 20}%)`]))
  const pool = 187 + s.t * 584
  for (let i = 0; i < 43; i++) {
    const y = 359 + i * 4.3
    const x = pool + 27 * Math.sin(i * 2.7 - s.t * TAU * 2)
    const width = (5 + i * 1.4) * (.3 + noise(i + 11))
    g.globalAlpha = (1 - i / 49) * (.38 + .38 * night)
    line(g, [[x - width, y], [x + width, y]], night > .4 ? '#a8c9ff' : '#ffd8a1', 2.2)
  }
  g.globalAlpha = 1
  rect(g, 600, 301, 117, 49, '#273047')
  poly(g, [[565, 305], [665, 248], [752, 305]], '#192638')
  for (let i = 0; i < 4; i++) rect(g, 617 + i * 24, 316, 12, 14, night > .56 ? '#ffe8a9' : '#7c7981', 1)
})

scenes.set('lighthouse-sweep', (g, s) => {
  rect(g, 0, 0, W, H, ramp(g, 0, H, ['#0e1534', '#253857', '#141d3a']))
  const beam = Math.sin(TAU * s.t)
  const head = [614, 169]
  const spread = 104 + Math.abs(beam) * 54
  const far = head[0] + (beam >= 0 ? 475 : -670)
  const y = 182 + beam * 83
  for (let i = 0; i < 40; i++) {
    const a = i / 40
    poly(g, [head, [far, y - spread * a], [far, y + spread * a]], `rgba(250,211,147,${.023 * (1 - a)})`)
  }
  for (let i = 0; i < 9; i++) {
    const row = i
    const wave = Array.from({ length: 33 }, (_, j) => [j * 31, 350 + row * 19 + Math.sin(j * .57 + s.t * TAU * 2 - row * 1.4) * (4 + row)])
    poly(g, [...wave, [W + 32, H], [0, H]], `hsl(${214 + i}, 36%, ${28 - i * 1.7}%)`)
    line(g, wave, '#9fb9d326', 2)
  }
  poly(g, [[475, 390], [528, 329], [748, 321], [878, 396]], '#141628')
  poly(g, [[581, 333], [644, 333], [633, 176], [592, 176]], '#d0a68d')
  poly(g, [[586, 253], [638, 253], [634, 218], [590, 218]], '#5f4657')
  rect(g, 588, 147, 51, 33, '#fedaae', 4)
  poly(g, [[577, 151], [615, 118], [651, 151]], '#4d3a55')
  dot(g, ...head, 11, '#fff2ba')
})

scenes.set('pixel-reflection', (g, s, p) => {
  const dpr = 8
  const base = 320
  const x = Math.round((172 + 550 * s.t) / dpr) * dpr
  const y = 242 - Math.round(Math.sin(s.t * TAU) * 4) * dpr
  grid(g, dpr * 3, '#d6e3ff09')
  rect(g, 0, base, W, H - base, '#132943')
  dot(g, 707, 116, 45, p.accent2)
  for (let i = 0; i < 35; i++) {
    const px = Math.floor(noise(i + 4) * 116) * dpr, py = Math.floor(noise(i * 3 + 1) * 22) * dpr
    rect(g, px, py, dpr, dpr, i % 4 ? '#b1bada' : p.accent)
  }
  const pixels = [
    '....111....','...12221...','..1222221..','.122121221.','12222222221','11111111111','..1133111..','...13331...','..1111111..',
  ]
  const colors = ['', '#b1c0eb', '#677dad', '#ffc795']
  pixels.forEach((row, iy) => [...row].forEach((v, ix) => {
    if (v === '.') return
    rect(g, x + ix * dpr, y + iy * dpr, dpr, dpr, colors[Number(v)])
    const ry = base + base - (y + iy * dpr) - dpr
    const shift = Math.round(Math.sin(iy * 1.7 + s.t * TAU * 3) * 2) * dpr
    g.globalAlpha = clamp(.47 - (ry - base) / 490)
    rect(g, x + ix * dpr + shift, ry, dpr, dpr, colors[Number(v)])
    g.globalAlpha = 1
  }))
  for (let i = 0; i < 11; i++) line(g, [[70 + i * 69, 386 + i % 4 * 23], [99 + i * 69, 386 + i % 4 * 23]], '#7497c340', 2)
})

scenes.set('woven-threads', (g, s, p) => {
  const size = 29, start = [91, 140], w = 27, h = 11
  title(g, p, 'Over and under', 'A horizontal weft threads alternating vertical warp strands.')
  const u = s.t * h * (w + 1)
  const running = Math.floor(u / (w + 1))
  for (let i = 0; i < w; i++) {
    const x = start[0] + i * size
    rect(g, x - 5, start[1] - 3, 10, (h - 1) * size + 15, i % 3 ? p.accent : p.accent2, 5)
  }
  for (let row = 0; row <= running && row < h; row++) {
    for (let col = 0; col < w; col++) {
      const weave = row % 2 ? w - col - 1 : col
      if (row === running && weave + 1 > u % (w + 1)) continue
      const x = start[0] + col * size, y = start[1] + row * size
      const color = row % 4 ? p.back : p.accent2
      rect(g, x - size / 2, y - 6, size, 12, color, 3)
      if ((col + row) % 2) rect(g, x - 5, y - 8, 10, 16, col % 3 ? p.accent : p.accent2, 3)
    }
  }
  const k = u % (w + 1)
  const x = running % 2 ? start[0] + (w - k) * size : start[0] + k * size
  dot(g, x, start[1] + running * size, 9, p.ink)
})

scenes.set('lake-lensing', (g, s, p) => {
  const center = s.pointer || [480 + 76 * Math.sin(s.t * TAU), 276]
  const radius = 109 + 18 * Math.sin(s.t * TAU)
  for (let i = 0; i < 182; i++) {
    const baseX = noise(i * 7 + 3) * 1080 - 60, baseY = noise(i * 11 + 7) * H
    const dx = baseX - center[0], dy = baseY - center[1]
    const d = Math.hypot(dx, dy)
    const offset = radius * .84 * Math.exp(-Math.abs(d - radius) / 123)
    const x = baseX + dx / Math.max(1, d) * offset
    const y = baseY + dy / Math.max(1, d) * offset
    dot(g, x, y, 1 + noise(i + 2) * 2, i % 5 === 0 ? p.accent2 : p.muted)
  }
  g.save(); g.translate(...center); g.rotate(-.23)
  for (let i = 0; i < 23; i++) {
    g.scale(1, .48)
    arc(g, 0, 0, radius + 20 + i * 3.1, s.t * TAU + i * .08, s.t * TAU + 4.8 + i * .08, `hsla(${31 - i * .69},89%,${70 - i * 1.6}%,${.71 - i * .024})`, 4)
    g.scale(1, 1 / .48)
  }
  g.restore()
  dot(g, ...center, radius, '#050910')
  arc(g, ...center, radius + 2, Math.PI * .95, TAU * .86, '#efa56c', 2.9)
})
