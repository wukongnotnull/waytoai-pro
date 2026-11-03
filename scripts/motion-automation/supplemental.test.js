import {it,expect} from 'vitest'
import {createServer} from 'node:http'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {contentVersion} from '../../src/site/content-version.js'
import {parseOptions,selectEntries,collectHttpPaths,checkHttpBytes,normalizeTouchGesture,dispatchNativeTouch} from './supplemental.mjs'
const execute=promisify(execFile),script=resolve('scripts/motion-automation/supplemental.mjs')

const catalog=['smoothui','animata','kokonut'].map(pack=>({pack,slug:'sample',ref:pack+'--sample',previewUrl:'/motion-prompt/components/previews/'+pack+'--sample.html',codeUrl:'/motion-prompt/code/'+pack+'--sample.txt',licenseUrl:'/motion-prompt/components/licenses/'+pack+'.txt'}))
it('uses explicit submodes and preserves the requested server without inventing a run',()=>{
 expect(parseOptions(['--base','http://127.0.0.1:4338','--output','proof','--mode','http,footer','--refs','animata--sample'])).toMatchObject({base:'http://127.0.0.1:4338',output:'proof',modes:['http','footer'],refs:'animata--sample'})
})
it.each([['--base','file:///tmp/site'],['--unknown','x'],['--mode','http,http'],['--mode','none'],['--refs',''],['--mode','touch']])('rejects invalid supplemental arguments %s %s',(...args)=>{
 expect(()=>parseOptions(args)).toThrow()
})
it('selects new sources by default and refuses missing, ambiguous or duplicate references',()=>{
 expect(selectEntries(catalog).map(e=>e.pack)).toEqual(['smoothui','animata'])
 expect(selectEntries(catalog,'kokonut--sample').map(e=>e.pack)).toEqual(['kokonut'])
 for(const refs of ['missing--sample','animata--sample,animata--sample',',animata--sample'])expect(()=>selectEntries(catalog,refs)).toThrow()
 expect(()=>selectEntries(catalog.slice(2))).toThrow(/empty|no.*entry/i)
})

function tree(){
 const root=mkdtempSync(join(tmpdir(),'motion-supplemental-'))
 const put=(path,data)=>{mkdirSync(join(root,path,'..'),{recursive:true});writeFileSync(join(root,path),data)}
 const entry=catalog[0]
 put('motion-prompt/components/previews/smoothui--sample.html','<link href="../preview.css"><script src="/motion-prompt/lucian/clock.js"></script><script src="../smoothui.js"></script>')
 put('motion-prompt/components/preview.css','@font-face{font-family:Inter;src:url("./InterVariable.woff2")}')
 put('motion-prompt/components/InterVariable.woff2',Buffer.from([0,1,2,3]))
 put('motion-prompt/components/smoothui.js','console.log("actual source")')
 put('motion-prompt/components/smoothui.js.LEGAL.txt','MIT notice')
 put('motion-prompt/lucian/clock.js','// actual clock')
 put('motion-prompt/code/smoothui--sample.txt','\uFEFF命名参考工程\n')
 put('motion-prompt/components/licenses/smoothui.txt','\uFEFFMIT License\n')
 return {root,entry,put,close:()=>rmSync(root,{recursive:true,force:true})}
}
it('collects the actual preview dependency closure, font, exported code and local complete licenses',()=>{
 const t=tree()
 try{expect(collectHttpPaths([t.entry],t.root)).toEqual([
  '/motion-prompt/code/smoothui--sample.txt','/motion-prompt/components/InterVariable.woff2','/motion-prompt/components/licenses/smoothui.txt','/motion-prompt/components/preview.css','/motion-prompt/components/previews/smoothui--sample.html','/motion-prompt/components/smoothui.js','/motion-prompt/components/smoothui.js.LEGAL.txt','/motion-prompt/lucian/clock.js'
 ])}finally{t.close()}
})
it('rejects external preview dependencies and source paths outside the motion artifact',()=>{
 const t=tree()
 try{
  t.put('motion-prompt/components/preview.css','body{background:url(https://third-party.invalid/art.png)}')
  expect(()=>collectHttpPaths([t.entry],t.root)).toThrow(/external|foreign/i)
  expect(()=>collectHttpPaths([{...t.entry,codeUrl:'/../private.txt'}],t.root)).toThrow(/path|motion/i)
 }finally{t.close()}
})
it('compares real HTTP bytes and records text encoding without requiring preview-only charset headers',async()=>{
 const expected=Buffer.from('\uFEFF完整代码\n'),server=createServer((req,res)=>{res.setHeader('Content-Type','text/plain');res.end(expected)})
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 try{
  const result=await checkHttpBytes('http://127.0.0.1:'+server.address().port,'/motion-prompt/code/control.txt',expected)
  expect(result).toMatchObject({status:'passed',httpStatus:200,bytes:expected.length,text:{utf8:true,bom:true,charset:null}})
  expect(result.sha256).toMatch(/^[a-f0-9]{64}$/)
 }finally{await new Promise(r=>server.close(r))}
})
it.each(['mismatch','redirect','status','encoding'])('reports %s as a real HTTP failure rather than a passing asset',async kind=>{
 const expected=kind==='encoding'?Buffer.from([0xff,0xfe]):Buffer.from('expected')
 const server=createServer((req,res)=>{if(kind==='redirect'){res.writeHead(302,{Location:'/other'});res.end()}else if(kind==='status'){res.writeHead(404);res.end('expected')}else{res.end(kind==='mismatch'?'wrong':expected)}})
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 try{await expect(checkHttpBytes('http://127.0.0.1:'+server.address().port,'/motion-prompt/code/control.txt',expected)).rejects.toThrow()}
 finally{await new Promise(r=>server.close(r))}
})
it('retains an old success as prior evidence and writes a failed report when current selection fails',async()=>{
 const t=tree(),output=join(t.root,'evidence')
 try{
  t.put('public/motion-prompt/components/catalog.json',JSON.stringify([t.entry]))
  t.put('evidence/results.json',JSON.stringify({status:'passed',checkedAt:'previous-run'}))
  await expect(execute(process.execPath,[script,'--mode','http','--output',output,'--refs','missing--control'],{cwd:t.root})).rejects.toMatchObject({code:1})
  const report=JSON.parse(readFileSync(join(output,'results.json'),'utf8'))
  expect(report.status).toBe('failed');expect(report.failure).toMatch(/unknown.*reference/i)
  expect(report.checkedAt).not.toBe('previous-run')
  expect(JSON.parse(readFileSync(join(report.previousEvidenceDirectory,'results.json'),'utf8')).checkedAt).toBe('previous-run')
 }finally{t.close()}
})
it('runs the real HTTP-only CLI without a browser and reports every artifact after one mismatch',async()=>{
 const t=tree(),output=join(t.root,'evidence')
 t.put('public/motion-prompt/components/catalog.json',JSON.stringify([t.entry]))
 const server=createServer((req,res)=>{try{res.end(req.url.endsWith('smoothui.js')?'changed bundle':readFileSync(join(t.root,req.url)))}catch{res.writeHead(404);res.end()}})
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 try{
  await expect(execute(process.execPath,[script,'--mode','http','--dist',t.root,'--output',output,'--base','http://127.0.0.1:'+server.address().port],{cwd:t.root,env:{...process.env,PLAYWRIGHT_BROWSERS_PATH:join(t.root,'missing-browser')}})).rejects.toMatchObject({code:1})
  const report=JSON.parse(readFileSync(join(output,'results.json'),'utf8'))
  expect(report.status).toBe('failed');expect(report.records.http).toMatchObject({expectedCount:8,actualCount:8,failedCount:1,passedCount:7})
  expect(report.records.http.results.find(r=>r.status==='failed')).toMatchObject({path:'/motion-prompt/components/smoothui.js'})
 }finally{await new Promise(r=>server.close(r));t.close()}
})
it('keeps a tap immediate and accepts an explicit bounded native hold',()=>{
 expect(normalizeTouchGesture({action:'tap'})).toEqual({action:'tap',durationMs:0})
 expect(normalizeTouchGesture({action:'hold',durationMs:450})).toEqual({action:'hold',durationMs:450})
 for(const durationMs of [undefined,0,-1,Infinity,5001])expect(()=>normalizeTouchGesture({action:'hold',durationMs})).toThrow()
})
it('holds the real native touch point before touchEnd, without changing the child animation clock',async()=>{
 const events=[],cdp={send:async(method,params)=>events.push({method,...params})},point={x:120,y:80,id:1}
 await dispatchNativeTouch(cdp,point,point,{action:'hold',durationMs:450},async ms=>events.push({waitMs:ms}))
 expect(events.map(e=>e.type??e.waitMs)).toEqual(['touchStart',450,'touchEnd'])
 expect(events[0]).toMatchObject({method:'Input.dispatchTouchEvent',touchPoints:[point]})
 expect(events[2].touchPoints).toEqual([])
})
function versionedTree(){
 const t=tree(),clock=readFileSync(join(t.root,'motion-prompt/lucian/clock.js')),frame=Buffer.from('// actual frame v2')
 t.put('motion-prompt/components/frame.js',frame)
 const clockUrl='/motion-prompt/lucian/clock.js?v='+contentVersion(clock),frameUrl='/motion-prompt/components/frame.js?v='+contentVersion(frame)
 t.put('motion-prompt/components/previews/smoothui--sample.html','<link href="../preview.css"><script src="'+clockUrl+'"></script><script src="../smoothui.js"></script><script src="'+frameUrl+'"></script>')
 return {...t,clockUrl,frameUrl}
}
it('binds exact current content versions while preserving the browser request URLs',()=>{
 const t=versionedTree()
 try{
  const paths=collectHttpPaths([t.entry],t.root)
  expect(paths).toContain(t.clockUrl);expect(paths).toContain(t.frameUrl)
  expect(paths).not.toContain('/motion-prompt/lucian/clock.js')
  expect(paths).not.toContain('/motion-prompt/components/frame.js')
 }finally{t.close()}
})
it.each(['?v=123','?v=000000000000','?unknown=value','?v=abc123abc123&extra=1','?v=abc123abc123&v=abc123abc123','#hash'])('rejects unknown, stale or malformed artifact query/hash %s',suffix=>{
 const t=tree()
 try{t.put('motion-prompt/components/previews/smoothui--sample.html','<script src="/motion-prompt/lucian/clock.js'+suffix+'"></script>');expect(()=>collectHttpPaths([t.entry],t.root)).toThrow()}
 finally{t.close()}
})
it('runs HTTP byte acceptance against the exact versioned URLs, never their unversioned substitutes',async()=>{
 const t=versionedTree(),requests=[],output=join(t.root,'evidence')
 t.put('public/motion-prompt/components/catalog.json',JSON.stringify([t.entry]))
 const server=createServer((req,res)=>{
  requests.push(req.url)
  try{
   const url=new URL(req.url,'http://localhost')
   if(['/motion-prompt/lucian/clock.js','/motion-prompt/components/frame.js'].includes(url.pathname)&&![t.clockUrl,t.frameUrl].includes(req.url)){res.writeHead(400);res.end('wrong version request');return}
   res.end(readFileSync(join(t.root,url.pathname)))
  }catch{res.writeHead(404);res.end()}
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 try{
  await execute(process.execPath,[script,'--mode','http','--dist',t.root,'--output',output,'--base','http://127.0.0.1:'+server.address().port],{cwd:t.root})
  const report=JSON.parse(readFileSync(join(output,'results.json'),'utf8'))
  expect(report.status).toBe('passed');expect(report.records.http).toMatchObject({expectedCount:9,actualCount:9,failedCount:0})
  expect(requests).toContain(t.clockUrl);expect(requests).toContain(t.frameUrl)
  expect(requests).not.toContain('/motion-prompt/lucian/clock.js')
 }finally{await new Promise(r=>server.close(r));t.close()}
})
