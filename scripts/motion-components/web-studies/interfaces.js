function plate(g, x, y, w, h, angle, palette, draw) {
  g.save()
  g.translate(x, y)
  g.rotate(angle)
  g.shadowBlur = 15
  g.shadowColor = '#17203165'
  g.shadowOffsetY = 7
  rect(g, -w / 2, -h / 2, w, h, palette.back, 12)
  g.shadowBlur = 0
  g.shadowOffsetY = 0
  draw(w, h)
  g.restore()
}

scenes.set('depth-flyover', (g, s, p) => {
  grid(g, 40, p.grid)
  const near = Math.sin(s.t * TAU)
  const selected = (Math.floor(s.t * 3) + s.action) % 3
  const artwork = ['Field notes', 'Signal paths', 'Studio log']
  const layouts = [0, 1, 2].map(i => ({ i, depth: Math.cos(i * TAU / 3 + s.t * TAU) })).sort((a, b) => a.depth - b.depth)
  for (const { i, depth } of layouts) {
    const f = i * TAU / 3 + s.t * TAU
    const x = 480 + 304 * Math.sin(f), y = 262 + 91 * depth
    const w = 352 * (1 + depth * .34), h = w * .55
    const label = artwork[i]
    plate(g, x, y, w, h, Math.sin(f) * .2, p, () => {
      rect(g, -w / 2, -h / 2, w, h * .12, p.accent, 5)
      text(g, label, -w / 2 + 14, -h / 2 + h * .06, 17, p.white)
      for (let j = 0; j < 3; j++) {
        const px = -w / 2 + 18 + (w - 31) * j / 3
        rect(g, px, -h * .24, (w - 50) / 3, h * .42, j === i ? p.accent2 : p.soft, 6)
        rect(g, px, h * .27, (w - 62) / 3, 5, p.muted, 2)
      }
      if (selected === i) {
        g.strokeStyle = p.accent2; g.lineWidth = 3; g.strokeRect(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10)
      }
    })
  }
  text(g, artwork[selected], 480 + near * 9, 44, 23, p.ink, { align: 'center' })
})

scenes.set('search-result-focus', (g, s, p) => {
  const choices = [['moon station', 'A quiet outpost', 'Satellite'], ['tide archive', 'High-water readings', 'Archive'], ['garden map', 'Routes for spring', 'Field map']]
  const k = (Math.floor(s.t * 2) + s.action) % choices.length
  const [query, result, type] = choices[k]
  const t = s.t * 2 % 1
  const chars = Math.floor(progress(t, .06, .42) * query.length)
  const reveal = progress(t, .48, .26)
  const select = progress(t, .76, .17)
  rect(g, 208, 126, 544, 75, p.back, 39)
  arc(g, 247, 162, 10, 0, TAU, p.accent, 3)
  line(g, [[252, 169], [263, 180]], p.accent, 3)
  text(g, query.slice(0, chars) + (t < .48 ? '│' : ''), 284, 163, 30, p.ink, { font: 'monospace' })
  g.globalAlpha = reveal
  rect(g, 246 - select * 31, 249 - select * 16, 468 + select * 62, 140 + select * 78, select > .3 ? p.soft : p.back, 22)
  text(g, type, 281, 277, 19, p.muted)
  text(g, result, 281, 327, 37, p.ink)
  rect(g, 282, 359, 249 + 65 * select, 9, p.accent, 4)
  g.globalAlpha = 1
})

scenes.set('link-fold', (g, s, p) => {
  const long = 'https://fieldnotes.example/archive/coast/reading-list'
  const typed = progress(s.t, .04, .29)
  const fold = progress(s.t, .41, .24)
  const short = progress(s.t, .58, .24)
  const w = lerp(729, 282, fold)
  const width = Math.max(36, w - 68)
  rect(g, 480 - w / 2, 199, w, 138, p.back, 48)
  g.save(); g.beginPath(); g.rect(480 - width / 2, 218, width, 101); g.clip()
  g.globalAlpha = 1 - fold
  text(g, long.slice(0, Math.floor(typed * long.length)), 480 - width / 2, 268, 20, p.ink, { font: 'monospace' })
  g.globalAlpha = Math.sin(fold * Math.PI)
  rect(g, 480 - (172 * (1 - fold)) / 2, 261, 172 * (1 - fold), 14, p.accent2, 7)
  g.globalAlpha = short
  text(g, 'nt.example/t7', 480, 267, 30, p.accent, { align:'center', font: 'monospace' })
  g.restore()
  text(g, short > .8 ? 'Short link ready' : 'Link shortening', 480, 390, 26, p.muted, { align:'center' })
})

scenes.set('contrast-edit', (g, s, p) => {
  const lineUp = progress(s.t, .11, .28)
  const replace = progress(s.t, .45, .35)
  rect(g, 68, 70, 824, 401, p.back, 22)
  text(g, 'Edit the headline', 111, 128, 25, p.muted)
  text(g, 'From', 124, 217, 39, p.ink, { font:'Georgia' })
  g.globalAlpha = 1 - replace * .6
  text(g, 'more noise', 257, 217, 72, p.ink, { font:'Georgia', italic:true })
  g.globalAlpha = 1
  if (lineUp > 0) line(g, [[263, 214], [263 + lineUp * 332, 207]], p.accent2, 7)
  g.globalAlpha = replace
  rect(g, 254, 284, 615 * replace, 108, p.soft, 15)
  text(g, 'to', 137, 329, 39, p.ink, { font:'Georgia' })
  text(g, 'fewer signals', 277, 334, 67, p.accent, { font:'Georgia', italic:true })
  if (replace > .76) line(g, [[282, 380], [282 + 413 * ((replace - .76) / .24), 384]], p.accent2, 5)
  g.globalAlpha = 1
})

scenes.set('paper-fold-message', (g, s, p) => {
  grid(g, 41, p.grid)
  const fly = progress(s.t, .01, .39)
  const unfold = progress(s.t, .42, .37)
  const x = lerp(107, 480, fly), y = lerp(448, 252, fly)
  const width = lerp(140, 444, unfold), h = lerp(51, 244, unfold)
  for (let i = 0; i < 14; i++) {
    const u = fly - i * .027
    if (u > 0) dot(g, lerp(107, 480, u), lerp(448, 252, u) + i * 3, 3.3, p.muted)
  }
  g.save(); g.translate(x, y); g.rotate(-.32 * (1 - fly));
  poly(g, [[-width / 2, -h / 2], [width / 2, -h / 2 * unfold], [width / 2 * unfold, h / 2], [-width / 2, h / 2]], p.back)
  poly(g, [[-width / 2, -h / 2], [width / 2 * (1 - unfold), 0], [-width / 2, h / 2]], p.soft)
  if (unfold > .6) {
    g.globalAlpha = (unfold - .6) / .4
    text(g, 'A note from the docks', -177, -60, 27, p.ink, { font: 'Georgia' })
    for (let i = 0; i < 3; i++) rect(g, -176, -16 + i * 31, 238 + noise(i + 3) * 83, 9, p.accent, 4)
  }
  g.restore()
})

scenes.set('page-bed', (g, s, p) => {
  const u = progress(s.t, .07, .69)
  const now = progress(s.t, .45, .32)
  text(g, 'From page to chapters', 480, 62, 38, p.ink, { align: 'center' })
  for (let i = 0; i < 9; i++) {
    const phase = progress(s.t, .025 + i * .042, .36)
    const x = lerp(371 + i * 10, 256 + i * 10, phase)
    const y = lerp(391 - i * 11, 317 - i * 6, phase)
    const w = 242 - i * 4
    plate(g, x, y, w, 165, lerp(-.19, -.09, phase), p, () => {
      for (let j = 0; j < 5; j++) rect(g, -91, -49 + j * 21, 105 + 57 * noise(i * 3 + j), 7, p.soft, 2)
    })
  }
  for (let row = 0; row < 4; row++) {
    const f = progress(now, row * .08, .41)
    const x = lerp(880, 564, f), y = 175 + row * 81
    rect(g, x, y, 293, 66, p.back, 10)
    text(g, '0' + (row + 1), x + 21, y + 33, 23, p.accent2, { font: 'monospace' })
    rect(g, x + 71, y + 28, (171 + noise(row) * 24) * u, 10, p.accent, 4)
  }
})
