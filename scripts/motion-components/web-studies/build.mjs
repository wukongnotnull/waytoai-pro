import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { studies } from './catalog.mjs'

const directory = 'scripts/motion-components/web-studies'
const pack = 'web-studies'
const title = { 'zh-CN': '本站原创动效', 'zh-TW': '本站原創動效', en: 'Original web motion' }
const read = file => readFileSync(join(directory, file), 'utf8').trimEnd()
const html = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const write = (url, bytes) => {
  const file = `public${url}`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, bytes)
}

export function buildWebStudies({ base, clockVersion, viteVersion }) {
  const licenseUrl = `${base}licenses/${pack}.txt`
  const licenseText = read('LICENSE.txt')
  const common = read('primitives.js')
  const viewer = read('viewer.js')
  const css = read('viewer.css')
  const packageJson = JSON.stringify({ private: true, scripts: { dev: 'vite --host 127.0.0.1', build: 'vite build' }, devDependencies: { vite: viteVersion } }, null, 2)
  const families = new Map()
  const entries = studies.map((s, i) => {
    if (!families.has(s.family)) families.set(s.family, read(`${s.family}.js`))
    const ref = `${pack}--${s.slug}`
    const reference = `https://prompt-motion.com/${s.reference.path}`
    const previewUrl = `${base}previews/${ref}.html`
    const codeUrl = `/motion-prompt/code/${ref}.txt`
    const parameters = { seconds: s.seconds, still: s.still, pointer: s.pointer, action: s.action }
    const config = JSON.stringify({ slug: s.slug, palette: s.palette, ...parameters })
    const render = clock => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${html(s.name.en)}</title>${clock}
<style>${css}</style></head><body><main>
<canvas role="img" aria-label="${html(s.meaning.en)}"></canvas>
<div id="controls" hidden><button id="play" type="button">Pause</button>
<input id="range" type="range" aria-label="Animation position" min="0" max="1000" value="0">
<button id="trigger" type="button" hidden></button><button id="reset" type="button">Reset</button></div>
<p id="fallback" hidden>${html(s.meaning.en)} This preview requires Canvas 2D.</p>
</main><script>
const study = ${config}\n${common}\n${families.get(s.family)}\n${viewer}
</script></body></html>\n`
    const original = render('')
    const version = createHash('sha256').update(original).digest('hex')
    write(previewUrl, render(`<script src="/motion-prompt/lucian/clock.js?v=${clockVersion}"></script>`))
    write(codeUrl, [
      `Motion Prompt – ${s.name.en}\nOriginal implementation: WayToAI (MIT)\nInspiration: ${reference}\nContent SHA-256: ${version}\nOpen index.html directly, or create the files below and run npm install && npm run dev.`,
      `===== package.json =====\n${packageJson}`,
      `===== index.html =====\n${original.trimEnd()}`,
      `===== LICENSES.txt =====\n${licenseText}`,
    ].join('\n\n') + '\n')
    return {
      pack, no: i + 1, id: `WS-${s.slug}`, slug: s.slug, ref, renderer: 'dom', runtime: 'HTML / Canvas 2D', width: 960, height: 540, cycle: s.seconds,
      originalStudy: { reference, version, post: s.reference.post }, previewUrl, codeUrl, parameters,
      name: s.name, meaning: s.meaning, summary: s.meaning, use: s.use, ask: s.ask, spec: s.spec,
      tags: ['WayToAI', 'Canvas 2D', s.slug, s.reference.title],
      category: s.path.at(-1), taxonomy: { path: s.path, techniques: [], triggers: ['auto', 'drag', 'click', ...(s.pointer ? ['pointer'] : [])] },
      license: 'MIT © 2026 WayToAI', licenseUrl,
    }
  })
  write(licenseUrl, licenseText + '\n')
  return { entries, pack: { pack, renderer: 'dom', count: entries.length, title, categories: [] } }
}
