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
]

const checks = [
  { file: 'en/index.html', include: ['Become a Member', 'og:url" content="https://waytoai.cn/en/"'] },
  { file: 'zh-TW/index.html', include: ['成為會員', 'og:url" content="https://waytoai.cn/zh-TW/"'] },
  { file: 'en/chronobee/privacy/index.html', include: ['Principles we follow', 'href="/en/chronobee/support/"'] },
  { file: 'zh-TW/chronobee/index.html', include: ['href="/zh-TW/chronobee/privacy/"'] },
]

let failed = false

for (const rel of required) {
  const full = resolve(dist, rel)
  if (!existsSync(full)) {
    console.error(`missing: dist/${rel}`)
    failed = true
  }
}

for (const { file, include } of checks) {
  const full = resolve(dist, file)
  if (!existsSync(full)) continue
  const html = readFileSync(full, 'utf8')
  for (const needle of include) {
    if (!html.includes(needle)) {
      console.error(`dist/${file} missing: ${needle}`)
      failed = true
    }
  }
}

// Home bundle should not embed Chrono Bee privacy body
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
