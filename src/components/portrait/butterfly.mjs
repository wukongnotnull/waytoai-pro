import {singingEnvelope,singingMotion,singingRecovery,SINGING_DURATION,SINGING_RELEASE} from './humming.mjs';

const FLIGHT=6000,TRANSFER=6000,DEPARTURE=900;
export class ButterflyFlight {
 constructor(reduced=false){this.reduced=reduced;this.state=reduced?'perched':'flying';this.time=0;this.departed=null;this.hasSung=false;}
 advance(ms){
  this.time+=Math.max(0,ms);
  if(this.state==='flying'&&this.time>=FLIGHT){this.time-=FLIGHT;this.state='humming';this.hasSung=true;}
  if(this.state==='humming'&&this.time>=SINGING_DURATION){this.time-=SINGING_DURATION;this.state='to-title';}
  if(this.state==='to-title'&&this.time>=TRANSFER){this.time-=TRANSFER;this.state='perched';}
  if(this.state==='leaving'&&this.time>=DEPARTURE)this.state='gone';
 }
 replay(){if(!this.reduced&&this.state!=='perched'){this.fromPerch=this.state==='perched';this.state='flying';this.time=0;this.hasSung=false;}}
 interrupt(){
  if(this.state==='perched'||this.state==='gone'||this.state==='leaving')return;
  if(this.reduced){this.state='gone';return;}
  this.departed={state:this.state,time:this.time,fromPerch:this.fromPerch};this.state='leaving';this.time=0;
 }
 setReduced(value){this.reduced=value;if(value){this.state='perched';this.time=0;this.hasSung=false;}}
}
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
// Finish folding and alignment before mixing the two distinct silhouettes.
export function landingPose(progress){
 const soften=value=>{const t=Math.max(0,Math.min(1,value));return t*t*t*(t*(t*6-15)+10);};
 return {fold:soften(progress/.5),turn:soften(progress/.6),side:soften((progress-.6)/.4)};
}
// Opacity has its own wider, gentler window; geometry keeps the established timing.
export const landingOpacity=progress=>ease((progress-.45)/.55);
function curve(points,t){
 const at=Math.min(points.length-1.000001,t*(points.length-1)),i=Math.floor(at),u=at-i;
 const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
 const value=k=>.5*((2*b[k])+(-a[k]+c[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(-a[k]+3*b[k]-3*c[k]+d[k])*u*u*u);
 return {x:value('x'),y:value('y')};
}
export function butterflyPose(f,hero,portrait,size,title){
 const head={x:portrait.left+portrait.width*.62,y:portrait.top+portrait.height*.14-size*.2};
 // Side sprite foot contact is at 78% / 92% of its transparent square.
 const land={x:title.right-(title.right-title.left)*.12-size*.28,y:title.top+title.height*.18-size*.42};
 let point=land,rotation=-14,perch=0;
 if(f.state==='perched'){perch=1;rotation=0;}
 if(f.state==='flying'){
  const p=(x,y)=>({x:portrait.left+portrait.width*x,y:portrait.top+portrait.height*y});
  const points=[f.fromPerch?land:{x:hero.right+size,y:portrait.top+portrait.height*.3},p(.8,.6),p(.2,.34),p(.86,.13),head];
  const t=Math.min(1,f.time/FLIGHT);
  point=curve(points,ease(t));rotation=mix(Math.sin(t*Math.PI*5)*22,-14,t*t);
  if(f.fromPerch){perch=1-ease(f.time/260);rotation*=1-perch;}
 }else if(f.state==='humming')point=head;
 else if(f.state==='to-title'){
  const t=ease(Math.min(1,f.time/TRANSFER)),ceiling=Math.max(hero.flightTop??hero.top+size,Math.min(head.y,land.y)-portrait.height*.22);
  // A gentle arch lifts clear of the hair, then eases onto the character.
  const a={x:head.x,y:ceiling},b={x:land.x+size,y:ceiling};
  const cubic=k=>(1-t)**3*head[k]+3*(1-t)**2*t*a[k]+3*(1-t)*t*t*b[k]+t**3*land[k];
  point={x:cubic('x'),y:cubic('y')};const fold=Math.max(0,Math.min(1,(f.time-(TRANSFER-2400))/2400));perch=fold*fold*fold*(fold*(fold*6-15)+10);rotation=(-14-Math.sin(t*Math.PI)*14)*(1-perch);
 }else if(f.state==='leaving'){
  const origin=butterflyPose(f.departed,hero,portrait,size,title),t=Math.min(1,f.time/DEPARTURE);
  point={x:mix(origin.x,hero.right+size,t*t),y:origin.y-portrait.height*.3*Math.sin(t*Math.PI/2)};
  perch=origin.perch*(1-ease(f.time/260));rotation=mix(origin.rotation,25,ease(f.time/260));
 }
 // Keep the original two-second post-lift-off hold even when the flight slows down.
 const songTime=f.state==='humming'?f.time:f.state==='to-title'?SINGING_DURATION+f.time:f.state==='perched'&&f.hasSung?SINGING_DURATION+TRANSFER+f.time:0;
 const release=f.hasSung&&(f.state==='to-title'||f.state==='perched')?Math.max(0,(songTime-SINGING_DURATION-2000)/SINGING_RELEASE):0;
 const motion=singingMotion(songTime,release);
 return {...point,rotation,perch,songTime,motion,settle:singingRecovery(release),singing:singingEnvelope(songTime,release),humming:motion.mouth,
  watching:f.state==='flying'||f.state==='to-title'};
}
