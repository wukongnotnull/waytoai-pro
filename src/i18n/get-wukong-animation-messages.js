import { common as commonZhCN } from './zh-CN/common.js'
import { wukongAnimationLanding as landingZhCN } from './zh-CN/wukong-animation-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { wukongAnimationLanding as landingZhTW } from './zh-TW/wukong-animation-landing.js'
import { common as commonEn } from './en/common.js'
import { wukongAnimationLanding as landingEn } from './en/wukong-animation-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, wukongAnimationLanding: landingZhCN },
  'zh-TW': { common: commonZhTW, wukongAnimationLanding: landingZhTW },
  en: { common: commonEn, wukongAnimationLanding: landingEn },
}

export function getWukongAnimationMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
