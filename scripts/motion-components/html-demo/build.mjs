import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import inputLock from '../input-lock.json' with { type: 'json' }
import { artwork } from './artwork.mjs'

const vendor = 'scripts/vendor/motion-components/mengto'
const local = 'scripts/motion-components/html-demo'
const read = path => readFileSync(path, 'utf8')

function pinned(name) {
  const path = join(vendor, name)
  const bytes = readFileSync(path)
  const actual = createHash('sha256').update(bytes).digest('hex')
  if (actual !== inputLock.sources.mengto.fileHashes[name]) throw new Error(`HTML Demo input hash mismatch: ${path}`)
  return bytes.toString('utf8')
}

export function buildHtmlDemo(sample, { base, clockVersion, viteVersion }) {
  const upstream = pinned('index.html')
  const engine = pinned('step-window.js')
  const engineCss = pinned('step-window.css')
  const appCss = upstream.match(/<style>([\s\S]*?)<\/style>/)[1]
  let scene = upstream.slice(upstream.indexOf('      // Fil\'s own icon paths'), upstream.indexOf('      const demo = mount('))
  if (!scene.includes('const STEPS = [PROMPT, GENERATE, FULL]')) throw new Error('HTML Demo scenes missing')
  const replacements = {
    'The Ashen One, a knight in blackened armour resting on his sword, torn cloak, on plain light grey': 'Illustrate a red-roofed lighthouse by a quiet harbor at sunset, with blue hills and a copper sky',
    'A ruined gothic cathedral in ash fog, a small bonfire on the stones to one side': 'Paint a quiet mountain harbor, with blue silhouettes and a copper moon',
    'The Ashen One': 'Harbor workspace', 'Cathedral': 'Harbor study', 'Knight': 'Lighthouse', 'Nano Banana 2.1': 'Illustration',
    "name: 'Write the prompt'": "name: 'Write'", "name: 'Open it'": "name: 'Open'",
  }
  for (const [from, to] of Object.entries(replacements)) scene = scene.replaceAll(from, to)
  scene = scene.replace(/<svg class="fd-logo"[\s\S]*?<\/svg>/, '<svg class="fd-logo" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#798cc7"/><path d="M8 18h16l-8-8z" fill="#f5d49d"/></svg>')
  for (const [name, svg] of Object.entries(artwork)) {
    scene = scene.replaceAll(`src="${name}"`, `src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"`)
  }

  const ref = `${sample.pack}--${sample.slug}`
  const previewUrl = `${base}previews/${ref}.html`
  const licenseUrl = `${base}licenses/${sample.pack}.txt`
  const codeUrl = `/motion-prompt/code/${ref}.txt`
  const source = { repo: inputLock.sources.mengto.repo, upstreamRef: inputLock.sources.mengto.ref, path: sample.path }
  source.url = `https://github.com/${source.repo}/blob/${source.upstreamRef}/${source.path}`
  const render = clock => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${sample.name.en}</title>${clock}
<style>${engineCss}\n${appCss.trimEnd()}\n${read(join(local, 'layout.css'))}</style></head>
<body><main><div id="demo"></div><div class="controls" id="controls" hidden>
<button id="play" type="button">Pause</button>
<input id="slider" type="range" aria-label="Demo timeline" min="0" value="0" step="0.1">
<output id="time" for="slider" aria-hidden="true"></output>
<label><input id="still" type="checkbox">End frames</label>
</div></main>
<script>${engine}</script>
<script>${scene.trimEnd()}\n${read(join(local, 'controls.js'))}</script></body></html>\n`
  const licenseText = pinned('LICENSE')
  const packageJson = JSON.stringify({ private: true, scripts: { dev: 'vite --host 127.0.0.1', build: 'vite build' }, devDependencies: { vite: viteVersion } }, null, 2)
  const reference = [
    `Motion Prompt – ${sample.name.en}\nSource: ${source.repo}@${source.upstreamRef}\n${source.url}\nCollection: ${sample.collectionUrl}\nUse the files below. Run npm install and npm run dev, or open index.html directly.`,
    `===== package.json =====\n${packageJson}`,
    `===== index.html =====\n${render('')}`,
    `===== LICENSES.txt =====\n${licenseText}`,
  ].join('\n\n')
  for (const [url, bytes] of [[previewUrl, render(`<script src="/motion-prompt/lucian/clock.js?v=${clockVersion}"></script>`)], [licenseUrl, licenseText], [codeUrl, reference]]) {
    const file = `public${url}`
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, bytes)
  }
  return {
    ...sample, source, renderer: 'dom', runtime: 'HTML / CSS / JavaScript', width: 576, height: 324, no: 1, cycle: sample.parameters.duration,
    previewUrl, codeUrl, ref, install: `npm install && npm run dev  # Vite ${viteVersion}; runtime uses browser APIs`,
    usage: `HTMLDemo.mount(document.getElementById('demo'), { steps: STEPS, bar: true });\n// Define three steps with { id, name, dur, html, draw(t, $) } as in index.html.`,
    license: 'MIT', licenseUrl, attribution: '© 2026 Meng To', tags: ['Meng To', 'HTML Demo', 'timeline', 'scrub'],
    summary: sample.meaning, category: sample.taxonomy[1], taxonomy: { path: sample.taxonomy, techniques: [], triggers: sample.triggers },
  }
}
