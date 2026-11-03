import {it,expect} from 'vitest'
import {createServer} from 'node:http'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
const execute=promisify(execFile)
const script=resolve('scripts/motion-automation/daily.mjs')
const entries=['strength','calc'].map((slug,i)=>({ref:'movin--'+slug,slug,pack:'movin',id:'T'+i}))
async function fixture({cold=false,broken=false,workers='1',modes='normal,initial,toggle'}={}){
 const root=mkdtempSync(join(tmpdir(),'motion-daily-navigation-')),requests=[]
 mkdirSync(join(root,'public/motion-prompt/components'),{recursive:true});writeFileSync(join(root,'public/motion-prompt/components/catalog.json'),JSON.stringify(entries))
 const server=createServer((req,res)=>{
  requests.push(req.url)
  if(req.url==='/gallery.js'){
   res.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'public,max-age=3600'})
   res.end(`function open(){const slug=location.hash.slice(1).replace('movin--','');document.querySelector('iframe')?.remove();const frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.src='/preview?slug='+slug+'&broken='+location.pathname.includes('broken');document.querySelector('#detail').append(frame)}addEventListener('message',event=>{if(event.data?.type==='mounted')fetch('/mounted?'+new URLSearchParams(event.data))});addEventListener('hashchange',open);open()`)
  }else if(req.url.startsWith('/mounted?')){
   res.writeHead(204);res.end()
  }else if(req.url.startsWith('/preview?')){
   const query=new URL(req.url,'http://localhost').searchParams,slug=query.get('slug'),failure=query.get('broken')==='true'&&slug==='strength'
   res.writeHead(200,{'Content-Type':'text/html'})
   res.end(`<!doctype html><html data-preview-status="ready"><style>body{margin:0}.daily-stage{width:280px;height:180px;padding:10px;box-sizing:border-box}input{width:200px;height:30px}</style><body data-sample="${slug}"><div id="root"><main class="daily-stage"><input><p class="field-strength__label">${failure?'Weak':'Strong'}</p><p class="field-calc__was"></p></main></div><script>const root=document.documentElement,input=document.querySelector('input');function media(){root.dataset.static=String(matchMedia('(prefers-reduced-motion:reduce)').matches)}media();parent.postMessage({type:'mounted',slug:'${slug}',id:Date.now()+'-'+Math.random(),initial:input.value,reduced:root.dataset.static},'*');matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',media);input.onkeydown=e=>{if(e.key==='Enter'){document.querySelector('.field-calc__was').textContent=input.value;input.value='62'}};</script></body></html>`)
  }else{
   res.writeHead(200,{'Content-Type':'text/html'})
   res.end('<!doctype html><style>iframe{width:350px;height:400px}</style><section id="detail" open></section><script src="/gallery.js"></script>')
  }
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+(broken?'/broken':'')
 let result,execution
 try{
  try{execution=await execute(process.execPath,[script,...(cold?['--cold']:[])],{cwd:root,env:{...process.env,MOTION_LIVE_BASE:base,MOTION_DAILY_OUTPUT:join(root,'evidence'),MOTION_DAILY_LOCALES:'cn',MOTION_DAILY_WIDTHS:'390',MOTION_DAILY_MODES:modes,MOTION_DAILY_WORKERS:workers},timeout:60000})}catch(error){execution=error}
  const path=join(root,'evidence/results.json');try{result=JSON.parse(readFileSync(path,'utf8'))}catch{}
  return {result,execution,assetRequests:requests.filter(x=>x==='/gallery.js').length,mounts:requests.filter(x=>x.startsWith('/mounted?')).map(x=>Object.fromEntries(new URL(x,'http://localhost').searchParams))}
 }finally{await new Promise(r=>server.close(r));rmSync(root,{recursive:true,force:true})}
}
it('keeps every mode/entry while reusing navigation cache only within isolated groups',async()=>{
 const {result,execution,assetRequests,mounts}=await fixture()
 expect(execution.code??0).toBe(0)
 expect(result.status).toBe('passed')
 expect(result.results).toHaveLength(6)
 expect(result.results.every(x=>x.status==='passed')).toBe(true)
 expect(new Set(result.results.map(x=>[x.ref,x.locale,x.width,x.mode].join(':'))).size).toBe(6)
 expect(assetRequests).toBe(3)
 expect(mounts).toHaveLength(6)
 expect(new Set(mounts.map(x=>x.id)).size).toBe(6)
 expect(mounts.map(x=>x.initial)).toEqual(Array(6).fill(''))
 expect(mounts.map(x=>x.reduced)).toEqual(['false','false','true','true','false','false'])
 expect(result.contextCount).toBe(3)
 expect(result.expectedCount).toBe(6)
 expect(result.actualCount).toBe(6)
 expect(result.results.every(x=>x.durationMs>=0)).toBe(true)
 expect(result.durationMs).toBeGreaterThan(0)
},65000)
it('preserves cold-context checks and reports product failure without poisoning the next entry',async()=>{
 const cold=await fixture({cold:true,modes:'normal'})
 expect(cold.execution.code??0).toBe(0)
 expect(cold.assetRequests).toBe(2)
 expect(cold.result.contextCount).toBe(2)
 expect(cold.result.navigation).toBe('cold-context')
 const failed=await fixture({broken:true,modes:'normal'})
 expect(failed.execution.code).toBe(1)
 expect(failed.result.status).toBe('failed')
 expect(failed.result.results.map(x=>x.status)).toEqual(['failed','passed'])
 expect(failed.assetRequests).toBe(2)
 expect(failed.result.contextCount).toBe(2)
},65000)
it('rejects concurrency outside 1–3 instead of silently expanding browser load',async()=>{
 const {execution,result}=await fixture({workers:'6',modes:'normal'})
 expect(execution.code).toBe(1)
 expect(String(execution.stderr)).toMatch(/workers.*1.*3/i)
 expect(result).toBeUndefined()
},65000)
