import Collapse from 'bootstrap/js/dist/collapse'
import Dropdown from 'bootstrap/js/dist/dropdown'
import Modal from 'bootstrap/js/dist/modal'
import { mountIfNeeded } from '../components/mount.js'

// Data-API registers on import. Keep the bindings live so Rollup cannot drop them.
void [Collapse, Dropdown, Modal]
import { initSite } from '../script.js'
import { buildHomeHtml } from './build-home.js'
import { detectLocaleFromPath } from '../i18n/paths.js'
import { getHomeMessages } from '../i18n/get-home-messages.js'
import { htmlLang } from '../i18n/locales.js'

const locale = detectLocaleFromPath(window.location.pathname)
const { common } = getHomeMessages(locale)

mountIfNeeded('#app', buildHomeHtml(locale))
document.documentElement.lang = htmlLang(locale)

initSite({ backToTopLabel: common.backToTop })
