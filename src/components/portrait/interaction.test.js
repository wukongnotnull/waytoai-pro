import {test} from 'vitest';
import assert from 'node:assert/strict';
const m=await import('./mood.mjs').catch(()=>({}));
test('hover, press, pull, release, recovery form an ordered expression sequence',()=>{
 assert.equal(typeof m.Mood,'function','Mood state machine must be implemented');
 const mood=new m.Mood();
 assert.equal(mood.update(0,{hover:true}), 'rest');
 assert.equal(mood.update(140,{hover:true}), 'angry');
 assert.equal(mood.update(160,{hover:true,held:true,pull:0}), 'shock');
 assert.equal(mood.update(190,{held:true,pull:.2}), 'ouch');
 mood.release(200,.2);
 assert.equal(mood.update(800,{hover:true,settled:false}), 'rest');
 assert.equal(mood.update(1000,{hover:true,settled:true}), 'rest');
 assert.equal(mood.update(1200,{hover:true,settled:true}), 'dizzy');
 assert.equal(mood.update(3000,{hover:false}), 'rest');
});
test('cancel and reset never leave a stuck release expression',()=>{
 assert.equal(typeof m.Mood,'function');const mood=new m.Mood();
 mood.release(0,.3,true);assert.equal(mood.update(10,{}),'rest');
 mood.release(20,.2);mood.reset();assert.equal(mood.update(100,{}),'rest');
});
test('repeated pulls still show tongue after recovery, then an annoyed reaction',()=>{
 assert.equal(typeof m.Mood,'function');const mood=new m.Mood();
 for(let i=0;i<4;i++)mood.release(i*500,.2);
 assert.equal(mood.update(1600,{settled:false}),'rest');
 mood.update(1800,{settled:true});assert.equal(mood.update(2000,{settled:true}),'dizzy');
 assert.equal(mood.update(3500,{}),'angry');
});

test('tongue waits for sustained physical settling, even when the pointer stays on the face',()=>{
 const mood=new m.Mood();mood.release(0,.3);
 assert.equal(mood.update(700,{hover:true,settled:false}),'rest');
 assert.equal(mood.update(1000,{hover:true,settled:true}),'rest');
 assert.equal(mood.update(1100,{hover:true,settled:false}),'rest');
 assert.equal(mood.update(1400,{hover:true,settled:true}),'rest');
 assert.equal(mood.update(1600,{hover:true,settled:true}),'dizzy');
});
test('grabbing again during recovery cancels the pending tongue reaction',()=>{
 const mood=new m.Mood();mood.release(0,.2);
 assert.equal(mood.update(300,{held:true,pull:.1}),'ouch');
 assert.equal(mood.update(1600,{settled:true}),'rest');
});
