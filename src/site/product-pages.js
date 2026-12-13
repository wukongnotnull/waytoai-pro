import { renderMotionPromptBody, motionPromptSeo } from './motion-prompt/build-landing.js'
import { renderBlockhoopsBody, blockhoopsSeo } from './blockhoops/build-landing.js'
import { renderSpiderTurretBody, spiderTurretSeo } from './spider-turret/build-landing.js'
import { PAGES } from './registry.js'
import { renderChronoBeeBody, chronobeeSeo } from './chronobee/build-landing.js'
import { renderChronoBeePrivacyBody, chronobeePrivacySeo } from './chronobee/build-privacy.js'
import { renderChronoBeeSupportBody, chronobeeSupportSeo } from './chronobee/build-support.js'
import { renderQnotoBody, qnotoSeo } from './qnoto/build-landing.js'
import { renderVoleBody, voleSeo } from './vole/build-landing.js'
import { renderWukongCodeBody, wukongCodeSeo } from './wukong-code/build-landing.js'
import { renderImageInspirerBody, imageInspirerSeo } from './image-inspirer/build-landing.js'
import { renderNiukxBody, niukxSeo } from './niukx/build-landing.js'
import { renderPanguDistillBody, panguDistillSeo } from './pangu-distill/build-landing.js'

import { renderWukongGitGraphBody, wukongGitGraphSeo } from './wukong-git-graph/build-landing.js'
import { renderWukongAnimationBody, wukongAnimationSeo } from './wukong-animation/build-landing.js'

/** Astro `[...slug]` renderers for registry pages with `emit: 'builder'`. */
export const PRODUCT = {
  'motion-prompt-landing': { seo: motionPromptSeo, body: renderMotionPromptBody, cssNames: ['ds-core', 'product-chrome', 'motion-prompt-landing'] },
  'blockhoops-landing': { seo: blockhoopsSeo, body: renderBlockhoopsBody, cssNames: ['ds-core', 'product-chrome', 'blockhoops-landing'] },
  'spider-turret-landing': { seo: spiderTurretSeo, body: renderSpiderTurretBody, cssNames: ['ds-core', 'product-chrome', 'spider-turret-landing'] },
  'wukong-git-graph-landing': { seo: wukongGitGraphSeo, body: renderWukongGitGraphBody, cssNames: ['ds-core', 'product-chrome', 'wukong-git-graph-landing'] },
  'wukong-animation-landing': { seo: wukongAnimationSeo, body: renderWukongAnimationBody, cssNames: ['ds-core', 'product-chrome', 'wukong-animation-landing'] },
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
  'niukx-landing': {
    seo: niukxSeo,
    body: renderNiukxBody,
    cssNames: ['ds-core', 'niukx-landing'],
  },
  'pangu-distill-landing': {
    seo: panguDistillSeo,
    body: renderPanguDistillBody,
    cssNames: ['ds-core', 'pangu-distill-landing'],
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
