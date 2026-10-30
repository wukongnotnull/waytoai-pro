import { describe, expect, it } from 'vitest'
import {
  TRACK_EVENT,
  homeHeroTrackEvent,
  homeProductCardTrackEvent,
  homeServiceTrackEvent,
  homeSpotlightTrackEvent,
  umamiEventAttr,
  umamiHitSpan,
} from './umami-event.js'

describe('TRACK_EVENT', () => {
  it('pins locale-stable kebab-case CTA names', () => {
    expect(TRACK_EVENT.membership).toBe('cta-membership')
    expect(TRACK_EVENT.feishuWiki).toBe('cta-feishu-wiki')
    expect(TRACK_EVENT.feishuCommunity).toBe('cta-feishu-community')
    expect(TRACK_EVENT.consult).toBe('cta-consult')
    expect(TRACK_EVENT.membershipTerms).toBe('cta-membership-terms')
    expect(TRACK_EVENT.productQnoto).toBe('cta-product-qnoto')
    expect(TRACK_EVENT.productChronobee).toBe('cta-product-chronobee')
    expect(TRACK_EVENT.productVole).toBe('cta-product-vole')
    expect(TRACK_EVENT.productWukongCode).toBe('cta-product-wukong-code')
    expect(TRACK_EVENT.productImageInspirer).toBe('cta-product-image-inspirer')
    expect(TRACK_EVENT.productNiukx).toBe('cta-product-niukx')
    expect(TRACK_EVENT.productPanguDistill).toBe('cta-product-pangu-distill')
    expect(TRACK_EVENT.installPanguDistill).toBe('cta-install-pangu-distill')
    expect(TRACK_EVENT.githubPanguDistill).toBe('cta-github-pangu-distill')
    expect(TRACK_EVENT.communityNiukx).toBe('cta-community-niukx')
    expect(TRACK_EVENT.installNiukx).toBe('cta-install-niukx')
    expect(TRACK_EVENT.githubNiukx).toBe('cta-github-niukx')
    expect(TRACK_EVENT.dockerHubNiukx).toBe('cta-docker-niukx')
    expect(TRACK_EVENT.downloadQnoto).toBe('cta-download-qnoto')
    expect(TRACK_EVENT.downloadChronobee).toBe('cta-download-chronobee')
    expect(TRACK_EVENT.downloadVoleApp).toBe('cta-download-vole-app')
    expect(TRACK_EVENT.githubVole).toBe('cta-github-vole')
    expect(TRACK_EVENT.githubVoleApp).toBe('cta-github-vole-app')
    expect(TRACK_EVENT.githubWukongCode).toBe('cta-github-wukong-code')
    expect(TRACK_EVENT.githubImageInspirer).toBe('cta-github-image-inspirer')
    expect(TRACK_EVENT.installVole).toBe('cta-install-vole')
    expect(TRACK_EVENT.installWukongCode).toBe('cta-install-wukong-code')
    expect(TRACK_EVENT.installImageInspirer).toBe('cta-install-image-inspirer')
  })
})

describe('umamiEventAttr', () => {
  it('returns empty string when omitted', () => {
    expect(umamiEventAttr()).toBe('')
    expect(umamiEventAttr(null)).toBe('')
    expect(umamiEventAttr('')).toBe('')
  })

  it('emits a data-umami-event attribute for a valid name', () => {
    expect(umamiEventAttr('cta-membership')).toBe(' data-umami-event="cta-membership"')
  })

  it('rejects names that are not kebab-case', () => {
    expect(() => umamiEventAttr('CTA Membership')).toThrow(/invalid event name/)
    expect(() => umamiEventAttr('cta_membership')).toThrow(/invalid event name/)
    expect(() => umamiEventAttr(`cta-membership"onclick="alert(1)`)).toThrow(/invalid event name/)
  })
})

describe('home mappers', () => {
  it('maps hero membership and wiki actions', () => {
    expect(homeHeroTrackEvent({ href: '#products' })).toBe('cta-products')
    expect(homeHeroTrackEvent({ href: '#contact' })).toBe('cta-membership')
    expect(
      homeHeroTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      })
    ).toBe('cta-feishu-wiki')
    expect(homeHeroTrackEvent({ href: '#about' })).toBeUndefined()
    expect(
      homeHeroTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/W8dEwBOeWifsjCkX1PQcMaiBnUh',
      })
    ).toBeUndefined()
  })

  it('maps consult, community, and main wiki service cards only', () => {
    expect(homeServiceTrackEvent({ modalTarget: '#qywxModal' })).toBe('cta-consult')
    expect(homeServiceTrackEvent({ modalTarget: '#otherModal' })).toBeUndefined()
    expect(
      homeServiceTrackEvent({
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=x',
      })
    ).toBe('cta-feishu-community')
    expect(
      homeServiceTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      })
    ).toBe('cta-feishu-wiki')
    expect(
      homeServiceTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/W8dEwBOeWifsjCkX1PQcMaiBnUh',
      })
    ).toBeUndefined()
  })

  it('maps product cards and spotlight paths', () => {
    expect(
      homeProductCardTrackEvent({
        href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=x',
      })
    ).toBe('cta-feishu-community')
    expect(
      homeProductCardTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/KPBjw58SsiGZgaki4NocrbvpnHf',
      })
    ).toBe('cta-feishu-wiki')
    expect(
      homeProductCardTrackEvent({
        href: 'https://codecity.feishu.cn/wiki/W8dEwBOeWifsjCkX1PQcMaiBnUh',
      })
    ).toBeUndefined()
    expect(homeProductCardTrackEvent({})).toBeUndefined()
    expect(homeSpotlightTrackEvent('/qnoto/')).toBe('cta-product-qnoto')
    expect(homeSpotlightTrackEvent('/chronobee/')).toBe('cta-product-chronobee')
    expect(homeSpotlightTrackEvent('/vole/')).toBe('cta-product-vole')
    expect(homeSpotlightTrackEvent('/wukong-code/')).toBe('cta-product-wukong-code')
    expect(homeSpotlightTrackEvent('/image-inspirer/')).toBe('cta-product-image-inspirer')
    expect(homeSpotlightTrackEvent('/niukx/')).toBe('cta-product-niukx')
    expect(homeSpotlightTrackEvent('/pangu-distill/')).toBe('cta-product-pangu-distill')
    expect(homeSpotlightTrackEvent('/unknown/')).toBeUndefined()
  })
})

describe('umamiHitSpan', () => {
  it('emits an empty overlay span so the clickable ancestor keeps native behavior', () => {
    expect(umamiHitSpan('cta-download-qnoto')).toBe(
      '<span class="cta-hit" aria-hidden="true" data-umami-event="cta-download-qnoto"></span>'
    )
    expect(umamiHitSpan()).toBe('')
  })
})
