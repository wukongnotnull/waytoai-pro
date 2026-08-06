import { home as homeZhCN } from './zh-CN/home.js'
import { common as commonZhCN } from './zh-CN/common.js'
import { home as homeZhTW } from './zh-TW/home.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { home as homeEn } from './en/home.js'
import { common as commonEn } from './en/common.js'
import { DEFAULT_LOCALE } from './locales.js'

const HOME_TABLE = {
  'zh-CN': { home: homeZhCN, common: commonZhCN },
  'zh-TW': { home: homeZhTW, common: commonZhTW },
  en: { home: homeEn, common: commonEn },
}

/** Home + shared chrome only — safe for homepage client bundle. */
export function getHomeMessages(locale) {
  return HOME_TABLE[locale] ?? HOME_TABLE[DEFAULT_LOCALE]
}
