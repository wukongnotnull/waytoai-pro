import { it, expect } from 'vitest'
import { motionCspErrors, previewFrames } from './motion-csp.mjs'
const gallery={frames:previewFrames,fonts:["'self'"]}
it('rejects the deployed Lucian-only policy and missing headers',()=>{
 expect(motionCspErrors("frame-src https://waytoai.cn/motion-prompt/lucian/previews/; font-src 'self'",gallery)).toContain('frame-src')
 expect(motionCspErrors(null,gallery)).toEqual(['frame-src','font-src'])
})
it('rejects broad origins, extra schemes, and duplicate directives',()=>{
 for(const frames of ["'self'",'https://waytoai.cn/','*',previewFrames.join(' ')+' https://unapproved.example/'])expect(motionCspErrors(`frame-src ${frames}; font-src 'self'`,gallery)).toContain('frame-src')
 expect(motionCspErrors(`frame-src ${previewFrames.join(' ')}; frame-src *; font-src 'self'`,gallery)).toContain('frame-src')
 expect(motionCspErrors(`frame-src ${previewFrames.join(' ')}; font-src 'self' data:`,gallery)).toContain('font-src')
})
it('accepts exact policies and directory-scoped data fonts',()=>{
 expect(motionCspErrors(`font-src 'self'; frame-src ${[...previewFrames].reverse().join(' ')}`,gallery)).toEqual([])
 expect(motionCspErrors("frame-src 'none'; font-src 'self' data:",{frames:["'none'"],fonts:["'self'",'data:']})).toEqual([])
})
