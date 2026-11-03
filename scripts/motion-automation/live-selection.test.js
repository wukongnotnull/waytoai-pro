import {it,expect} from 'vitest'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'

it('rejects an unknown live reference before navigating or writing a successful report',()=>{
 const output=mkdtempSync(join(tmpdir(),'motion-live-selection-'))
 try{
  const result=spawnSync(process.execPath,['scripts/motion-automation/live.mjs'],{encoding:'utf8',env:{...process.env,MOTION_LIVE_REFS:'unknown--missing',MOTION_LIVE_BASE:'http://127.0.0.1:1',MOTION_LIVE_OUTPUT:output}})
  expect(result.status).not.toBe(0)
  expect(result.stderr).toMatch(/unknown.*ref|unknown.*selection/i)
  expect(result.stderr).not.toMatch(/page.goto|browserType.launch/)
 }finally{rmSync(output,{recursive:true,force:true})}
})

it.each(['new-source--button','velora--new-control'])('requires a real component interaction check for %s',ref=>{
 const root=mkdtempSync(join(tmpdir(),'motion-live-coverage-'))
 try{
  const [pack,slug]=ref.split('--')
  mkdirSync(join(root,'public/motion-prompt/components'),{recursive:true})
  mkdirSync(join(root,'scripts/motion-automation'),{recursive:true})
  writeFileSync(join(root,'public/motion-prompt/components/catalog.json'),JSON.stringify([{ref,pack,slug}]))
  writeFileSync(join(root,'scripts/motion-automation/baseline-checks.json'),JSON.stringify({report:{checks:[]}}))
  const r=spawnSync(process.execPath,[resolve('scripts/motion-automation/live.mjs')],{cwd:root,encoding:'utf8',env:{...process.env,MOTION_LIVE_BASE:'http://127.0.0.1:1',MOTION_LIVE_OUTPUT:join(root,'out')}})
  expect(r.status).not.toBe(0)
  expect(r.stderr).toMatch(/missing.*interaction|interaction.*missing/i)
  expect(r.stderr).not.toMatch(/page.goto|browserType.launch/)
 }finally{rmSync(root,{recursive:true,force:true})}
})

it('replaces an old passed report with failure when the browser cannot start',()=>{
 const root=mkdtempSync(join(tmpdir(),'motion-live-launch-'))
 try{
  writeFileSync(join(root,'results.json'),JSON.stringify({status:'passed',checkedAt:'old-run'}))
  const r=spawnSync(process.execPath,['scripts/motion-automation/live.mjs'],{encoding:'utf8',env:{...process.env,MOTION_LIVE_REFS:'movin--domain',MOTION_LIVE_OUTPUT:root,PLAYWRIGHT_BROWSERS_PATH:join(root,'absent-browsers')}})
  expect(r.status).not.toBe(0)
  const report=JSON.parse(readFileSync(join(root,'results.json'),'utf8'))
  expect(report.status).toBe('failed')
  expect(report.checkedAt).not.toBe('old-run')
  expect(report.expectedCases).toBe(6)
  expect(report.results).toEqual([])
  expect(report.failure).toMatch(/launch|executable/i)
 }finally{rmSync(root,{recursive:true,force:true})}
})

it.each(['kokonut','affectui'])('recognizes the %s dedicated check route before starting a browser',pack=>{
 const root=mkdtempSync(join(tmpdir(),'motion-live-new-pack-'))
 try{
  const slug='dedicated-control',ref=pack+'--'+slug
  mkdirSync(join(root,'public/motion-prompt/components'),{recursive:true})
  mkdirSync(join(root,'scripts/motion-automation'),{recursive:true})
  writeFileSync(join(root,'public/motion-prompt/components/catalog.json'),JSON.stringify([{ref,pack,slug}]))
  writeFileSync(join(root,'scripts/motion-automation/baseline-checks.json'),JSON.stringify({report:{checks:[]}}))
  const r=spawnSync(process.execPath,[resolve('scripts/motion-automation/live.mjs')],{cwd:root,encoding:'utf8',env:{...process.env,MOTION_LIVE_BASE:'http://127.0.0.1:1',MOTION_LIVE_OUTPUT:join(root,'out'),PLAYWRIGHT_BROWSERS_PATH:join(root,'absent-browsers')}})
  expect(r.status).not.toBe(0)
  expect(r.stderr).not.toMatch(/missing.*interaction|interaction.*missing/i)
  expect(r.stderr).toMatch(/browserType.launch|executable.*exist/i)
  const report=JSON.parse(readFileSync(join(root,'out/results.json'),'utf8'))
  expect(report.status).toBe('failed');expect(report.expectedCases).toBe(6);expect(report.results).toEqual([])
 }finally{rmSync(root,{recursive:true,force:true})}
})
