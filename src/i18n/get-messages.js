import { home as homeZhCN } from './zh-CN/home.js'
import { common as commonZhCN } from './zh-CN/common.js'
import { chronobeeLanding as chronobeeLandingZhCN } from './zh-CN/chronobee-landing.js'
import { chronobeePrivacy as chronobeePrivacyZhCN } from './zh-CN/chronobee-privacy.js'
import { chronobeeSupport as chronobeeSupportZhCN } from './zh-CN/chronobee-support.js'
import { home as homeZhTW } from './zh-TW/home.js'
import { common as commonZhTW } from './zh-TW/common.js'
import { chronobeeLanding as chronobeeLandingZhTW } from './zh-TW/chronobee-landing.js'
import { chronobeePrivacy as chronobeePrivacyZhTW } from './zh-TW/chronobee-privacy.js'
import { chronobeeSupport as chronobeeSupportZhTW } from './zh-TW/chronobee-support.js'
import { home as homeEn } from './en/home.js'
import { common as commonEn } from './en/common.js'
import { chronobeeLanding as chronobeeLandingEn } from './en/chronobee-landing.js'
import { chronobeePrivacy as chronobeePrivacyEn } from './en/chronobee-privacy.js'
import { chronobeeSupport as chronobeeSupportEn } from './en/chronobee-support.js'
import { DEFAULT_LOCALE } from './locales.js'

const TABLE = {
  'zh-CN': {
    home: homeZhCN,
    common: commonZhCN,
    chronobeeLanding: chronobeeLandingZhCN,
    chronobeePrivacy: chronobeePrivacyZhCN,
    chronobeeSupport: chronobeeSupportZhCN,
  },
  'zh-TW': {
    home: homeZhTW,
    common: commonZhTW,
    chronobeeLanding: chronobeeLandingZhTW,
    chronobeePrivacy: chronobeePrivacyZhTW,
    chronobeeSupport: chronobeeSupportZhTW,
  },
  en: {
    home: homeEn,
    common: commonEn,
    chronobeeLanding: chronobeeLandingEn,
    chronobeePrivacy: chronobeePrivacyEn,
    chronobeeSupport: chronobeeSupportEn,
  },
}

export function getMessages(locale) {
  return TABLE[locale] ?? TABLE[DEFAULT_LOCALE]
}
