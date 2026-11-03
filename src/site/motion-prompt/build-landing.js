import template from './template.js'
import { galleryLoadingBootstrap } from './loading-bootstrap.js'
import { renderLoadingPlaceholder } from '../loading-state.js'
import { versionedPublicAsset } from '../content-version.js'
import { samples } from '../../../scripts/motion-components/catalog.mjs'
import { messages } from './messages.js'
import detailTranslations from './detail-translations.json' with { type: 'json' }
import detailGuides from './detail-guides.json' with { type: 'json' }
import detailGuideUi from './detail-guide-ui.json' with { type: 'json' }
import { common as cn } from '../../i18n/zh-CN/common.js'
import { common as tw } from '../../i18n/zh-TW/common.js'
import { common as en } from '../../i18n/en/common.js'
import { escapeHtml, escapeAttr } from '../../components/html.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildWebPageLd } from '../../seo/json-ld.js'
import { renderDocument } from '../document.js'
import { renderProductTopbar } from '../product-topbar.js'

const PATH = '/motion-prompt/'
const COUNT = String(392 + samples.length)
export function motionPromptSeo(locale = 'zh-CN') {
  const title = messages[locale].title
  const description = locale === 'en' ? `Explore ${COUNT} animated examples of motion graphics, camera moves, UI components, web effects and photo styles. Copy prompts and reference code for your AI.` : messages[locale].lead.replace('{n}', COUNT)
  return renderSeoHead({ locale, path: PATH, title, description, ogImage: ogImageUrl('motion-prompt'), jsonLd: [buildWebPageLd({ locale, path: PATH, title, description })] })
}
export function renderMotionPromptBody(locale = 'zh-CN') {
  const t = messages[locale]
  const common = { 'zh-CN': cn, 'zh-TW': tw, en }[locale]
  const body = template
    .replace('<!-- MP_GRID_LOADING -->', `<div id="mp-grid-loading" class="loading-cards-host" data-loading-state="pending" aria-busy="true">${renderLoadingPlaceholder(locale, 'cards')}</div>`)
    .replace(/(<([a-z][a-z0-9]*)\b[^>]*\bdata-t="([^"]+)"[^>]*>)[\s\S]*?(<\/\2>)/g, (_, open, tag, key, close) => `${open}${escapeHtml((t[key] || key).replace('{n}', COUNT))}${close}`)
    .replace(/<[^>]+data-t-attr="[^"]+"[^>]*>/g, tag => {
      const pairs = tag.match(/data-t-attr="([^"]+)"/)[1].split(',')
      for (const pair of pairs) {
        const [attr, key] = pair.trim().split(':')
        const value = escapeAttr(t[key] || key)
        const pattern = new RegExp(`\\b${attr}="[^"]*"`)
        tag = pattern.test(tag) ? tag.replace(pattern, `${attr}="${value}"`) : tag.replace(/>$/, ` ${attr}="${value}">`)
      }
      return tag
    })
  const nav = renderProductTopbar({ locale, productPath: PATH, shellClass: 'mp-shell', idPrefix: 'mp', brandHomeLabel: locale === 'en' ? 'WayToAI' : 'AI之道', productLabel: 'Motion Prompt', langSwitcher: common.langSwitcher })
  const json = JSON.stringify(messages).replace(/</g, '\\u003c')
  const guideUi = JSON.stringify(detailGuideUi[locale]).replace(/</g, '\\u003c')
  const details = JSON.stringify(Object.fromEntries(Object.entries(detailTranslations).map(([id, entry]) => [id, entry[locale]]).filter(([, value]) => value))).replace(/</g, '\\u003c')
  const guides = JSON.stringify(Object.fromEntries(Object.entries(detailGuides).map(([id, entry]) => [id, entry[locale]]).filter(([, value]) => value))).replace(/</g, '\\u003c')
  const scripts = ['canvas-i18n', 'runtime', 'character', 'scene', 'catalog', 'lucian-catalog', 'components-catalog', 'adapter', 'chronology', 'sorting', 'popularity', 'sort-menu', 'taxonomy-data', 'taxonomy', 'lucian', 'playback', 'site'].map(name => {
    const path = `/motion-prompt/assets/${name}.js`
    const src = name === 'site' || name === 'lucian' ? versionedPublicAsset(path) : path
    return `<script defer data-mp-script src="${src}"></script>`
  }).join('\n')
  return { bodyClass: 'ds-product motion-prompt-landing theme-light', html: `${nav}${body}<script data-mp-loading>${`(${galleryLoadingBootstrap.toString()})();`}</script><script type="application/json" id="mp-messages">${json}</script><script type="application/json" id="mp-detail-messages">${details}</script><script type="application/json" id="mp-detail-guides">${guides}</script><script type="application/json" id="mp-guide-ui">${guideUi}</script>${scripts}` }
}
export function buildMotionPromptLanding(locale = 'zh-CN') {
  const { bodyClass, html } = renderMotionPromptBody(locale)
  return renderDocument({ locale, seo: motionPromptSeo(locale), cssNames: ['ds-core', 'product-chrome', 'motion-prompt-landing'], bodyClass, body: html })
}
