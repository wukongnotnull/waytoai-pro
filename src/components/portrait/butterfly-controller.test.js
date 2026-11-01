// @vitest-environment jsdom
import {afterEach,expect,it,vi} from 'vitest';
import {renderHero} from '../hero.js';
import {home} from '../../i18n/zh-CN/home.js';
import {initButterfly} from './butterfly.js';
const dispose=[];
afterEach(()=>{dispose.splice(0).forEach(fn=>fn());vi.restoreAllMocks();vi.unstubAllGlobals();document.body.innerHTML='';});
async function setup({reduced=false,fails=false,width=1200,portraitWidth=400,sideFails=false}={}){
 document.body.innerHTML=renderHero(home.hero);
 const hero=document.querySelector('section'),root=hero.querySelector('.hero-portrait'),button=hero.querySelector('[data-butterfly]');
 const titleArea={left:130,top:180,width:70,height:80};
 const media={matches:reduced,addEventListener:vi.fn((_,fn)=>media.change=fn),removeEventListener:vi.fn()};
 vi.stubGlobal('matchMedia',()=>media);
 vi.stubGlobal('Image',class{decode(){return fails||(sideFails&&this.src.includes('butterfly-side'))?Promise.reject(Error('missing')):Promise.resolve();}});
 vi.spyOn(HTMLElement.prototype,'getBoundingClientRect').mockImplementation(function(){
  const rect=this.matches('[data-butterfly-anchor]')?titleArea:this===hero?{left:0,top:0,width,height:900}:{left:700,top:200,width:portraitWidth,height:portraitWidth};
  return {...rect,right:rect.left+rect.width,bottom:rect.top+rect.height};
 });
 let intersect,hidden=false;vi.spyOn(document,'hidden','get').mockImplementation(()=>hidden);
 vi.stubGlobal('IntersectionObserver',class{constructor(fn){intersect=fn;}observe(){}disconnect(){}});
 let id=0;const frames=new Map();
 vi.stubGlobal('requestAnimationFrame',fn=>{frames.set(++id,fn);return id;});
 vi.stubGlobal('cancelAnimationFrame',id=>frames.delete(id));
 const targets=[];root.addEventListener('butterfly-pose',e=>targets.push(e.detail));
 dispose.push(initButterfly(root));await Promise.resolve();await Promise.resolve();
 let now=1000;
 return {hero,root,button,media,frames,targets,titleArea,
  enter(){intersect([{isIntersecting:true}]);},leave(){intersect([{isIntersecting:false}]);},
  hide(value){hidden=value;document.dispatchEvent(new Event('visibilitychange'));},
  tick(ms){now+=ms;const callbacks=[...frames.values()];frames.clear();callbacks.forEach(fn=>fn(now));},
 };
}
it('waits for visibility, pauses in the background, lands once and remains parked after activation',async()=>{
 const b=await setup();expect(b.button).not.toBeNull();expect(b.frames.size).toBe(0);
 b.enter();b.tick(0);b.tick(3000);expect(b.button.dataset.state).toBe('flying');
 expect(b.targets.at(-1).point).toMatchObject({clientX:expect.any(Number),clientY:expect.any(Number)});
 b.hide(true);expect(b.frames.size).toBe(0);expect(b.targets.at(-1)).toBeNull();
 b.hide(false);b.tick(30000);expect(b.button.dataset.state).toBe('flying');
 b.tick(3000);expect(b.button.dataset.state).toBe('humming');
 b.tick(5000);expect(b.button.dataset.state).toBe('to-title');
 b.tick(2000);expect(b.button.dataset.state).toBe('to-title');expect(b.targets.at(-1).singing).toBe(1);
 b.tick(4000);expect(b.button.dataset.state).toBe('perched');
 b.tick(2000);expect(b.targets.at(-1)).toBeNull();expect(b.frames.size).toBe(0);
 b.button.click();expect(b.button.dataset.state).toBe('perched');expect(b.frames.size).toBe(0);
 const left=b.button.style.left,top=b.button.style.top;
 b.root.dispatchEvent(new Event('portrait-drag'));b.tick(60000);
 expect(b.button.dataset.state).toBe('perched');expect(b.button.hidden).toBe(false);
 expect(b.button.style.left).toBe(left);expect(b.button.style.top).toBe(top);
 b.hide(true);b.hide(false);b.leave();b.enter();
 expect(b.button.dataset.state).toBe('perched');expect(b.button.hidden).toBe(false);
});
it('releases the gaze on drag and flies away without returning',async()=>{
 const b=await setup();b.enter();b.tick(0);b.tick(2000);
 b.root.dispatchEvent(new Event('portrait-drag'));
 expect(b.button.dataset.state).toBe('leaving');expect(b.targets.at(-1)).toBeNull();
 b.tick(900);expect(b.button.hidden).toBe(true);expect(b.frames.size).toBe(0);
});
it('responds to reduced motion immediately and does not fly on activation',async()=>{
 const b=await setup({reduced:true});b.enter();expect(b.button.dataset.state).toBe('perched');expect(b.frames.size).toBe(0);
 b.button.click();expect(b.frames.size).toBe(0);
 b.media.matches=false;b.media.change();b.button.click();b.tick(0);b.tick(1500);
 b.media.matches=true;b.media.change();expect(b.button.dataset.state).toBe('perched');expect(b.targets.at(-1)).toBeNull();expect(b.frames.size).toBe(0);
});
it('hides missing artwork without taking control of the avatar',async()=>{
 const b=await setup({fails:true});b.enter();expect(b.button.hidden).toBe(true);expect(b.frames.size).toBe(0);
});
it('pauses outside the portrait viewport and resumes without counting elapsed background time',async()=>{
 const b=await setup();b.enter();b.tick(0);b.tick(2000);b.leave();
 expect(b.frames.size).toBe(0);expect(b.button.dataset.paused).toBe('true');expect(b.targets.at(-1)).toBeNull();
 b.enter();b.tick(30000);b.tick(3999);expect(b.button.dataset.state).toBe('flying');
 b.tick(1);expect(b.button.dataset.state).toBe('humming');
});

it('keeps a 64px desktop wingspan while scaling down on phones',async()=>{
 const desktop=await setup({width:864,portraitWidth:350});desktop.enter();expect(parseFloat(desktop.button.style.width)).toBe(64);
 dispose.splice(0).forEach(fn=>fn());
 const phone=await setup({width:390,portraitWidth:320});phone.enter();expect(parseFloat(phone.button.style.width)).toBeCloseTo(51.2);
});

it('shows the song only on the head, then anchors to the title and updates on resize',async()=>{
 const b=await setup();b.enter();b.tick(0);b.tick(6500);
 const music=b.hero.querySelector('[data-portrait-music]');
 expect(b.button.dataset.state).toBe('humming');expect(b.targets.at(-1).humming).toBeGreaterThan(0);
 expect(b.targets.at(-1).point).toBeNull();expect(music.hidden).toBe(false);
 b.tick(4500);expect(b.button.dataset.state).toBe('to-title');expect(b.targets.at(-1).singing).toBe(1);expect(music.hidden).toBe(false);
 b.tick(1999);expect(music.hidden).toBe(false);expect(b.targets.at(-1).singing).toBe(1);
 b.tick(1);expect(b.button.dataset.state).toBe('to-title');expect(music.hidden).toBe(false);
 b.tick(1400);expect(b.targets.at(-1).singing).toBeGreaterThan(0);expect(music.hidden).toBe(false);
 b.tick(600);expect(music.hidden).toBe(true);expect(b.button.dataset.state).toBe('to-title');
 b.tick(2000);expect(b.button.dataset.state).toBe('perched');
 expect(parseFloat(b.button.style.left)).toBeCloseTo(200-70*.12-64*.28);
 const oldTop=parseFloat(b.button.style.top);b.titleArea.top+=40;window.dispatchEvent(new Event('resize'));
 expect(parseFloat(b.button.style.top)-oldTop).toBeCloseTo(40);
 const before=parseFloat(b.button.style.left);b.button.click();expect(parseFloat(b.button.style.left)).toBeCloseTo(before);
});
it('clears the mouth and notes immediately when dragging or reducing motion during the song',async()=>{
 const b=await setup();b.enter();b.tick(0);b.tick(6500);
 expect(b.targets.at(-1).humming).toBeGreaterThan(0);
 b.hide(true);expect(b.targets.at(-1)).toBeNull();expect(b.hero.querySelector('[data-portrait-music]').hidden).toBe(true);
 b.hide(false);b.media.matches=true;b.media.change();expect(b.targets.at(-1)).toBeNull();
 expect(b.hero.querySelector('[data-portrait-music]').hidden).toBe(true);
});
it('freezes all facial rhythm channels while the document is hidden',async()=>{
 const b=await setup();b.enter();b.tick(0);b.tick(6500);
 const before={...b.targets.at(-1).motion};expect(before.cheeks).toBeGreaterThan(0);
 b.hide(true);expect(b.targets.at(-1)).toBeNull();
 b.hide(false);b.tick(30000);expect(b.targets.at(-1).motion).toEqual(before);
 b.tick(100);expect(b.targets.at(-1).motion).not.toEqual(before);
});

it('keeps all facial motions and notes active late in the five-second head stay and through the two-second departure',async()=>{
 const b=await setup();b.enter();b.tick(0);b.tick(10000);
 expect(b.button.dataset.state).toBe('humming');expect(b.targets.at(-1).singing).toBe(1);
 expect(b.targets.at(-1).motion.cheeks).toBeGreaterThan(0);
 const music=b.hero.querySelector('[data-portrait-music]');expect(music.hidden).toBe(false);
 expect([...music.children].some(note=>Number(note.style.opacity)>.1)).toBe(true);
 b.tick(1000);expect(b.button.dataset.state).toBe('to-title');expect(music.hidden).toBe(false);
 b.tick(2000);expect(b.targets.at(-1).singing).toBe(1);expect(b.frames.size).toBe(1);
 b.tick(2000);expect(music.hidden).toBe(true);expect(b.frames.size).toBe(1);
 b.tick(2000);expect(b.button.dataset.state).toBe('perched');expect(b.frames.size).toBe(0);
});

it('keeps the side sprite parked on activation after reduced motion is disabled',async()=>{
 const b=await setup({reduced:true});b.enter();expect(b.button.dataset.side).toBe('ready');
 expect(b.button.style.getPropertyValue('--butterfly-perch')).toBe('1');
 expect(b.button.style.getPropertyValue('--butterfly-bank')).toBe('0deg');
 b.media.matches=false;b.media.change();b.button.click();expect(b.button.style.getPropertyValue('--butterfly-perch')).toBe('1');
 b.tick(0);b.tick(260);expect(b.button.style.getPropertyValue('--butterfly-perch')).toBe('1');
 b.root.dispatchEvent(new Event('portrait-drag'));expect(b.button.dataset.state).toBe('perched');
});
it('retains the original butterfly if only the side artwork fails',async()=>{
 const b=await setup({sideFails:true,reduced:true});b.enter();
 expect(b.button.dataset.side).toBe('unavailable');expect(b.button.hidden).toBe(false);
 expect(b.button.style.getPropertyValue('--butterfly-perch')).toBe('0');
});
it('aligns and closes the wings before revealing the side sprite during the slower approach',async()=>{
 const b=await setup();b.enter();b.tick(0);b.tick(15800);
 expect(b.button.dataset.state).toBe('to-title');
 expect(Number(b.button.style.getPropertyValue('--butterfly-fold'))).toBe(1);
 expect(Number(b.button.style.getPropertyValue('--butterfly-side'))).toBe(0);
 expect(Number(b.button.style.getPropertyValue('--butterfly-opacity'))).toBeGreaterThan(0);
 b.tick(400);
 expect(Number(b.button.style.getPropertyValue('--butterfly-turn'))).toBe(1);
 expect(Number(b.button.style.getPropertyValue('--butterfly-side'))).toBeGreaterThan(0);
 b.tick(800);expect(b.button.dataset.state).toBe('perched');
 expect(Number(b.button.style.getPropertyValue('--butterfly-side'))).toBe(1);
});
