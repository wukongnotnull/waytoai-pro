import {expect,it} from 'vitest';
import {ButterflyFlight,butterflyPose} from './butterfly.mjs';
const hero={left:0,top:0,right:1200,bottom:900,width:1200,height:900};
const portrait={left:700,top:200,width:400,height:400};
const title={left:130,right:200,top:180,height:80};
const pose=f=>butterflyPose(f,hero,portrait,72,title);
it('flies to the head, hums for five seconds, then flies to the title for six seconds and stays',()=>{
 const f=new ButterflyFlight();f.advance(5999);expect(f.state).toBe('flying');
 f.advance(1);expect(f.state).toBe('humming');
 f.advance(4999);expect(f.state).toBe('humming');
 f.advance(1);expect(f.state).toBe('to-title');
 f.advance(5999);expect(f.state).toBe('to-title');
 f.advance(1);expect(f.state).toBe('perched');
 f.advance(60000);expect(f.state).toBe('perched');
});
it('hums only on the head, with no scripted blink or bow and resumes gaze during the second flight',()=>{
 const f=new ButterflyFlight();f.advance(6500);
 expect(pose(f).humming).toBeGreaterThan(0);
 expect(pose(f).watching).toBe(false);
 expect(pose(f).nod??0).toBe(0);expect(pose(f).blink??0).toBe(0);
 expect(pose(f).x).toBeCloseTo(700+400*.62);
 f.advance(4500);expect(pose(f).humming).toBeGreaterThan(0);expect(pose(f).watching).toBe(true);
 f.advance(6000);expect(pose(f).watching).toBe(false);
});
it('lands at the actual title character and follows its layout changes',()=>{
 const f=new ButterflyFlight();f.advance(17000);
 const landed=pose(f);
 expect(landed.x).toBeCloseTo(title.right-(title.right-title.left)*.12-72*.28);
 expect(landed.y).toBeCloseTo(title.top+title.height*.18-72*.42);
 const moved=butterflyPose(f,hero,portrait,72,{...title,left:title.left+100,right:title.right+100,top:title.top+45});
 expect(moved.x-landed.x).toBeCloseTo(100);expect(moved.y-landed.y).toBeCloseTo(45);
});
it('keeps the title perch after replay or interruption requests',()=>{
 const f=new ButterflyFlight();f.advance(17000);const before=pose(f);f.replay();
 expect(f.state).toBe('perched');f.interrupt();expect(f.state).toBe('perched');
 expect(pose(f).x).toBeCloseTo(before.x);expect(pose(f).y).toBeCloseTo(before.y);
});
it.each([2100,6500,12000])('departs continuously and releases the face when interrupted at %i ms',time=>{
 const f=new ButterflyFlight();f.advance(time);const before=pose(f);f.interrupt();
 expect(f.state).toBe('leaving');expect(pose(f).watching).toBe(false);expect(pose(f).humming).toBe(0);expect(pose(f).motion).toEqual({mouth:0,eyes:0,cheeks:0});
 expect(pose(f).x).toBeCloseTo(before.x);expect(pose(f).y).toBeCloseTo(before.y);
 f.advance(900);expect(f.state).toBe('gone');
});
it('reduced motion skips to the title, clears singing and prevents replay',()=>{
 const f=new ButterflyFlight(true);f.replay();expect(f.state).toBe('perched');
 expect(pose(f).humming).toBe(0);expect(pose(f).watching).toBe(false);
 expect(pose(f).x).toBeCloseTo(title.right-(title.right-title.left)*.12-72*.28);
 f.setReduced(false);f.replay();f.advance(6500);f.setReduced(true);
 expect(f.state).toBe('perched');expect(pose(f).humming).toBe(0);
});
it('keeps the head-to-title transition continuous at both ends',()=>{
 const f=new ButterflyFlight();f.advance(10999);const head=pose(f);f.advance(1);
 expect(Math.hypot(pose(f).x-head.x,pose(f).y-head.y)).toBeLessThan(.1);
 f.advance(5999);const almost=pose(f);f.advance(1);
 expect(Math.hypot(pose(f).x-almost.x,pose(f).y-almost.y)).toBeLessThan(.1);
});
it('keeps the transfer above the letters and below the fixed navigation on narrow screens',()=>{
 const area={...hero,width:390,right:390,flightTop:100};
 const face={left:20,top:210,width:320,height:320};
 const letter={left:57,right:102,top:104,height:54};
 for(let t=0;t<=6000;t+=20){
  const f=new ButterflyFlight();f.advance(11000+t);
  expect(butterflyPose(f,area,face,52,letter).y).toBeGreaterThanOrEqual(letter.top+letter.height*.18-52*.42-.01);
 }
});

it('continues singing for two seconds after lift-off, then naturally releases the face',()=>{
 const f=new ButterflyFlight();f.advance(10999);const head=pose(f);expect(head.singing).toBe(1);
 f.advance(1);expect(f.state).toBe('to-title');expect(pose(f).singing).toBe(1);
 f.advance(200);expect(Math.hypot(pose(f).x-head.x,pose(f).y-head.y)).toBeGreaterThan(1);expect(pose(f).singing).toBe(1);
 f.advance(1799);expect(pose(f).singing).toBe(1);
 f.advance(1);expect(f.state).toBe('to-title');expect(pose(f).singing).toBe(1);
 f.advance(800);expect(pose(f).singing).toBe(1);expect(pose(f).settle).toEqual({mouth:1,rest:0,eyes:0,cheeks:0});
 f.advance(600);expect(pose(f).singing).toBeGreaterThan(0);expect(pose(f).singing).toBeLessThan(1);
 f.advance(600);expect(f.state).toBe('to-title');expect(pose(f).singing).toBe(0);expect(pose(f).motion).toEqual({mouth:0,eyes:0,cheeks:0});
});
it('does not sing on initial reduced-motion parking or after a reduced-motion toggle',()=>{
 const parked=new ButterflyFlight(true);expect(pose(parked).singing).toBe(0);parked.setReduced(false);parked.interrupt();expect(parked.state).toBe('perched');
 const f=new ButterflyFlight();f.advance(13100);expect(pose(f).singing).toBeGreaterThan(0);
 f.setReduced(true);expect(pose(f).singing).toBe(0);
});

it('folds into a true side perch with a stable angle and stays there',()=>{
 const f=new ButterflyFlight();f.advance(14600);expect(pose(f).perch).toBe(0);
 f.advance(1200);expect(pose(f).perch).toBeGreaterThan(0);expect(pose(f).perch).toBeLessThan(1);
 f.advance(1200);expect(pose(f).perch).toBe(1);expect(pose(f).rotation).toBe(0);
 const landed=pose(f);f.replay();expect(pose(f).perch).toBe(1);expect(pose(f).rotation).toBe(0);
 expect(pose(f).x).toBeCloseTo(landed.x);expect(pose(f).y).toBeCloseTo(landed.y);
 f.advance(60000);expect(pose(f).perch).toBe(1);expect(f.state).toBe('perched');
});
it('puts the side sprite feet on the character upper edge, including reduced motion',()=>{
 const f=new ButterflyFlight(true);const at=pose(f);
 expect(at.perch).toBe(1);expect(at.rotation).toBe(0);
 expect(at.x+72*.28).toBeCloseTo(title.right-(title.right-title.left)*.12);
 expect(at.y+72*.42).toBeCloseTo(title.top+title.height*.18);
});
it('turns into the side pose gradually over the last 2.4 seconds without angle jumps',()=>{
 const f=new ButterflyFlight();f.advance(14600);
 let previous=pose(f);expect(previous.perch).toBe(0);
 for(let step=0;step<120;step++){
  f.advance(20);const current=pose(f);
  expect(current.perch).toBeGreaterThanOrEqual(previous.perch);
  expect(current.perch-previous.perch).toBeLessThan(.03);
  expect(Math.abs(current.rotation-previous.rotation)).toBeLessThan(1);
  previous=current;
 }
 expect(f.state).toBe('perched');expect(previous.perch).toBe(1);expect(previous.rotation).toBe(0);
});

it('closes and aligns the front pose before dissolving into the side pose',async()=>{
 const {landingPose}=await import('./butterfly.mjs');
 expect(typeof landingPose).toBe('function');
 expect(landingPose(0)).toEqual({fold:0,turn:0,side:0});
 const aligned=landingPose(.6);expect(aligned).toEqual({fold:1,turn:1,side:0});
 expect(landingPose(.8).side).toBeCloseTo(.5);
 expect(landingPose(1)).toEqual({fold:1,turn:1,side:1});
 for(let p=0;p<=1;p+=.005){
  const a=landingPose(p),b=landingPose(p+.005);
  for(const key of ['fold','turn','side']){expect(b[key]).toBeGreaterThanOrEqual(a[key]);expect(b[key]-a[key]).toBeLessThan(.025);}
 }
});
it('softens only the dissolve over a wider interval without changing the pose channels',async()=>{
 const {landingOpacity,landingPose}=await import('./butterfly.mjs');
 expect(typeof landingOpacity).toBe('function');
 expect(landingOpacity(.45)).toBe(0);
 expect(landingOpacity(.5)).toBeGreaterThan(0);
 expect(landingPose(.5).side).toBe(0);
 expect(landingOpacity(.725)).toBeCloseTo(.5);
 expect(landingOpacity(1)).toBe(1);
 expect(landingOpacity(-1)).toBe(0);expect(landingOpacity(2)).toBe(1);
 for(let p=0;p<1;p+=.005){
  const change=landingOpacity(p+.005)-landingOpacity(p);
  expect(change).toBeGreaterThanOrEqual(0);expect(change).toBeLessThan(.014);
 }
});
