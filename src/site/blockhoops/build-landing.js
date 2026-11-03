import { renderLoadingPlaceholder } from '../loading-state.js'
import experience from './experience.js'
import { translate } from './i18n/strings.js'
import { artworkLang } from './locale.js'
import { common as cn } from '../../i18n/zh-CN/common.js'
import { common as tw } from '../../i18n/zh-TW/common.js'
import { common as en } from '../../i18n/en/common.js'
import { escapeHtml, escapeAttr } from '../../components/html.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildWebPageLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { renderDocument } from '../document.js'
import { renderProductTopbar } from '../product-topbar.js'

const PATH = '/block-hoops/'
const descriptions = {
  'zh-CN': '在悬浮街区观看 4v4 篮球赛，调整球队 AI、比赛规则与昼夜天气。',
  'zh-TW': '在懸浮街區觀看 4v4 籃球賽，調整球隊 AI、比賽規則與晝夜天氣。',
  en: 'Watch autonomous 4v4 basketball on a floating city block. Tune team AI, rules, time and weather.',
}
export function blockhoopsSeo(locale = 'zh-CN') {
  const description = descriptions[locale]
  return renderSeoHead({ locale, path: PATH, title: 'Block Hoops — 4v4', description, ogImage: ogImageUrl('blockhoops'), jsonLd: [buildWebPageLd({ locale, path: PATH, title: 'Block Hoops', description })] })
}
export function renderBlockhoopsBody(locale = 'zh-CN') {
  const lang = artworkLang(locale)
  const t = key => translate(lang, key)
  const common = { 'zh-CN': cn, 'zh-TW': tw, en }[locale]
  const body = experience.replace(/(<canvas[^>]*id="stage"[^>]*><\/canvas>)/, `<div class="scene-stage" data-scene-loading-host data-loading-state="pending" style="position:absolute;inset:0">$1${renderLoadingPlaceholder(locale)}</div>`)
    .replace(/(<([a-z][a-z0-9]*)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g, (_, open, tag, key, close) => `${open}${escapeHtml(t(key))}${close}`)
    .replace(/<[^>]+data-i18n-(aria|title)="[^"]+"[^>]*>/g, tag => {
      for (const kind of ['aria', 'title']) {
        const key = tag.match(new RegExp(`data-i18n-${kind}="([^"]+)"`))?.[1]
        if (key) tag = tag.replace(new RegExp(`${kind === 'aria' ? 'aria-label' : 'title'}="[^"]*"`), `${kind === 'aria' ? 'aria-label' : 'title'}="${escapeAttr(t(key))}"`)
      }
      return tag
    })
  return { bodyClass: 'ds-product blockhoops-landing theme-light', html: `${renderProductTopbar({ locale, productPath: PATH, shellClass: 'blockhoops-shell', brandHomeLabel: locale === 'en' ? 'WayToAI' : 'AI之道', productLabel: 'Block Hoops', langSwitcher: common.langSwitcher })}<main class="blockhoops-experience" data-locale="${locale}"><h1 class="visually-hidden">Block Hoops</h1>${body}</main>` }
}
export function buildBlockhoopsLanding(locale = 'zh-CN') {
  const { bodyClass, html } = renderBlockhoopsBody(locale)
  return renderDocument({ locale, seo: blockhoopsSeo(locale), cssNames: ['ds-core', 'product-chrome', 'blockhoops-landing'], bodyClass, body: html })
}
