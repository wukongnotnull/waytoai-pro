/**
 * Regenerates the Open Graph cards in `public/og/`.
 *
 * Run from the repo root:  node src/seo/og/build-og-images.mjs
 *
 * Not wired into `npm run build`: the cards change only when a product's name
 * or one-liner changes, the output is committed, and the script needs
 * ImageMagick and librsvg, which the CI image does not carry. Regenerating is a
 * deliberate act, like editing the copy it renders.
 *
 * Everything is composed from things the site already has — the product logos
 * in `public/images/`, the wordmarks, and the design tokens in
 * `src/styles/_variables.css`. No new brand art is invented here.
 *
 * The one-liners mirror `src/i18n/en/*.js` `meta.description`. They are baked
 * into pixels, so they are English on all three locales; a per-locale card set
 * would be nine more files for copy that is mostly proper nouns anyway.
 */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')
const outDir = resolve(root, 'public/og')

// Straight from src/styles/_variables.css. Kept as literals because rsvg has no
// notion of custom properties; the test in src/seo/og-image.test.js checks they
// still match the token file.
const PAPER = '#f9f8f2'
const CARD = '#faf9f5'
const INK = '#141413'
const MUTED = '#5e5d59'
const ACCENT = '#c6613f'
const RULE = 'rgba(20,20,19,0.12)'

const SANS = "Helvetica Neue, Inter, Arial, PingFang SC, Heiti SC, sans-serif"
const MONO = "Menlo, JetBrains Mono, SF Mono, monospace"

const W = 1200
const H = 630
const TEXT_X = 545
const TEXT_RIGHT = 1110

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Product art, rasterised to PNG. librsvg reads neither webp nor a nested
 * `<image>` pointing at another SVG — the latter fails silently and leaves a
 * blank space, so both formats go through an explicit conversion.
 */
function decodeArt(relPath, tmp, size) {
  const src = resolve(root, relPath)
  const out = resolve(tmp, relPath.replace(/[/.]/g, '_') + '.png')
  if (relPath.endsWith('.svg')) {
    execFileSync('rsvg-convert', ['-w', String(size * 2), '-h', String(size * 2), src, '-o', out])
  } else {
    execFileSync('magick', [src, out])
  }
  return out
}

function galleryCard(x, y, size) {
  const cells = [
    ['POSTER', '344'],
    ['PHOTO', '258'],
    ['ILLUST', '206'],
    ['UI', '161'],
  ]
  const cellW = (size - 80) / 2
  const cellH = (size - 168) / 2
  const tiles = cells
    .map(([label, count], i) => {
      const col = i % 2
      const row = Math.floor(i / 2)
      const cx = x + 40 + col * (cellW + 16)
      const cy = y + 128 + row * (cellH + 16)
      const accent = i === 0
      return `<rect x="${cx}" y="${cy}" width="${cellW}" height="${cellH}" rx="12" fill="${CARD}" stroke="${accent ? ACCENT : RULE}" stroke-width="2"/>
  <text x="${cx + 18}" y="${cy + 38}" font-family="${MONO}" font-size="20" fill="${MUTED}">${esc(label)}</text>
  <text x="${cx + 18}" y="${cy + 78}" font-family="${SANS}" font-weight="700" font-size="36" fill="${accent ? ACCENT : INK}">${esc(count)}</text>`
    })
    .join('\n  ')
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="20" fill="${CARD}" stroke="${RULE}" stroke-width="2"/>
  <text x="${x + 40}" y="${y + 78}" font-family="${MONO}" font-size="26" fill="${INK}">image-inspirer</text>
  <line x1="${x + 40}" y1="${y + 104}" x2="${x + size - 40}" y2="${y + 104}" stroke="${RULE}" stroke-width="2"/>
  ${tiles}`
}

/** Paper constellation: ink nodes, terracotta edges, no wordmark. */
function constellationCard(x, y, size) {
  const nodes = [
    [0.18, 0.28, 9],
    [0.38, 0.2, 7],
    [0.58, 0.3, 11],
    [0.78, 0.24, 7],
    [0.26, 0.52, 6],
    [0.48, 0.48, 10],
    [0.7, 0.56, 8],
    [0.36, 0.74, 6],
    [0.6, 0.76, 7],
  ]
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 4],
    [1, 5],
    [2, 5],
    [2, 6],
    [4, 5],
    [5, 6],
    [4, 7],
    [5, 8],
    [6, 8],
    [7, 8],
  ]
  const point = ([fx, fy]) => [x + fx * size, y + fy * size]
  const lines = edges
    .map(([a, b]) => {
      const [x1, y1] = point(nodes[a])
      const [x2, y2] = point(nodes[b])
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ACCENT}" stroke-width="2"/>`
    })
    .join('\n  ')
  const dots = nodes
    .map(([fx, fy, r]) => {
      const [cx, cy] = point([fx, fy])
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${INK}"/>`
    })
    .join('\n  ')
  const dust = [
    [0.14, 0.42],
    [0.86, 0.4],
    [0.2, 0.82],
    [0.82, 0.7],
    [0.5, 0.16],
  ]
    .map(([fx, fy]) => {
      const [cx, cy] = point([fx, fy])
      return `<circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>`
    })
    .join('\n  ')
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="20" fill="${CARD}" stroke="${RULE}" stroke-width="2"/>
  ${lines}
  ${dots}
  ${dust}`
}

/** A rounded-card motif for the one product with no artwork of its own. */
function terminalCard(x, y, size) {
  const lines = ['discover', 'design', 'tdd', 'review', 'verify']
  const rows = lines
    .map(
      (label, i) =>
        `<text x="${x + 40}" y="${y + 150 + i * 44}" font-family="${MONO}" font-size="26" fill="${MUTED}">` +
        `<tspan fill="${ACCENT}">›</tspan> ${esc(label)}</text>`
    )
    .join('\n  ')
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="20" fill="${CARD}" stroke="${RULE}" stroke-width="2"/>
  <text x="${x + 40}" y="${y + 78}" font-family="${MONO}" font-size="28" fill="${INK}">$ wukong-code</text>
  <line x1="${x + 40}" y1="${y + 104}" x2="${x + size - 40}" y2="${y + 104}" stroke="${RULE}" stroke-width="2"/>
  ${rows}`
}

function gitGraphCard(x, y, size) {
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="20" fill="${CARD}" stroke="${RULE}"/>
  <g transform="translate(${x + 60} ${y + 65})" fill="none" stroke="${ACCENT}" stroke-width="5"><path d="M40 0V260M40 0C40 80 160 30 160 100V170C160 230 40 190 40 260"/><circle cx="40" cy="0" r="12" fill="${CARD}"/><circle cx="160" cy="100" r="12" fill="${CARD}"/><circle cx="160" cy="170" r="12" fill="${CARD}"/><circle cx="40" cy="260" r="12" fill="${CARD}"/></g>`
}

/** A film strip: sprocket rows around one frame with a play mark. */
function filmCard(x, y, size) {
  const holes = (cy) => Array.from({ length: 7 }, (_, i) => `<rect x="${x + 40 + i * ((size - 104) / 6)}" y="${cy}" width="24" height="18" rx="4" fill="${RULE}"/>`).join('')
  const fx = x + 40, fy = y + 150, fw = size - 80, fh = (size - 80) * 9 / 16
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="20" fill="${CARD}" stroke="${RULE}" stroke-width="2"/>
  <text x="${x + 40}" y="${y + 78}" font-family="${MONO}" font-size="26" fill="${INK}">s01 → s04</text>
  ${holes(y + 108)}
  <rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="12" fill="${CARD}" stroke="${ACCENT}" stroke-width="3"/>
  <path d="M${fx + fw / 2 - 22} ${fy + fh / 2 - 30}L${fx + fw / 2 + 32} ${fy + fh / 2}L${fx + fw / 2 - 22} ${fy + fh / 2 + 30}Z" fill="${ACCENT}"/>
  ${holes(fy + fh + 24)}`
}

function titleMarkup(lines, size, firstBaseline) {
  return lines
    .map(
      (line, i) =>
        `<text x="${TEXT_X}" y="${firstBaseline + i * (size * 0.94)}" font-family="${SANS}" ` +
        `font-weight="700" font-size="${size}" letter-spacing="-2" fill="${line.accent ? ACCENT : INK}">` +
        `${esc(line.text)}</text>`
    )
    .join('\n  ')
}

/** Split a middot list so a seven-product home line does not clip at TEXT_RIGHT. */
function wrapOnSeparator(text, maxLen, sep = ' · ') {
  if (text.length <= maxLen) return [text]
  const parts = text.split(sep)
  if (parts.length < 2) return [text]
  let best = 1
  let bestScore = Infinity
  for (let i = 1; i < parts.length; i++) {
    const a = parts.slice(0, i).join(sep)
    const b = parts.slice(i).join(sep)
    const overflow = Math.max(0, a.length - maxLen) + Math.max(0, b.length - maxLen)
    const score = overflow * 1000 + Math.abs(a.length - b.length)
    if (score < bestScore) {
      bestScore = score
      best = i
    }
  }
  return [parts.slice(0, best).join(sep), parts.slice(best).join(sep)]
}

function cardSvg(card, artHref) {
  const two = card.title.length > 1
  const titleSize = ['wukong-git-graph.png', 'wukong-animation.png'].includes(card.file) ? 100 : two ? 112 : 150
  const titleTop = two ? 268 : 312
  const subY = two ? 452 : 398
  const metaY = two ? 502 : 455

  const art =
    card.motif === 'film'
      ? filmCard(90, 115, 400)
      : card.motif === 'git-graph'
      ? gitGraphCard(90, 115, 400)
      : card.motif === 'gallery'
      ? galleryCard(90, 115, 400)
      : card.motif === 'constellation'
        ? constellationCard(90, 115, 400)
        : card.motif
          ? terminalCard(90, 115, 400)
          : `<image href="${artHref}" x="${card.artX ?? 90}" y="${card.artY ?? 115}" width="${card.artSize}" height="${card.artSize}" preserveAspectRatio="xMidYMid meet"/>`

  const subSize = card.subSize ?? 44
  const wrapAt = card.subtitle.lastIndexOf(' ', 32)
  const subLines =
    card.subtitle.length > 36 && wrapAt > 12
      ? [card.subtitle.slice(0, wrapAt), card.subtitle.slice(wrapAt + 1)]
      : [card.subtitle]
  const subtitleMarkup = subLines
    .map(
      (line, i) =>
        `<text x="${TEXT_X}" y="${subY + i * (subSize + 8)}" font-family="${SANS}" font-weight="700" font-size="${subSize}" fill="${INK}">${esc(line)}</text>`
    )
    .join('\n  ')
  const stackedMetaY = subLines.length > 1 ? metaY + 28 : metaY
  const metaLines = wrapOnSeparator(card.meta, 44)
  const metaMarkup = metaLines
    .map(
      (line, i) =>
        `<text x="${TEXT_X}" y="${stackedMetaY + i * 36}" font-family="${SANS}" font-size="30" fill="${MUTED}">${esc(line)}</text>`
    )
    .join('\n  ')

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${PAPER}"/>
  ${art}
  <text x="${TEXT_X}" y="152" font-family="${SANS}" font-weight="700" font-size="34" letter-spacing="4" fill="${ACCENT}">${esc(card.eyebrow)}</text>
  ${titleMarkup(card.title, titleSize, titleTop)}
  ${subtitleMarkup}
  ${metaMarkup}
  <line x1="${TEXT_X}" y1="546" x2="${TEXT_RIGHT}" y2="546" stroke="${RULE}" stroke-width="2"/>
  <text x="${TEXT_X}" y="586" font-family="${MONO}" font-size="26" letter-spacing="2" fill="${MUTED}">waytoai.cn</text>
</svg>`
}

const CARDS = [
  { file: 'blockhoops.png', art: 'public/images/blockhoops/mark.svg', artSize: 400, artY: 130, eyebrow: 'INTERACTIVE 3D ARTWORK', title: [{ text: 'Block' }, { text: 'Hoops', accent: true }], subtitle: 'A city block. An endless game.', subSize: 32, meta: '4v4 basketball · In your browser' },
  { file: 'spider-turret.png', art: 'public/images/spider-turret/mark.svg', artSize: 400, artY: 130, eyebrow: 'INTERACTIVE 3D ARTWORK', title: [{ text: 'Spider' }, { text: 'Turret', accent: true }], subtitle: 'Explore motion. Look inside.', subSize: 34, meta: 'Fictional design · In your browser' },
  { file: 'wukong-animation.png', motif: 'film', eyebrow: 'CLAUDE CODE / CODEX', title: [{text: 'wukong'}, {text: '-animation', accent: true}], subtitle: 'Tell a story, get an animated short.', subSize: 30, meta: '140 styles · drawn frame by frame in code' },
  { file: 'wukong-git-graph.png', motif: 'git-graph', eyebrow: 'CODEX / CLAUDE CODE', title: [{text: 'Wukong'}, {text: 'Git Graph', accent: true}], subtitle: 'See the story behind every commit.', subSize: 30, meta: 'Read-only · No project upload' },
  {
    file: 'home.png',
    art: 'public/favicon.svg',
    artSize: 320,
    artY: 155,
    eyebrow: 'WAYTOAI.CN',
    title: [{ text: 'AI之道' }],
    subtitle: 'AI learning, tools, membership',
    subSize: 40,
    meta: 'Chrono Bee · Vole · Qnoto · Wukong Code · Image Inspirer · NiukX · Pangu Distill',
  },
  {
    file: 'chronobee.png',
    art: 'public/images/chronobee/logo.webp',
    artSize: 340,
    artX: 110,
    artY: 145,
    eyebrow: 'IPHONE · IPAD · MAC',
    title: [{ text: 'Chrono' }, { text: 'Bee', accent: true }],
    subtitle: 'See where the hours went',
    meta: 'Local-first · AI if you want it',
  },
  {
    file: 'qnoto.png',
    art: 'public/images/qnoto/logo.webp',
    artSize: 330,
    artX: 115,
    artY: 150,
    eyebrow: 'MACOS · NOTCH NOTES',
    title: [{ text: 'Qnoto' }],
    subtitle: 'Jot it down. Fast.',
    meta: 'Local Markdown · no account · offline',
  },
  {
    file: 'vole.png',
    art: 'public/images/vole-macos/mascot.webp',
    artSize: 400,
    artY: 115,
    eyebrow: 'MACOS CLI / APP',
    title: [{ text: 'Vole' }],
    subtitle: 'Preview first, then clean',
    meta: 'plan → apply · Trash by default',
  },
  {
    file: 'wukong-code.png',
    motif: 'terminal',
    eyebrow: 'AGENT WORKFLOW',
    title: [{ text: 'Wukong' }, { text: 'Code', accent: true }],
    subtitle: 'Agents that work like engineers',
    subSize: 38,
    meta: 'discovery → design → TDD → review',
  },
  {
    file: 'image-inspirer.png',
    motif: 'gallery',
    eyebrow: 'AGENT SKILL',
    title: [{ text: 'Image' }, { text: 'Inspirer', accent: true }],
    subtitle: 'See it. Learn it. Adapt it.',
    subSize: 38,
    meta: '1538 cases · 13 categories · GPT-Image2',
  },
  {
    file: 'niukx.png',
    motif: 'constellation',
    eyebrow: 'SELF-HOSTED SOCIAL',
    title: [{ text: 'NiukX' }],
    subtitle: 'Let everyone have their own social network',
    subSize: 30,
    meta: 'Join the community · or run Docker',
  },
  {
    file: 'pangu-distill.png',
    motif: 'terminal',
    eyebrow: 'AGENT SKILL',
    title: [{ text: 'Pangu' }, { text: 'Distill', accent: true }],
    subtitle: 'Extract runnable thinking frameworks from anything',
    subSize: 28,
    meta: 'idea · self · conversation',
  },
]

const tmp = mkdtempSync(resolve(tmpdir(), 'og-'))
try {
  for (const card of CARDS.filter(card => !process.argv[2] || card.file === process.argv[2] || card.file === process.argv[2] + '.png')) {
    const artHref = card.art ? decodeArt(card.art, tmp, card.artSize) : null
    const svgPath = resolve(tmp, `${card.file}.svg`)
    writeFileSync(svgPath, cardSvg(card, artHref))

    const raw = resolve(tmp, `${card.file}.raw.png`)
    execFileSync('rsvg-convert', ['-w', String(W), '-h', String(H), svgPath, '-o', raw])

    // These cards are flat colour over paper, so a 256-entry palette is
    // lossless to the eye and cuts the file by roughly an order of magnitude.
    // The old hand-made vole.png shipped as a 24-bit PNG at 869 KB.
    const out = resolve(outDir, card.file)
    execFileSync('magick', [raw, '-strip', '-colors', '256', `PNG8:${out}`])
    console.log(
      `${card.file}: ${(readFileSync(out).length / 1024).toFixed(1)} KB`
    )
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
