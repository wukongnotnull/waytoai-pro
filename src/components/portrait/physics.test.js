import {test} from 'vitest';
import assert from 'node:assert/strict';
const module = await import('./physics.mjs').catch(()=>({}));
test('drag locally displaces the mesh and release settles without divergence',()=>{
 assert.equal(typeof module.Skin,'function','Skin solver must be implemented');
 const skin=new module.Skin(32);
 for(let t=0;t<80;t++) skin.step(1/120,{x:.5,y:.4,dx:.25,dy:-.1});
 assert.ok(skin.energy()>.001);
 for(let t=0;t<2400;t++)skin.step(1/120,null);
 assert.ok(skin.energy()<.00001);
 assert.ok([...skin.u].every(Number.isFinite));
});
test('reset returns every vertex to its home',()=>{
 assert.equal(typeof module.Skin,'function','Skin solver must be implemented');
 const skin=new module.Skin(16);skin.step(1/120,{x:.5,y:.4,dx:.2,dy:0});skin.reset();
 assert.equal(skin.energy(),0);
});
test('a cheek tug moves the entire head but keeps the bust anchored',()=>{
 const skin=new module.Skin(32);
 assert.equal(typeof skin.positions,'function','combined head displacement must be implemented');
 for(let t=0;t<100;t++)skin.step(1/120,{x:.62,y:.4,dx:.2,dy:0});
 const out=skin.positions();
 assert.ok(Math.abs(out[(10*33+10)*2])>.025,'opposite side of head should follow');
 assert.ok(Math.abs(out[(31*33+16)*2])<.005,'bottom of bust should stay anchored');
 for(let t=0;t<2400;t++)skin.step(1/120,null);
 assert.ok(skin.energy()<.00001);
});
test('extreme drags and release overshoot keep the mesh inside the canvas',()=>{
 const skin=new module.Skin(32),s=skin.s;
 for(const [x,y,dx,dy] of [[.5,.1,0,-.37],[.2,.25,-.37,0],[.8,.25,.37,0],[.5,.7,0,.37],[.25,.15,-.26,-.26],[.75,.15,.26,-.26]]){
  skin.reset();
  for(let t=0;t<360;t++){
   skin.step(1/120,t<180?{x,y,dx,dy}:null);
   const out=skin.positions();
   for(let gy=0;gy<=skin.n;gy++)for(let gx=0;gx<=skin.n;gx++){
    const i=(gy*s+gx)*2,px=gx/skin.n+out[i],py=gy/skin.n+out[i+1];
    assert.ok(px>=-1e-7&&px<=1+1e-7&&py>=-1e-7&&py<=1+1e-7,'rendered mesh must not escape the canvas');
   }
  }
 }
});

test('hero bounds allow pulling beyond the old portrait square without escaping the hero',()=>{
 const skin=new module.Skin(32),bounds={left:-1.5,top:-.65,right:1.3,bottom:1.8};
 let highest=1;
 for(let t=0;t<360;t++){
  skin.step(1/120,t<180?{x:.5,y:.1,dx:0,dy:-.8}:null);
  const out=skin.positions(bounds);
  for(let y=0;y<=skin.n;y++)for(let x=0;x<=skin.n;x++){
   const i=(y*skin.s+x)*2,px=x/skin.n+out[i],py=y/skin.n+out[i+1];
   highest=Math.min(highest,py);
   assert.ok(px>=bounds.left&&px<=bounds.right&&py>=bounds.top&&py<=bounds.bottom);
  }
 }
 assert.ok(highest<-.1,'the larger hero must provide usable stretch space above the portrait');
});
