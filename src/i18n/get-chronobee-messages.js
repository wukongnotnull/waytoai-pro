import { common as commonZhCN } from './zh-CN/common.js'
import { chronobeeLanding as chronobeeLandingZhCN } from './zh-CN/chronobee-landing.js'
import { chronobeePrivacy as chronobeePrivacyZhCN } from './zh-CN/chronobee-privacy.js'
import { chronobeeSupport as chronobeeSupportZhCN } from './zh-CN/chronobee-support.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { chronobeeLanding as chronobeeLandingZhTW } from './zh-TW/chronobee-landing.js'
import { chronobeePrivacy as chronobeePrivacyZhTW } from './zh-TW/chronobee-privacy.js'
import { chronobeeSupport as chronobeeSupportZhTW } from './zh-TW/chronobee-support.js'
import { common as commonEn } from './en/common.js'
import { chronobeeLanding as chronobeeLandingEn } from './en/chronobee-landing.js'
import { chronobeePrivacy as chronobeePrivacyEn } from './en/chronobee-privacy.js'
import { chronobeeSupport as chronobeeSupportEn } from './en/chronobee-support.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': {
    common: commonZhCN,
    chronobeeLanding: chronobeeLandingZhCN,
    chronobeePrivacy: chronobeePrivacyZhCN,
    chronobeeSupport: chronobeeSupportZhCN,
  },
  'zh-TW': {
    common: commonZhTW,
    chronobeeLanding: chronobeeLandingZhTW,
    chronobeePrivacy: chronobeePrivacyZhTW,
    chronobeeSupport: chronobeeSupportZhTW,
  },
  en: {
    common: commonEn,
    chronobeeLanding: chronobeeLandingEn,
    chronobeePrivacy: chronobeePrivacyEn,
    chronobeeSupport: chronobeeSupportEn,
  },
}

/** Chrono Bee page catalogs — imported only by Chrono Bee builders / emit plugin. */
export function getChronoBeeMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
