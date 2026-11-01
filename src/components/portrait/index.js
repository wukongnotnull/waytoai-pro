import {Skin} from './physics.mjs';
import {Mood} from './mood.mjs';
import {gazeTarget,smoothGaze,layeredGazeOffset,gazeShader,eyeHeight} from './gaze.mjs';
import {blinkAmount,blinkShader} from './blink.mjs';
import {singingShader} from './humming.mjs';
export function initPortrait(root) {
if (!root || root.dataset.initialized) return;
root.dataset.initialized='true';
const labels=JSON.parse(root.dataset.portraitLabels);
const canvas=root.querySelector('canvas'), status=root.querySelector('[data-portrait-status]');
const stage=root.querySelector('.portrait-stage'),portraitFrame=root.querySelector('.portrait-frame'),hero=root.closest('section'),navbar=document.querySelector('.navbar.fixed-top');
const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let butterfly=null;
root.addEventListener('butterfly-pose',event=>{butterfly=event.detail;});
function showFallback(){
 status.textContent=labels.fallback;canvas.hidden=true;root.querySelector('img').hidden=false;

}
if(!gl)showFallback();
else start().catch(error=>{console.error(error);showFallback();});
async function start(){
 const image=new Image();image.src='/images/portrait/portrait-comic.webp';await image.decode();
 // Assets already contain the calibrated background and bust alpha mask.
 const cut=document.createElement('canvas');cut.width=image.width;cut.height=image.height;
 const ctx=cut.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
 const {data}=ctx.getImageData(0,0,cut.width,cut.height),w=cut.width,h=cut.height;
 const vert=`attribute vec2 home;attribute vec2 offset;uniform vec4 portraitRect;varying vec2 uv;varying float strain;void main(){uv=(home-vec2(.01,-.04))/vec2(.98,.98);strain=length(offset);vec2 p=portraitRect.xy+(home+offset)*portraitRect.zw;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}`;
 const frag=`precision highp float;uniform sampler2D photo;uniform sampler2D closedEyes;uniform sampler2D exprA;uniform sampler2D exprB;uniform vec2 exprOn;uniform float expressionMix;uniform sampler2D irisLayer;uniform sampler2D scleraLayer;uniform sampler2D eyeMask;uniform vec2 irisMotion;uniform vec2 gaze;uniform float gazeReady;uniform vec2 eyeHeights;uniform float blink;uniform float singing;uniform vec3 songMotion;uniform vec4 songRelax;varying vec2 uv;varying float strain;
 ${gazeShader}
 ${blinkShader}
 ${singingShader}
 void main(){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)discard;vec4 color=texture2D(photo,uv);
 color.rgb=followEyes(uv,color.rgb,17.);
 color.rgb=closeEye(uv,vec2(509./1254.,547./1254.),color.rgb);
 color.rgb=closeEye(uv,vec2(714./1254.,545./1254.),color.rgb);
 float faceMask=1.-smoothstep(.82,1.,length((uv-vec2(.494,.5))/vec2(.225,.235)));
 vec2 faceUV=singingUV(uv);
 vec3 faceA=mix(color.rgb,followEyes(uv,texture2D(exprA,faceUV).rgb,eyeHeights.x),exprOn.x);
 vec3 faceB=mix(color.rgb,followEyes(uv,texture2D(exprB,faceUV).rgb,eyeHeights.y),exprOn.y);
 vec3 expressionFace=mix(faceA,faceB,expressionMix);
 if(singing>0.){
  float lips=songMask(uv,vec2(.49,.604),vec2(.075,.045));
  vec3 softSmile=texture2D(exprB,uv+vec2(.003,-.007)*lips).rgb;
  vec3 relaxed=mix(faceA,softSmile,lips*songRelax.x);
  float eyes=songMask(uv,vec2(.49,.43),vec2(.19,.085));
  float cheeks=max(songMask(uv,vec2(.36,.535),vec2(.075,.065)),songMask(uv,vec2(.628,.533),vec2(.075,.065)));
  float resting=1.-(1.-lips*songRelax.y)*(1.-eyes*songRelax.z)*(1.-cheeks*songRelax.w);
  expressionFace=mix(relaxed,color.rgb,resting);
 }
 color.rgb=mix(color.rgb,expressionFace,faceMask*(singing>0.?singing:1.));
 color.rgb*=1.+min(strain*.3,.09);if(color.a<.01)discard;gl_FragColor=color;}`;
 function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 function makeTexture(source){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);return t;}
 const texture=makeTexture(image),textures={rest:texture};
 let songTextures=null;
 Promise.all(['singing-pucker','singing-closed'].map(async name=>{
  const image=new Image();image.src=`/images/portrait/comic-${name}.webp`;await image.decode();return image;
 })).then(images=>{songTextures=images.map(makeTexture);canvas.dataset.song='ready';},()=>{canvas.dataset.song='unavailable';});
 let gazeTextures=null;
 Promise.all(['eye-iris','eye-sclera','eye-aperture'].map(async name=>{
  const image=new Image();image.src=`/images/portrait/${name}.webp`;await image.decode();return image;
 })).then(images=>{gazeTextures=images.map(makeTexture);canvas.dataset.gaze='ready';},()=>{canvas.dataset.gaze='unavailable';});
 const assetLoad=Promise.all(['angry','shock','ouch','dizzy'].map(async name=>{const img=new Image();img.src=`/images/portrait/comic-${name}.webp`;try{await img.decode();textures[name]=makeTexture(img);}catch(error){console.error(`Expression ${name} unavailable`,error);}}));
 assetLoad.then(()=>{canvas.dataset.expressions=Object.keys(textures).length===5?'ready':'partial';});
 gl.uniform1i(gl.getUniformLocation(program,'photo'),0);gl.uniform1i(gl.getUniformLocation(program,'exprA'),1);gl.uniform1i(gl.getUniformLocation(program,'exprB'),2);
 gl.uniform1i(gl.getUniformLocation(program,'closedEyes'),3);
 gl.uniform1i(gl.getUniformLocation(program,'irisLayer'),4);
 gl.uniform1i(gl.getUniformLocation(program,'scleraLayer'),5);
 gl.uniform1i(gl.getUniformLocation(program,'eyeMask'),6);
 const expressionMixUniform=gl.getUniformLocation(program,'expressionMix'),exprOnUniform=gl.getUniformLocation(program,'exprOn');
 let fromFace='rest',toFace='rest',faceMix=1,transitionAt=0;
 const mood=new Mood();
 const skin=new Skin(64),{n,s}=skin,home=new Float32Array(s*s*2),indices=[];
 for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){const k=(y*s+x)*2;home[k]=x/n;home[k+1]=y/n;if(x<n&&y<n){const i=y*s+x;indices.push(i,i+1,i+s,i+1,i+s+1,i+s);}}
 function attribute(name,values,usage){const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,values,usage);const at=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);return buffer;}
 attribute('home',home,gl.STATIC_DRAW);const dynamic=attribute('offset',skin.u,gl.DYNAMIC_DRAW),elements=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
 const portraitRectUniform=gl.getUniformLocation(program,'portraitRect');
 const eyeHeightsUniform=gl.getUniformLocation(program,'eyeHeights');
 const irisMotionUniform=gl.getUniformLocation(program,'irisMotion');
 const songRelaxUniform=gl.getUniformLocation(program,'songRelax');
 const songMotionUniform=gl.getUniformLocation(program,'songMotion');
 const singingUniform=gl.getUniformLocation(program,'singing');
 const gazeUniform=gl.getUniformLocation(program,'gaze'),gazeReadyUniform=gl.getUniformLocation(program,'gazeReady'),blinkUniform=gl.getUniformLocation(program,'blink');
 let lastPointer=null,lastPointerMove=-Infinity,pointerType='mouse',rendered=skin.positions(),lastExpression='rest';
 let hand=null,armed=null,pointerClient=null,look={x:0,y:0},nextBlink=performance.now()+2800,blinkAt=-10000,last=performance.now(),active=false;
 let frameId=null,visible=typeof IntersectionObserver==='undefined';
 const pos=e=>{const r=portraitFrame.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};};
 function occupied(p){
  let best=Infinity,nearest=0;
  for(let i=0;i<home.length;i+=2){const d=(home[i]+rendered[i]-p.x)**2+(home[i+1]+rendered[i+1]-p.y)**2;if(d<best){best=d;nearest=i;}}
  if(best>.001)return false;
  const u=(home[nearest]-.01)/.98,v=(home[nearest+1]+.04)/.98;
  if(u<0||v<0||u>=1||v>=1)return false;
  return data[(Math.floor(v*h)*w+Math.floor(u*w))*4+3]>30;
 }
 window.addEventListener('pointermove',e=>{const p=pos(e);
 if(!hand&&(!pointerClient||e.clientX!==pointerClient.clientX||e.clientY!==pointerClient.clientY))lastPointerMove=performance.now();
 lastPointer=p;pointerClient={clientX:e.clientX,clientY:e.clientY};pointerType=e.pointerType||'mouse';
 if(armed&&e.pointerId===armed.id){const distance=Math.hypot(e.clientX-armed.cx,e.clientY-armed.cy);if(distance>7&&!hand){if(Math.abs(e.clientY-armed.cy)>Math.abs(e.clientX-armed.cx)*1.4){armed=null;return;}begin(armed);}}
 if(hand&&hand.id===e.pointerId){const dx=p.x-hand.x,dy=p.y-hand.y,d=Math.hypot(dx,dy),limit=.8,scale=d?limit*Math.tanh(d/limit)/d:1;hand.dx=dx*scale;hand.dy=dy*scale;}});
 function begin(p){lastPointerMove=-Infinity;butterfly=null;root.dispatchEvent(new Event('portrait-drag'));hand={...p,dx:0,dy:0};armed=null;canvas.classList.add('dragging');stage.classList.add('dragging');try{canvas.setPointerCapture(p.id);}catch{}status.textContent=labels.pulling;}
 hero.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('a,button,input,textarea,select,label,summary'))return;const p=pos(e);if(!occupied(p))return;if(e.pointerType!=='touch')e.preventDefault();lastPointer=p;pointerClient={clientX:e.clientX,clientY:e.clientY};pointerType=e.pointerType||'mouse';const grab={...p,id:e.pointerId,cx:e.clientX,cy:e.clientY};if(e.pointerType==='touch'){armed=grab;setTimeout(()=>{if(armed===grab)begin(grab);},340);}else begin(grab);});
 function release(event){if(hand&&event?.pointerId!==undefined&&event.pointerId!==hand.id)return;if(hand){const pull=Math.hypot(hand.dx,hand.dy);const cancelled=!!event&&event.type!=='pointerup';if(!cancelled)skin.step(1/120,hand);mood.release(performance.now(),pull,cancelled);hand=null;canvas.classList.remove('dragging');stage.classList.remove('dragging');}armed=null;}
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
 hero.addEventListener('touchmove',e=>{if(hand&&e.cancelable)e.preventDefault();},{passive:false});
 function leavePage(){lastPointerMove=-Infinity;lastPointer=null;pointerClient=null;release({type:'pointercancel'});}
 document.documentElement.addEventListener('pointerleave',leavePage);
 window.addEventListener('blur',leavePage);
 function resetPortrait(){release();skin.reset();mood.reset();fromFace=toFace='rest';faceMix=1;lastPointerMove=-Infinity;lastPointer=null;pointerClient=null;status.textContent=labels.reset;}

 canvas.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();blinkAt=performance.now();}if(e.key==='Escape')resetPortrait();});
 function updateActivity(){
  const next=visible&&!document.hidden;if(next===active)return;active=next;
  if(active){last=performance.now();frameId=requestAnimationFrame(frame);}
  else{lastPointerMove=-Infinity;cancelAnimationFrame(frameId);frameId=null;release({type:'pointercancel'});look={x:0,y:0};}
 }
 document.addEventListener('visibilitychange',updateActivity);
 if(typeof IntersectionObserver!=='undefined'){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.target===root){visible=entry.isIntersecting;updateActivity();}
  });
  observer.observe(root);
 }
 // The portrait keeps its calibrated square; only the render surface fills the hero.
 function layout(){
  const area=hero.getBoundingClientRect(),anchor=stage.getBoundingClientRect(),r=portraitFrame.getBoundingClientRect();
  if(!area.width||!area.height||!r.width||!r.height)return null;
  const left=`${area.left-anchor.left}px`,top=`${area.top-anchor.top}px`,width=`${area.width}px`,height=`${area.height}px`;
  if(canvas.style.left!==left)canvas.style.left=left;
  if(canvas.style.top!==top)canvas.style.top=top;
  if(canvas.style.width!==width)canvas.style.width=width;
  if(canvas.style.height!==height)canvas.style.height=height;
  const ratio=Math.min(devicePixelRatio,2),cw=Math.round(area.width*ratio),ch=Math.round(area.height*ratio);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;gl.viewport(0,0,cw,ch);}
  gl.uniform4f(portraitRectUniform,(r.left-area.left)/area.width,(r.top-area.top)/area.height,r.width/area.width,r.height/area.height);
  const visibleTop=Math.max(area.top,navbar?.getBoundingClientRect().bottom||area.top);
  return {left:(area.left-r.left)/r.width,top:(visibleTop-r.top)/r.height,right:(area.right-r.left)/r.width,bottom:(area.bottom-r.top)/r.height};
 }
 function frame(now){frameId=null;if(!active)return;const elapsed=Math.min(.05,(now-last)/1000);last=now;const steps=Math.max(1,Math.ceil(elapsed*120));for(let k=0;k<steps;k++)skin.step(elapsed/steps,hand);
 const bounds=layout();
 if(pointerClient)lastPointer=pos(pointerClient);
 rendered=skin.positions(bounds||undefined);
 const wasRecovering=!!mood.pending;
 const expression=mood.update(now,{settled:skin.settled(),held:!!hand,pull:hand?Math.hypot(hand.dx,hand.dy):0});
 if(wasRecovering&&!mood.pending&&expression==='dizzy'){skin.reset();rendered=skin.positions(bounds||undefined);}
 canvas.dataset.recovering=String(!!mood.pending);
 const wanted=textures[expression]?expression:'rest';
 if(wanted!==toFace){fromFace=faceMix<.5?fromFace:toFace;toFace=wanted;transitionAt=now;faceMix=0;}
 faceMix=Math.min(1,(now-transitionAt)/(toFace==='rest'?240:130));
 canvas.dataset.expression=expression;

 if(expression!==lastExpression){status.textContent=labels[expression];lastExpression=expression;}
 const calm=fromFace==='rest'&&toFace==='rest';
 const guest=!hand&&!motionPreference.matches?butterfly:null;
 const watching=!hand&&(!!guest?.point||(lastPointer!==null&&pointerType!=='touch'&&now-lastPointerMove<3000));
 const target=watching?gazeTarget(guest?.point?pos(guest.point):lastPointer):{x:0,y:0};
 const idleMouse=!hand&&!guest&&lastPointer!==null&&pointerType!=='touch';
 look=smoothGaze(look,target,elapsed,!watching,idleMouse?1/3:.1);
 const irisMotion=layeredGazeOffset(look);
 gl.uniform2f(irisMotionUniform,irisMotion.x,irisMotion.y);
 if(now>nextBlink){if(!motionPreference.matches)blinkAt=now;nextBlink=now+2600+Math.random()*3200;}const blink=blinkAmount(now-blinkAt);
 const singing=calm&&songTextures?(guest?.singing||0):0;
 const motion=singing?guest?.motion:null,settle=singing?guest?.settle:null;
 gl.uniform4f(songRelaxUniform,settle?.mouth||0,settle?.rest||0,settle?.eyes||0,settle?.cheeks||0);
 gl.uniform3f(songMotionUniform,motion?.mouth||0,motion?.eyes||0,motion?.cheeks||0);
 gl.uniform1f(singingUniform,singing);canvas.dataset.singing=String(singing);
 gl.clear(gl.COLOR_BUFFER_BIT);gl.bindBuffer(gl.ARRAY_BUFFER,dynamic);gl.bufferSubData(gl.ARRAY_BUFFER,0,rendered);gl.uniform2f(gazeUniform,look.x,look.y);gl.uniform1f(gazeReadyUniform,gazeTextures?1:0);gl.uniform1f(blinkUniform,!calm||!textures.ouch?0:blink);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,singing?songTextures[0]:textures[fromFace]);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,singing?songTextures[1]:textures[toFace]);
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,textures.ouch||texture);
 for(let layer=0;layer<3;layer++){gl.activeTexture(gl.TEXTURE4+layer);gl.bindTexture(gl.TEXTURE_2D,gazeTextures?.[layer]||texture);}
 gl.uniform2f(eyeHeightsUniform,singing?0:eyeHeight(fromFace),singing?0:eyeHeight(toFace));
 gl.uniform1f(expressionMixUniform,singing?0:faceMix);gl.uniform2f(exprOnUniform,singing?1:fromFace==='rest'?0:1,singing?1:toFace==='rest'?0:1);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);if(faceMix===1)fromFace=toFace;
 frameId=requestAnimationFrame(frame);
 }
 layout();canvas.dataset.ready='true';root.querySelector('img').hidden=true;updateActivity();
}

}
