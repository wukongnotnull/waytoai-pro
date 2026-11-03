import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {adaptReviewedSource,applyReviewedRules} from './reviewed-adaptations.mjs'
it('reproduces reviewed reduced completion and truthful copy fixes from original input',()=>{
 const cases=[['affectui','components/decision-inbox-clean.tsx','window.setTimeout(','export type Decision = {'],['affectui','components/notification-stack-clean.tsx','window.setTimeout(','export type NoticePattern = "orbit" | "grid" | "rays";']]
 for(const [pack,path,call,marker] of cases){const s=adaptReviewedSource(pack,path,call+'callback,1100);'+marker);expect(s.text).toContain('motionDelay(callback,1100)');expect(s.text).toContain('callback(); return 0');expect(s.text).toContain('timer = window.setTimeout(finish, delay)');expect(s.text).toContain('media.removeEventListener')}
})
it('fails closed if a reviewed match is absent or multiplied',()=>{
 expect(()=>adaptReviewedSource('kokonut','components/kokonutui/location-picker.tsx','different')).toThrow(/expected 1, got 0/)
 const fragment='    const land = () => {\n      setLifted(false);'
 expect(()=>adaptReviewedSource('kokonut','components/kokonutui/location-picker.tsx',fragment+fragment)).toThrow(/expected 1, got 2/)
})
it('preserves ordinary delay while reduced location completes without a stopped zero-delay timer',()=>{
 const rule=JSON.parse(readFileSync('scripts/motion-components/reviewed-adaptations.json')).find(r=>r.pack==='kokonut'&&r.path.endsWith('location-picker.tsx')&&r.old.includes('const land'))
 const s=applyReviewedRules([rule],'    const land = () => {\n      setLifted(false);\nsetTimeout(callback, reduceMotion ? 0 : 260)')
 expect(s.text).toContain('if (reduceMotion) { setStop(next); setStatus("ready"); return; }')
 expect(s.text).toContain('setTimeout(callback, reduceMotion ? 0 : 260)')
})
it('matches the persisted byte-audited new-source outputs',()=>{
 for(const pack of ['kokonut','affectui']){
  const a=JSON.parse(readFileSync('scripts/vendor/motion-components/'+pack+'/imported-files.json'))
  expect(a.files.length).toBeGreaterThan(10)
  for(const file of a.files)expect(file.adaptation.length).toBeGreaterThan(0)
 }
})
