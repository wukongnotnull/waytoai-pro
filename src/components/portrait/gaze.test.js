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

test('iris motion stays subtle and covers more of the fixed opening than sclera',async()=>{
 const {irisMotion}=await import('./gaze.mjs');
 assert.equal(typeof irisMotion,'function');
 for(const x of [-1,0,1])for(const y of [-1,0,1]){
  const eye=irisMotion({x,y});
  assert.ok(Math.abs(eye.x)<=3.2&&Math.abs(eye.y)<=1.4);
  let iris=0,white=0;
  for(let px=-42;px<=42;px+=.5)for(let py=-15;py<=16;py+=.5){
   const arc=Math.max(0,1-(px/42)**2);
   if(py<=3-15*arc||py>=3+11*arc)continue;
   if((px-eye.x)**2+(py-eye.y)**2<eye.radius**2)iris++;else white++;
  }
  assert.ok(iris>white,'iris should dominate the same fixed eye opening in every gaze direction');
 }
});

test('iris movement is continuous across the former direction and centre boundaries',async()=>{
 const {irisMotion}=await import('./gaze.mjs');
 const samples=[0,.03,.06,.1,.2,.4].map(dx=>irisMotion(gazeTarget({x:centre.x+dx,y:centre.y})).x);
 assert.equal(samples[0],0);
 for(let i=1;i<samples.length;i++)assert.ok(samples[i]>samples[i-1]);
});
