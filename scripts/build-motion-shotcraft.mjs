import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {build} from 'esbuild'
import {createAssets} from './motion-shotcraft/assets.mjs'
import {bootstrap} from './motion-shotcraft/bootstrap.mjs'
const dir='scripts/motion-shotcraft',vendor='scripts/vendor/motion-shotcraft',out='public/motion-prompt/components/shotcraft'
const read=p=>fs.readFileSync(p,'utf8'),json=p=>JSON.parse(read(p))
const write=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)}
const hash=s=>createHash('sha256').update(s).digest('hex')
const manifest=json(dir+'/manifest.json'),lock=json(vendor+'/imported-files.json')
for(const file of lock.files)if(hash(fs.readFileSync(vendor+'/'+file.path))!==file.adaptedSha256)throw Error('Stale imported source: '+file.path)
const assets=createAssets(json(vendor+'/demos/_textures/live-layout.json'))
for(const [name,svg] of Object.entries(assets))write(out+'/textures/live/'+name,svg)
const css=read(dir+'/preview.css');write(out+'/preview.css',css)
const groups=[...new Set(manifest.entries.map(e=>e.group))]
const packages=new Set(),bundleNames={}
const entrySource=entries=>`import {mount,flashScene} from './host';\n`+entries.map((e,i)=>`import {${e.component} as C${i}} from '../../vendor/motion-shotcraft/${e.path}';`).join('\n')+`\nmount({${entries.map((e,i)=>JSON.stringify(e.slug)+':{component:'+(e.slug==='flash-cut'?`flashScene(C${i})`:`C${i}`)+`,slug:${JSON.stringify(e.slug)},durationInFrames:${e.durationInFrames}}`).join(',')}});\n`
for(const group of groups){
  const source=entrySource(manifest.entries.filter(e=>e.group===group)).replaceAll('../../vendor/','../vendor/')
  const result=await build({stdin:{contents:source,resolveDir:path.resolve(dir),sourcefile:group+'.tsx',loader:'tsx'},bundle:true,write:false,metafile:true,format:'iife',jsx:'automatic',minify:true,legalComments:'inline',define:{'process.env.NODE_ENV':'"production"'}})
  const body=result.outputFiles[0].text,name=group+'.'+hash(body).slice(0,12)+'.js';write(out+'/'+name,body);bundleNames[group]=name
  for(const input of Object.keys(result.metafile.inputs)){const match=input.match(/(?:^|\/)node_modules\/((?:@[^/]+\/)?[^/]+)\//);if(match)packages.add(match[1])}
}
// Prune only obsolete content-addressed bundles owned by this generator.
for(const name of fs.readdirSync(out))if(/^[a-z-]+\.[a-f0-9]{12}\.js$/.test(name)&&!Object.values(bundleNames).includes(name))fs.unlinkSync(out+'/'+name)
const remotionLicense=read(dir+'/REMOTION-LICENSE.md')
let licenses=read(vendor+'/LICENSE')+'\n\nLOCAL MODIFICATIONS\nDemo wording and marks replaced with motion-prompt / neutral geometry. Original SVG interface illustrations replace upstream screenshots; frame timing and layout geometry retained. FlashCut has a local two-scene wrapper. Original component identifiers are retained for traceability.\n\n'
const dependencies={}
for(const pkg of [...packages].sort()){
  const root='node_modules/'+pkg,version=json(root+'/package.json').version
  dependencies[pkg]=version
  const texts=fs.readdirSync(root).filter(x=>/^(LICENSE|NOTICE)(\.|$)/i.test(x)).map(x=>read(root+'/'+x))
  if(pkg==='@remotion/motion-blur')texts.push(read(dir+'/MOTION-BLUR-LICENSE.txt'))
  else if(pkg==='remotion'||pkg==='@remotion/player')texts.push(remotionLicense)
  if(!texts.length)throw Error('Missing license '+pkg)
  licenses+=`\n${pkg}@${version}\n`+texts.join('\n')+'\n'
}
write('public/motion-prompt/components/licenses/shotcraft.txt',licenses)
write(out+'/source-lock.json',JSON.stringify({...lock,dependencies,remotionLicense:{source:'https://github.com/remotion-dev/remotion/blob/v4.0.484/LICENSE.md',sha256:hash(remotionLicense)},assets:Object.fromEntries(Object.entries(assets).map(([n,s])=>[n,hash(s)]))},null,2)+'\n')
function closure(p, seen=new Set()){
  if(seen.has(p))return seen;seen.add(p)
  if(/\.tsx?$/.test(p))for(const m of read(vendor+'/'+p).matchAll(/from\s+['"](\.[^'"]+)['"]/g)){
    const base=path.posix.normalize(path.posix.join(path.posix.dirname(p),m[1]))
    const resolved=[base,base+'.tsx',base+'.ts',base+'.json',base+'/index.tsx'].find(x=>fs.existsSync(vendor+'/'+x))
    if(!resolved)throw Error('Unresolved '+base);closure(resolved,seen)
  }
  return seen
}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const initialScript=`window.remotion_staticBase='/motion-prompt/components/shotcraft';(${bootstrap.toString()})();`
const catalog=manifest.entries.map((e,i)=>{
  const params={fps:30,durationInFrames:e.durationInFrames,compositionWidth:1920,compositionHeight:1080,initialFrame:Math.round(e.durationInFrames*.62),loop:true}
  const source={repo:manifest.repo,upstreamRef:manifest.commit,path:e.path,url:e.sourceUrl}
  const codeUrl='/motion-prompt/code/'+e.ref+'.txt',previewUrl='/motion-prompt/components/previews/'+e.ref+'.html'
  const spec={},ask={}
  for(const lang of ['zh-CN','zh-TW','en']){
    const en=lang==='en',tw=lang==='zh-TW'
    spec[lang]=[e.meaning[lang],(en?'Timeline parameters: ':tw?'時間軸參數：':'时间轴参数：')+JSON.stringify(params),en?'React + Remotion 4.0.484. Timed demonstration; use the timeline to seek. Respect reduced motion and pause offscreen. Demo branding and screenshot assets have been adapted.':tw?'React + Remotion 4.0.484。此為時序示範，可用時間軸定位；遵循減少動態偏好，離開畫面時暫停。演示品牌與介面素材已適配。':'React + Remotion 4.0.484。此为时序演示，可用时间轴定位；遵循减少动态偏好，离屏暂停。演示品牌与界面素材已适配。']
    ask[lang]=(en?'Implement this frame-based composition: ':tw?'請實作此逐幀場景：':'请实现此逐帧场景：')+e.name[lang]+'. '+e.meaning[lang]+' '+spec[lang].slice(1).join(' ')+` Source: ${source.url}. Reference project: ${codeUrl}. Apache-2.0 source; Remotion License applies separately.`
  }
  const files=[...closure(e.path)].sort()
  const deps=Object.fromEntries(['react','react-dom','remotion','@remotion/player',...(files.some(p=>read(vendor+'/'+p).includes('@remotion/motion-blur'))?['@remotion/motion-blur']:[])].map(n=>[n,json('node_modules/'+n+'/package.json').version]))
  const project={
    'package.json':JSON.stringify({name:'motion-prompt-study',private:true,type:'module',scripts:{dev:'vite --host 127.0.0.1',build:'vite build'},dependencies:deps,devDependencies:{vite:json('node_modules/vite/package.json').version}},null,2),
    'package-lock.json':read(dir+'/export-lock-'+(deps['@remotion/motion-blur']?'motion-blur':'standard')+'.json'),
    'index.html':`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/scripts/motion-shotcraft/preview.css"></head><body data-sample="${e.slug}"><div id="root"></div><script type="module" src="/scripts/motion-shotcraft/entry.tsx"></script></body></html>`,
    'vite.config.js':`import {defineConfig} from 'vite';export default defineConfig({esbuild:{jsx:'automatic'},build:{outDir:'dist'}});`,
    'scripts/motion-shotcraft/entry.tsx':entrySource([e]).replaceAll('../../vendor/','../vendor/'),
    'scripts/motion-shotcraft/host.tsx':read(dir+'/host.tsx').replace("const interactive=query.get('interactive')==='1'","const interactive=true"),
    'scripts/motion-shotcraft/playback.mjs':read(dir+'/playback.mjs'),
    'scripts/motion-shotcraft/preview.css':css,
    ...Object.fromEntries(files.map(p=>[vendor+'/'+p,read(vendor+'/'+p)])),
    ...(files.some(p=>/staticFile/.test(read(vendor+'/'+p)))?Object.fromEntries(Object.entries(assets).map(([name,svg])=>['public/textures/live/'+name,svg])):{}),
    'LICENSES.txt':licenses,
    'SOURCE.json':JSON.stringify({source,parameters:params,files:lock.files.filter(f=>files.includes(f.path)),adaptations:lock.adaptation},null,2),
  }
  write('public'+codeUrl,`Motion Prompt — ${e.name.en}\nSource: ${e.sourceUrl}\nApache-2.0 © 2026 Wei Yihao. Remotion License applies separately (included below).\nCreate the named files, run npm ci, then npm run dev or npm run build.\nThis is a timed Remotion composition, not an interactive product widget. Replace demo data through the included named source files; keep frame timing and scene dimensions consistent.\n\n`+Object.entries(project).map(([name,body])=>`===== ${name} =====\n${body}`).join('\n\n')+'\n')
  write('public'+previewUrl,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${escape(e.name.en)}</title><script>${initialScript}</script><link rel="stylesheet" href="/motion-prompt/components/shotcraft/preview.css?v=${hash(css).slice(0,12)}"></head><body data-sample="${e.slug}"><div id="root"></div><script src="/motion-prompt/components/shotcraft/${bundleNames[e.group]}"></script></body></html>\n`)
  return {...e,pack:'shotcraft',no:i+1,source,renderer:'dom',runtime:'React / Remotion',width:576,height:324,cycle:e.durationInFrames/30,taxonomy:{path:e.taxonomy,techniques:[],triggers:[]},category:e.taxonomy[1],parameters:params,summary:e.meaning,spec,ask,codeUrl,previewUrl,install:'npm install '+Object.entries(deps).map(([n,v])=>n+'@'+v).join(' '),usage:'Use the included Player host with the exported '+e.component+' composition; keep 1920×1080 at 30 fps. Pause offscreen and under reduced motion.',license:'Apache-2.0; Remotion License',licenseUrl:'/motion-prompt/components/licenses/shotcraft.txt',attribution:'Apache-2.0 © 2026 Wei Yihao; local presentation adaptations',tags:['timeline',e.slug,'remotion']}
})
write(out+'/catalog.json',JSON.stringify(catalog,null,2)+'\n')
write('public/motion-prompt/assets/shotcraft-catalog.js',`/* Generated by scripts/build-motion-shotcraft.mjs. */\n(function(){var c=window.MP_CATALOG;c.elements.push.apply(c.elements,${JSON.stringify(catalog)});c.packs.push({pack:'shotcraft',renderer:'dom',count:${catalog.length},title:{'zh-CN':'时序动效','zh-TW':'時序動效',en:'Timeline studies'},categories:[]});c.count=c.elements.length;})();\n`)
console.log(`Built ${catalog.length} frame-based previews, ${groups.length} lazy bundles and reference projects`)
execFileSync('python3',['scripts/build-motion-detail-fonts.py'],{stdio:'inherit'})
