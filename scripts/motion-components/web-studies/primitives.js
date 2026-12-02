const W = 960
const H = 540
const TAU = 2 * Math.PI
const scenes = new Map()
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const lerp = (a, b, t) => a + (b - a) * t
const ease = t => (t = clamp(t), t * t * (3 - 2 * t))
const progress = (t, start, width) => ease((t - start) / width)
const noise = seed => {
  const v = Math.sin(seed * 315.154) * 43758.5453
  return v - Math.floor(v)
}

function text(g, value, x, y, size, color, options = {}) {
  g.fillStyle = color
  g.font = `${options.italic ? 'italic ' : ''}${options.weight ?? 600} ${size}px ${options.font ?? 'system-ui, sans-serif'}`
  g.textAlign = options.align ?? 'left'
  g.textBaseline = options.baseline ?? 'middle'
  g.fillText(String(value), x, y)
}

function rect(g, x, y, w, h, fill, radius = 0) {
  if (w <= 0 || h <= 0) return
  g.fillStyle = fill
  g.beginPath()
  g.roundRect(x, y, w, h, Math.min(radius, w / 2, h / 2))
  g.fill()
}

function dot(g, x, y, r, fill) {
  if (r <= 0) return
  g.fillStyle = fill
  g.beginPath()
  g.arc(x, y, r, 0, TAU)
  g.fill()
}

function line(g, points, stroke, width = 2) {
  if (points.length < 2) return
  g.strokeStyle = stroke
  g.lineWidth = width
  g.lineCap = 'round'
  g.lineJoin = 'round'
  g.beginPath()
  g.moveTo(...points[0])
  for (const p of points.slice(1)) g.lineTo(...p)
  g.stroke()
}

function poly(g, points, fill) {
  g.fillStyle = fill
  g.beginPath()
  g.moveTo(...points[0])
  for (const p of points.slice(1)) g.lineTo(...p)
  g.closePath()
  g.fill()
}

function grid(g, gap, color, margin = 0) {
  g.strokeStyle = color
  g.lineWidth = 1
  g.beginPath()
  for (let x = margin; x <= W - margin; x += gap) {
    g.moveTo(x, margin)
    g.lineTo(x, H - margin)
  }
  for (let y = margin; y <= H - margin; y += gap) {
    g.moveTo(margin, y)
    g.lineTo(W - margin, y)
  }
  g.stroke()
}

function ramp(g, y0, y1, colors) {
  const gradient = g.createLinearGradient(0, y0, 0, y1)
  colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color))
  return gradient
}

function tag(g, label, x, y, fill, ink) {
  g.font = '650 17px system-ui'
  const w = g.measureText(label).width + 24
  rect(g, x, y, w, 36, fill, 18)
  text(g, label, x + w / 2, y + 18, 17, ink, { align: 'center' })
  return w
}

function arc(g, x, y, r, start, end, color, width = 2) {
  g.strokeStyle = color
  g.lineWidth = width
  g.lineCap = 'round'
  g.beginPath()
  g.arc(x, y, r, start, end)
  g.stroke()
}

function title(g, p, value, detail) {
  text(g, value, 48, 62, 34, p.ink)
  text(g, detail, 48, 103, 19, p.muted, { weight: 500 })
}
