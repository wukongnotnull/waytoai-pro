// Build only the three affected pages and the real static data endpoint.
// No full-site routes, preview regeneration, dependency imports or release hooks.
import { mkdir, writeFile, cp } from 'node:fs/promises'
import { resolve, relative } from 'node:path'
import { spawnSync } from 'node:child_process'

const root = process.cwd()
const fixture = resolve('.audit/motion-loading/scoped-build')
const src = resolve(fixture, 'src')
const pages = resolve(src, 'pages')
await mkdir(resolve(pages, 'motion-prompt/data'), { recursive: true })
await mkdir(resolve(fixture, 'empty-public'), { recursive: true })
await cp(resolve('public/motion-prompt/fonts'), resolve(fixture, 'empty-public/motion-prompt/fonts'), { recursive: true })
await writeFile(resolve(pages, '[...slug].astro'), `---
import ProductLayout from ${JSON.stringify(resolve(root, 'src/layouts/ProductLayout.astro'))}
import {renderMotionPromptBody, motionPromptSeo} from ${JSON.stringify(resolve(root, 'src/site/motion-prompt/build-landing.js'))}
export function getStaticPaths() { return ['zh-CN','zh-TW','en'].map(locale=>({params:{slug:(locale==='zh-CN'?'':locale+'/')+'motion-prompt'},props:{locale}})) }
const {locale}=Astro.props
const rendered=renderMotionPromptBody(locale)
---
<ProductLayout locale={locale} seoHtml={motionPromptSeo(locale)} bodyClass={rendered.bodyClass} cssNames={['ds-core','product-chrome','motion-prompt-landing']}><Fragment set:html={rendered.html}/></ProductLayout>
`)
await writeFile(resolve(pages, 'motion-prompt/data/[...asset].js'), `export {getStaticPaths, GET} from ${JSON.stringify(resolve(root, 'src/pages/motion-prompt/data/[...asset].js'))};\n`)
const config = resolve(fixture, 'astro.config.mjs')
await writeFile(config, `export default ${JSON.stringify({ root, srcDir: src, outDir: resolve(fixture, 'dist'), publicDir: resolve(fixture, 'empty-public'), site: 'https://waytoai.cn', output: 'static', trailingSlash: 'never', build: { inlineStylesheets: 'never', assets: 'assets', format: 'directory' } })}\n`)
const result = spawnSync(process.execPath, ['node_modules/astro/astro.js', 'build', '--config', relative(root, config)], { stdio: 'inherit' })
process.exitCode = result.status ?? 1
