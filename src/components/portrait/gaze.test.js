import {test} from 'vitest';
import assert from 'node:assert/strict';
const m=await import('./gaze.mjs').catch(()=>({}));
test('gaze looks straight at nearby pointers and stays within a circular range',()=>{
 assert.equal(typeof m.gazeTarget,'function','bounded gaze mapping must exist');
 assert.deepEqual(m.gazeTarget({x:.5,y:.359}),{x:0,y:0});
 assert.deepEqual(m.gazeTarget({x:.6,y:.359}),{x:0,y:0});
 for(const p of [{x:100,y:100},{x:-100,y:-10},{x:2,y:.359}]){
  const t=m.gazeTarget(p);assert.ok(Math.hypot(t.x,t.y)<=1);
 }
});
test('right and left glances remain symmetric, with smaller vertical travel',()=>{
 assert.equal(typeof m.gazeTarget,'function');
 const right=m.gazeTarget({x:1.5,y:.359}),left=m.gazeTarget({x:-.5,y:.359});
 assert.ok(right.x>0);assert.ok(left.x<0);assert.ok(Math.abs(right.x+left.x)<1e-9);
 assert.equal(right.y,0);
 const down=m.gazeTarget({x:.5,y:1.359});assert.ok(down.y>0&&down.y<right.x);
});
test('gaze uses the replacement portrait eye centre rather than the old image centre',()=>{
 const centre={x:.488,y:.387};
 assert.deepEqual(m.gazeTarget(centre,centre),{x:0,y:0});
 const right=m.gazeTarget({x:centre.x+1,y:centre.y},centre);
 assert.equal(right.y,0);assert.ok(right.x>0);
});
