import { it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { samples } from '../../../scripts/motion-components/catalog.mjs'
import { studies } from '../../../scripts/motion-components/web-studies/catalog.mjs'
import { legacyGalleryHtml, revealAllCards } from './gallery-test-helpers.js'
const root = new URL('../../../public/motion-prompt/', import.meta.url)
const read = name => readFileSync(new URL(name, root), 'utf8')
function load(locale = 'en', query = '') {
  const page = { html: legacyGalleryHtml(locale) }
  const dom = new JSDOM(`<html lang="${locale}"><body>${page.html}</body></html>`, { url:'https://waytoai.cn/motion-prompt/'+query,runScripts:'outside-only',pretendToBeVisual:true })
  const w=dom.window
  for(const name of ['catalog','lucian-catalog','components-catalog','adapter','sorting','popularity','taxonomy-data','taxonomy']) {
    // A missing generated catalog represents the unimplemented import, not a module error.
    if (existsSync(new URL('assets/'+name+'.js',root))) w.eval(read('assets/'+name+'.js'))
  }
  return {dom,w}
}
it('adds the reviewed sample manifest as locally hosted, versioned and licensed components',()=>{
  const {dom,w}=load(),cat=w.MP_CATALOG
  expect(cat.elements).toHaveLength(392+samples.length+studies.length)
  const entries=cat.elements.filter(e=>e.source)
  expect(entries).toHaveLength(samples.length)
  expect(new Set(cat.elements.map(e=>e.ref)).size).toBe(cat.elements.length)
  for(const e of entries){
    expect(e.renderer).toBe('dom');expect(e.source.upstreamRef).toMatch(/^[a-f0-9]{40}$/)
    expect(e.previewUrl).toMatch(/^\/motion-prompt\/components\/previews\//)
    expect(existsSync(new URL(e.previewUrl.replace('/motion-prompt/',''),root))).toBe(true)
    const code=read(e.codeUrl.replace('/motion-prompt/',''))
    expect(code).toContain(e.source.repo);expect(code).toContain(e.source.upstreamRef)
    expect(code).toContain('Permission is hereby granted');expect(code).toContain('package.json')
    expect(w.MP_FILTER.pathNodes(e.taxonomy.path)).toHaveLength(e.taxonomy.path.length)
  }
  for(const pack of new Set(samples.map(e=>e.pack))){
    const count=samples.filter(e=>e.pack===pack).length
    expect(entries.filter(e=>e.pack===pack)).toHaveLength(count)
    expect(cat.packs.find(e=>e.pack===pack).count).toBe(count)
  }
  dom.window.close()
})
it.each(['zh-CN','zh-TW','en'])('copies the actual source, parameters and dependencies without Lucian attribution in %s',locale=>{
  const {dom,w}=load(locale),entries=w.MP_CATALOG.elements.filter(e=>e.source)
  expect(entries).toHaveLength(samples.length)
  for(const e of entries){
    const p=w.MP_PROMPT(e,'Components',locale)
    expect(p).toContain(e.source.repo);expect(p).toContain(e.source.upstreamRef)
    expect(p).toContain(e.install);expect(p).toContain(e.usage)
    expect(p).toContain(e.codeUrl);expect(p).toContain('#'+e.ref)
    expect(p).not.toContain('Seokwoooo');expect(p).not.toContain('完整 HTML/CSS/JavaScript')
    expect(e.name[locale]).toBeTruthy();expect(e.spec[locale].length).toBeGreaterThan(0)
  }
  dom.window.close()
})
it('ignores retired source and pack filters while preserving category, search and unrelated query parameters',()=>{
  const {dom,w}=load();const F=w.MP_FILTER
  expect(F.parse('?source=velora&pack=lucian')).toEqual({path:[],q:'',sort:'name-asc',seed:''})
  const s={path:['actions','buttons'],q:'magnetic',sort:'name-asc',seed:''}
  const entries=w.MP_CATALOG.elements.filter(e=>F.matches(e,s))
  // Preserve the historical two-result fixture while allowing new magnetic-field interfaces.
  expect(entries.filter(e=>['084','V001'].includes(e.id))).toHaveLength(2)
  expect(entries.some(e=>e.id==='K069')).toBe(true)
  expect(F.parse(F.serialize(s))).toEqual(s)
  expect(F.serialize(s,'?source=velora&pack=lucian&from=test')).toBe('?from=test&category=actions%2Fbuttons&q=magnetic')
  expect(F.matches(entries.find(e=>e.id==='V001'),{...s,sources:['fluid']})).toBe(true)
  dom.window.close()
})
it('classifies all nine by delivered object within the existing taxonomy',()=>{
  const {dom,w}=load()
  const paths={V001:['actions','buttons'],V002:['text','headlines'],V003:['graphics','atmosphere'],F001:['navigation','switching'],F002:['navigation','menus'],F003:['forms','selection'],B001:['graphics','shapes'],B002:['navigation','menus'],B003:['actions','buttons']}
  for(const [id,path] of Object.entries(paths))expect(w.MP_CATALOG.elements.find(e=>e.id===id).taxonomy.path,id).toEqual(path)
  expect(w.MP_CATALOG.groups).toHaveLength(11)
  dom.window.close()
})
it('adds five distinct second-batch demos with correct classification and install names',()=>{
  const {dom,w}=load()
  const paths={V004:['graphics','shapes'],F004:['navigation','switching'],F005:['overlays','feedback'],B004:['overlays','feedback'],B005:['media','playback']}
  for(const [id,path] of Object.entries(paths)){
    const e=w.MP_CATALOG.elements.find(e=>e.id===id)
    expect(e,id).toBeTruthy();expect(e.taxonomy.path).toEqual(path)
    expect(e.parameters).toBeTruthy()
    expect(e.name['zh-CN']).toBeTruthy()
  }
  expect(w.MP_CATALOG.elements.find(e=>e.id==='B004').install).toContain('thinking-orbs@')
  expect(w.MP_CATALOG.elements.find(e=>e.id==='B005').install).toContain('voice-glow@')
  dom.window.close()
})
it('provides pinned provenance and a local full license for every detail',()=>{
  const {dom,w}=load()
  for(const e of w.MP_CATALOG.elements){
    expect(e.provenance,e.ref).toBeTruthy()
    if(e.originalStudy){
      expect(e.provenance.url).toBe(e.codeUrl)
      expect(e.provenance.reference).toBe(e.originalStudy.reference)
      expect(e.provenance.repo).toBe('WayToAI')
      expect(read(e.provenance.licenseUrl.replace('/motion-prompt/',''))).toContain('Permission is hereby granted')
      continue
    }
    expect(e.provenance.url).toMatch(/^https:\/\/github.com\/[^/]+\/[^/]+\/(tree|blob)\/[a-f0-9]{40}(\/|$)/)
    expect(e.provenance.repo).toBe(e.source?.repo || (e.pack==='web-motion'?'Seokwoooo/lucian-uxui-prompt':'showheyohtaki/motion-prompt'))
    expect(read(e.provenance.licenseUrl.replace('/motion-prompt/',''))).toContain('Permission is hereby granted')
    expect(e.provenance.license).toContain('MIT')
  }
  dom.window.close()
})
it('renders a source-specific sandbox iframe without changing the legacy Lucian URL',()=>{
  const dom=new JSDOM('<div id="host"></div>',{runScripts:'outside-only',url:'https://waytoai.cn'})
  const w=dom.window;w.eval(read('assets/lucian.js'));const host=w.document.getElementById('host')
  w.MP_DOM.update(host,{id:'V1',no:1,name:{en:'Magnetic'},previewUrl:'/motion-prompt/components/previews/velora--magnetic-button.html'},true,true,true)
  expect(host.querySelector('iframe').getAttribute('src')).toBe('/motion-prompt/components/previews/velora--magnetic-button.html?interactive=1')
  expect(host.querySelector('iframe').getAttribute('sandbox')).toBe('allow-scripts')
  w.MP_DOM.update(host,{id:'L201',no:201,name:{en:'Automation'}},true,false,false)
  expect(host.querySelector('iframe').getAttribute('src')).toBe('/motion-prompt/lucian/previews/201.html')
  dom.window.close()
})
// Each locale visits every source detail plus two legacy details and copies full projects.
// Keep this integration sweep bounded while allowing CI cold-start CPU and filesystem cost.
it.each(['zh-CN','zh-TW','en'])('mixes all sources in categories, cleans legacy URLs and keeps details and copy actions in %s',async locale=>{
  const {dom,w}=load(locale,'?category=media&source=velora&pack=lucian'),d=w.document;let copied=''
  try{
  w.matchMedia=()=>({matches:false,addEventListener(){}})
  w.requestAnimationFrame=()=>0;w.HTMLElement.prototype.scrollIntoView=()=>{}
  w.HTMLCanvasElement.prototype.getContext=()=>({})
  let more
  w.IntersectionObserver=class{constructor(fn,options){if(options.rootMargin==='600px 0px')more=fn}observe(){}disconnect(){}}
  w.fetch=async url=>({ok:true,text:async()=>read(url.replace('/motion-prompt/',''))})
  Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{copied=text}}})
  for(const name of ['runtime','lucian','playback','site'])w.eval(read('assets/'+name+'.js'))
  revealAllCards(d,more)
  expect(d.querySelector('#mp-source-select')).toBeNull()
  expect(d.querySelectorAll('.tile-box:not([hidden])')).toHaveLength(w.MP_CATALOG.elements.filter(e=>e.taxonomy.path[0]==='media').length)
  expect(w.location.search).toBe('?category=media')
  d.querySelector('#filter-packs-navigation').click()
  revealAllCards(d,more)
  expect(d.querySelectorAll('.tile-box:not([hidden])')).toHaveLength(w.MP_CATALOG.elements.filter(e=>e.taxonomy.path[0]==='navigation').length)
  const q=d.querySelector('#q');q.value='Gooey';q.dispatchEvent(new w.Event('input'))
  // Both reviewed navigation effects match the same real keyword: the liquid
  // expanding menu and the independently implemented adhesive icon tabs.
  expect(Array.from(d.querySelectorAll('.tile-box:not([hidden]) .tile')).map(e=>e.dataset.id).sort()).toEqual(['B002','N007'])
  expect(w.location.search).not.toMatch(/source=|pack=/)
  expect(w.location.search).toContain('category=navigation')
  const before=w.location.search
  d.querySelector('#filter-packs-graphics').click()
  expect(Array.from(d.querySelectorAll('.tile-box:not([hidden]) .tile')).map(e=>e.dataset.id)).not.toContain('B002')
  await new Promise(resolve=>{w.addEventListener('popstate',resolve,{once:true});w.history.back()})
  expect(w.location.search).toBe(before)
  d.querySelector('#filter-packs-all').click();q.value='';q.dispatchEvent(new w.Event('input'))
  revealAllCards(d,more)
  expect(d.querySelectorAll('.tile-box:not([hidden])')).toHaveLength(392+samples.length+studies.length)
  const detailEntries=w.MP_CATALOG.elements.filter(e=>e.source || e.ref==='lp--magnetic-button' || e.ref==='web-motion--blur-up-gallery')
  let detailHashChanges=0,detailPopstates=0
  w.addEventListener('hashchange',()=>{detailHashChanges++})
  w.addEventListener('popstate',()=>{detailPopstates++})
  for(const e of detailEntries){
    // Dispatch one detail-navigation event. Assigning location.hash as well
    // queues another hashchange and popstate in JSDOM, refiltering all tiles.
    w.history.replaceState(null,'','#'+e.ref);w.dispatchEvent(new w.HashChangeEvent('hashchange'))
    expect(d.querySelector('#d-source').hidden,e.ref).toBe(false)
    expect(d.querySelector('#d-body').lastElementChild.id).toBe('d-source')
    expect(d.querySelector('#d-source').textContent).toContain(e.provenance.repo)
    expect(d.querySelector('#d-source a:last-child').getAttribute('href')).toBe(e.provenance.licenseUrl)
    if(!e.source)continue
    expect(d.querySelector('#detail iframe').src).toContain(e.previewUrl+'?interactive=1')
    expect(d.querySelector('#d-source').textContent).toContain(e.source.repo)
    expect(d.querySelector('#d-sub').textContent).toContain(e.runtime)
    d.querySelector('#d-copy-prompt').click();await Promise.resolve()
    expect(copied).toBe(d.querySelector('#d-prompt').textContent)
    d.querySelector('#d-copy-code').click();await new Promise(r=>setTimeout(r,0))
    expect(copied).toContain(e.source.upstreamRef);expect(copied).toContain('===== index.html =====')
  }
  expect(detailHashChanges).toBe(detailEntries.length)
  expect(detailPopstates).toBe(0)
  }finally{dom.window.close()}
},20_000)
it('ships local opaque-origin previews, self-contained fonts and the shader notices',()=>{
  const entries=JSON.parse(read('components/catalog.json'))
  for(const e of entries){
    const html=read(e.previewUrl.replace('/motion-prompt/',''))
    expect(html).toContain('noindex');expect(html).not.toMatch(/(?:src|href)="https?:/)
    expect(html).toContain('/lucian/clock.js')
  }
  expect(read('components/preview.css')).toContain('data:font/woff2;base64,')
  const license=read('components/licenses/libraries.txt')
  expect(license).toContain('Apache License');expect(license).toContain('Paper')
})
it('keeps the real Metal FX button usable when WebGL2 is unavailable',async()=>{
  const dom=new JSDOM('<body data-sample="metal-fx"><div id="root"></div></body>',{runScripts:'outside-only',pretendToBeVisual:true})
  const w=dom.window
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}})
  w.HTMLCanvasElement.prototype.getContext=()=>null
  w.eval(read('components/libraries.js'))
  await new Promise(r=>setTimeout(r,60))
  expect(w.document.querySelector('.metal-fx-fallback button')?.textContent).toContain('A touch of metal')
  w.document.querySelector('.metal-fx-fallback button').click()
  await new Promise(r=>setTimeout(r,0))
  expect(w.document.querySelector('[aria-live]').textContent).toBe('Clicked 1 times')
  dom.window.close()
})
it('runs the real voice preview without unreleased surface flags or microphone access',async()=>{
  const dom=new JSDOM('<body data-sample="voice-glow"><div id="root"></div></body>',{runScripts:'outside-only',pretendToBeVisual:true})
  const w=dom.window;let microphoneRequests=0
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}})
  w.ResizeObserver=class{observe(){}disconnect(){}}
  Object.defineProperty(w.navigator,'mediaDevices',{value:{getUserMedia(){microphoneRequests++;throw new Error('No microphone in demo')}}})
  w.HTMLCanvasElement.prototype.getContext=()=>null
  w.eval(read('components/libraries.js'))
  await new Promise(r=>setTimeout(r,80))
  expect(w.document.documentElement.dataset.previewStatus).not.toBe('failed')
  expect(w.document.querySelector('.voice-card')?.textContent).toContain('no microphone')
  w.document.querySelector('.voice-toggle').click()
  await new Promise(r=>setTimeout(r,0))
  expect(w.document.querySelector('output').textContent).toBe('85%')
  expect(microphoneRequests).toBe(0)
  dom.window.close()
})
