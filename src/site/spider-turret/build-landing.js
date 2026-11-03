import { renderLoadingPlaceholder } from '../loading-state.js'
import experience from './experience.js'
import { getSpiderMessages } from './messages.js'
import { escapeHtml } from '../../components/html.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildWebPageLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { renderDocument } from '../document.js'
import { renderProductTopbar } from '../product-topbar.js'

const PATH = '/spider-turret/'
const DESCRIPTION = 'Explore a fictional quadruped robot in your browser: motion, aiming, wireframe and exploded views.'
export function spiderTurretSeo(locale = 'zh-CN') {
  const { t } = getSpiderMessages(locale)
  return renderSeoHead({ locale, path: PATH, title: `Spider Turret — ${t('Interactive 3D artwork')}`, description: t(DESCRIPTION), ogImage: ogImageUrl('spider-turret'), jsonLd: [buildWebPageLd({ locale, path: PATH, title: 'Spider Turret', description: t(DESCRIPTION) })] })
}
export function renderSpiderTurretBody(locale = 'zh-CN') {
  const { t, common, locale: lang } = getSpiderMessages(locale)
  const body = experience.replace('<section class="stage" id="stage"', '<section class="stage" data-scene-loading-host data-loading-state="pending" id="stage"').replace(/\{\{(.*?)\}\}/g, (_, text) => escapeHtml(t(text)))
    .replace('<svg class="reticle"', `${renderLoadingPlaceholder(locale)}<noscript><p class="gl-error">${escapeHtml(t('Enable JavaScript to use the interactive scene.'))}</p></noscript><svg class="reticle"`)
  return { bodyClass: 'ds-product spider-landing theme-light', html: `${renderProductTopbar({ locale: lang, productPath: PATH, shellClass: 'spider-shell', brandHomeLabel: lang === 'en' ? 'WayToAI' : 'AI之道', productLabel: 'Spider Turret', langSwitcher: common.langSwitcher })}
  <main class="spider-experience" data-locale="${lang}"><p class="performance-note" role="status" hidden></p>${body}</main>` }
}
export function buildSpiderTurretLanding(locale = 'zh-CN') {
  const { bodyClass, html } = renderSpiderTurretBody(locale)
  return renderDocument({ locale, seo: spiderTurretSeo(locale), cssNames: ['ds-core', 'product-chrome', 'spider-turret-landing'], bodyClass, body: html })
}
