import experience from './experience.js'
import { getSpiderMessages } from './messages.js'
import { escapeHtml } from '../../components/html.js'
import { localePath } from '../../i18n/paths.js'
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
  const body = experience.replace(/\{\{(.*?)\}\}/g, (_, text) => escapeHtml(t(text)))
    .replace('</h1>', `</h1><p class="help">${escapeHtml(t('Drag to rotate · scroll or pinch to zoom · choose a motion below'))}</p>`)
    .replace('<svg class="reticle"', `<p class="scene-loading" role="status">${escapeHtml(t('Loading the 3D scene…'))}</p><noscript><p class="gl-error">${escapeHtml(t('Enable JavaScript to use the interactive scene.'))}</p></noscript><svg class="reticle"`)
  return { bodyClass: 'ds-product spider-landing theme-light', html: `${renderProductTopbar({ locale: lang, productPath: PATH, shellClass: 'spider-shell', brandHomeLabel: lang === 'en' ? 'WayToAI' : 'AI之道', productLabel: 'Spider Turret', langSwitcher: common.langSwitcher })}
  <main class="spider-experience" data-locale="${lang}"><p class="performance-note" role="status" hidden></p>${body}</main>
  <footer class="spider-shell spider-footer"><a href="${localePath(lang, '/')}">${escapeHtml(t('Back to WayToAI'))}</a><p>${escapeHtml(t('Fictional design · all specifications are illustrative'))}</p></footer>` }
}
export function buildSpiderTurretLanding(locale = 'zh-CN') {
  const { bodyClass, html } = renderSpiderTurretBody(locale)
  return renderDocument({ locale, seo: spiderTurretSeo(locale), cssNames: ['ds-core', 'product-chrome', 'spider-turret-landing'], bodyClass, body: html })
}
