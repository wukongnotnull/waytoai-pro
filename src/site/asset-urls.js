import motionPromptSkin from '../styles/ds/skins/motion-prompt-landing.css?url'
import blockhoopsSkin from '../styles/ds/skins/blockhoops-landing.css?url'
import spiderTurretSkin from '../styles/ds/skins/spider-turret-landing.css?url'
import fontsSc from '../styles/fonts/fonts-sc.css?url'
import fontsTc from '../styles/fonts/fonts-tc.css?url'
import dsCore from '../styles/ds-core.css?url'
import homeSkin from '../styles/ds/skins/home.css?url'
import productChromeSkin from '../styles/ds/skins/product-chrome.css?url'
import chronobeeLandingSkin from '../styles/ds/skins/chronobee-landing.css?url'
import qnotoLandingSkin from '../styles/ds/skins/qnoto-landing.css?url'
import voleLandingSkin from '../styles/ds/skins/vole-landing.css?url'
import wukongCodeLandingSkin from '../styles/ds/skins/wukong-code-landing.css?url'
import imageInspirerLandingSkin from '../styles/ds/skins/image-inspirer-landing.css?url'
import niukxLandingSkin from '../styles/ds/skins/niukx-landing.css?url'
import panguDistillLandingSkin from '../styles/ds/skins/pangu-distill-landing.css?url'

import wukongGitGraphSkin from '../styles/ds/skins/wukong-git-graph-landing.css?url'
import wukongAnimationSkin from '../styles/ds/skins/wukong-animation-landing.css?url'

const TABLE = {
  'motion-prompt-landing': motionPromptSkin,
  'blockhoops-landing': blockhoopsSkin,
  'spider-turret-landing': spiderTurretSkin,
  'wukong-git-graph-landing': wukongGitGraphSkin,
  'wukong-animation-landing': wukongAnimationSkin,
  'fonts-sc': fontsSc,
  'fonts-tc': fontsTc,
  'ds-core': dsCore,
  home: homeSkin,
  'product-chrome': productChromeSkin,
  'chronobee-landing': chronobeeLandingSkin,
  'qnoto-landing': qnotoLandingSkin,
  'vole-landing': voleLandingSkin,
  'wukong-code-landing': wukongCodeLandingSkin,
  'image-inspirer-landing': imageInspirerLandingSkin,
  'niukx-landing': niukxLandingSkin,
  'pangu-distill-landing': panguDistillLandingSkin,
}

export function assetUrl(name) {
  const href = TABLE[name]
  if (!href) throw new Error(`unknown stylesheet: ${name}`)
  return href
}

export function fontAssetName(locale) {
  return locale === 'zh-TW' ? 'fonts-tc' : 'fonts-sc'
}
