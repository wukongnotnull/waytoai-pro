import {it,expect} from 'vitest'
import {samples} from './catalog.mjs'
import {readFileSync} from 'node:fs'
const refs=['emboss-surface','folder-reveal','time-machine-stack','ai-context-meter','ai-approval','ai-task-list','switchboard-card','country-picker','pixel-brush-canvas','morph-icon','unlock-face-id','image-metadata-preview','phototab','ascii-render','ransom-note','ai-reasoning','ai-artifact','social-selector','pixel-flow-field'].map(s=>'smoothui--'+s).concat('animata--vpn-widget')
it('delivers the twenty independently reviewed daily candidates with distinct IDs and complete content',()=>{
 const entries=refs.map(ref=>samples.find(e=>e.pack+'--'+e.slug===ref))
 expect(entries.filter(Boolean)).toHaveLength(20)
 expect(new Set(entries.map(e=>e.id)).size).toBe(20)
 for(const e of entries)for(const field of ['name','meaning','use'])for(const lang of ['zh-CN','zh-TW','en'])expect(e[field][lang].length,e.slug+' '+field+' '+lang).toBeGreaterThan(8)
})
it('exports every delivered named wrapper and pins its original source path',()=>{
 const lock=JSON.parse(readFileSync('scripts/motion-components/input-lock.json'))
 for(const ref of refs){const e=samples.find(e=>e.pack+'--'+e.slug===ref);expect(e,ref).toBeTruthy();expect(lock.sources[e.pack].paths).toContain(e.path);expect(readFileSync('scripts/motion-components/'+e.pack+'.tsx','utf8')).toContain('export function '+e.export+'(')}
})
