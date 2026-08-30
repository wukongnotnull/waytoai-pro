import { common as commonZhCN } from './zh-CN/common.js'
import { imageInspirerLanding as landingZhCN } from './zh-CN/image-inspirer-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { imageInspirerLanding as landingZhTW } from './zh-TW/image-inspirer-landing.js'
import { common as commonEn } from './en/common.js'
import { imageInspirerLanding as landingEn } from './en/image-inspirer-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, imageInspirerLanding: landingZhCN },
  'zh-TW': { common: commonZhTW, imageInspirerLanding: landingZhTW },
  en: { common: commonEn, imageInspirerLanding: landingEn },
}

export function getImageInspirerMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
