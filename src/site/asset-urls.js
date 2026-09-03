import fontsSc from '../styles/fonts/fonts-sc.css?url'
import fontsTc from '../styles/fonts/fonts-tc.css?url'
import productBase from '../styles/product/product-base.css?url'
import productButtons from '../styles/product/product-buttons.css?url'
import productChrome from '../styles/product/product-chrome.css?url'
import chronobeeLanding from '../styles/product/chronobee-landing.css?url'
import qnotoLanding from '../styles/product/qnoto-landing.css?url'
import voleLanding from '../styles/product/vole-landing.css?url'
import wukongCodeLanding from '../styles/product/wukong-code-landing.css?url'
import imageInspirerLanding from '../styles/product/image-inspirer-landing.css?url'
import vendorCss from '../vendor/vendor.css?url'
import stylesCss from '../styles/styles.css?url'

const TABLE = {
  'fonts-sc': fontsSc,
  'fonts-tc': fontsTc,
  'product-base': productBase,
  'product-buttons': productButtons,
  'product-chrome': productChrome,
  'chronobee-landing': chronobeeLanding,
  'qnoto-landing': qnotoLanding,
  'vole-landing': voleLanding,
  'wukong-code-landing': wukongCodeLanding,
  'image-inspirer-landing': imageInspirerLanding,
  vendor: vendorCss,
  styles: stylesCss,
}

export function assetUrl(name) {
  const href = TABLE[name]
  if (!href) throw new Error(`unknown stylesheet: ${name}`)
  return href
}

export function fontAssetName(locale) {
  return locale === 'zh-TW' ? 'fonts-tc' : 'fonts-sc'
}
