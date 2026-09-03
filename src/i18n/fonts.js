/**
 * 按 locale 选择自托管字族。
 *
 * 拉丁与等宽部分三语共用；CJK 部分按字形规范分流：
 * Noto Sans/Serif SC 虽然覆盖繁体字的码位，但字形用的是简体地区规范
 * （骨、次、肉 等字 SC/TC 写法不同），繁体页面必须换 TC 字族。
 *
 * en 页面沿用 SC：页脚 ICP 备案号是中文监管原文，需要 CJK 兜底。
 *
 * 对应的 CSS 侧覆写见 src/styles/_variables.css 的 html[lang="zh-TW"]。
 */

export const FONT_CSS_DIR = '/styles/fonts'

/** Asset-url table keys for the locale font stylesheets. */
export const FONT_CSS_NAMES = ['fonts-sc', 'fonts-tc']

/** @param {string} locale */
export function fontsHref(locale) {
  return locale === 'zh-TW' ? `${FONT_CSS_DIR}/fonts-tc.css` : `${FONT_CSS_DIR}/fonts-sc.css`
}

/**
 * 完整的 <link> 块。本站 stylesheet，不含第三方 preconnect。
 * @param {string} locale
 */
export function fontLinksHtml(locale) {
  return `<link href="${fontsHref(locale)}" rel="stylesheet">`
}
