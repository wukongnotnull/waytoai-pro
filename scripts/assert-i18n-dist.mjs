import { existsSync, readFileSync } from 'fs'
import { resolve } from 'path'

const dist = resolve(process.cwd(), 'dist')

const required = [
  'index.html',
  'en/index.html',
  'zh-TW/index.html',
  'chronobee/index.html',
  'chronobee/privacy/index.html',
  'chronobee/support/index.html',
  'en/chronobee/index.html',
  'en/chronobee/privacy/index.html',
  'en/chronobee/support/index.html',
  'zh-TW/chronobee/index.html',
  'zh-TW/chronobee/privacy/index.html',
  'zh-TW/chronobee/support/index.html',
  'vole/index.html',
  'en/vole/index.html',
  'zh-TW/vole/index.html',
  'vole-macos/index.html',
  'en/vole-macos/index.html',
  'zh-TW/vole-macos/index.html',
  'wukong-code/index.html',
  'en/wukong-code/index.html',
  'zh-TW/wukong-code/index.html',
  'qnoto/index.html',
  'en/qnoto/index.html',
  'zh-TW/qnoto/index.html',
  'downloads/qnoto.dmg',
  'robots.txt',
  'sitemap.xml',
]

const sitemapLocs = [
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
]

const checks = [
  {
    file: 'index.html',
    include: ['粉丝专享', 'og:url" content="https://waytoai.cn/"', 'name="twitter:card"'],
  },
  { file: 'en/index.html', include: ['Become a Member', 'og:url" content="https://waytoai.cn/en"'] },
  { file: 'zh-TW/index.html', include: ['成為會員', 'og:url" content="https://waytoai.cn/zh-TW"'] },
  { file: 'en/chronobee/privacy/index.html', include: ['Principles we follow', 'href="/en/chronobee/support"'] },
  { file: 'zh-TW/chronobee/index.html', include: ['href="/zh-TW/chronobee/privacy"'] },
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
  { file: 'vole-macos/index.html', include: ['http-equiv="refresh"', 'url=/vole'] },
  { file: 'en/vole-macos/index.html', include: ['http-equiv="refresh"', 'url=/en/vole'] },
  { file: 'zh-TW/vole-macos/index.html', include: ['http-equiv="refresh"', 'url=/zh-TW/vole'] },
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
    file: 'robots.txt',
    include: ['Disallow: /design-system.html', 'Sitemap: https://waytoai.cn/sitemap.xml'],
  },
]

let failed = false

for (const rel of required) {
  const full = resolve(dist, rel)
  if (!existsSync(full)) {
    console.error(`missing: dist/${rel}`)
    failed = true
  }
}

for (const { file, include, exclude = [] } of checks) {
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

const assetsDir = resolve(dist, 'assets')
if (existsSync(assetsDir)) {
  const { readdirSync } = await import('fs')
  const homeJs = readdirSync(assetsDir).find((f) => f.startsWith('home-') && f.endsWith('.js'))
  if (homeJs) {
    const code = readFileSync(resolve(assetsDir, homeJs), 'utf8')
    if (code.includes('Principles we follow') || code.includes('我们遵循的原则')) {
      console.error(`${homeJs} still contains Chrono Bee privacy strings`)
      failed = true
    }
  }
}

if (failed) {
  process.exit(1)
}

console.log('i18n dist assertions passed')
