scenes.set('frame-loupe', (g, s, p) => {
  const rate = 12
  const at = Math.floor(s.t * rate * 2)
  const frame = at % rate
  const frameAt = n => 155 + 45 * n
  const bounceAt = n => 345 - Math.sin(Math.PI * n / (rate - 1)) * 144
  title(g, p, 'Frame loupe', 'The active keyframe, its position and the frame ruler agree.')
  rect(g, 70, 142, 820, 244, p.back, 16)
  line(g, [[128, 351], [843, 351]], p.grid, 2)
  for (let i = 0; i < rate; i++) {
    g.globalAlpha = i === frame ? 1 : .2
    dot(g, frameAt(i), bounceAt(i), i === frame ? 26 : 12, i === frame ? p.accent2 : p.accent)
    g.globalAlpha = 1
    rect(g, 104 + i * 63, 416, 53, 43, i === frame ? p.accent2 : p.back, 7)
    text(g, i + 1, 131 + i * 63, 439, 19, i === frame ? p.white : p.muted, { align:'center', font:'monospace' })
  }
  line(g, [[frameAt(frame), bounceAt(frame) + 34], [frameAt(frame), 350]], p.accent2, 2)
})

const sigil = ['..11111..','.1100011.','110000011','100111001','100101001','100111001','110000011','.1100011.','..11111..']
scenes.set('glyph-grid', (g, s, p) => {
  const t = progress(s.t, .04, .73)
  const symbols = '·+=#%@%#'.split('')
  title(g, p, 'Signal to glyph', 'Cells translate and quantize into an original mark.')
  for (let y = 0; y < 11; y++) for (let x = 0; x < 28; x++) {
    const i = y * 28 + x
    const mark = sigil[y - 1]?.[x - 10] === '1'
    const q = progress(t, noise(i * 9) * .55, .43)
    const gx = 59 + x * 31, gy = 147 + y * 29
    const px = gx + (1 - q) * (noise(i + 12) - .5) * 113
    const py = gy + (1 - q) * (noise(i * 7 + 5) - .5) * 105
    const code = mark ? symbols[Math.min(5, Math.floor(q * 6))] : q > .8 ? '·' : symbols[Math.floor(noise(i + 5) * 5)]
    g.globalAlpha = mark ? .53 + .47 * q : .65 - .39 * q
    text(g, code, px, py, 23, mark ? p.accent : p.muted, { align:'center', font:'monospace' })
  }
  g.globalAlpha = 1
})

scenes.set('beat-block-type', (g, s, p) => {
  const beat = s.t * 8
  const index = Math.floor(beat)
  const phase = beat - index
  const words = ['BUILD', 'A', 'BRIGHTER', 'SIGNAL']
  const hit = 1 - progress(phase, .03, .47)
  const shade = index % 2 ? p.accent : p.paper
  const ink = index % 2 ? p.white : p.ink
  rect(g, 0, 0, W, H, shade)
  const size = index % 4 === 2 ? 143 : 184
  g.save(); g.translate(480, 266); g.rotate((index % 2 ? 1 : -1) * .04 * hit)
  text(g, words[index % 4], 0, 14 + 96 * hit, size * (1 + hit * .12), ink, { align:'center', weight:850 })
  g.restore()
  for (let i = 0; i < 8; i++) rect(g, 212 + 69 * i, 451, i === index ? 48 : 32, 9, i === index ? p.accent2 : (index % 2 ? p.white : p.grid), 5)
  text(g, `${index + 1} / 8`, 480, 490, 21, ink, { align:'center', font:'monospace' })
})

scenes.set('isometric-steps', (g, s, p) => {
  const heights = [74, 117, 155, 191, 232, 267, 321]
  const t = progress(s.t, .03, .66)
  const base = i => [161 + i * 104, 443 - i * 20]
  title(g, p, 'Steps into depth', 'Extruded blocks rise in sequence as a marker crosses their tops.')
  for (let i = 0; i < heights.length; i++) {
    const [x, y] = base(i)
    const h = heights[i] * progress(t, i * .064, .53)
    poly(g, [[x,y], [x+69,y], [x+69,y-h], [x,y-h]], i % 2 ? p.accent : p.soft)
    poly(g, [[x+69,y], [x+103,y-25], [x+103,y-h-25], [x+69,y-h]], p.back)
    poly(g, [[x,y-h], [x+69,y-h], [x+103,y-h-25], [x+34,y-h-25]], i % 2 ? p.accent2 : p.grid)
  }
  const u = s.t * 6
  const at = Math.min(5, Math.floor(u))
  const [a, b] = [base(at), base(at + 1)]
  const top = i => heights[i] * progress(t, i * .064, .53)
  const f = u - at
  const x = lerp(a[0], b[0], f) + 48
  const y = lerp(a[1] - top(at), b[1] - top(at + 1), f) - 35 - Math.sin(f * Math.PI) * 34
  dot(g, x, y, 18, p.ink)
})

scenes.set('junction-paths', (g, s, p) => {
  grid(g, 39, p.grid)
  title(g, p, 'From source to branches', 'Packets traverse the trunk before choosing different outlets.')
  const paths = [
    [[70,271],[248,271],[411,271],[552,177],[858,177]],
    [[70,271],[248,271],[411,271],[590,271],[858,271]],
    [[70,271],[248,271],[411,271],[552,376],[858,376]],
  ]
  for (let j = 0; j < paths.length; j++) {
    const path = paths[j]
    const color = j % 2 ? p.accent2 : p.accent
    line(g, path, j ? p.soft : p.grid, 7)
    for (let i = 0; i < 7; i++) {
      const t = (s.t * 1.8 + i * .143 + j * .041) % 1 * (path.length - 1)
      const [a,b] = path.slice(Math.floor(t), Math.floor(t) + 2)
      const f = t % 1
      if (t < 1.9 && j > 0) continue
      dot(g, lerp(a[0], b[0], f), lerp(a[1], b[1], f), 9, color)
    }
    dot(g, ...path.at(-1), 15, color)
  }
  dot(g, 411, 271, 22, p.ink)
})

scenes.set('iris-halftone', (g, s, p) => {
  const look = s.pointer || [485 + 224 * Math.sin(s.t * TAU), 267 + 95 * Math.cos(s.t * TAU)]
  const pupil = [480 + (look[0] - 480) * .34, 270 + (look[1] - 270) * .37]
  const round = 72 + 16 * Math.sin(s.t * TAU * 2)
  const eye = [[137,270], [287,171], [480,141], [672,172], [823,270], [672,361], [480,401], [287,364]]
  g.save();g.beginPath();g.moveTo(...eye[0]);eye.slice(1).forEach(pt=>g.lineTo(...pt));g.closePath();g.clip()
  for (let x = 144; x < 829; x += 12) for (let y = 132; y < 414; y += 12) {
    const d = Math.hypot(x - pupil[0], y - pupil[1]);const r = d < round ? 5.6 : clamp((.5 + .5 * Math.sin(d * .056)) * 4.6, .6)
    dot(g, x, y, r, d < round + 34 ? p.accent2 : p.accent)
  }
  g.restore()
  dot(g, pupil[0] - 21, pupil[1] - 29, 12, p.ink)
  line(g, [...eye, eye[0]], p.grid, 3)
})

scenes.set('streak-tunnel', (g, s, p) => {
  const speed = s.action % 2 ? 1.85 : 1
  const center = s.pointer || [480, 270]
  const drift = speed * s.t * 1.3
  for (let i = 0; i < 134; i++) {
    const a = noise(i * 7 + 12) * TAU
    const t = (noise(i + 2) + drift) % 1
    const r1 = 36 + t ** 2.4 * 552
    const r0 = Math.max(25, r1 - t * t * 79 * speed)
    const f = Math.sin(Math.PI * t)
    g.globalAlpha = .21 + f * .78
    const points = [r0,r1].map(r => [center[0] + r * Math.cos(a),center[1] + r * .65 * Math.sin(a)])
    line(g, points, i % 4 ? p.accent : p.accent2, Math.max(1, r1 / 113))
  }
  g.globalAlpha = 1
})

scenes.set('reconcile-notes', (g, s, p) => {
  const u = progress(s.t, .25, .38)
  const active = s.action % 2 ? 0 : 2
  title(g, p, 'Compare line items', 'The connector reveals a row present in notes but absent from the bill.')
  const labels = ['Day pass', 'Locker', 'Materials']
  const prices = ['$20', '$5', '$8']
  rect(g, 65, 154, 343, 300, p.back, 15)
  rect(g, 551, 154, 343, 300, p.back, 15)
  text(g, 'Site notes', 92, 200, 26, p.ink)
  text(g, 'Draft bill', 580, 200, 26, p.ink)
  for (let i = 0; i < 3; i++) {
    const y = 256 + 57 * i
    if (i === active && u > 0) rect(g, 84, y - 20, 302 * u, 40, p.soft, 8)
    text(g, labels[i], 93, y, 23, p.ink)
    text(g, prices[i], 367, y, 22, p.muted, { align:'right' })
    if (i !== active) {
      text(g, labels[i], 580, y, 23, p.ink)
      text(g, prices[i], 859, y, 22, p.muted, { align:'right' })
    } else if (u > 0) {
      line(g, [[408,y], [408 + 143 * u,y]], p.accent2, 4)
      if (u > .83) text(g, 'Missing', 581, y, 23, p.accent2)
    }
  }
})

scenes.set('zoom-tile', (g, s, p) => {
  const k = s.action % 6
  const cx = 220 + (k % 3) * 260, cy = 169 + Math.floor(k / 3) * 212
  const t = progress(s.t, .26, .47)
  const scale = 1 + t * 2.28
  g.save(); g.translate(lerp(0, 480, t),lerp(0, 270, t));g.scale(scale,scale);g.translate(-cx * t,-cy * t)
  const colors = [p.soft,p.accent,p.accent2,p.back,'#c58373','#517100']
  for (let i = 0; i < 6; i++) {
    const x = 105 + (i % 3) * 260, y = 81 + Math.floor(i / 3) * 212
    rect(g, x, y, 229, 177, colors[i], 13)
    const r = 40 + 9 * Math.sin(s.t * TAU + i)
    dot(g, x + 114, y + 85, r, i === k ? p.white : p.paper)
    if (i === k) {
      g.strokeStyle = p.ink;g.lineWidth = 4;g.strokeRect(x - 5,y - 5,239,187)
    }
  }
  g.restore()
})

scenes.set('hinged-screen', (g, s, p) => {
  const angle = progress(s.t, .22, .44) * Math.PI / 2
  const top = 380 - 234 * Math.cos(angle)
  const close = progress(s.t, .57, .18)
  grid(g, 40, p.grid)
  const bottom = [[236,381],[730,381],[817,451],[154,451]]
  poly(g, bottom, p.soft)
  for (let i = 0; i < 7; i++) line(g, [[260 + i * 64,400],[245 + i * 69,428]], p.grid, 4)
  poly(g, [[236,381],[730,381],[760,top],[208,top]], p.accent)
  poly(g, [[252,368],[714,368],[737,top+16],[229,top+16]], p.back)
  const frame = clamp((380 - top) / 234)
  if (frame > .15) {
    for (let i = 0; i < 4; i++) rect(g, 294, lerp(353, 210 + i * 27, frame), 250 + noise(i) * 121, 8 * frame, p.accent2, 3)
  }
  if (close > 0) {
    g.globalAlpha = close
    text(g, 'Sleep', 480, 329 - 84 * close, 42, p.ink, { align:'center' })
    g.globalAlpha = 1
  }
})
