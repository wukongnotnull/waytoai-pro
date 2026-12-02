import { expect, it } from 'vitest'
import { playbackAllowed, readParentState } from './playback.mjs'
it('accepts only the parent protocol, including a reduced-motion update before mount', () => {
  const parent = {}
  expect(readParentState({source:{},data:{type:'mp-lucian-play',playing:true}}, parent)).toBe(null)
  expect(readParentState({source:parent,data:{type:'mp-lucian-play',playing:true,reducedMotion:true}}, parent)).toEqual({playing:true,reduced:true})
})
it('pauses for the parent, hidden page, reduced motion or a manual pause', () => {
  const state={playing:true,reduced:false}
  expect(playbackAllowed(state,false,false,false)).toBe(true)
  for(const args of [[{...state,playing:false},false,false,false],[{...state,reduced:true},false,false,false],[state,true,false,false],[state,false,true,false],[state,false,false,true]]) expect(playbackAllowed(...args)).toBe(false)
})
