import {test} from 'vitest';
import assert from 'node:assert/strict';
import {gazeTarget,eyeHeight} from './gaze.mjs';
const centre={x:.488,y:.387};
test('gaze responds to nearby pointers without a dead zone',()=>{
 assert.deepEqual(gazeTarget(centre),{x:0,y:0});
 for(const [dx,dy] of [[.03,0],[-.03,0],[0,.03],[0,-.03]]){
  const look=gazeTarget({x:centre.x+dx,y:centre.y+dy});
  assert.equal(Math.sign(look.x),Math.sign(dx));
  assert.equal(Math.sign(look.y),Math.sign(dy));
  assert.ok(Math.hypot(look.x,look.y)>0);
 }
});
test('all eight directions follow the pointer and remain within the eye range',()=>{
 for(const dx of [-1,0,1])for(const dy of [-1,0,1]){
  if(!dx&&!dy)continue;
  const look=gazeTarget({x:centre.x+dx*10,y:centre.y+dy*10});
  assert.equal(Math.sign(look.x),Math.sign(dx));assert.equal(Math.sign(look.y),Math.sign(dy));
  assert.ok(Math.hypot(look.x,look.y)<=1+1e-9);
  if(dx&&dy)assert.ok(Math.abs(Math.abs(look.x)-Math.abs(look.y))<1e-9);
 }
});
test('the fixation can use a custom eye centre',()=>{
 const shifted={x:.2,y:.6};
 assert.deepEqual(gazeTarget(shifted,shifted),{x:0,y:0});
 assert.ok(gazeTarget({x:.25,y:.6},shifted).x>0);
});

test('open expressions track while closed expressions keep their lids shut',()=>{
 for(const expression of ['rest','angry','shock'])assert.ok(eyeHeight(expression)>0);
 for(const expression of ['ouch','dizzy'])assert.equal(eyeHeight(expression),0);
});

test('gaze eases continuously without overshoot and independently of frame rate',async()=>{
 const {smoothGaze}=await import('./gaze.mjs');
 assert.equal(typeof smoothGaze,'function');
 const start={x:0,y:0},target={x:.8,y:-.2};
 const half=smoothGaze(start,target,1/60);
 assert.ok(half.x>0&&half.x<target.x);
 assert.ok(half.y<0&&half.y>target.y);
 const twice=smoothGaze(half,target,1/60),once=smoothGaze(start,target,1/30);
 assert.ok(Math.abs(twice.x-once.x)<1e-12);
 const reversed=smoothGaze(half,{x:-.8,y:0},1/120);
 assert.ok(Math.abs(reversed.x-half.x)<.1);
});

test('small movements across former direction boundaries stay continuous',()=>{
 const a=gazeTarget({x:centre.x+.3,y:centre.y+.123});
 const b=gazeTarget({x:centre.x+.3,y:centre.y+.125});
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.01);
});
