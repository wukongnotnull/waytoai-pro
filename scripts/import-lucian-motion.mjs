// Import the Animation collection from a reviewed Lucian UX/UI Prompt checkout.
import { readFileSync as read, writeFileSync as write, readdirSync, mkdirSync, copyFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { titles } from '../src/site/motion-prompt/lucian-labels.js'
import { contentVersion } from '../src/site/content-version.js'
const source = resolve(process.argv[2] || '')
const commit = execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], {encoding:'utf8'}).trim()
if (commit !== '7e339faa1cc5e87496cb7ce556a5b22aadbe76f8') throw new Error('Review and pin the new upstream version before importing')
const out = resolve('public/motion-prompt/lucian')
for (const dir of ['previews','code']) mkdirSync(join(out,dir),{recursive:true})
const runtimeOnly = process.argv.includes('--runtime-only')
const cn = titles.map(t=>t[0]), tw = titles.map(t=>t[1])
if(cn.length!==200 || tw.length!==200) throw new Error('Expected 200 translated titles')
const cats = JSON.parse(read(join(source,'api/v1/index.json'),'utf8')).categories.filter(c=>+c.count && ['text-motion','hero-backgrounds','navigation','scroll-motion','sections-content','social-proof','commerce-pricing','forms-input','app-screens','site-builder-tools','cursor-hover','promos-rewards','data-motion'].includes(c.slug))
const categoryNames = ['文字动效','首屏与背景','导航交互','滚动动效','内容区块','用户评价','电商与定价','表单与输入','应用界面','网站构建工具','光标与悬停','推广与奖励','数据动效']
const categoryTW = ['文字動效','首屏與背景','導覽互動','捲動動效','內容區塊','使用者評價','電商與定價','表單與輸入','應用介面','網站構建工具','游標與懸停','推廣與獎勵','資料動效']
// Match labels by the API's stable category slug, independent of its order.
const slugs = ['text-motion','hero-backgrounds','navigation','scroll-motion','sections-content','social-proof','commerce-pricing','forms-input','app-screens','site-builder-tools','cursor-hover','promos-rewards','data-motion']
const categories=slugs.map((slug,i)=>({slug,en:cats.find(c=>c.slug===slug)?.en,'zh-CN':categoryNames[i],'zh-TW':categoryTW[i]}))
if(categories.some(c=>!c.en)) throw new Error('Upstream categories changed')
const rows=read(join(source,'api/v1/en/catalog.tsv'),'utf8').trim().split('\n').slice(2).map(l=>l.split('\t')).filter(r=>+r[0]>=201)
const files=readdirSync(join(source,'src/elements'))
const unbrand = text => text.replace(/lucian(?:labs| labs|-labs)?/gi, word => word === word.toUpperCase() ? 'EXAMPLE' : word[0] === word[0].toUpperCase() ? 'Example' : 'example')
// Build the protocol first: preview URLs must identify these exact output bytes.
writeRuntime()
const clockVersion = contentVersion(read(join(out,'clock.js')))
const frameVersion = contentVersion(read(join(out,'frame.js')))
const elements=[]
for(const [id,cat,category,title,tags,shape,hash,summary] of rows){
  const file=files.find(f=>f.startsWith(id+'-'))
  const src=read(join(source,'src/elements',file),'utf8')
  const meta=JSON.parse(src.match(/<!--\s*@meta\s*([\s\S]*?)-->/)[1])
  const en=JSON.parse(src.match(/<!--\s*@en\s*([\s\S]*?)-->/)[1])
  const demo=JSON.parse(src.match(/<!--\s*@demo\s*([\s\S]*?)-->/)[1])
  const code=read(join(source,'api/v1/en/e',id+'.txt'),'utf8')
  const jsMatch=code.match(/<script>([\s\S]*?)<\/script>\s*$/)
  if(!jsMatch) throw new Error('Missing script '+id)
  const html=code.slice(code.indexOf('<style>'),jsMatch.index).trim()
  const item={html:unbrand(html),js:unbrand(jsMatch[1]),demo:JSON.parse(unbrand(JSON.stringify(demo))),fluid:!!meta.fluid}
  if (!runtimeOnly) write(join(out,'code',id+'.txt'),code.replace('<style>', '<style>' + read(join(source,'src/tokens.css'),'utf8') + '</style>\n<style>'))
  const data=JSON.stringify(item).replace(/</g,'\\u003c')
  write(join(out,'previews',id+'.html'),`<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Web Motion — ${title.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</title><script src="../clock.js?v=${clockVersion}"></script><link rel="stylesheet" href="../tokens.css"><link rel="stylesheet" href="../frame.css"></head><body data-view="grid"><div class="g-tile"><div class="g-stage"><div class="g-fit${meta.fluid?' is-fluid':''}"></div></div></div><script id="lucian-item" type="application/json">${data}</script><script src="../frame.js?v=${frameVersion}"></script></body></html>`)
  const localized=(a,b,c)=>({'en':a,'zh-CN':b,'zh-TW':c})
  const c=categories.find(c=>c.slug===cat)
  elements.push({id:'L'+id,no:id,pack:'web-motion',renderer:'dom',slug:file.slice(4,-5),category:cat,width:400,height:300,cycle:12,
    name:localized(title,cn[+id-201],tw[+id-201]),meaning:localized(summary,summary,summary),summary:localized(en.hint,en.hint,en.hint),
    ask:localized('Use this '+title+' interaction in my project.','请在我的项目中使用「'+cn[+id-201]+'」交互动效。','請在我的專案中使用「'+tw[+id-201]+'」互動動效。'),
    spec:localized([summary],[summary],[summary]),use:localized(category,c['zh-CN'],c['zh-TW']),tags:tags.split(' ')})
}
if(elements.length!==200) throw new Error('Expected 200 animation elements')
if (runtimeOnly) { console.log(`Rebuilt 200 Lucian preview documents and runtime at ${commit}`); process.exit(0) }
const catalog={source:'https://github.com/Seokwoooo/lucian-uxui-prompt',commit,count:200,packs:[{pack:'web-motion',count:200,first:'L201',last:'L400',renderer:'dom',title:{en:'Web Motion','zh-CN':'网页动效','zh-TW':'網頁動效'},categories}],elements}
write(join(out,'catalog.json'),JSON.stringify(catalog,null,2)+'\n')
write('public/motion-prompt/assets/lucian-catalog.js',`/* Lucian UX/UI Prompt · MIT © 2026 Seokwoooo · ${commit} */\n(function(){var extra=${JSON.stringify(catalog)};var c=window.MP_CATALOG;c.packs.push(...extra.packs);c.elements.push(...extra.elements);c.count=c.elements.length;})();\n`)
copyFileSync(join(source,'LICENSE'),join(out,'LICENSE.txt'))
copyFileSync(join(source,'src/tokens.css'),join(out,'tokens.css'))
function writeRuntime() {
  copyFileSync('scripts/data/preview-clock.js',join(out,'clock.js'))
  // Retain the complete upstream demo operation implementation, including pointer/scroll/keyboard demos.
  const gallery=read(join(source,'src/gallery/gallery.js'),'utf8')
  // Small 16:9 previews must contain the whole demo, even below 20% scale.
  const mount=gallery.slice(gallery.indexOf('  function mountInto('),gallery.indexOf('  /* ---------- 자동 재생:')).replace('k = Math.max(0.2, k);','k = Math.max(0, k);')
  const engine=gallery.slice(gallery.indexOf('  var autoOn ='),gallery.indexOf('  function setAuto(v)'))
  const ghostCSS=read(join(source,'src/gallery/gallery.css'),'utf8').match(/\.g-ghost\{[\s\S]*?@keyframes g-tap\{[^\n]*\}/)[0]
  // The imported functions are wrapped with a small standalone host defined in frame-host.js.
  write(join(out,'frame.js'),read('scripts/data/lucian-frame-host.js','utf8').replace('/* UPSTREAM_ENGINE */',()=>mount+'\n'+engine))
  write(join(out,'frame.css'),read('scripts/data/lucian-frame.css','utf8')+'\n'+ghostCSS)
}
console.log(`Imported ${elements.length} Lucian animations at ${commit}`)
