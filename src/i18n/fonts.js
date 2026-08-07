/**
 * 按 locale 选择 Google Fonts 字族。
 *
 * 拉丁与等宽部分三语共用；CJK 部分按字形规范分流：
 * Noto Sans/Serif SC 虽然覆盖繁体字的码位，但字形用的是简体地区规范
 * （骨、次、肉 等字 SC/TC 写法不同），繁体页面必须换 TC 字族。
 *
 * en 页面沿用 SC：页脚 ICP 备案号是中文监管原文，需要 CJK 兜底。
 * Google Fonts 按 unicode-range 分包，未用到的分块不会下载，
 * 所以多列一个字族的成本只是响应体里几十字节。
 *
 * 对应的 CSS 侧覆写见 src/styles/_variables.css 的 html[lang="zh-TW"]。
 */

const SHARED = ['Inter:wght@400;500;600;700', 'JetBrains+Mono:wght@400;500']

const SOURCE_SERIF =
  'Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400'

const CJK_SIMPLIFIED = ['Noto+Sans+SC:wght@400;500;700', 'Noto+Serif+SC:wght@400;600']
const CJK_TRADITIONAL = ['Noto+Sans+TC:wght@400;500;700', 'Noto+Serif+TC:wght@400;600']

/** @param {string} locale */
export function fontFamilies(locale) {
  const cjk = locale === 'zh-TW' ? CJK_TRADITIONAL : CJK_SIMPLIFIED
  // Google Fonts 约定字族按字母序排列
  return [...SHARED, ...cjk, SOURCE_SERIF]
}

/** @param {string} locale */
export function fontsHref(locale) {
  const families = fontFamilies(locale)
    .map((f) => `family=${f}`)
    .join('&')
  return `https://fonts.googleapis.com/css2?${families}&display=swap`
}

/**
 * 完整的 <link> 块，含 preconnect。
 * @param {string} locale
 */
export function fontLinksHtml(locale) {
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fontsHref(locale)}" rel="stylesheet">`
}
