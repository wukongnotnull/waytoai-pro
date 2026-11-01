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
 assert.ok(Math.abs(reversed.x-half.x)<.15);
});

test('small movements across former direction boundaries stay continuous',()=>{
 const a=gazeTarget({x:centre.x+.3,y:centre.y+.123});
 const b=gazeTarget({x:centre.x+.3,y:centre.y+.125});
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.01);
});

test('tracking reaches 95 percent in 180ms and recentering in 300ms',async()=>{
 const {smoothGaze}=await import('./gaze.mjs');
 const following=smoothGaze({x:0,y:0},{x:1,y:0},.18);
 assert.ok(following.x>=.95&&following.x<.99);
 const returning=smoothGaze({x:1,y:0},{x:0,y:0},.3,true);
 assert.ok(returning.x<=.05&&returning.x>.01);
 const partial=smoothGaze({x:1,y:0},{x:0,y:0},.18,true);
 assert.ok(partial.x>.1);
});

test('layered gaze keeps the registered motion range and stays continuous around every direction',async()=>{
 const {layeredGazeOffset}=await import('./gaze.mjs');
 assert.equal(typeof layeredGazeOffset,'function');
 assert.deepEqual(layeredGazeOffset({x:0,y:0}),{x:0,y:0});
 for(let i=0;i<360;i++){
  const a=i*Math.PI/180;
  const full=layeredGazeOffset({x:Math.cos(a),y:Math.sin(a)});
  const half=layeredGazeOffset({x:Math.cos(a)*.5,y:Math.sin(a)*.5});
  const next=layeredGazeOffset({x:Math.cos(a+.0001),y:Math.sin(a+.0001)});
  assert.ok(Math.abs(full.x)<=12&&Math.abs(full.y)<=4);
  assert.ok(Math.abs(half.x-full.x*.5)<1e-9&&Math.abs(half.y-full.y*.5)<1e-9);
  assert.ok(Math.hypot(next.x-full.x,next.y-full.y)<.02);
 }
});

test('nearby mouse movement produces a clearly visible gaze response',()=>{
 const look=gazeTarget({x:centre.x+.1,y:centre.y});
 assert.ok(look.x>.5&&look.x<.8);
 assert.equal(look.y,0);
});

test('lateral gaze uses more of the unchanged eye opening without shrinking the iris',async()=>{
 const {layeredGazeOffset}=await import('./gaze.mjs');
 const left=layeredGazeOffset({x:-1,y:0});
 const right=layeredGazeOffset({x:1,y:0});
 assert.ok(left.x<=-6);
 assert.ok(right.x>=6);
 assert.ok(Math.abs(left.y)<2&&Math.abs(right.y)<2);
});

test('up and down glances are visible while keeping the original iris texture scale',async()=>{
 const {layeredGazeOffset}=await import('./gaze.mjs');
 const up=layeredGazeOffset({x:0,y:-1}),down=layeredGazeOffset({x:0,y:1});
 assert.ok(up.y<=-3.9&&down.y>=3.9);
 assert.ok(Math.abs(up.x)<1e-8&&Math.abs(down.x)<1e-8);
 const right=layeredGazeOffset({x:1,y:0});
 assert.ok(right.x>=11.9&&Math.abs(right.y)<1e-8);
});

 test('idle pointer return retains a soft glance at 500ms and settles by one second',async()=>{
 const {smoothGaze}=await import('./gaze.mjs');
 const start={x:1,y:-.5},target={x:0,y:0};
 const middle=smoothGaze(start,target,.5,true,1/3);
 assert.ok(middle.x>.2&&middle.x<.24);
 const settled=smoothGaze(start,target,1,true,1/3);
 assert.ok(settled.x>.04&&settled.x<.051);
 const twice=smoothGaze(middle,target,.5,true,1/3);
 const once=smoothGaze(start,target,1,true,1/3);
 assert.ok(Math.abs(twice.x-once.x)<1e-12);
 });
