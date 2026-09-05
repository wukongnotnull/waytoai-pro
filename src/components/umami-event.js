import { escapeAttr } from './html.js'

const EVENT_NAME = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

export const TRACK_EVENT = {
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

const HOME_WIKI = 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf'

export function homeHeroTrackEvent(action) {
  if (action?.href === '#contact') return TRACK_EVENT.membership
  if (typeof action?.href === 'string' && action.href.includes('feishu.cn/wiki')) {
    return TRACK_EVENT.feishuWiki
  }
  return undefined
}

export function homeServiceTrackEvent(service) {
  if (service?.modalTarget) return TRACK_EVENT.consult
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
  if (typeof product?.href === 'string' && product.href.includes('codecity.feishu.cn/wiki')) {
    return TRACK_EVENT.feishuWiki
  }
  return undefined
}

const SPOTLIGHT_EVENTS = {
  '/qnoto/': TRACK_EVENT.productQnoto,
  '/chronobee/': TRACK_EVENT.productChronobee,
  '/vole/': TRACK_EVENT.productVole,
  '/wukong-code/': TRACK_EVENT.productWukongCode,
  '/image-inspirer/': TRACK_EVENT.productImageInspirer,
}

export function homeSpotlightTrackEvent(path) {
  return SPOTLIGHT_EVENTS[path]
}
