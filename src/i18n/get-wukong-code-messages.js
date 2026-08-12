import { common as commonZhCN } from './zh-CN/common.js'
import { wukongCodeLanding as landingZhCN } from './zh-CN/wukong-code-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { wukongCodeLanding as landingZhTW } from './zh-TW/wukong-code-landing.js'
import { common as commonEn } from './en/common.js'
import { wukongCodeLanding as landingEn } from './en/wukong-code-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, wukongCodeLanding: landingZhCN },
  'zh-TW': { common: commonZhTW, wukongCodeLanding: landingZhTW },
  en: { common: commonEn, wukongCodeLanding: landingEn },
}

export function getWukongCodeMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
