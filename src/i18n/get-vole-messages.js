import { common as commonZhCN } from './zh-CN/common.js'
import { voleLanding as voleLandingZhCN } from './zh-CN/vole-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { voleLanding as voleLandingZhTW } from './zh-TW/vole-landing.js'
import { common as commonEn } from './en/common.js'
import { voleLanding as voleLandingEn } from './en/vole-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': {
    common: commonZhCN,
    voleLanding: voleLandingZhCN,
  },
  'zh-TW': {
    common: commonZhTW,
    voleLanding: voleLandingZhTW,
  },
  en: {
    common: commonEn,
    voleLanding: voleLandingEn,
  },
}

/** Vole page catalogs — imported only by Vole builders / emit plugin. */
export function getVoleMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
