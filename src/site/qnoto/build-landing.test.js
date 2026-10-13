import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { qnotoLanding as qnotoEn } from '../../i18n/en/qnoto-landing.js'
import { LOCALES } from '../../i18n/locales.js'
import { qnotoLanding as qnotoZhCN } from '../../i18n/zh-CN/qnoto-landing.js'
import { qnotoLanding as qnotoZhTW } from '../../i18n/zh-TW/qnoto-landing.js'
import { buildQnotoLanding } from './build-landing.js'

const productDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../styles/ds/skins')
const qnotoLandingCss = readFileSync(resolve(productDir, 'qnoto-landing.css'), 'utf8')
const productChromeCss = readFileSync(resolve(productDir, 'product-chrome.css'), 'utf8')
const chronobeeLandingCss = readFileSync(resolve(productDir, 'chronobee-landing.css'), 'utf8')

describe('buildQnotoLanding', () => {
  it('scopes the landing body to the shared light theme', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('class="ds-product cb-landing qnoto-landing theme-light"')
  })

  it('does not pay for Chrono Bee–only stylesheet', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('/styles/ds-core.css')
    expect(html).toContain('/styles/product-chrome.css')
    expect(html).toContain('/styles/qnoto-landing.css')
    expect(html).not.toContain('chronobee-landing.css')
  })

  it('hero h1 type lives in shared chrome so Qnoto is not UA serif', () => {
    expect(productChromeCss).toMatch(
      /\.cb-hero h1\s*\{[^}]*font-family:\s*var\(--font-sans\)/
    )
    expect(productChromeCss).toMatch(
      /\.cb-hero h1\s*\{[^}]*font-size:\s*var\(--fs-display-m\)/
    )
    expect(productChromeCss).toMatch(
      /\.cb-hero h1\s*\{[^}]*white-space:\s*nowrap/
    )
    expect(productChromeCss).toMatch(
      /@media \(max-width: 639\.98px\)[\s\S]*\.cb-hero h1\s*\{[^}]*font-size:\s*clamp\(1\.15rem/
    )
    expect(chronobeeLandingCss).not.toMatch(/\.cb-hero h1\b/)
    expect(qnotoLandingCss).not.toMatch(/\.cb-hero h1\b/)
  })

  it('zh-CN landing uses Qnoto brand and unprefixed /qnoto path', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('lang="zh-CN"')
    expect(html).toContain('Qnoto')
    expect(html).toContain('快速记，让记录快过遗忘')
    expect(html).toContain('灵感乍现，悬停刘海，快速记下')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/qnoto"')
    expect(html).toContain('href="/qnoto"')
    expect(html).toContain('src="/favicon.svg"')
    expect(html).toContain('doc-brand-mark')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官网')
    expect(html).toContain('返回首页')
    expect(html).not.toContain('返回官网')
    expect(html).not.toMatch(/qnote/i)
  })

  it('zh-TW brand home label omits 官網', () => {
    const html = buildQnotoLanding('zh-TW')
    expect(html).toContain('AI之道')
    expect(html).not.toContain('AI之道官網')
    expect(html).toContain('返回首頁')
    expect(html).not.toContain('返回官網')
  })

  it('EN landing uses English copy, Qnoto brand, and prefixed links', () => {
    const html = buildQnotoLanding('en')
    expect(html).toContain('lang="en"')
    expect(html).toContain('Qnoto')
    expect(html).toContain('Jot it fast. Record faster than you forget.')
    expect(html).toContain('Inspiration strikes — hover the notch, jot it down.')
    expect(html).toContain('href="/en"')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/qnoto"')
    expect(html).not.toMatch(/qnote/i)
  })

  it('includes canonical, hreflang, and SoftwareApplication for macOS', () => {
    const html = buildQnotoLanding('en')
    expect(html).toContain('rel="canonical" href="https://waytoai.cn/en/qnoto"')
    expect(html).toContain('hreflang="x-default" href="https://waytoai.cn/qnoto"')
    expect(html).toContain('UtilitiesApplication')
    expect(html).toContain('FAQPage')
    expect(html).toContain('macOS')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('property="og:image" content="https://waytoai.cn/og/qnoto.png"')
    expect(html).toContain('"name":"Qnoto"')
  })

  it('download buttons start a same-origin Qnoto dmg download', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('href="/downloads/qnoto.dmg"')
    expect(html).toContain('download="Qnoto.dmg"')
    expect((html.match(/href="\/downloads\/qnoto\.dmg"/g) || []).length).toBe(2)
    expect((html.match(/data-umami-event="cta-download-qnoto"/g) || []).length).toBe(2)
    expect(html).not.toMatch(
      /<a[^>]*href="\/downloads\/qnoto\.dmg"[^>]*data-umami-event="cta-download-qnoto"/
    )
    expect(html).toMatch(
      /<a[^>]*href="\/downloads\/qnoto\.dmg"[^>]*><span class="cta-hit" aria-hidden="true" data-umami-event="cta-download-qnoto"><\/span>/
    )
  })

  it('hero follows Chrono Bee layout: brand row, two CTAs, then looping DOM demo', () => {
    const html = buildQnotoLanding('zh-CN')
    const hero = html.match(/<section class="cb-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(hero).toContain('class="cb-hero-brand-row"')
    expect(hero).toContain('/images/qnoto/logo.webp')
    expect(hero).toContain('class="cb-hero-logo"')
    expect(hero).not.toContain('qn-logo-placeholder')
    expect(hero).not.toContain('标志占位')
    expect(hero).toContain('id="qnoto-brand"')
    expect(hero).toMatch(
      /<p class="cb-hero-brand" id="qnoto-brand" aria-label="Qnoto"><span class="text-gradient">noto<\/span><\/p>/
    )
    expect(hero).not.toMatch(/id="qnoto-brand"[^>]*>Q/)
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.cb-hero-brand-row\s*\{[^}]*justify-content:\s*center/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.cb-hero-brand-row\s*\{[^}]*align-items:\s*center/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.cb-hero-brand-row\s*\{[^}]*gap:\s*var\(--space-2\)/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.cb-hero-brand\s*\{[^}]*font-size:\s*clamp\(3\.15rem/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.cb-hero-brand\s*\{[^}]*height:\s*5rem/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.cb-hero-brand\s+\.text-gradient\s*\{[^}]*translate:\s*0\s+-0\.08em/
    )
    expect(hero).toContain('class="qn-hero-demo"')
    expect(hero).toContain('data-qn-demo')
    expect(hero).toContain('qn-demo-mac')
    expect(hero).toContain('qn-demo-photo')
    expect(hero).toContain('/images/qnoto/hero-macbook.webp')
    expect(hero).toContain('fetchpriority="high"')
    expect(hero).toContain('decoding="async"')
    expect(hero).not.toContain('/images/qnoto/hero-macbook.png')
    expect(hero).toContain('qn-demo-lcd')
    expect(hero).toContain('/images/qnoto/hero-wallpaper.webp')
    expect(hero).toMatch(
      /qn-demo-wallpaper[^>]*src="\/images\/qnoto\/hero-wallpaper\.webp"[^>]*width="1024"[^>]*height="576"/
    )
    expect(hero).toContain('qn-demo-osbar')
    expect(hero).toContain('访达')
    expect(hero).not.toContain('qn-demo-chassis')
    expect(hero).not.toContain('qn-demo-chin')
    expect(hero).not.toContain('qn-demo-cover')
    expect(hero).not.toContain('qn-demo-pointer')
    expect(hero).toContain('qn-demo-cursor')
    expect(hero).toContain('polygon')
    expect(hero).toContain('data-qn-hotzone')
    expect(hero).toContain('data-qn-overlay')
    expect(hero).toContain('qn-demo-panel')
    expect(hero).toContain('data-qn-add')
    expect(hero).toContain('data-qn-editor')
    expect(hero).toContain('data-qn-preview')
    expect(hero).toContain('开始输入…')
    expect(hero).toContain('data-qn-md="heading1"')
    expect(hero).toContain('data-qn-md="todo"')
    expect(hero).toContain('data-qn-trigger')
    expect(hero).not.toContain('想到什么，马上写下来。')
    expect(hero).not.toContain('qn-demo-menubar')
    expect(hero).not.toContain('qn-shot-placeholder')
    expect(hero).not.toContain('data-hero-carousel')
    expect(hero).not.toContain('cb-hero-shots')
    expect(hero).toContain('href="/downloads/qnoto.dmg"')
    expect(hero).toContain('href="#features"')
    expect(hero).not.toContain('href="#pro"')
    expect(hero.indexOf('cb-hero-copy')).toBeLessThan(hero.indexOf('qn-hero-demo'))
    expect(hero).not.toContain('qnoto-notch')
    expect(html).not.toContain('qnoto-notch')
    expect(qnotoLandingCss).not.toMatch(/\.qnoto-notch\b/)
    expect(hero).toMatch(
      /<h1>快速记，让记录快过遗忘<\/h1>\s*<p class="qn-hero-lead">灵感乍现，悬停刘海，快速记下<\/p>/
    )
    expect(hero.indexOf('qn-hero-lead')).toBeLessThan(hero.indexOf('cb-actions'))
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.qn-hero-heading\s*\{[^}]*gap:\s*var\(--space-2\)/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qnoto-landing\s+\.qn-hero-lead\s*\{[^}]*color:\s*var\(--text-muted\)/
    )
    expect(hero).not.toContain('qnoto-hero-body')
    expect(html).toContain('initQnotoHeroDemo')
    expect(html).toContain('prefers-reduced-motion')
  })

  it('hero Mac photo is a cutout without a studio backdrop', () => {
    const webpPath = resolve(
      dirname(fileURLToPath(import.meta.url)),
      '../../../public/images/qnoto/hero-macbook.webp'
    )
    expect(existsSync(webpPath)).toBe(true)
    const webp = readFileSync(webpPath)
    expect(webp.subarray(0, 4).toString()).toBe('RIFF')
    expect(webp.subarray(8, 12).toString()).toBe('WEBP')
    expect(webp.subarray(12, 16).toString()).toBe('VP8X')
    expect(webp[20] & 0x10).toBe(0x10)
  })

  it('four demo notes each state a distinct Qnoto advantage', () => {
    function noteLines(body) {
      return body.split('\n')
        .map((line) =>
          line
            .replace(/^#+\s*/, '')
            .replace(/^>\s*/, '')
            .replace(/^\s*(?:-|\d+\.)\s+(?:\[[ xX]\]\s*)?/, '')
            .replace(/[*`]/g, '')
            .trim()
        )
        .filter(Boolean)
    }

    for (const pack of [qnotoZhCN, qnotoZhTW, qnotoEn]) {
      const bodies = [...pack.heroDemo.notes.map((note) => note.body), pack.heroDemo.tourType]
      expect(bodies).toHaveLength(4)
      expect(pack.heroDemo.tourType).not.toMatch(/^>\s/m)
      const sets = bodies.map((body) => new Set(noteLines(body)))
      for (let i = 0; i < sets.length; i += 1) {
        for (let j = i + 1; j < sets.length; j += 1) {
          const overlap = [...sets[i]].filter((line) => sets[j].has(line))
          expect(overlap, `${pack.productLabel} note ${i} vs ${j}`).toEqual([])
        }
      }
    }
  })

  it('collapsed overlay is a notch fill, not a wallpaper patch or visible plus', () => {
    expect(qnotoLandingCss).not.toMatch(/qn-demo-cover/)
    expect(qnotoLandingCss).not.toMatch(/qn-demo-pointer/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-panel\s*\{[^}]*opacity:\s*0/)
    expect(qnotoLandingCss).toMatch(
      /\[data-open='true'\]\s+\.qn-demo-panel\s*\{[^}]*opacity:\s*1/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-demo-notch\s*\{[^}]*cursor:\s*default/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-photo\s*\{/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-osbar\s*\{/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-lcd\s*\{[^}]*position:\s*absolute/)
  })

  it('collapsed overlay hit target matches the visible hardware notch', () => {
    const overlayBlock = qnotoLandingCss.match(/\.qn-demo-overlay\s*\{([^}]+)\}/)?.[1] ?? ''
    const notchBlock = qnotoLandingCss.match(/\.qn-demo-hw-notch\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(overlayBlock.match(/width:\s*([^;]+)/)?.[1]?.trim()).toBe(
      notchBlock.match(/width:\s*([^;]+)/)?.[1]?.trim()
    )
    expect(overlayBlock.match(/height:\s*([^;]+)/)?.[1]?.trim()).toBe(
      notchBlock.match(/height:\s*([^;]+)/)?.[1]?.trim()
    )
    expect(overlayBlock.match(/min-height:\s*([^;]+)/)?.[1]?.trim()).toBe(
      notchBlock.match(/min-height:\s*([^;]+)/)?.[1]?.trim()
    )
    expect(notchBlock).toMatch(/border-radius:\s*0\s+0\s+0\.32rem\s+0\.32rem/)
    expect(overlayBlock.match(/border-radius:\s*([^;]+)/)?.[1]?.trim()).toBe(
      notchBlock.match(/border-radius:\s*([^;]+)/)?.[1]?.trim()
    )
  })

  it('keeps a rounded laptop lid and a visible camera in the notch', () => {
    const html = buildQnotoLanding('zh-CN')
    const hero = html.match(/<section class="cb-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(hero).toContain('qn-demo-camera')
    expect(qnotoLandingCss).toMatch(/\.qn-demo-lcd\s*\{[^}]*border-radius:/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-camera\s*\{[^}]*border-radius:\s*var\(--radius-round\)/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-demo-camera\s*\{[^}]*width:\s*0\.[5-9]/)
  })

  it('menu bar is translucent with a compact notch, wifi and time only', () => {
    const html = buildQnotoLanding('zh-CN')
    const hero = html.match(/<section class="cb-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    const osbar = hero.match(/<div class="qn-demo-osbar"[\s\S]*?<\/div>/)?.[0] ?? ''
    const notchBlock = qnotoLandingCss.match(/\.qn-demo-hw-notch\s*\{([^}]+)\}/)?.[1] ?? ''
    expect(hero).toContain('前往')
    expect(osbar).toContain('qn-demo-os-wifi')
    expect(osbar).toContain('qn-demo-os-time')
    expect(osbar).not.toMatch(/80%/)
    expect(osbar).not.toContain('qn-demo-os-battery')
    expect(qnotoLandingCss).not.toMatch(/\.qn-demo-osbar\s*\{[^}]*background:\s*#1c1c1e/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-osbar\s*\{[^}]*background:\s*var\(--demo-osbar-bg\)/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-mac\s*\{[^}]*--demo-osbar-bg:\s*rgb\(/s)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-osbar\s*\{[^}]*font-size:\s*clamp\(0\.38rem,\s*0\.85vw,\s*0\.48rem\)/
    )
    expect(notchBlock.match(/width:\s*([^;]+)/)?.[1]?.trim()).toBe('12%')
  })

  it('demo idles on the compositor: no endless keyframes, no layout transitions', () => {
    expect(qnotoLandingCss).not.toMatch(/@keyframes qn-demo-cursor/)
    expect(qnotoLandingCss).not.toMatch(/animation:[^;]*infinite/)
    expect(qnotoLandingCss).not.toMatch(/transition:[^;]*\b(top|left)\s+0\.28s/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-cursor-layer\s*\{[^}]*transform:\s*translate3d/
    )
    expect(qnotoLandingCss).toMatch(
      /\[data-qn-aim='notch'\]\s+\.qn-demo-cursor-layer\s*\{[^}]*transform:\s*translate3d\(0/
    )
    expect(qnotoLandingCss).toMatch(
      /\[data-qn-aim='dot-0'\]\s+\.qn-demo-cursor-layer\s*\{[^}]*transform:\s*translate3d/
    )
    expect(qnotoLandingCss).toMatch(
      /\[data-qn-aim='dot-1'\]\s+\.qn-demo-cursor-layer\s*\{[^}]*transform:\s*translate3d/
    )
    expect(qnotoLandingCss).toMatch(
      /\[data-qn-aim='dot-2'\]\s+\.qn-demo-cursor-layer\s*\{[^}]*transform:\s*translate3d/
    )
    const dotX = [...qnotoLandingCss.matchAll(
      /\[data-qn-aim='dot-(\d)'\]\s+\.qn-demo-cursor-layer\s*\{[^}]*translate3d\(([^,]+)/g
    )].map((match) => match[2].trim())
    expect(new Set(dotX).size).toBe(3)
    expect(qnotoLandingCss).toMatch(
      /\[data-qn-aim='add'\]\s+\.qn-demo-cursor-layer\s*\{[^}]*transform:\s*translate3d/
    )
    expect(qnotoLandingCss).toMatch(
      /\[data-qn-aim='leave'\]\s+\.qn-demo-cursor-layer\s*\{[^}]*transform:\s*translate3d/
    )
    expect(qnotoLandingCss).not.toMatch(
      /\[data-qn-aim='leave'\][^,{]*\[data-qn-aim='rest'\]/
    )
  })

  it('note chrome keeps type, dots, plus, and toolbar in proportion to the panel', () => {
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-overlay\s*\{[^}]*container-type:\s*inline-size/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-demo-panel\s*\{[^}]*font-size:\s*[\d.]+cqi/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-dots button\s*\{[^}]*width:\s*[\d.]+cqi/)
    expect(qnotoLandingCss).toMatch(/\.qn-demo-add\s*\{[^}]*font-size:\s*[\d.]+em/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-editor textarea\s*\{[^}]*font-size:\s*[\d.]+em/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-demo-preview\s*\{[^}]*font-size:\s*[\d.]+em/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-placeholder\s*\{[^}]*font-size:\s*[\d.]+em/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-demo-toolbar\s*\{[^}]*font-size:\s*[\d.]+em/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-toolbar button\s*\{[^}]*width:\s*[\d.]+em/
    )
    expect(qnotoLandingCss).not.toMatch(
      /\.qn-demo-overlay\s*\{[^}]*min-height:\s*[\d.]+rem/
    )
    expect(qnotoLandingCss).not.toMatch(
      /\.qn-demo-hw-notch\s*\{[^}]*min-height:\s*[\d.]+rem/
    )
  })

  it('overlay type matches the Mac note: system face, 10px body, single-row toolbar', () => {
    const html = buildQnotoLanding('zh-CN')
    const hero = html.match(/<section class="cb-hero"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-overlay\s*\{[^}]*font-family:\s*var\(--demo-font-editor\)/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-editor textarea\s*\{[^}]*font-size:\s*0\.83em/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-editor textarea\s*\{[^}]*font-family:\s*var\(--demo-font-editor\)/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-preview\s*\{[^}]*font-family:\s*var\(--demo-font-editor\)/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-preview\s*\{[^}]*font-size:\s*0\.83em/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-placeholder\s*\{[^}]*font-size:\s*0\.83em/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-preview\s+\S+\s*\{[^}]*font-family:\s*inherit/
    )
    expect(qnotoLandingCss).not.toMatch(
      /\.qn-demo-preview\s+\S+\s*\{[^}]*font-size:\s*inherit/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-md-h1\s*\{[^}]*font-size:\s*1\.08em/)
    expect(qnotoLandingCss).toMatch(/\.qn-md-h2\s*\{[^}]*font-size:\s*1em/)
    expect(qnotoLandingCss).toMatch(/\.qn-md-h3\s*\{[^}]*font-size:\s*0\.92em/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-md-ul::before\s*\{[^}]*border-radius:\s*50%/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-md-ul::before\s*\{[^}]*background:\s*currentColor/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-md-check\s*\{/)
    expect(qnotoLandingCss).not.toMatch(
      /\.qn-md-todo\.is-done \.qn-md-box\s*\{[^}]*background:\s*#fff/
    )
    expect(qnotoLandingCss).toMatch(/\.qn-demo-toolbar\s*\{[^}]*flex-wrap:\s*nowrap/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-toolbar\s*\{[^}]*font-family:\s*var\(--demo-font-toolbar\)/
    )
    expect(qnotoLandingCss).toMatch(
      /\[data-open='true'\]\s+\.qn-demo-overlay\s*\{[^}]*width:\s*51%/
    )
    expect(hero).not.toMatch(/[☐❝↗•]/)
    expect(hero).toContain('data-qn-md="todo"')
    expect(hero).toContain('data-qn-md="orderedList"')
    expect(hero).toMatch(/data-qn-md="orderedList"[^>]*>\s*<svg/)
    expect(hero).toMatch(/data-qn-md="quote"[^>]*>\s*<svg/)
    expect(hero).toMatch(/qn-demo-trigger[^>]*>\s*<svg/)
    expect(hero).toMatch(
      /qn-demo-trigger[^>]*>\s*<svg[^>]*viewBox="0 0 109 105"/
    )
    expect(hero).toMatch(
      /qn-demo-trigger[^>]*>\s*<svg[^>]*>((?!<\/svg>)[\s\S])*50\.189941/
    )
    expect(hero).not.toMatch(
      /qn-demo-trigger[^>]*>\s*<svg[^>]*>((?!<\/svg>)[\s\S])*<polygon/
    )
    expect(hero).not.toMatch(/qn-demo-trigger[\s\S]*?14\.35 3\.55/)
    expect(hero).toContain('<svg')
    expect(qnotoLandingCss).toMatch(/\.qn-demo-toolbar\s*\{[^}]*gap:\s*0/)
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-toolbar\s*\{[^}]*font-size:\s*0\.67em/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-toolbar button\s*\{[^}]*width:\s*1\.63em/
    )
    expect(qnotoLandingCss).toMatch(
      /\.qn-demo-toolbar button svg\s*\{[^}]*width:\s*1\.13em/
    )
    expect(qnotoLandingCss).not.toMatch(
      /\.qn-demo-toolbar button\s*\{[^}]*overflow:\s*hidden/
    )
    expect(qnotoLandingCss).not.toMatch(
      /\.qn-demo-toolbar button\[data-qn-md='italic'\]\s*\{[^}]*font-size:\s*13px/
    )
  })

  it('maps landing copy sections and the download anchor', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('id="features"')
    expect(html).toContain('id="howto"')
    expect(html).not.toContain('id="pro"')
    expect(html).toContain('id="privacy"')
    expect(html).toContain('id="faq"')
    expect(html).toContain('id="download"')
    expect(html).toContain('让记录快过遗忘')
    expect(html).toContain('Quick Note. Quick Mind.')
    expect((html.match(/<details>/g) || []).length).toBe(4)
    expect(html).toMatch(/class="[^"]*\bds-faq\b/)
    expect(html).not.toMatch(/\bcb-faq\b/)
  })

  it('below-the-fold sections use Chrono Bee card grids', () => {
    const html = buildQnotoLanding('zh-CN')
    expect(html).toContain('row g-4 list-unstyled cb-card-grid ds-card-grid')
    const featuresSection = html.match(/<section class="cb-section" id="features"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(featuresSection).not.toContain('cb-lede')
    expect(featuresSection).not.toContain('全局快捷键')
    expect(qnotoLandingCss).not.toMatch(/\.qnoto-landing\s+#features\s+\.cb-lede/)
    expect(html).toContain('col-12 col-md-6 col-lg-3')
    expect(html).not.toContain('href="#download"')
    expect(html).not.toContain('cb-pro')
    expect(html).not.toContain('Qnoto Pro')
    const features = html.match(/<ol class="row g-4 list-unstyled cb-card-grid ds-card-grid">[\s\S]*?<\/ol>/)?.[0] ?? ''
    expect((features.match(/<li /g) || []).length).toBe(6)
    expect((features.match(/<time>/g) || []).length).toBe(6)
    expect(features).toContain('悬停就打开')
    expect(features).toContain('写Markdown，像打字')
    expect(features).toContain('一次开好几条')
    expect(features).toContain('不用按保存')
    expect(features).toContain('笔记就是文件')
    expect(features).toContain('不占Dock')
    expect(features).not.toContain('占位')
    expect(features).not.toContain('待补充')
    const howto = html.match(/<ol class="row g-4 list-unstyled cb-card-grid ds-card-grid">[\s\S]*?<\/ol>/g)?.[1] ?? ''
    expect((howto.match(/<li /g) || []).length).toBe(4)
    expect(howto).toContain('悬停')
    expect(howto).toContain('写入')
    expect(howto).toContain('自动保存')
    expect(howto).toContain('收起')
    expect(howto).not.toContain('占位')
    expect(howto).not.toContain('待补充')
    expect(html).toContain('四步上手')
    const privacy = html.match(/<section class="cb-section" id="privacy"[\s\S]*?<\/section>/)?.[0] ?? ''
    expect(privacy).not.toContain('cb-lede')
    expect(privacy).not.toContain('无需注册账号')
    expect((privacy.match(/<li /g) || []).length).toBe(4)
    expect(privacy).toContain('每篇都是 .md')
    expect(privacy).toContain('文件夹自己选')
    expect(privacy).toContain('先归档，确认了才删除')
    expect(privacy).toContain('没有账号，不会上传')
    expect(privacy).not.toContain('待补充')
    expect(html).toContain('cb-close-tape')
    expect(html).not.toContain('id="pain"')
    expect(html).not.toContain('id="personalize"')
    expect(html).not.toContain('id="requirements"')
    expect(html).not.toContain('id="data"')
  })

  it('keeps FAQ count identical across locales and never uses qnote', () => {
    const counts = LOCALES.map(
      (locale) => (buildQnotoLanding(locale).match(/<details>/g) || []).length
    )
    expect(new Set(counts).size).toBe(1)
    expect(counts[0]).toBe(4)
    for (const locale of LOCALES) {
      expect(buildQnotoLanding(locale)).not.toMatch(/qnote/i)
    }
  })

  it('never renders a literal undefined in any locale', () => {
    for (const locale of LOCALES) {
      expect(buildQnotoLanding(locale), locale).not.toContain('undefined')
    }
  })
})
