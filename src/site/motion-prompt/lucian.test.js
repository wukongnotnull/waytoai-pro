import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import vm from 'node:vm'
import shotcraft from '../../../scripts/motion-shotcraft/manifest.json' with { type: 'json' }
const root = new URL('../../../public/motion-prompt/', import.meta.url)
const read = p => readFileSync(new URL(p, root), 'utf8')
describe('Lucian Animation integration', () => {
  it('contains oversized demos in a 16:9 viewport without a minimum-scale crop', () => {
    const source = read('lucian/frame.js').match(/  function fitTo\([\s\S]*?(?=  var fitTile)/)[0]
    const fitTo = vm.runInNewContext(`var refit = null; ${source}; fitTo`)
    const stage = { clientWidth: 320, clientHeight: 180 }
    const fit = { offsetWidth: 4000, offsetHeight: 3000, classList: { contains: () => false }, dataset: {}, style: {} }
    fitTo(stage, fit, 1.3)
    const scale = Number(fit.style.transform.match(/scale\(([^)]+)\)/)[1])
    expect(scale * fit.offsetWidth).toBeLessThanOrEqual(stage.clientWidth)
    expect(scale * fit.offsetHeight).toBeLessThanOrEqual(stage.clientHeight)
    expect(fit.style.transform).toContain('translate(-50%,-50%)')
  })
  it('vendors exactly the animation collection with unique IDs, previews and licensed code', () => {
    const catalog = JSON.parse(read('lucian/catalog.json'))
    expect(catalog.elements).toHaveLength(200)
    expect(new Set(catalog.elements.map(e => e.id)).size).toBe(200)
    expect(catalog.packs[0].categories).toHaveLength(13)
    for (const e of catalog.elements) {
      expect(e.id).toMatch(/^L[234]\d\d$/)
      expect(+e.no).toBeGreaterThanOrEqual(201)
      expect(+e.no).toBeLessThanOrEqual(400)
      expect(e.name['zh-CN']).toBeTruthy()
      expect(e.name['zh-TW']).toBeTruthy()
      expect(existsSync(new URL(`lucian/previews/${e.no}.html`, root))).toBe(true)
      expect(read(`lucian/code/${e.no}.txt`)).toContain('MIT License (c) 2026 Seokwoooo')
      expect(read(`lucian/previews/${e.no}.html`)).toContain('id="lucian-item"')
    }
  })
  it('merges the collections without changing original IDs and generates local prompts', () => {
    const context = vm.createContext({ window: {}, document: { documentElement: {lang:'zh-CN'} }, location: {origin:'https://waytoai.cn',pathname:'/motion-prompt'} })
    for (const f of ['catalog','lucian-catalog','adapter']) vm.runInContext(read(`assets/${f}.js`),context)
    const cat = context.window.MP_CATALOG
    expect(cat.count).toBe(392)
    expect(new Set(cat.elements.map(e=>e.ref)).size).toBe(392)
    for (const entry of cat.elements) {
      expect(entry.ref).toBe(entry.pack+'--'+entry.slug)
      expect(existsSync(new URL('code/'+entry.ref+'.txt',root))).toBe(true)
      expect(read('code/'+entry.ref+'.txt')).not.toMatch(/(?:Motion Prompt|Lucian UX\/UI Prompt) #L?\d+/)
    }
    expect(cat.elements[0].id).toBe('001')
    const e = cat.elements.find(e=>e.id==='L201')
    expect(e.renderer).toBe('dom')
    expect(cat.packs.at(-1).title['zh-CN']).toBe('网页动效')
    expect(JSON.stringify(cat.packs.at(-1).title)).not.toMatch(/lucian/i)
    const prompt = context.window.MP_PROMPT(e,'Lucian','zh-CN')
    expect(prompt).toContain('#web-motion--automation-flow')
    expect(prompt).toContain('/motion-prompt/code/web-motion--automation-flow.txt')
    expect(prompt).toContain('Seokwoooo')
    expect(prompt).not.toContain('/kit/lucian.js')
  })
})

import { JSDOM } from 'jsdom'
import { renderMotionPromptBody } from './build-landing.js'
import { legacyGalleryHtml, revealAllCards } from './gallery-test-helpers.js'

it('filters both libraries and loads only visible DOM previews, with local detail code', async () => {
  const dom = new JSDOM(`<html lang="zh-CN"><body>${legacyGalleryHtml('zh-CN')}</body></html>`, { url:'https://waytoai.cn/motion-prompt',runScripts:'outside-only',pretendToBeVisual:true })
  const w=dom.window, d=w.document, observers=[]
  let copied=''
  w.matchMedia=()=>({matches:false,addEventListener(){}})
  w.requestAnimationFrame=()=>0
  w.HTMLCanvasElement.prototype.getContext=()=>({})
  w.IntersectionObserver=class {constructor(cb){this.cb=cb;observers.push(this)}observe(){}disconnect(){}}
  w.fetch=async url=>({ok:true,text:async()=>read(url.replace('/motion-prompt/',''))})
  Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{copied=text}}})
  for(const f of ['runtime','catalog','lucian-catalog','adapter','sorting','popularity','taxonomy-data','taxonomy','lucian','playback','site']) w.eval(read(`assets/${f}.js`))
  const reveal = () => revealAllCards(d, observers[1].cb)
  reveal()
  expect(d.querySelectorAll('.tile')).toHaveLength(392)
  expect(d.querySelectorAll('#packs .chip')).toHaveLength(12)
  expect(d.querySelectorAll('.pack')).toHaveLength(11)
  expect(d.querySelectorAll('#tiles-all .tile')).toHaveLength(392)
  expect(d.querySelectorAll('.pack:not([hidden])')).toHaveLength(0)
  const historicalCounts = { text: 36, graphics: 35, pages: 76 }
  expect(d.querySelector('#packs').textContent).not.toContain('第 2 弹')
  expect(d.querySelector('.tile-id')).toBeNull()
  for (const pack of d.querySelectorAll('.pack')) {
    d.querySelector('#filter-packs-' + pack.dataset.pack).click()
    reveal()
    expect(pack.hidden).toBe(false)
    if (historicalCounts[pack.dataset.pack]) expect(pack.querySelectorAll('.tile')).toHaveLength(historicalCounts[pack.dataset.pack])
    const ids=Array.from(pack.querySelectorAll('.tile')).map(a=>a.dataset.id)
    const names=ids.map(id=>w.MP_CATALOG.elements.find(e=>e.id===id).name.en)
    expect(names).toEqual([...names].sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})))
  }
  d.querySelector('#filter-packs-all').click()
  reveal()
  expect(d.querySelectorAll('#tiles-all .tile')).toHaveLength(392)
  expect(d.querySelectorAll('iframe')).toHaveLength(0)
  const chips=Array.from(d.querySelectorAll('#packs .chip'))
  chips[10].click()
  reveal()
  expect(d.querySelectorAll('.tile-box:not([hidden])')).toHaveLength(76)
  expect(d.querySelectorAll('#cats .chip')).toHaveLength(7)
  const q=d.querySelector('#q')
  for(const term of ['分步自动化','automation flow']){
    q.value=term;q.dispatchEvent(new w.Event('input'))
    expect(d.querySelectorAll('.tile-box:not([hidden])')).toHaveLength(1)
    expect(d.querySelector('.tile-box:not([hidden]) .tile').dataset.id).toBe('L201')
  }
  const tile=d.querySelector('[data-id="L201"]')
  observers[0].cb([{target:tile,isIntersecting:true}])
  expect(tile.querySelector('iframe').getAttribute('sandbox')).toBe('allow-scripts')
  observers[0].cb([{target:tile,isIntersecting:false}])
  expect(tile.querySelector('iframe')).toBeNull()
  w.location.hash='L201'
  w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  await new Promise(resolve=>setTimeout(resolve,0))
  expect(d.querySelector('#detail iframe').src).toContain('/lucian/previews/201.html')
  expect(d.querySelector('#d-code')).toBeNull()
  expect(d.querySelector('.d-copy-actions').contains(d.querySelector('#d-copy-prompt'))).toBe(true)
  expect(d.querySelector('.d-copy-actions').contains(d.querySelector('#d-copy-code'))).toBe(true)
  d.querySelector('#d-copy-code').click()
  await new Promise(resolve=>setTimeout(resolve,0))
  expect(copied).toContain('--ux-accent')
  expect(copied).toContain('MIT License (c) 2026 Seokwoooo')
  expect(copied).toContain('Auto-sort new inquiries')
  expect(d.querySelector('.d-links')).toBeNull()
  expect(d.querySelector('#d-id')).toBeNull()
  expect(w.location.hash).toBe('#web-motion--automation-flow')
  expect(d.title).not.toMatch(/#L?\d+/)
  expect(d.querySelector('#d-prompt').textContent).not.toMatch(/#L?\d+|lucian/i)
  const usedRepos = [...new Set(['showheyohtaki/motion-prompt', 'Seokwoooo/lucian-uxui-prompt', ...JSON.parse(read('components/catalog.json')).filter(e => e.source).map(e => e.source.repo), shotcraft.repo])]
  const credits = Array.from(d.querySelectorAll('#mp-credit-links a'))
  expect(credits.map(a => a.textContent.replace('↗', '').trim()).sort()).toEqual(usedRepos.toSorted())
  expect(credits.map(a => a.href).sort()).toEqual(usedRepos.map(repo => 'https://github.com/' + repo).sort())
  expect(d.querySelector('#q').placeholder).not.toContain('编号')
  w.location.hash='web-motion--underline-styles'; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  await new Promise(resolve=>setTimeout(resolve,0))
  expect(d.querySelector('#detail').classList.contains('has-guide')).toBe(true)
  expect(d.querySelector('#d-standard').hidden).toBe(true)
  expect(d.querySelectorAll('#d-guide tbody tr')).toHaveLength(5)
  expect(d.querySelector('#d-guide').textContent).toContain('链接照常打开')
  expect(d.querySelector('#d-guide').textContent).toContain('做好后试一试')
  d.querySelector('#d-copy-prompt').click()
  await new Promise(resolve=>setTimeout(resolve,0))
  expect(copied).toBe(d.querySelector('#d-prompt').textContent)
  expect(copied).toContain('仅采用波浪效果')
  expect(copied).toContain('减少动态效果')
  expect(copied).toContain('/motion-prompt/code/web-motion--underline-styles.txt')
  expect(copied).toContain('MIT')
  w.location.hash='web-motion--automation-flow'; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  await new Promise(resolve=>setTimeout(resolve,0))
  expect(d.querySelector('#detail').classList.contains('has-guide')).toBe(true)
  expect(d.querySelector('#d-guide').hidden).toBe(false)
  expect(d.querySelector('#d-standard').hidden).toBe(true)
  expect(d.querySelectorAll('#d-guide tbody tr')).toHaveLength(0)
  expect(d.querySelector('#d-guide').textContent).toContain('适合用在哪')
  expect(d.querySelector('#d-guide details').textContent).toContain(w.MP_CATALOG.elements.find(e=>e.id==='L201').spec['zh-CN'][0])
  d.querySelectorAll('#packs .chip')[2].click(); q.value='Pop-in';q.dispatchEvent(new w.Event('input'))
  expect(d.querySelector('.tile-box:not([hidden]) .tile').dataset.id).toBe('001')
  w.location.hash='121'; w.dispatchEvent(new w.HashChangeEvent('hashchange'))
  await new Promise(resolve=>setTimeout(resolve,0))
  expect(d.querySelector('#d-where').textContent).toBe('图形与装饰 / 运动基础')
  expect(d.querySelector('#d-prompt').textContent).toContain('/kit/motion2.js')
  dom.window.close()
})

it('freezes scheduled JS animation time while paused and continues on resume', () => {
  let now=100, next, message, timeouts=0, frames=0
  const animations=[{pause(){this.paused=true},play(){this.paused=false}}]
  const parent={}
  const context=vm.createContext({window:{requestAnimationFrame:fn=>{next=fn},addEventListener:(type,fn)=>{message=fn}},performance:{now:()=>now},document:{documentElement:{classList:{add(){},toggle(){}}},getAnimations:()=>animations},parent,console})
  vm.runInContext(read('lucian/clock.js'),context)
  context.window.setTimeout(()=>timeouts++,50)
  context.window.requestAnimationFrame(()=>frames++)
  expect(next).toBeUndefined()
  message({source:parent,data:{type:'mp-lucian-play',playing:true}})
  now+=30;next()
  expect(frames).toBe(1);expect(timeouts).toBe(0)
  message({source:parent,data:{type:'mp-lucian-play',playing:false}})
  now+=1000;next()
  expect(timeouts).toBe(0);expect(animations[0].paused).toBe(true)
  message({source:parent,data:{type:'mp-lucian-play',playing:true}})
  now+=30;next()
  expect(timeouts).toBe(1);expect(animations[0].paused).toBe(false)
})

it('keeps all element scripts and demo steps executable', () => {
  const cat=JSON.parse(read('lucian/catalog.json'))
  for(const e of cat.elements){
    const html=read(`lucian/previews/${e.no}.html`)
    const data=JSON.parse(html.match(/id="lucian-item" type="application\/json">([\s\S]*?)<\/script>/)[1])
    expect(()=>new vm.Script(data.js)).not.toThrow()
    expect(data.demo.length).toBeGreaterThan(0)
    expect(JSON.stringify(data)).not.toMatch(/lucian/i)
    expect(read('code/'+e.pack+'--'+e.slug+'.txt')).not.toMatch(/lucian/i)
    expect(html).toContain('content="noindex"')
  }
  expect(()=>new vm.Script(read('lucian/frame.js'))).not.toThrow()
})

it('restores category and search history without the removed facet panel',async()=>{
  const dom=new JSDOM(`<html lang="en"><body>${renderMotionPromptBody('en').html}</body></html>`,{url:'https://waytoai.cn/motion-prompt?category=text/headlines&motion=type&trigger=auto',runScripts:'outside-only',pretendToBeVisual:true})
  const w=dom.window,d=w.document
  w.HTMLElement.prototype.scrollIntoView=()=>{}
  let more
  w.IntersectionObserver=class {constructor(fn, options){if(options.rootMargin === '600px 0px') more=fn}observe(){}disconnect(){}}
  w.matchMedia=()=>({matches:false,addEventListener(){}});w.requestAnimationFrame=()=>0;w.HTMLCanvasElement.prototype.getContext=()=>({});w.fetch=async()=>({ok:true,text:async()=>''})
  for(const f of ['runtime','catalog','lucian-catalog','adapter','sorting','popularity','taxonomy-data','taxonomy','lucian','playback','site'])w.eval(read(`assets/${f}.js`))
  const visible=()=>Array.from(d.querySelectorAll('.tile-box:not([hidden]) .tile')).map(a=>a.dataset.id)
  expect(d.querySelector('#facet-panel')).toBeNull()
  expect(visible()).toHaveLength(23)
  expect(w.location.search).not.toMatch(/motion=|trigger=/)
  const q=d.querySelector('#q');q.value='Typewriter';q.dispatchEvent(new w.Event('input'))
  const original=visible();expect(original.length).toBeGreaterThan(0)
  d.querySelector('#packs [data-filter-key="path:graphics"]').click()
  expect(new URLSearchParams(w.location.search).get('category')).toBe('graphics')
  expect(d.querySelector('#empty').hidden).toBe(false)
  expect(d.querySelector('#q').value).toBe('Typewriter')
  expect(d.querySelector('#filter-status')).toBeNull()
  await new Promise(resolve=>{w.addEventListener('popstate',resolve,{once:true});w.history.back()})
  expect(visible()).toEqual(original)
  expect(d.querySelector('#cats [data-filter-key="path:text/headlines"]').getAttribute('aria-pressed')).toBe('true')
  await new Promise(resolve=>{w.addEventListener('popstate',resolve,{once:true});w.history.forward()})
  expect(d.querySelector('#empty').hidden).toBe(false)
  d.querySelector('#packs [data-filter-key="path:"]').click()
  q.value='';q.dispatchEvent(new w.Event('input'))
  revealAllCards(d, more)
  expect(visible()).toHaveLength(392);expect(w.location.search).toBe('')
  dom.window.close()
},15000)

it.each(['zh-CN', 'zh-TW', 'en'])('uses the shared reading layout for all 392 details in %s without leaking sample content', locale => {
  const dom = new JSDOM(`<html lang="${locale}"><body>${legacyGalleryHtml(locale)}</body></html>`, { url:'https://waytoai.cn/motion-prompt', runScripts:'outside-only', pretendToBeVisual:true })
  const w = dom.window, d = w.document
  w.matchMedia = () => ({ matches:false, addEventListener(){} })
  w.requestAnimationFrame = () => 0
  w.HTMLCanvasElement.prototype.getContext = () => ({})
  let more
  w.IntersectionObserver = class { constructor(fn, options){if(options.rootMargin === '600px 0px') more=fn} observe(){} disconnect(){} }
  for (const f of ['runtime','catalog','lucian-catalog','adapter','sorting','popularity','taxonomy-data','taxonomy','lucian','playback','site']) w.eval(read(`assets/${f}.js`))
  revealAllCards(d, more)
  const ui = JSON.parse(d.querySelector('#mp-guide-ui').textContent)
  for (const group of w.MP_CATALOG.groups) {
    expect(d.getElementById('group-' + group.pack)?.tagName).toBe('SECTION')
    const list = d.getElementById('tiles-' + group.pack)
    expect(list?.getAttribute('role')).toBe('list')
    expect(d.getElementById(list.getAttribute('aria-labelledby'))).not.toBeNull()
  }
  for (const filter of d.querySelectorAll('[data-filter-key]')) expect(filter.id).toMatch(/^filter-/)
  const previews = Array.from(d.querySelectorAll('.tile-stage'))
  expect(previews).toHaveLength(392)
  expect(new Set(previews.map(el=>el.id)).size).toBe(392)
  for (const entry of w.MP_CATALOG.elements) {
    const box = d.getElementById('card-' + entry.ref)
    const title = d.getElementById('title-' + entry.ref)
    expect(box?.className, entry.id).toBe('tile-box')
    expect(box.getAttribute('role'), entry.id).toBe('listitem')
    expect(title?.textContent, entry.id).toBe(entry.name[locale])
    expect(box.querySelectorAll('a[href], button, input, [tabindex="0"]').length, entry.id).toBe(1)
    expect(box.querySelector('.tile-cap').tagName, entry.id).toBe('DIV')
    const stage = d.getElementById('preview-' + entry.ref)
    expect(stage?.tagName, entry.id).toBe('DIV')
    expect(stage.getAttribute('data-preview'), entry.id).toBe(entry.ref)
    expect(stage.getAttribute('role'), entry.id).toBe('img')
    const expectedLabel = locale === 'en' ? entry.name[locale] + ' preview' : entry.name[locale] + (locale === 'zh-TW' ? '預覽區' : '预览区')
    expect(stage.getAttribute('aria-label'), entry.id).toBe(expectedLabel)

    w.location.hash = entry.ref
    w.dispatchEvent(new w.HashChangeEvent('hashchange'))
    expect(d.querySelector('#detail').classList.contains('has-guide'), entry.id).toBe(true)
    expect(d.querySelector('#d-preview').getAttribute('data-preview'), entry.id).toBe(entry.ref)
    expect(d.querySelector('#d-preview').getAttribute('role'), entry.id).toBe(entry.renderer === 'dom' ? 'group' : 'img')
    expect(d.querySelector('#d-preview').getAttribute('aria-label'), entry.id).toBe(expectedLabel)
    const ids = Array.from(d.querySelectorAll('[id]')).map(el=>el.id)
    expect(new Set(ids).size, entry.id).toBe(ids.length)
    for (const section of d.querySelectorAll('#d-guide > section')) {
      expect(section.id, entry.id).toContain('guide-' + entry.ref + '-')
      expect(d.getElementById(section.getAttribute('aria-labelledby')), entry.id).not.toBeNull()
    }
    expect(d.querySelector('#d-standard').hidden, entry.id).toBe(true)
    expect(d.querySelector('#d-prompt').textContent, entry.id).toBe(w.MP_PROMPT(entry, d.querySelector('#d-where').textContent, locale))
    if (entry.guide) continue
    expect(d.querySelector('#d-meaning').textContent, entry.id).toBe(entry.summary[locale] || entry.meaning[locale])
    expect(d.querySelector('#d-guide').textContent, entry.id).toContain(entry.use[locale])
    expect(d.querySelector('#d-guide').textContent, entry.id).toContain(entry.ask[locale])
    expect(d.querySelector('#d-copy-code').textContent, entry.id).toBe(ui.copyCode)
    expect(d.querySelector('#d-prompt-note').textContent, entry.id).toBe(ui.copyNote)
    expect(d.querySelectorAll('#d-guide table'), entry.id).toHaveLength(0)
    for (const line of entry.spec[locale]) {
      expect(d.querySelector('#d-guide').textContent + d.querySelector('#d-meaning').textContent, entry.id).toContain(line)
    }
    if (entry.renderer !== 'dom') {
      expect(d.querySelector('#d-guide-section-0 + p').textContent, entry.id).toBe(entry.pack === 'photo' ? ui.static : ui.watch)
    }
  }
  dom.window.close()
}, 20000)
