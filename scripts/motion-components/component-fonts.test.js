import {it,expect} from 'vitest'
import {create} from 'fontkit'
import {readFileSync} from 'node:fs'
const catalog=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8'))
it.each([['zh-CN','sc'],['zh-TW','tc']])('covers every component description and prompt without system-font fallback in %s',(locale,family)=>{
  const text=JSON.stringify(catalog.map(e=>Object.fromEntries(['name','meaning','use','spec','ask'].map(key=>[key,e[key][locale]]))))
  const chars=[...new Set([...text].filter(c=>c>='\u3400'&&c<='\u9fff').map(c=>c.codePointAt(0)))]
  for(const weight of [400,500,700]){
    const shared=create(readFileSync(`src/styles/fonts/cjk/noto-sans-${family}-${weight}.woff2`))
    const supplement=create(readFileSync(`public/motion-prompt/fonts/detail-${family}-${weight}.woff2`))
    const coverage=new Set([...shared.characterSet,...supplement.characterSet])
    expect(chars.filter(c=>!coverage.has(c)).map(c=>String.fromCodePoint(c)).join('')).toBe('')
  }
  const shared=create(readFileSync(`src/styles/fonts/cjk/noto-serif-${family}-400.woff2`))
  const supplement=create(readFileSync(`public/motion-prompt/fonts/guide-serif-${family}-400.woff2`))
  const coverage=new Set([...shared.characterSet,...supplement.characterSet])
  expect(chars.filter(c=>!coverage.has(c)).map(c=>String.fromCodePoint(c)).join('')).toBe('')
})
