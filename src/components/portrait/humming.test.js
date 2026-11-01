import {expect,it} from 'vitest';
import {hummingAmount,singingEnvelope,singingMotion,singingRecovery} from './humming.mjs';
it('pulses gently throughout the song until explicitly released',()=>{
 for(const at of [-50,0])expect(hummingAmount(at)).toBe(0);
 const values=Array.from({length:1000},(_,i)=>hummingAmount(i*10));
 expect(Math.max(...values)).toBeGreaterThan(.9);
 expect(Math.min(...values)).toBeGreaterThanOrEqual(0);
 expect(Math.max(...values)).toBeLessThanOrEqual(1);
 expect(hummingAmount(600)).not.toBeCloseTo(hummingAmount(900),1);
 for(let i=1;i<values.length;i++)expect(Math.abs(values[i]-values[i-1])).toBeLessThan(.08);
});

it('keeps the happy expression present between syllables and fades back to the original face',()=>{
 for(const age of [-1,0])expect(singingEnvelope(age)).toBe(0);
 expect(singingEnvelope(100)).toBeGreaterThan(0);expect(singingEnvelope(100)).toBeLessThan(1);
 for(let age=450;age<=10400;age+=100)expect(singingEnvelope(age)).toBe(1);
 expect(singingEnvelope(10000)).toBe(1);
 expect(singingEnvelope(10200,.2)).toBe(1);expect(singingEnvelope(10200,.5)).toBeGreaterThan(.5);expect(singingEnvelope(10800,1)).toBe(0);
});

it('coordinates lips, eyes and cheeks continuously with a gentle phase offset',()=>{
 const samples=Array.from({length:651},(_,i)=>singingMotion(i*20,Math.max(0,(i*20-10200)/2000)));
 for(const at of [-20,0])expect(singingMotion(at)).toEqual({mouth:0,eyes:0,cheeks:0});
 for(const key of ['mouth','eyes','cheeks']){
  const values=samples.map(s=>s[key]);expect(Math.max(...values)).toBeGreaterThan(.6);
  for(let i=1;i<values.length;i++){
   expect(values[i]).toBeGreaterThanOrEqual(0);expect(values[i]).toBeLessThanOrEqual(1);
   expect(Math.abs(values[i]-values[i-1])).toBeLessThan(.1);
  }
 }
 expect(singingMotion(10800,1)).toEqual({mouth:0,eyes:0,cheeks:0});
 const mid=singingMotion(650);expect(Math.abs(mid.eyes-mid.mouth)).toBeGreaterThan(.1);
 expect(Math.abs(mid.cheeks-mid.mouth)).toBeGreaterThan(.02);
});

it('relaxes the lips before the eyes and cheeks, without a simultaneous whole-face disappearance',()=>{
 expect(singingRecovery(0)).toEqual({mouth:0,rest:0,eyes:0,cheeks:0});
 const halfway=singingRecovery(.5);
 expect(halfway.mouth).toBe(1);expect(halfway.rest).toBeLessThan(halfway.mouth);
 expect(halfway.eyes).toBeLessThan(halfway.mouth);expect(halfway.cheeks).toBeLessThan(halfway.eyes);
 expect(singingRecovery(1)).toEqual({mouth:1,rest:1,eyes:1,cheeks:1});
 for(const key of ['mouth','rest','eyes','cheeks']){
  let last=0;for(let i=0;i<=200;i++){
   const value=singingRecovery(i/200)[key];expect(value).toBeGreaterThanOrEqual(last);expect(value-last).toBeLessThan(.05);last=value;
  }
 }
});

it('retains a soft closed-mouth smile before restoring the original expression',()=>{
 for(const progress of [.3,.4,.44]){
  expect(singingRecovery(progress)).toEqual({mouth:1,rest:0,eyes:0,cheeks:0});
  expect(singingEnvelope(8000,progress)).toBe(1);
 }
 expect(singingRecovery(.8).rest).toBeGreaterThan(0);
 expect(singingEnvelope(8000,.8)).toBeLessThan(1);
});
