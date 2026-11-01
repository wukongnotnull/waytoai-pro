import {ButterflyFlight,butterflyPose,landingPose,landingOpacity} from './butterfly.mjs';

export function initButterfly(root){
 const hero=root?.closest('section'),button=hero?.querySelector('[data-butterfly]'),anchor=root?.querySelector('.portrait-frame');
 const title=hero?.querySelector('[data-butterfly-anchor]'),music=hero?.querySelector('[data-portrait-music]');
 if(!button||!anchor||!title||button.dataset.initialized)return ()=>{};
 button.dataset.initialized='true';
 const navbar=document.querySelector('.navbar.fixed-top');
 const preference=matchMedia('(prefers-reduced-motion: reduce)'),flight=new ButterflyFlight(preference.matches);
 let ready=false,sideReady=false,disposed=false,visible=typeof IntersectionObserver==='undefined',active=false,frameId=null,last=null;
 const emit=detail=>root.dispatchEvent(new CustomEvent('butterfly-pose',{detail}));
 const moving=()=>['flying','humming','to-title','leaving'].includes(flight.state);
 function draw(){
  if(!ready||disposed)return;
  const area=hero.getBoundingClientRect(),portrait=anchor.getBoundingClientRect();
  const size=Math.max(area.width>=768?64:48,Math.min(80,portrait.width*.16));
  const sky={top:area.top,right:area.right,flightTop:Math.max(area.top,navbar?.getBoundingClientRect().bottom||area.top)+size*.5+4};
  const pose=butterflyPose(flight,sky,portrait,size,title.getBoundingClientRect());
  button.hidden=flight.state==='gone';
  button.dataset.state=flight.state;
  button.dataset.paused=String(!active||preference.matches);
  button.style.width=`${size}px`;
  button.style.left=`${pose.x-area.left}px`;button.style.top=`${pose.y-area.top}px`;
  button.style.setProperty('--butterfly-bank',`${pose.rotation}deg`);
  button.style.setProperty('--butterfly-perch',String(sideReady?pose.perch:0));
  button.style.setProperty('--butterfly-opacity',String(landingOpacity(sideReady?pose.perch:0)));
  const landing=landingPose(sideReady?pose.perch:0);
  for(const [channel,value] of Object.entries(landing))button.style.setProperty(`--butterfly-${channel}`,String(value));
  button.setAttribute('aria-disabled','true');button.disabled=true;button.tabIndex=-1;
  if(music){
   music.hidden=!(active&&pose.singing>0);
   music.style.left=`${portrait.left+portrait.width*.53-area.left}px`;
   music.style.top=`${portrait.top+portrait.height*.56-area.top}px`;
   music.style.fontSize=`${Math.max(16,Math.min(24,portrait.width*.05))}px`;
   [...music.children].forEach((note,i)=>{
    const age=pose.songTime-i*360,phase=Math.max(0,age%1400)/1400;
    note.style.opacity=music.hidden||age<0?'0':String(Math.sin(phase*Math.PI)*Math.min(1,pose.songTime/200)*pose.singing);
    note.style.transform=`translate(${portrait.width*(.05+phase*.12)}px,${-portrait.height*(.03+phase*.12)}px) rotate(${phase*16-8}deg)`;
   });
  }
  emit(active&&(pose.watching||pose.singing>0)?{point:pose.watching?{clientX:pose.x,clientY:pose.y}:null,humming:pose.humming,singing:pose.singing,motion:pose.motion,settle:pose.settle}:null);
 }
 function schedule(){if(active&&ready&&moving()&&frameId===null)frameId=requestAnimationFrame(frame);}
 function frame(now){
  frameId=null;if(!active||disposed)return;
  if(last!==null)flight.advance(now-last);last=now;draw();schedule();
 }
 function activity(){
  const next=visible&&!document.hidden;
  if(next!==active){active=next;last=null;cancelAnimationFrame(frameId);frameId=null;}
  draw();schedule();
 }
 function interrupt(){flight.interrupt();draw();schedule();}
 function changePreference(){
  flight.setReduced(preference.matches);last=null;cancelAnimationFrame(frameId);frameId=null;draw();schedule();
 }
 const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;activity();
 });
 observer?.observe(hero);
 document.fonts?.ready.then(draw);
 root.addEventListener('portrait-drag',interrupt);
 document.addEventListener('visibilitychange',activity);
 window.addEventListener('resize',draw);window.addEventListener('scroll',draw,{passive:true});
 preference.addEventListener('change',changePreference);
 button.dataset.side='loading';
 const side=new Image();side.src='/images/portrait/butterfly-side.webp';
 side.decode().then(()=>{if(disposed)return;sideReady=true;button.dataset.side='ready';draw();},()=>{if(disposed)return;button.dataset.side='unavailable';draw();});
 const image=new Image();image.src='/images/portrait/butterfly.webp';
 image.decode().then(()=>{if(disposed)return;ready=true;activity();},()=>{button.hidden=true;emit(null);});
 return ()=>{
  disposed=true;cancelAnimationFrame(frameId);observer?.disconnect();emit(null);if(music)music.hidden=true;
  root.removeEventListener('portrait-drag',interrupt);
  document.removeEventListener('visibilitychange',activity);window.removeEventListener('resize',draw);window.removeEventListener('scroll',draw);
  preference.removeEventListener('change',changePreference);
 };
}
