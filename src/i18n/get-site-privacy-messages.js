import { common as commonZhCN } from './zh-CN/common.js'
import { sitePrivacy as sitePrivacyZhCN } from './zh-CN/site-privacy.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { sitePrivacy as sitePrivacyZhTW } from './zh-TW/site-privacy.js'
import { common as commonEn } from './en/common.js'
import { sitePrivacy as sitePrivacyEn } from './en/site-privacy.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': { common: commonZhCN, sitePrivacy: sitePrivacyZhCN },
  'zh-TW': { common: commonZhTW, sitePrivacy: sitePrivacyZhTW },
  en: { common: commonEn, sitePrivacy: sitePrivacyEn },
}

export function getSitePrivacyMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
