import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {samples} from './catalog.mjs'
import {nextSlugs} from '../motion-automation/daily-next-checks.mjs'
it('keeps next-batch IDs and complete three-language exports on distinct immutable input paths',()=>{
 const entries=samples.filter(e=>e.pack==='smoothui'&&nextSlugs.has(e.slug)),lock=JSON.parse(readFileSync('scripts/motion-components/input-lock.json'))
 expect(entries).toHaveLength(20);expect(new Set(samples.map(e=>e.id)).size).toBe(samples.length)
 for(const e of entries){expect(lock.sources.smoothui.paths).toContain(e.path);for(const key of ['name','meaning','use'])for(const lang of ['zh-CN','zh-TW','en'])expect(e[key][lang].length).toBeGreaterThan(8)
 const text=readFileSync('public/motion-prompt/code/smoothui--'+e.slug+'.txt','utf8');for(const part of [e.path,lock.sources.smoothui.ref,'===== package.json =====','===== preview.css =====','===== LICENSES.txt =====','SIL OPEN FONT LICENSE'])expect(text).toContain(part)
 }
})
