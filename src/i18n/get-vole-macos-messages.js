import { common as commonZhCN } from './zh-CN/common.js'
import { voleMacosLanding as voleMacosLandingZhCN } from './zh-CN/vole-macos-landing.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { voleMacosLanding as voleMacosLandingZhTW } from './zh-TW/vole-macos-landing.js'
import { common as commonEn } from './en/common.js'
import { voleMacosLanding as voleMacosLandingEn } from './en/vole-macos-landing.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': {
    common: commonZhCN,
    voleMacosLanding: voleMacosLandingZhCN,
  },
  'zh-TW': {
    common: commonZhTW,
    voleMacosLanding: voleMacosLandingZhTW,
  },
  en: {
    common: commonEn,
    voleMacosLanding: voleMacosLandingEn,
  },
}

/** Vole macOS App page catalogs — imported only by vole-macos builders / emit plugin. */
export function getVoleMacosMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
