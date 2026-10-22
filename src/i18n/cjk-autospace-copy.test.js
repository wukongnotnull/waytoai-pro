import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { describe, expect, it } from 'vitest'
import { home as zh } from './zh-CN/home.js'
import { home as tw } from './zh-TW/home.js'

/**
 * text-autospace: normal 会在汉字与拉丁/数字边界插入窄空格。
 * 文案里的半角空格会叠成过宽缝隙，所以中文目录禁止这类手工空格。
 * 不匹配英文词组内部空格（如 Chrono Bee）——那是拉丁内部，autospace 不管。
 */
const CJK_LATIN_GAP =
  /(?:[\u4e00-\u9fff\u3400-\u4dbf])\s+(?=[A-Za-z0-9])|(?:[A-Za-z0-9])\s+(?=[\u4e00-\u9fff\u3400-\u4dbf])/

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ZH_LOCALES = ['zh-CN', 'zh-TW']

/** 目录清单从文件系统读取，新增文案文件自动纳入护栏。 */
function catalogFiles(locale) {
  return fs
    .readdirSync(path.join(HERE, locale))
    .filter((f) => f.endsWith('.js') && !f.endsWith('.test.js'))
    .sort()
}

function collectStrings(value, path = '') {
  if (typeof value === 'string') return [[path, value]]
  if (Array.isArray(value)) {
    return value.flatMap((v, i) => collectStrings(v, `${path}[${i}]`))
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) =>
      collectStrings(v, path ? `${path}.${k}` : k)
    )
  }
  return []
}

describe('中文文案：去 CJK–Latin 手工空格', () => {
  for (const locale of ZH_LOCALES) {
    const files = catalogFiles(locale)

    it(`${locale} 至少覆盖一个文案文件`, () => {
      expect(files.length).toBeGreaterThan(0)
    })

    for (const file of files) {
      it(`${locale}/${file} 没有汉字与拉丁之间的半角空格`, async () => {
        const url = pathToFileURL(path.join(HERE, locale, file)).href
        const mod = await import(/* @vite-ignore */ url)
        const offenders = Object.values(mod)
          .flatMap((catalog) => collectStrings(catalog))
          .filter(([key, s]) => {
            // The approved product headline deliberately retains its exact spacing.
            const approvedHeadline = locale === 'zh-CN' && file === 'wukong-git-graph-landing.js'
              && ['title', 'meta.title'].includes(key)
              && s.endsWith('在 AI 编程时，看清每一次提交。')
            return !approvedHeadline && CJK_LATIN_GAP.test(s)
          })
        expect(
          offenders,
          `${locale}/${file} 存在手工空格：\n${JSON.stringify(offenders, null, 2)}`
        ).toEqual([])
      })
    }
  }

  it('中文首页文案没有句号', () => {
    for (const [locale, catalog] of [
      ['zh-CN', zh],
      ['zh-TW', tw],
    ]) {
      const offenders = collectStrings(catalog).filter(([, s]) => s.includes('。'))
      expect(offenders, `${locale} ${JSON.stringify(offenders, null, 2)}`).toEqual([])
    }
  })

  it('使命句修掉标点前空格与尾空格', () => {
    expect(zh.about.missionHtml).toBe('畅学AI，为职场和生活赋能')
    expect(tw.about.missionHtml).toBe('暢學AI，為職場和生活賦能')
    expect(zh.about.visionHtml).toBe('掌控未来，从<strong>AI之道</strong>开始')
    expect(tw.about.visionHtml).toBe('掌控未來，從<strong>AI之道</strong>開始')
  })
})
