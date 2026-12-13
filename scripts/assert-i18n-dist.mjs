import { existsSync, readFileSync, readdirSync } from 'fs'
import { resolve } from 'path'
import { isExistingFile, requireHomeIslandFilename } from '../src/site/dist-assert.js'
import { listPageInstances } from '../src/site/registry.js'

const dist = resolve(process.cwd(), 'dist')

// Derived from the page registry. This is not circular: the registry is what
// the build reads, and this checks what the build wrote to disk, so it proves
// every declared page actually produced a file. New pages get covered for free.
const requiredPageFiles = listPageInstances().map((entry) => entry.distFile)

// Artifacts no page declares.
const required = [...requiredPageFiles, 'downloads/qnoto.dmg', 'robots.txt', 'sitemap.xml', '404.html']

// Deliberately hand-written, NOT derived. sitemap.xml is produced by
// listIndexableEntries(); generating these expectations from the same function
// would only prove the file matches itself. Kept as an independent statement of
// what must stay indexed, so a page dropped from the registry still fails here.
const sitemapLocs = [
  'https://waytoai.cn/motion-prompt',
  'https://waytoai.cn/en/motion-prompt',
  'https://waytoai.cn/zh-TW/motion-prompt',
  'https://waytoai.cn/wukong-git-graph',
  'https://waytoai.cn/wukong-animation',
  'https://waytoai.cn/en/wukong-animation',
  'https://waytoai.cn/zh-TW/wukong-animation',
  'https://waytoai.cn/en/wukong-git-graph',
  'https://waytoai.cn/zh-TW/wukong-git-graph',
  'https://waytoai.cn/',
  'https://waytoai.cn/chronobee',
  'https://waytoai.cn/chronobee/privacy',
  'https://waytoai.cn/chronobee/support',
  'https://waytoai.cn/vole',
  'https://waytoai.cn/zh-TW',
  'https://waytoai.cn/zh-TW/chronobee',
  'https://waytoai.cn/zh-TW/chronobee/privacy',
  'https://waytoai.cn/zh-TW/chronobee/support',
  'https://waytoai.cn/zh-TW/vole',
  'https://waytoai.cn/en',
  'https://waytoai.cn/en/chronobee',
  'https://waytoai.cn/en/chronobee/privacy',
  'https://waytoai.cn/en/chronobee/support',
  'https://waytoai.cn/en/vole',
  'https://waytoai.cn/wukong-code',
  'https://waytoai.cn/zh-TW/wukong-code',
  'https://waytoai.cn/en/wukong-code',
  'https://waytoai.cn/qnoto',
  'https://waytoai.cn/zh-TW/qnoto',
  'https://waytoai.cn/en/qnoto',
  'https://waytoai.cn/image-inspirer',
  'https://waytoai.cn/zh-TW/image-inspirer',
  'https://waytoai.cn/en/image-inspirer',
  'https://waytoai.cn/niukx',
  'https://waytoai.cn/zh-TW/niukx',
  'https://waytoai.cn/en/niukx',
  'https://waytoai.cn/pangu-distill',
  'https://waytoai.cn/zh-TW/pangu-distill',
  'https://waytoai.cn/en/pangu-distill',
]

const checks = [
  ...['', 'en/', 'zh-TW/'].map(prefix => ({file: prefix + 'wukong-animation/index.html', include: ['wukong-animation', 'SoftwareApplication', 'FAQPage', '/og/wukong-animation.png', 'id="showcase"', '/media/wukong-animation/videos/'], exclude: ['autoplay']})),
  ...['', 'en/', 'zh-TW/'].map(prefix => ({file: prefix + 'wukong-git-graph/index.html', include: ['Wukong Git Graph', 'SoftwareApplication', 'FAQPage', '/og/wukong-git-graph.png', 'id="install"', '/git-graph'], exclude: ['git clone', 'npx skills']})),
  {
    file: 'index.html',
    include: [
      '粉丝专享',
      'og:url" content="https://waytoai.cn/"',
      'name="twitter:card"',
      'name="twitter:site" content="@wukongnotnull"',
      'og:image:alt',
    ],
    exclude: ['href="/privacy"'],
  },
  { file: 'en/index.html', include: ['Become a Member', 'og:url" content="https://waytoai.cn/en"'], exclude: ['href="/en/privacy"'] },
  { file: 'zh-TW/index.html', include: ['成為會員', 'og:url" content="https://waytoai.cn/zh-TW"'], exclude: ['href="/zh-TW/privacy"'] },
  { file: 'en/chronobee/privacy/index.html', include: ['Principles we follow', 'href="/en/chronobee/support"'], exclude: ['href="/en/privacy"'] },
  { file: 'zh-TW/chronobee/index.html', include: ['href="/zh-TW/chronobee/privacy"'], exclude: ['href="/zh-TW/privacy"'] },
  { file: 'chronobee/index.html', exclude: ['href="/privacy"'] },
  { file: 'vole/index.html', exclude: ['href="/privacy"'] },
  { file: 'qnoto/index.html', exclude: ['href="/privacy"'] },
  { file: 'wukong-code/index.html', exclude: ['href="/privacy"'] },
  { file: 'image-inspirer/index.html', exclude: ['href="/privacy"'] },
  { file: 'en/vole/index.html', include: ['Preview first, then clean', 'og:url" content="https://waytoai.cn/en/vole"'] },
  { file: 'zh-TW/vole/index.html', include: ['先預覽，再清理', 'og:url" content="https://waytoai.cn/zh-TW/vole"'] },
  {
    file: 'vole/index.html',
    include: [
      '先预览，再清理',
      'id="cli"',
      'id="app"',
      '/images/vole/tui-home.webp',
      '/images/vole-macos/clean-idle.webp',
      '/images/vole-macos/candidates.webp',
      'og:url" content="https://waytoai.cn/vole"',
    ],
  },
  { file: 'vole-macos/index.html', include: ['noindex, nofollow', 'http-equiv="refresh"', 'url=/vole'] },
  { file: 'en/vole-macos/index.html', include: ['noindex, nofollow', 'http-equiv="refresh"', 'url=/en/vole'] },
  { file: 'zh-TW/vole-macos/index.html', include: ['noindex, nofollow', 'http-equiv="refresh"', 'url=/zh-TW/vole'] },
  {
    file: 'wukong-code/index.html',
    include: [
      '让编程智能体像工程师一样工作',
      'og:url" content="https://waytoai.cn/wukong-code"',
    ],
  },
  {
    file: 'en/wukong-code/index.html',
    include: [
      'Make coding agents work like engineers',
      'og:url" content="https://waytoai.cn/en/wukong-code"',
    ],
  },
  {
    file: 'zh-TW/wukong-code/index.html',
    include: [
      '讓程式設計智能體像工程師一樣工作',
      'og:url" content="https://waytoai.cn/zh-TW/wukong-code"',
    ],
  },
  {
    file: 'qnoto/index.html',
    include: [
      '随手记，快速记',
      'Qnoto',
      'og:url" content="https://waytoai.cn/qnoto"',
      'BreadcrumbList',
      'href="/downloads/qnoto.dmg"',
      'download="Qnoto.dmg"',
    ],
    exclude: ['qnote', 'Qnote', 'QNote'],
  },
  {
    file: 'en/qnoto/index.html',
    include: [
      'Jot it down. Fast.',
      'og:url" content="https://waytoai.cn/en/qnoto"',
    ],
  },
  {
    file: 'zh-TW/qnoto/index.html',
    include: [
      '隨手記，快速記',
      'og:url" content="https://waytoai.cn/zh-TW/qnoto"',
    ],
  },
  {
    file: 'image-inspirer/index.html',
    include: [
      '灵感绘｜1538个图片提示词案例',
      '看得见、学得会、改得了',
      'npx skills add wukongnotnull/image-inspirer',
      'FAQPage',
      'og:url" content="https://waytoai.cn/image-inspirer"',
    ],
  },
  {
    file: 'en/image-inspirer/index.html',
    include: [
      'See it. Learn it. Adapt it.',
      'og:url" content="https://waytoai.cn/en/image-inspirer"',
    ],
  },
  {
    file: 'zh-TW/image-inspirer/index.html',
    include: [
      '看得見、學得會、改得了',
      'og:url" content="https://waytoai.cn/zh-TW/image-inspirer"',
    ],
  },
  { file: 'niukx/index.html', exclude: ['href="/privacy"'] },
  { file: 'pangu-distill/index.html', exclude: ['href="/privacy"', 'git clone', 'npx skills'] },
  {
    file: 'niukx/index.html',
    include: [
      '连接1000+位牛人',
      'id="official"',
      'id="install"',
      '-m 2g',
      'wukongnotnull/sns:latest',
      'niukx.waytoai.cn',
      'FAQPage',
      'og:url" content="https://waytoai.cn/niukx"',
    ],
  },
  {
    file: 'en/niukx/index.html',
    include: [
      'Connect 1,000+ capable people',
      'og:url" content="https://waytoai.cn/en/niukx"',
    ],
  },
  {
    file: 'zh-TW/niukx/index.html',
    include: [
      '連接1000+位牛人',
      'og:url" content="https://waytoai.cn/zh-TW/niukx"',
    ],
  },
  {
    file: 'pangu-distill/index.html',
    include: [
      '从任意对象，提取可运行的思维框架',
      'id="demo"',
      'id="install"',
      'FAQPage',
      'og:url" content="https://waytoai.cn/pangu-distill"',
    ],
  },
  {
    file: 'en/pangu-distill/index.html',
    include: [
      'Extract runnable thinking frameworks from anything',
      'og:url" content="https://waytoai.cn/en/pangu-distill"',
    ],
  },
  {
    file: 'zh-TW/pangu-distill/index.html',
    include: [
      '從任意對象，提取可運行的思維框架',
      'og:url" content="https://waytoai.cn/zh-TW/pangu-distill"',
    ],
  },
  {
    file: 'robots.txt',
    include: [
      'Disallow: /design-system.html',
      'Disallow: /vole-macos',
      'Disallow: /en/vole-macos',
      'Disallow: /zh-TW/vole-macos',
      'Sitemap: https://waytoai.cn/sitemap.xml',
    ],
  },
  {
    file: '404.html',
    include: [
      'noindex, follow',
      '页面不存在',
      'href="/"',
      'href="/en"',
      'href="/zh-TW"',
    ],
    exclude: ['hreflang='],
  },
]

let failed = false

for (const rel of required) {
  const full = resolve(dist, rel)
  if (!isExistingFile(full)) {
    console.error(`missing file: dist/${rel}`)
    failed = true
  }
}

for (const { file, include = [], exclude = [] } of checks) {
  const full = resolve(dist, file)
  if (!existsSync(full)) continue
  const html = readFileSync(full, 'utf8')
  for (const needle of include) {
    if (!html.includes(needle)) {
      console.error(`dist/${file} missing: ${needle}`)
      failed = true
    }
  }
  for (const needle of exclude) {
    if (html.includes(needle)) {
      console.error(`dist/${file} must not contain: ${needle}`)
      failed = true
    }
  }
}

const homeHtml = resolve(dist, 'index.html')
if (existsSync(homeHtml)) {
  const html = readFileSync(homeHtml, 'utf8')
  if (/content="[^"]*placeholder/.test(html)) {
    console.error('dist/index.html still contains placeholder verification meta')
    failed = true
  }
}

const sitemapPath = resolve(dist, 'sitemap.xml')
if (existsSync(sitemapPath)) {
  const xml = readFileSync(sitemapPath, 'utf8')
  for (const loc of sitemapLocs) {
    if (!xml.includes(`<loc>${loc}</loc>`)) {
      console.error(`dist/sitemap.xml missing loc: ${loc}`)
      failed = true
    }
  }
  if (xml.includes('design-system')) {
    console.error('dist/sitemap.xml must not include design-system')
    failed = true
  }
  if (xml.includes('vole-macos')) {
    console.error('dist/sitemap.xml must not include vole-macos')
    failed = true
  }
  if (xml.includes('404.html') || xml.includes('waytoai.cn/404')) {
    console.error('dist/sitemap.xml must not include the 404 page')
    failed = true
  }
  if (xml.includes('waytoai.cn/privacy') || xml.includes('waytoai.cn/en/privacy') || xml.includes('waytoai.cn/zh-TW/privacy')) {
    console.error('dist/sitemap.xml must not include the removed site privacy page')
    failed = true
  }
  if (!xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) {
    console.error('dist/sitemap.xml missing xmlns:xhtml')
    failed = true
  }
}

const voleHtml = resolve(dist, 'vole/index.html')
if (existsSync(voleHtml)) {
  const html = readFileSync(voleHtml, 'utf8')
  if (html.includes('clean.plan.json')) {
    console.error('dist/vole/index.html must not include clean.plan.json')
    failed = true
  }
  const once = ['/images/vole/tui-home.webp', '/images/vole-macos/clean-idle.webp', '/images/vole-macos/candidates.webp', '/images/vole-macos/mascot.webp']
  for (const src of once) {
    const n = html.split(src).length - 1
    if (n !== 1) {
      console.error(`dist/vole/index.html src count for ${src}: ${n}`)
      failed = true
    }
  }
}

const FONT_CDN = /fonts\.googleapis\.com|fonts\.gstatic\.com/
const HASHED_FONTS_SC = /href="\/assets\/fonts-sc\.[^"]+\.css"/
const HASHED_FONTS_TC = /href="\/assets\/fonts-tc\.[^"]+\.css"/
const HASHED_CHRONOBEE_LANDING = /chronobee-landing\.[^"]+\.css/
for (const file of requiredPageFiles) {
  const full = resolve(dist, file)
  if (!existsSync(full)) continue
  const html = readFileSync(full, 'utf8')
  if (FONT_CDN.test(html)) {
    console.error(`${file} still links a font CDN`)
    failed = true
  }
  // vole-macos is a meta-refresh stub; it does not load site chrome.
  if (file.includes('vole-macos')) continue
  if (file.startsWith('zh-TW/')) {
    if (!HASHED_FONTS_TC.test(html)) {
      console.error(`${file} missing hashed fonts-tc stylesheet`)
      failed = true
    }
    if (HASHED_FONTS_SC.test(html)) {
      console.error(`${file} must not load fonts-sc`)
      failed = true
    }
  } else if (!HASHED_FONTS_SC.test(html)) {
    console.error(`${file} missing hashed fonts-sc stylesheet`)
    failed = true
  }
  if (/(^|\/)qnoto\//.test(file) && HASHED_CHRONOBEE_LANDING.test(html)) {
    console.error(`${file} still loads chronobee-landing CSS`)
    failed = true
  }
}

const assetsDir = resolve(dist, 'assets')
const assetFiles = existsSync(assetsDir) ? readdirSync(assetsDir) : []
try {
  const homeJs = requireHomeIslandFilename(assetFiles)
  const code = readFileSync(resolve(assetsDir, homeJs), 'utf8')
  if (code.includes('Principles we follow') || code.includes('我们遵循的原则')) {
    console.error(`${homeJs} still contains Chrono Bee privacy strings`)
    failed = true
  }
} catch (err) {
  console.error(err.message)
  failed = true
}

if (failed) {
  process.exit(1)
}

console.log('i18n dist assertions passed')
