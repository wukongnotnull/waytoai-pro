import { it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { samples } from '../../../scripts/motion-components/catalog.mjs'
it('ships a distinct local-only file selection component and complete source project',()=>{
 const sample=samples.find(s=>s.id==='V005')
 expect(sample).toBeTruthy()
 expect(sample.slug).toBe('file-drop')
 expect(sample.taxonomy).toEqual(['forms','fields'])
 expect(sample.parameters).toEqual({multiple:true})
 const catalog=JSON.parse(readFileSync('public/motion-prompt/components/catalog.json','utf8'))
 const entry=catalog.find(e=>e.id==='V005')
 expect(entry.source.upstreamRef).toBe('a07bcc129b45eeed3fc070357a6a74b876d96159')
 const code=readFileSync('public'+entry.codeUrl,'utf8')
 expect(code).toContain('===== scripts/vendor/motion-components/velora/components/file-drop.tsx =====')
 expect(code).toContain('data-slot="file-drop"')
 expect(code).toContain('multiple')
 for(const locale of ['zh-CN','zh-TW','en'])expect(entry.meaning[locale]).toBeTruthy()
})
