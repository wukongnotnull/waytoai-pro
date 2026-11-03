import {expect,it} from 'vitest'
import {existsSync} from 'node:fs'

it('validates measured water, vote and SVG geometry rather than accepting text-only state',async()=>{
 expect(existsSync(new URL('./animata-checks.mjs',import.meta.url)),'Real Animata geometry checks must exist').toBe(true)
 const {assertWaterLevel,assertVoteGeometry,assertRingGeometry}=await import('./animata-checks.mjs')
 expect(()=>assertWaterLevel({level:50,total:100},.5)).not.toThrow()
 expect(()=>assertWaterLevel({level:37.5,total:100},.5)).toThrow()
 const votes=[{ratio:.4,opacity:1},{ratio:.2,opacity:1},{ratio:1/15,opacity:1}]
 expect(()=>assertVoteGeometry(votes,[12,6,2])).not.toThrow()
 expect(()=>assertVoteGeometry(votes.map(x=>({...x,ratio:.3})),[12,6,2])).toThrow()
 expect(()=>assertVoteGeometry(votes.map(x=>({...x,opacity:0})),[12,6,2])).toThrow()
 const rings=[80,35,95].map(progress=>({radius:20,dash:2*Math.PI*20*(1-progress/100),stroke:'rgb(255, 0, 0)',width:9,opacity:1}))
 expect(()=>assertRingGeometry(rings,[80,35,95])).not.toThrow()
 expect(()=>assertRingGeometry(rings.map(x=>({...x,dash:0})),[80,35,95])).toThrow()
 expect(()=>assertRingGeometry(rings.map(x=>({...x,stroke:'none'})),[80,35,95])).toThrow()
})

it('rejects a center-clustered clock face and clipped hands even when clock labels are correct',async()=>{
 const {assertClockFaceGeometry}=await import('./animata-checks.mjs')
 const valid={face:{left:0,top:0,right:72,bottom:72,width:72,height:72},ticks:Array.from({length:12},(_,index)=>({width:2,height:6,radius:28.08,angle:index*30})),hands:Array.from({length:3},()=>({left:34,top:10,right:38,bottom:36,width:4,height:26}))}
 expect(()=>assertClockFaceGeometry(valid)).not.toThrow()
 expect(()=>assertClockFaceGeometry({...valid,ticks:valid.ticks.map(tick=>({...tick,radius:9.2}))})).toThrow()
 expect(()=>assertClockFaceGeometry({...valid,ticks:valid.ticks.map(tick=>({...tick,angle:0}))})).toThrow()
 expect(()=>assertClockFaceGeometry({...valid,hands:valid.hands.map(hand=>({...hand,top:-10}))})).toThrow()
})
