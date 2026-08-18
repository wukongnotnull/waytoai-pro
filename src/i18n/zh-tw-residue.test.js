import { describe, expect, it } from 'vitest'
import { readFileSync } from 'fs'
import { resolve } from 'path'

const SIMPLIFIED_RESIDUE = [
  '存储',
  '采用',
  '填写',
  '拷贝',
  '更换',
  '调用',
  '检查',
  '场景',
  '仅保存在',
  '并遵守',
  '儿童隐私',
  '隐私说明',
  '默认',
  '设置',
  '信息',
]

const FILES = [
  'zh-TW/chronobee-privacy.js',
  'zh-TW/chronobee-support.js',
  'zh-TW/chronobee-landing.js',
  'zh-TW/home.js',
  'zh-TW/vole-landing.js',
  'zh-TW/qnoto-landing.js',
]

describe('zh-TW catalogs avoid common Simplified residue', () => {
  for (const file of FILES) {
    it(file, () => {
      const text = readFileSync(resolve(__dirname, file), 'utf8')
      const hits = SIMPLIFIED_RESIDUE.filter((token) => text.includes(token))
      expect(hits, `Simplified residue in ${file}: ${hits.join(', ')}`).toEqual([])
    })
  }
})
