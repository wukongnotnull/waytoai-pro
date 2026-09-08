import { common as commonZhCN } from './zh-CN/common.js'
import { panguDistillLanding as landingZhCN } from './zh-CN/pangu-distill-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { panguDistillLanding as landingZhTW } from './zh-TW/pangu-distill-landing.js'
import { common as commonEn } from './en/common.js'
import { panguDistillLanding as landingEn } from './en/pangu-distill-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, panguDistillLanding: landingZhCN },
  'zh-TW': { common: commonZhTW, panguDistillLanding: landingZhTW },
  en: { common: commonEn, panguDistillLanding: landingEn },
}

export function getPanguDistillMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
