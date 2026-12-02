import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, existsSync } from 'node:fs'
import { resolve, dirname, join, relative } from 'node:path'
import { execFileSync } from 'node:child_process'
import { build } from 'esbuild'
import { buildWebStudies } from './motion-components/web-studies/build.mjs'
import { buildHtmlDemo } from './motion-components/html-demo/build.mjs'
import { samples,sourceNames } from './motion-components/catalog.mjs'
import { contentVersion } from '../src/site/content-version.js'
const out=resolve('public/motion-prompt/components'),vendor=resolve('scripts/vendor/motion-components'),base='/motion-prompt/components/'
const aliases={'@velora':join(vendor,'velora'),'@fluid':join(vendor,'fluid'),'@magicui':join(vendor,'magicui/apps/www'),'@primitives':join(vendor,'primitives'),'@movin':join(vendor,'movin'),'@fancy':join(vendor,'fancy/src'),'@kokonut':join(vendor,'kokonut'),'@affectui':join(vendor,'affectui'),'@smoothui':join(vendor,'smoothui'),'@animata':join(vendor,'animata')}
const sources=JSON.parse(readFileSync(join(vendor,'sources.json'),'utf8'))
const read=p=>readFileSync(p,'utf8'),write=(p,s)=>{mkdirSync(dirname(p),{recursive:true});writeFileSync(p,s)}
function css(obj){return Object.entries(obj).map(([k,v])=>typeof v==='object'?`${k}{${css(v)}}`:`${k}:${v};`).join('\n')}
const fluid=JSON.parse(read(join(vendor,'fluid/registry.json'))),velora=JSON.parse(read(join(vendor,'velora/theme.json')))
let theme='/* Vendored registry tokens and keyframes; isolated inside preview frames. */\n'
for(const item of [...fluid,velora]){
  for(const [mode,vars] of Object.entries(item.cssVars||{}))theme+=(mode==='theme'?'@theme inline':mode==='dark'?'.dark':':root')+'{'+Object.entries(vars).map(([k,v])=>`--${k}:${v};`).join('')+'}\n'
  if(item.css)theme+=css(item.css)+'\n'
}
write('scripts/motion-components/theme.css',theme)
mkdirSync(out,{recursive:true})
// WOFF2 Latin subset retains Inter's wght and opsz axes, embedded to support
// opaque-origin sandbox frames without granting allow-same-origin.
execFileSync('python3',['-m','fontTools.subset',join(vendor,'fluid/InterVariable.ttf'),'--unicodes=U+0000-00FF,U+2000-206F,U+2190-21FF,U+2600-26FF','--flavor=woff2','--output-file='+join(out,'InterVariable.woff2')],{stdio:'pipe'})
execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','scripts/motion-components/preview.css','-o',join(out,'preview.css'),'--minify'],{stdio:'pipe'})
let style=read(join(out,'preview.css')).replace(/url\((?:["'])?\/motion-prompt\/components\/InterVariable.ttf(?:["'])?\)/g,`url(data:font/woff2;base64,${readFileSync(join(out,'InterVariable.woff2')).toString('base64')})`)
write(join(out,'preview.css'),style)
cpSync('scripts/motion-components/frame.js',join(out,'frame.js'))
cpSync('scripts/data/preview-clock.js',resolve('public/motion-prompt/lucian/clock.js'))
const clockVersion=contentVersion(read('public/motion-prompt/lucian/clock.js'))
const frameVersion=contentVersion(read(join(out,'frame.js')))
const banner='/*! Public component previews; source commits and complete licenses: '+base+'sources.json and '+base+'licenses/. */'
const bundledPackages=new Set()
const reactPacks=Object.keys(sources).filter(group=>group!=='mengto')
for(const group of reactPacks){
  const result=await build({entryPoints:[`scripts/motion-components/${group}.tsx`],outfile:join(out,group+'.js'),bundle:true,metafile:true,format:'iife',jsx:'automatic',minify:true,legalComments:'linked',banner:{js:banner},define:{'process.env.NODE_ENV':'"production"','import.meta.hot':'undefined',__VOICE_SURFACE__:'false'},alias:aliases})
  for(const input of Object.keys(result.metafile.inputs)){const match=input.match(/(?:^|\/)node_modules\/((?:@[^/]+\/)?[^/]+)\//);if(match)bundledPackages.add(match[1])}
}
function files(dir){return readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)])}
const licenses={
  velora:read(join(vendor,'velora/LICENSE')),
  fluid:read(join(vendor,'fluid/LICENSE'))+'\n\nInter Variable\n'+read(join(vendor,'fluid/Inter-LICENSE.txt')),
  libraries:[...new Set(samples.filter(s=>s.pack==='libraries').map(s=>s.path.split('/')[1]))].map(n=>n+'\n'+read(join(vendor,'libraries',n,'LICENSE'))).join('\n\n')+'\n\n'+read(join(vendor,'libraries/metal-fx/NOTICE')),
}
licenses.magicui=read(join(vendor,'magicui/LICENSE'))
licenses.movin=read(join(vendor,'movin/LICENSE'))
licenses.fancy=read(join(vendor,'fancy/LICENSE'))
licenses.primitives=read(join(vendor,'primitives/LICENSE'))
licenses.kokonut=read(join(vendor,'kokonut/LICENSE'))
licenses.affectui=read(join(vendor,'affectui/LICENSE'))
licenses.smoothui=read(join(vendor,'smoothui/LICENSE'))
licenses.animata=read(join(vendor,'animata/LICENSE'))
for(const group of ['velora','libraries','magicui','primitives','movin','fancy','kokonut','affectui','smoothui','animata'])licenses[group]+='\n\nInter Variable\n'+read(join(vendor,'fluid/Inter-LICENSE.txt'))
// Shader dependency contains the full Apache license required by the NOTICE.
const apache=read('node_modules/@paper-design/shaders/LICENSE')
licenses.libraries+='\n\nPaper Design Shaders\n'+apache
// Every engineering export embeds the same stylesheet, including these locked
// upstream CSS sources. Preserve their full notices alongside each primary source.
for(const group of Object.keys(licenses))for(const shared of ['velora','fluid','magicui','animata']){
  if(group!==shared)licenses[group]+='\n\nShared preview stylesheet — '+sources[shared].repo+'@'+sources[shared].ref+'\n'+read(join(vendor,shared,'LICENSE'))
}
const tailwind=JSON.parse(read('node_modules/tailwindcss/package.json'))
for(const group of Object.keys(licenses))licenses[group]+='\n\nShared compiled stylesheet — tailwindcss@'+tailwind.version+'\n'+read('node_modules/tailwindcss/LICENSE')
let thirdParty='Bundled npm dependency licenses (versions fixed by package-lock.json).\n'
for(const name of [...bundledPackages].sort()){
  const dir=resolve('node_modules',name),pkg=JSON.parse(read(join(dir,'package.json')))
  const texts=readdirSync(dir).filter(n=>/^(licen[sc]e|notice)(\.|$)/i.test(n)).map(n=>n+'\n'+read(join(dir,n)))
  const fixedLicense=join(vendor,'dependency-licenses',name.replaceAll('/','--')+'-'+pkg.version+'.txt')
  if(!texts.length&&existsSync(fixedLicense))texts.push(read(fixedLicense))
  if(!texts.length)throw new Error('Missing dependency license: '+name)
  thirdParty+='\n\n'+name+'@'+pkg.version+'\n'+texts.join('\n')
}
write(join(out,'licenses/third-party.txt'),thirdParty)
for(const [group,text] of Object.entries(licenses))write(join(out,'licenses',group+'.txt'),text)
// The same CSS embeds Inter in every group, so every export carries its OFL.
const npmDeps=Object.keys(JSON.parse(read('package.json')).devDependencies).filter(n=>['react','react-dom','motion','clsx','tailwind-merge','lucide-react','@paper-design/shaders','react-use-measure','class-variance-authority'].includes(n)||n.startsWith('@radix-ui/'))
const deps=Object.fromEntries(npmDeps.map(n=>[n,JSON.parse(read('node_modules/'+n+'/package.json')).version]))
const attributions={velora:'MIT © 2026 Aigars Silkalns',fluid:'MIT © 2026 Micka Touillaud',libraries:'MIT © 2026 Jakub Antalik / Jakub',magicui:'MIT © Magic UI',primitives:'MIT © 2024 ibelick',movin:'MIT-0 · Movin',fancy:'MIT © 2024 Daniel Petho',kokonut:'MIT © 2025 kokonutUI',affectui:'MIT © 2026 Florian Höller (adfects)',smoothui:'MIT © 2024 Eduardo Calvo',animata:'MIT © Animata'}
const viteVersion=JSON.parse(read('node_modules/vite/package.json')).version
const catalog=samples.map((s,i)=>{
  if(s.pack==='mengto')return buildHtmlDemo(s,{base,clockVersion,viteVersion})
  const ref=s.pack+'--'+s.slug,source={repo:sources[s.pack].repo,upstreamRef:sources[s.pack].ref,path:s.path,url:`https://github.com/${sources[s.pack].repo}/blob/${sources[s.pack].ref}/${s.path}`}
  const params=JSON.stringify(s.parameters),license=s.pack==='movin'?'MIT-0':s.slug==='metal-fx'?'MIT + Apache-2.0 / Paper Design NOTICE':'MIT'
  const local=`/motion-prompt/code/${ref}.txt`
  const demoModule=s.export.startsWith("Fifty")?`scripts/motion-components/fifty-${s.pack}.tsx`:`scripts/motion-components/${s.pack}.tsx`
  let usage=read(demoModule).match(new RegExp('export function '+s.export+'\\([\\s\\S]*?(?=\\nexport function|\\nexport const|\\nmount\\()'))[0].trim()
  usage=usage.replace('settings.tabs.idPrefix',JSON.stringify('sample-tabs')).replace(/settings\['([^']+)'\]|settings\.(\w+)/g,(_,a,b)=>JSON.stringify(samples.find(x=>x.slug===(a||b)).parameters))
  const libraryPackage=s.pack==='libraries'?JSON.parse(read(join(vendor,'libraries',s.path.split('/')[1],'package.json'))):null
  const additional=['magicui','primitives','movin','fancy','kokonut','affectui','smoothui','animata'].includes(s.pack)
  const common=s.pack==='affectui'?['react','react-dom','motion']:s.pack==='movin'?['react','react-dom','motion']:['react','react-dom','motion','clsx','tailwind-merge']
  const extras={velora:[],fluid:['lucide-react','@radix-ui/react-dropdown-menu','@radix-ui/react-scroll-area','@radix-ui/react-slider','@radix-ui/react-tabs'],libraries:['@paper-design/shaders'],magicui:['lucide-react','class-variance-authority','@radix-ui/react-accordion','@radix-ui/react-scroll-area','@radix-ui/react-slot'],primitives:['lucide-react','react-use-measure'],movin:[],fancy:[],kokonut:['lucide-react','class-variance-authority','@radix-ui/react-slot'],affectui:[],smoothui:['lucide-react','class-variance-authority','react-use-measure','@radix-ui/react-tabs'],animata:['lucide-react']}
  const projectDeps=Object.fromEntries([...common,...extras[s.pack]].map(name=>[name,deps[name]]))
  const install='npm install '+(additional?Object.entries(projectDeps).map(([n,v])=>n+'@'+v).join(' '):libraryPackage?`react@${deps.react} react-dom@${deps['react-dom']} ${libraryPackage.name}@${libraryPackage.version}`:s.pack==='velora'?`react@${deps.react} react-dom@${deps['react-dom']} motion@${deps.motion} clsx@${deps.clsx} tailwind-merge@${deps['tailwind-merge']}`:Object.entries(projectDeps).map(([n,v])=>n+'@'+v).join(' '))
  const entry={...s,source,renderer:'dom',runtime:'React / TypeScript',width:576,height:324,no:i+1,cycle:8,ref,codeUrl:local,previewUrl:base+'previews/'+ref+'.html',install,usage,license,licenseUrl:base+'licenses/'+s.pack+'.txt',attribution:attributions[s.pack],tags:[sourceNames[s.pack],s.slug,s.component,'react'],category:s.taxonomy[1],taxonomy:{path:s.taxonomy,techniques:[],triggers:s.triggers}}
  entry.summary=s.meaning
  entry.ask=Object.fromEntries(['zh-CN','zh-TW','en'].map(lang=>[lang,(lang==='en'?'Add this interaction to my project: ':lang==='zh-TW'?'請在我的專案加入這個互動：':'请在我的项目加入这个交互：')+s.name[lang]]))
  entry.spec=Object.fromEntries(['zh-CN','zh-TW','en'].map(lang=>[lang,[s.meaning[lang],(lang==='en'?'Demo parameters: ':lang==='zh-TW'?'示範參數：':'演示参数：')+params,(lang==='en'?'Respect reduced motion; pause offscreen and preserve keyboard interaction.':lang==='zh-TW'?'遵循減少動態偏好；離開畫面時暫停，保留鍵盤互動。':'遵循减少动态偏好；离开画面时暂停，保留键盘交互。')]]))
  write(join(out,'previews',ref+'.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${s.name.en}</title><script src="/motion-prompt/lucian/clock.js?v=${clockVersion}"></script><link rel="stylesheet" href="${base}preview.css"></head><body data-sample="${s.slug}"><div id="root"><p>Loading ${s.name.en}…</p></div><script src="${base+s.pack}.js"></script><script src="${base}frame.js?v=${frameVersion}"></script></body></html>\n`)
  const sourceFiles=files(join(vendor,s.pack)).filter(p=>/\.[tj]sx?$/.test(p)||(s.pack==='animata'&&p.endsWith('.css')))
  const projectFiles=[...(['smoothui','animata'].includes(s.pack)?['scripts/motion-components/fifty-catalog.mjs','scripts/motion-components/fifty-shared.tsx',`scripts/motion-components/fifty-${s.pack}.tsx`]:[]),`scripts/motion-components/${s.pack}.tsx`,'scripts/motion-components/mount.tsx',...(['kokonut','affectui','smoothui','animata'].includes(s.pack)?['scripts/motion-components/'+s.pack+'-catalog.mjs']:['movin','fancy'].includes(s.pack)?['scripts/motion-components/daily-catalog.mjs']:['scripts/motion-components/settings.mjs',...(additional?['scripts/motion-components/extra-catalog.mjs']:[])]),...sourceFiles,...(['movin','fancy','kokonut','affectui','smoothui','animata'].includes(s.pack)?[join(vendor,s.pack,'imported-files.json')]:[])]
  const packageJson={private:true,type:'module',scripts:{dev:'vite --host 127.0.0.1'},dependencies:projectDeps,devDependencies:{vite:viteVersion}}
  const index=`<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="./preview.css"></head><body data-sample="${s.slug}"><div id="root"></div><script type="module" src="/scripts/motion-components/${s.pack}.tsx"></script></body></html>`
  const vite=`import {defineConfig} from 'vite'; import {resolve} from 'node:path'; export default defineConfig({define:{__VOICE_SURFACE__:false},esbuild:{jsx:'automatic'},resolve:{alias:{'@velora':resolve('scripts/vendor/motion-components/velora'),'@fluid':resolve('scripts/vendor/motion-components/fluid'),'@magicui':resolve('scripts/vendor/motion-components/magicui/apps/www'),'@primitives':resolve('scripts/vendor/motion-components/primitives'),'@movin':resolve('scripts/vendor/motion-components/movin'),'@fancy':resolve('scripts/vendor/motion-components/fancy/src'),'@kokonut':resolve('scripts/vendor/motion-components/kokonut'),'@affectui':resolve('scripts/vendor/motion-components/affectui'),'@smoothui':resolve('scripts/vendor/motion-components/smoothui'),'@animata':resolve('scripts/vendor/motion-components/animata')}}});`
  const sections=[`Motion Prompt — ${s.name.en}\nSource: ${source.repo}\nCommit: ${source.upstreamRef}\nSource file: ${source.url}\n${entry.attribution}\nLicense: ${license}\n\nRebuild this same demo: create the named files below, npm install, npm run dev.\n${['movin','fancy','kokonut','affectui','smoothui','animata'].includes(s.pack)?'Upstream sources and explicit local adaptations are recorded in imported-files.json; @/ aliases are mapped locally.':'The public upstream algorithms are unchanged; @/ module aliases are mapped locally.'} Demo content and isolated styles are site adaptations.\n${install}\nParameters: ${params}\nFluid uses vendored registry code, not an npm package. Libraries public npm packages are alternatives to the included vendored source.\n\n`,'===== package.json =====\n'+JSON.stringify(packageJson,null,2),'===== index.html =====\n'+index,'===== vite.config.js =====\n'+vite,...projectFiles.map(p=>'===== '+relative(resolve('.'),resolve(p))+' =====\n'+read(p)), '===== preview.css =====\n'+style,'===== LICENSES.txt =====\n'+licenses[s.pack]+'\n\n'+thirdParty]
  write('public'+local,sections.join('\n\n')+'\n')
  return entry
})
const webStudies=buildWebStudies({base,clockVersion,viteVersion})
catalog.push(...webStudies.entries)
write(join(out,'catalog.json'),JSON.stringify(catalog,null,2)+'\n')
write(join(out,'sources.json'),JSON.stringify(sources,null,2)+'\n')
const packs=Object.keys(sources).map(pack=>({pack,renderer:'dom',count:catalog.filter(s=>s.pack===pack).length,title:{'zh-CN':sourceNames[pack],'zh-TW':sourceNames[pack],en:sourceNames[pack]},categories:[]}))
packs.push(webStudies.pack)
write('public/motion-prompt/assets/components-catalog.js',`/* Generated by scripts/build-motion-components.mjs. */\n(function(){var c=window.MP_CATALOG;var entries=${JSON.stringify(catalog)};c.elements.push.apply(c.elements,entries);c.packs.push.apply(c.packs,${JSON.stringify(packs)});c.count=c.elements.length;})();\n`)
console.log(`Built ${catalog.length} source previews, ${reactPacks.length} local bundles and licensed reference files`)
