import { common as commonZhCN } from './zh-CN/common.js'
import { niukxLanding as landingZhCN } from './zh-CN/niukx-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { niukxLanding as landingZhTW } from './zh-TW/niukx-landing.js'
import { common as commonEn } from './en/common.js'
import { niukxLanding as landingEn } from './en/niukx-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, niukxLanding: landingZhCN },
  'zh-TW': { common: commonZhTW, niukxLanding: landingZhTW },
  en: { common: commonEn, niukxLanding: landingEn },
}

export function getNiukxMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
