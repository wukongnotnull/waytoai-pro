import { escapeAttr } from './html.js'

const EVENT_NAME = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

export const TRACK_EVENT = {
  products: 'cta-products',
  productWukongGitGraph: 'cta-product-wukong-git-graph',
  productWukongAnimation: 'cta-product-wukong-animation',
  installWukongAnimation: 'cta-install-wukong-animation',
  githubWukongAnimation: 'cta-github-wukong-animation',
  installWukongGitGraph: 'cta-install-wukong-git-graph',
  githubWukongGitGraph: 'cta-github-wukong-git-graph',
  membership: 'cta-membership',
  feishuWiki: 'cta-feishu-wiki',
  feishuCommunity: 'cta-feishu-community',
  consult: 'cta-consult',
  membershipTerms: 'cta-membership-terms',
  productQnoto: 'cta-product-qnoto',
  productChronobee: 'cta-product-chronobee',
  productVole: 'cta-product-vole',
  productWukongCode: 'cta-product-wukong-code',
  productImageInspirer: 'cta-product-image-inspirer',
  productNiukx: 'cta-product-niukx',
  productPanguDistill: 'cta-product-pangu-distill',
  installPanguDistill: 'cta-install-pangu-distill',
  githubPanguDistill: 'cta-github-pangu-distill',
  communityNiukx: 'cta-community-niukx',
  githubNiukx: 'cta-github-niukx',
  installNiukx: 'cta-install-niukx',
  dockerHubNiukx: 'cta-docker-niukx',
  downloadQnoto: 'cta-download-qnoto',
  downloadChronobee: 'cta-download-chronobee',
  downloadVoleApp: 'cta-download-vole-app',
  githubVole: 'cta-github-vole',
  githubVoleApp: 'cta-github-vole-app',
  githubWukongCode: 'cta-github-wukong-code',
  githubImageInspirer: 'cta-github-image-inspirer',
  installVole: 'cta-install-vole',
  installWukongCode: 'cta-install-wukong-code',
  installImageInspirer: 'cta-install-image-inspirer',
}

export function umamiEventAttr(name) {
  if (name == null || name === '') return ''
  if (typeof name !== 'string' || !EVENT_NAME.test(name)) {
    throw new Error(`umamiEventAttr: invalid event name ${JSON.stringify(name)}`)
  }
  return ` data-umami-event="${escapeAttr(name)}"`
}

/**
 * Umami 3.3.1 resolves clicks with `event.target.closest('[data-umami-event]')`.
 * If that node is an `<a href>` without `target="_blank"`, the tracker
 * preventDefaults and assigns `location.href`, which drops `download` and
 * turns `href="#"` into a hash jump. An empty overlay fills the clickable
 * ancestor so padding clicks still track and the `<a>` keeps native behavior.
 */
export function umamiHitSpan(name) {
  const attr = umamiEventAttr(name)
  if (!attr) return ''
  return `<span class="cta-hit" aria-hidden="true"${attr}></span>`
}

const HOME_WIKI = 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf'

export function homeHeroTrackEvent(action) {
  if (action?.href === '#work') return TRACK_EVENT.products
  if (action?.href === '#contact') return TRACK_EVENT.membership
  if (action?.href === HOME_WIKI) return TRACK_EVENT.feishuWiki
  return undefined
}

export function homeServiceTrackEvent(service) {
  if (service?.modalTarget === '#qywxModal') return TRACK_EVENT.consult
  if (typeof service?.href === 'string' && service.href.includes('applink.feishu.cn')) {
    return TRACK_EVENT.feishuCommunity
  }
  if (service?.href === HOME_WIKI) return TRACK_EVENT.feishuWiki
  return undefined
}

export function homeProductCardTrackEvent(product) {
  if (typeof product?.href === 'string' && product.href.includes('applink.feishu.cn')) {
    return TRACK_EVENT.feishuCommunity
  }
  if (typeof product?.href === 'string' && product.href === HOME_WIKI) {
    return TRACK_EVENT.feishuWiki
  }
  return undefined
}

const SPOTLIGHT_EVENTS = {
  '/motion-prompt/': 'cta-product-motion-prompt',
  '/block-hoops/': 'cta-product-blockhoops',
  '/spider-turret/': 'cta-product-spider-turret',
  '/wukong-git-graph/': TRACK_EVENT.productWukongGitGraph,
  '/wukong-animation/': TRACK_EVENT.productWukongAnimation,
  '/qnoto/': TRACK_EVENT.productQnoto,
  '/chronobee/': TRACK_EVENT.productChronobee,
  '/vole/': TRACK_EVENT.productVole,
  '/wukong-code/': TRACK_EVENT.productWukongCode,
  '/image-inspirer/': TRACK_EVENT.productImageInspirer,
  '/niukx/': TRACK_EVENT.productNiukx,
  '/pangu-distill/': TRACK_EVENT.productPanguDistill,
}

export function homeSpotlightTrackEvent(path) {
  return SPOTLIGHT_EVENTS[path]
}
