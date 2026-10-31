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
test('a cheek tug moves the head and also pulls the bust',()=>{
 const skin=new module.Skin(32);
 assert.equal(typeof skin.positions,'function','combined head displacement must be implemented');
 for(let t=0;t<100;t++)skin.step(1/120,{x:.62,y:.4,dx:.2,dy:0});
 const out=skin.positions();
 assert.ok(Math.abs(out[(10*33+10)*2])>.025,'opposite side of head should follow');
 assert.ok(Math.abs(out[(29*33+16)*2])>.008,'the visible bust should follow the head instead of staying pinned');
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

for(const [name,x,y] of [['hair',.5,.15],['cheek',.62,.4],['chin',.5,.65],['shoulder',.25,.8],['shirt',.5,.89]]){
 test(`a small ${name} pull deforms the grabbed area and couples the whole portrait`,()=>{
  const skin=new module.Skin(32),bounds={left:-1,top:-.6,right:2,bottom:1.8};
  for(let t=0;t<120;t++)skin.step(1/120,{x,y,dx:.08,dy:.02});
  const at=(Math.round(y*32)*33+Math.round(x*32))*2;
  assert.ok(skin.u[at]>.02,'every visible region needs a local elastic response');
  const out=skin.positions(bounds);
  const far=(Math.round((y>.7?.3:.89)*32)*33+16)*2;
  assert.ok(Math.hypot(out[far],out[far+1])>.004,'the rest of the portrait should follow');
  for(let t=0;t<2400;t++)skin.step(1/120,null);
  assert.ok(skin.settled(),'all regions should recover after release');
  assert.ok(skin.energy()<.00001);
 });
}

test('a sideways cheek pull also elastically stretches the crown',()=>{
 const skin=new module.Skin(32);
 for(let t=0;t<160;t++)skin.step(1/120,{x:.6,y:.43,dx:-.45,dy:0});
 const crown=(6*skin.s+16)*2;
 assert.ok(skin.u[crown]<-.025,'hair should deform locally rather than only following rigid head rotation');
});

test('strong drags allow folding and sharp compression while still recovering',()=>{
 const skin=new module.Skin(24),bounds={left:-1.5,top:-.6,right:1.5,bottom:1.8};
 const point=(out,x,y)=>{const i=(y*skin.s+x)*2;return [x/skin.n+out[i],y/skin.n+out[i+1]];};
 const area=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 let minimum=Infinity;
 for(const [x,y,dx,dy] of [[.6,.43,-.8,0],[.4,.43,.8,0],[.5,.15,0,-.8],[.5,.89,-.6,.3]]){
  skin.reset();
  for(let t=0;t<360;t++){
   skin.step(1/120,t<180?{x,y,dx,dy}:null);
   if(t%4)continue;
   const out=skin.positions(bounds);
   for(let gy=0;gy<skin.n;gy++)for(let gx=0;gx<skin.n;gx++){
    const a=point(out,gx,gy),b=point(out,gx+1,gy),c=point(out,gx,gy+1),d=point(out,gx+1,gy+1);
    minimum=Math.min(minimum,area(a,b,c),area(b,d,c));
    assert.ok([...a,...b,...c,...d].every(Number.isFinite),'exaggerated deformation must stay finite');
   }
  }
  for(let t=0;t<2400;t++)skin.step(1/120,null);
  assert.ok(skin.settled(),'even a folded portrait should recover on release');
 }
 assert.ok(minimum<0,'strong pulls should be allowed to fold and compress the portrait');
});

test('sideways pulls retain a supporting lean without overwhelming the local stretch',()=>{
 for(const dx of [-.65,.65]){
  const skin=new module.Skin(32);
  for(let t=0;t<180;t++)skin.step(1/120,{x:.5,y:.4,dx,dy:0});
  assert.ok(Math.abs(skin.head[2])>.12&&Math.abs(skin.head[2])<.35,'reference-style lean should remain visible while local stretching dominates');
  assert.equal(Math.sign(skin.head[2]),Math.sign(dx));
 }
});

test('a travelling grip carries the grabbed material farther than the opposite cheek',()=>{
 const skin=new module.Skin(64);
 for(let t=1;t<=90;t++)skin.step(1/120,{x:.5,y:.45,dx:-.5*t/90,dy:0});
 const grabbed=(29*skin.s+32)*2,opposite=(29*skin.s+52)*2;
 assert.ok(skin.u[grabbed]<-.32,'the grabbed material should follow the moving hand');
 assert.ok(Math.abs(skin.u[grabbed])>2.2*Math.abs(skin.u[opposite]),'a cheek should stretch locally rather than carry the whole face sideways');
});

test('a quick large swipe retains its grip along the swept path and then settles',()=>{
 const skin=new module.Skin(64),grabbed=(29*skin.s+32)*2;
 skin.step(1/120,{x:.5,y:.45,dx:-.5,dy:0});
 for(let t=0;t<60;t++)skin.step(1/120,{x:.5,y:.45,dx:-.5,dy:0});
 const out=skin.positions({left:-1.5,top:-.6,right:1.5,bottom:1.8});
 assert.ok(out[grabbed]<-.35,'a fast swipe must carry the visible material along its path');
 for(let t=0;t<2400;t++)skin.step(1/120,null);
 assert.ok(skin.settled());
 assert.ok(skin.energy()<.00001);
});
