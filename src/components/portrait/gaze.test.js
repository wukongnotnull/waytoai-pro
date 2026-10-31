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

test('chooses one complete eye pose for each direction instead of blending displaced irises', async()=>{
 const {gazePose}=await import('./gaze.mjs');
 assert.equal(typeof gazePose,'function','eye-pose selection must exist');
 for(const [x,y,pose] of [[-1,-1,0],[0,-1,1],[1,-1,2],[-1,0,3],[0,0,4],[1,0,5],[-1,1,6],[0,1,7],[1,1,8]]){
  assert.equal(gazePose({x,y}),pose);
 }
 assert.equal(gazePose({x:.9,y:.03}),5);
});

test('nearby pointers keep a relaxed forward gaze before peripheral glances',async()=>{
 const {gazePose}=await import('./gaze.mjs');
 for(const [dx,dy] of [[.03,0],[-.03,.03],[0,-.03]]){
  assert.equal(gazePose(gazeTarget({x:centre.x+dx,y:centre.y+dy})),4);
 }
 assert.equal(gazePose(gazeTarget({x:centre.x+.4,y:centre.y})),5);
});
