// Usage: node scripts/import-wukong-animation-showcase.mjs <wukong-animation checkout>
// Writes src/site/wukong-animation/showcase.json from the checkout's plugin/catalog.json.
// Videos and posters are not imported; they live on the server (docs/deploy.md).
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { Converter } from 'opencc-js'

const repo = process.argv[2]
if (!repo) throw new Error('usage: node scripts/import-wukong-animation-showcase.mjs <wukong-animation checkout>')
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const catalog = JSON.parse(fs.readFileSync(path.join(repo, 'plugin/catalog.json'), 'utf8'))
const toTw = Converter({ from: 'cn', to: 'twp' })
const commit = execFileSync('git', ['-C', repo, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()

// Duration comes from the transcoded web video when it exists locally;
// styles without a readable mp4 simply omit the field.
function duration(id) {
  const file = path.join(repo, 'dist/gallery-site/videos', `${id}.mp4`)
  if (!fs.existsSync(file)) return undefined
  try {
    const raw = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }).trim()
    const seconds = Math.round(Number(raw))
    return Number.isFinite(seconds) && seconds > 0 ? seconds : undefined
  } catch {
    return undefined
  }
}

const styles = catalog.styles
  .filter((s) => s.status === 'available' && fs.existsSync(path.join(repo, 'plugin', s.skill, 'examples')))
  .map((s) => {
    const seconds = duration(s.id)
    return { id: s.id, order: s.order, category: s.category, name: { 'zh-CN': s.name, 'zh-TW': toTw(s.name), en: s.name_en }, ...(seconds ? { duration: seconds } : {}) }
  })

const out = { source: { repository: 'https://github.com/wukongnotnull/wukong-animation', commit }, categories: Object.keys(catalog.categories), styles }
fs.writeFileSync(path.join(root, 'src/site/wukong-animation/showcase.json'), JSON.stringify(out, null, 2) + '\n')
console.log(`showcase.json: ${styles.length} styles from ${commit.slice(0, 7)}`)
