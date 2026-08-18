import { common as commonZhCN } from './zh-CN/common.js'
import { qnotoLanding as qnotoLandingZhCN } from './zh-CN/qnoto-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { qnotoLanding as qnotoLandingZhTW } from './zh-TW/qnoto-landing.js'
import { common as commonEn } from './en/common.js'
import { qnotoLanding as qnotoLandingEn } from './en/qnoto-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': {
    common: commonZhCN,
    qnotoLanding: qnotoLandingZhCN,
  },
  'zh-TW': {
    common: commonZhTW,
    qnotoLanding: qnotoLandingZhTW,
  },
  en: {
    common: commonEn,
    qnotoLanding: qnotoLandingEn,
  },
}

/** Qnoto page catalogs — imported only by Qnoto builders / emit plugin. */
export function getQnotoMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
