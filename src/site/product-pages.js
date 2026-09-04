import { PAGES } from './registry.js'
import { renderChronoBeeBody, chronobeeSeo } from './chronobee/build-landing.js'
import { renderChronoBeePrivacyBody, chronobeePrivacySeo } from './chronobee/build-privacy.js'
import { renderChronoBeeSupportBody, chronobeeSupportSeo } from './chronobee/build-support.js'
import { renderQnotoBody, qnotoSeo } from './qnoto/build-landing.js'
import { renderVoleBody, voleSeo } from './vole/build-landing.js'
import { renderWukongCodeBody, wukongCodeSeo } from './wukong-code/build-landing.js'
import { renderImageInspirerBody, imageInspirerSeo } from './image-inspirer/build-landing.js'
import { renderSitePrivacyBody, sitePrivacySeo } from './site-privacy/build-privacy.js'

/** Astro `[...slug]` renderers for registry pages with `emit: 'builder'`. */
export const PRODUCT = {
  'site-privacy': {
    seo: sitePrivacySeo,
    body: renderSitePrivacyBody,
    cssNames: ['product-base'],
  },
  'chronobee-landing': {
    seo: chronobeeSeo,
    body: renderChronoBeeBody,
    cssNames: ['ds-core', 'product-chrome', 'chronobee-landing'],
  },
  'chronobee-privacy': {
    seo: chronobeePrivacySeo,
    body: renderChronoBeePrivacyBody,
    cssNames: ['ds-core'],
  },
  'chronobee-support': {
    seo: chronobeeSupportSeo,
    body: renderChronoBeeSupportBody,
    cssNames: ['ds-core'],
  },
  'qnoto-landing': {
    seo: qnotoSeo,
    body: renderQnotoBody,
    cssNames: ['ds-core', 'product-chrome', 'qnoto-landing'],
  },
  'vole-landing': {
    seo: voleSeo,
    body: renderVoleBody,
    cssNames: ['ds-core', 'vole-landing'],
  },
  'wukong-code-landing': {
    seo: wukongCodeSeo,
    body: renderWukongCodeBody,
    cssNames: ['ds-core', 'wukong-code-landing'],
  },
  'image-inspirer-landing': {
    seo: imageInspirerSeo,
    body: renderImageInspirerBody,
    cssNames: ['ds-core', 'image-inspirer-landing'],
  },
}

export function assertProductPageCoverage() {
  const builderIds = PAGES.filter((page) => page.emit === 'builder').map((page) => page.id)
  for (const id of builderIds) {
    if (!PRODUCT[id]) {
      throw new Error(`no Astro product renderer for registry page "${id}"`)
    }
  }
}
