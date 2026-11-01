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

// Q8/Q11/Q12 explicitly approved this narrative, including punctuation and spacing.
// Keep the old hygiene rules on every other homepage field.
const APPROVED_HERO = {
  'zh-CN': {
    'hero.titleHtml': '你<span data-butterfly-anchor>好</span>，我是<br><span class="text-gradient">悟空非空也</span>',
    'hero.paragraphs[0]': '我是AI之道创始人，也是一名 AI 实践者、独立开发者 。喜欢探索新技术，更关心它们能解决什么实际问题。',
    'hero.paragraphs[1]': '我做笔记、时间记录、AI 编程等方向的工具，也把实践中的方法和经验整理成内容。做出实用的东西，把方法讲清楚，是我想持续做的事。',
    'hero.paragraphs[2]': '如果你也想把 AI 用到工作和生活中，可以从 AI之道的课程、文档和案例开始。想进一步交流，也可以了解社群和答疑服务。',
    'hero.actions[1].label': '浏览 AI 知识库',
  },
  'zh-TW': {
    'hero.titleHtml': '你<span data-butterfly-anchor>好</span>，我是<br><span class="text-gradient">悟空非空也</span>',
    'hero.paragraphs[0]': '我是AI之道創始人，也是一名 AI 實踐者、獨立開發者 。喜歡探索新技術，更關心它們能解決什麼實際問題。',
    'hero.paragraphs[1]': '我做筆記、時間記錄、AI 程式設計等方向的工具，也把實踐中的方法和經驗整理成內容。做出實用的東西，把方法講清楚，是我想持續做的事。',
    'hero.paragraphs[2]': '如果你也想把 AI 用到工作和生活中，可以從 AI之道的課程、文件和案例開始。想進一步交流，也可以了解社群和答疑服務。',
    'hero.actions[1].label': '瀏覽 AI 知識庫',
  },
}

function isApprovedHero(locale, key, text) {
  return APPROVED_HERO[locale]?.[key] === text
}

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
            const approvedHero = file === 'home.js' && isApprovedHero(locale, key, s)
            // The approved work subtitle also retains its exact spacing.
            const approvedWorkSubtitle = file === 'home.js' && key === 'products.subtitle'
              && s === (locale === 'zh-CN' ? '用 AI 把想法做出来' : '用 AI 把想法做出來')
            return !approvedHeadline && !approvedHero && !approvedWorkSubtitle && CJK_LATIN_GAP.test(s)
          })
        expect(
          offenders,
          `${locale}/${file} 存在手工空格：\n${JSON.stringify(offenders, null, 2)}`
        ).toEqual([])
      })
    }
  }

  it('中文首页仅已批准的个人介绍使用句号', () => {
    for (const [locale, catalog] of [
      ['zh-CN', zh],
      ['zh-TW', tw],
    ]) {
      const offenders = collectStrings(catalog).filter(([key, s]) =>
        s.includes('。') && !isApprovedHero(locale, key, s))
      expect(offenders, `${locale} ${JSON.stringify(offenders, null, 2)}`).toEqual([])
      const actual = Object.fromEntries(collectStrings(catalog))
      for (const [key, value] of Object.entries(APPROVED_HERO[locale])) {
        expect(actual[key], `${locale} ${key}`).toBe(value)
      }
    }
  })

  it('使命句修掉标点前空格与尾空格', () => {
    expect(zh.about.missionHtml).toBe('畅学AI，为职场和生活赋能')
    expect(tw.about.missionHtml).toBe('暢學AI，為職場和生活賦能')
    expect(zh.about.visionHtml).toBe('掌控未来，从<strong>AI之道</strong>开始')
    expect(tw.about.visionHtml).toBe('掌控未來，從<strong>AI之道</strong>開始')
  })
})
