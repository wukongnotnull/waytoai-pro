import {Skin} from './physics.mjs';
import {Mood} from './mood.mjs';
import {gazeTarget} from './gaze.mjs';
export function initPortrait(root) {
if (!root || root.dataset.initialized) return;
root.dataset.initialized='true';
const labels=JSON.parse(root.dataset.portraitLabels);
const canvas=root.querySelector('canvas'), status=root.querySelector('[data-portrait-status]');
const stage=root.querySelector('.portrait-stage'),portraitFrame=root.querySelector('.portrait-frame'),hero=root.closest('section'),navbar=document.querySelector('.navbar.fixed-top');
const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function showFallback(){
 status.textContent=labels.fallback;canvas.hidden=true;root.querySelector('img').hidden=false;
 root.querySelector('[data-portrait-tip]').hidden=true;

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
 const frag=`precision highp float;uniform sampler2D photo;uniform sampler2D exprA;uniform sampler2D exprB;uniform vec2 exprOn;uniform float expressionMix;uniform vec2 gaze;uniform float blink;varying vec2 uv;varying float strain;
 // Recompose only the iris inside a fixed eye opening. Eyelids and glasses
 // keep their original UVs, so moving the gaze cannot squeeze them into a slit.
 vec3 iris(vec2 at,vec2 center,vec3 original){
  vec2 size=vec2(1254.,1254.);vec2 q=(at-center)*size;
  float aperture=1.-smoothstep(.78,1.,length(q/vec2(42.,13.)));
  vec2 move=gaze*vec2(5.5,2.);
  float oldIris=1.-smoothstep(.83,1.05,length(q/vec2(17.5,18.)));
  float newIris=1.-smoothstep(.83,1.05,length((q-move)/vec2(17.5,18.)));
  vec2 whiteAt=center+vec2(q.x<0.?-25.:25.,q.y*.6)/size;
  vec3 sclera=texture2D(photo,whiteAt).rgb;
  vec3 cleaned=mix(original,sclera,oldIris);
  vec3 pupil=texture2D(photo,at-move/size).rgb;
  vec3 result=mix(cleaned,pupil,newIris);
  return mix(original,result,aperture*smoothstep(.02,.12,length(gaze)));
 }
 void main(){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)discard;vec4 color=texture2D(photo,uv);
 color.rgb=iris(uv,vec2(509./1254.,547./1254.),color.rgb);
 color.rgb=iris(uv,vec2(714./1254.,545./1254.),color.rgb);
 float lids=max(1.-smoothstep(.7,1.,length((uv-vec2(.4059,.4362))/vec2(.032,.011))),1.-smoothstep(.7,1.,length((uv-vec2(.5694,.4346))/vec2(.032,.011))));
 vec4 skin=texture2D(photo,vec2(uv.x,.413));color.rgb=mix(color.rgb,skin.rgb,blink*lids);
 // A fine lid crease keeps the blink from becoming a flat patch.
 float crease=exp(-pow((uv.y-.4354)/.0018,2.))*lids*blink;color.rgb=mix(color.rgb,vec3(.37,.23,.19),crease*.58);
 float faceMask=1.-smoothstep(.82,1.,length((uv-vec2(.494,.5))/vec2(.225,.235)));
 vec3 faceA=mix(color.rgb,texture2D(exprA,uv).rgb,exprOn.x);
 vec3 faceB=mix(color.rgb,texture2D(exprB,uv).rgb,exprOn.y);
 color.rgb=mix(color.rgb,mix(faceA,faceB,expressionMix),faceMask);
 color.rgb*=1.+min(strain*.3,.09);if(color.a<.01)discard;gl_FragColor=color;}`;
 function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 function makeTexture(source){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);return t;}
 const texture=makeTexture(image),textures={rest:texture};
 const assetLoad=Promise.all(['angry','shock','ouch','dizzy'].map(async name=>{const img=new Image();img.src=`/images/portrait/comic-${name}.webp`;try{await img.decode();textures[name]=makeTexture(img);}catch(error){console.error(`Expression ${name} unavailable`,error);}}));
 assetLoad.then(()=>{canvas.dataset.expressions=Object.keys(textures).length===5?'ready':'partial';});
 gl.uniform1i(gl.getUniformLocation(program,'photo'),0);gl.uniform1i(gl.getUniformLocation(program,'exprA'),1);gl.uniform1i(gl.getUniformLocation(program,'exprB'),2);
 const expressionMixUniform=gl.getUniformLocation(program,'expressionMix'),exprOnUniform=gl.getUniformLocation(program,'exprOn');
 let fromFace='rest',toFace='rest',faceMix=1,transitionAt=0;
 const mood=new Mood();
 const skin=new Skin(64),{n,s}=skin,home=new Float32Array(s*s*2),indices=[];
 for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){const k=(y*s+x)*2;home[k]=x/n;home[k+1]=y/n;if(x<n&&y<n){const i=y*s+x;indices.push(i,i+1,i+s,i+1,i+s+1,i+s);}}
 function attribute(name,values,usage){const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,values,usage);const at=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);return buffer;}
 attribute('home',home,gl.STATIC_DRAW);const dynamic=attribute('offset',skin.u,gl.DYNAMIC_DRAW),elements=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
 const portraitRectUniform=gl.getUniformLocation(program,'portraitRect');
 const gazeUniform=gl.getUniformLocation(program,'gaze'),blinkUniform=gl.getUniformLocation(program,'blink');
 let lastPointer=null,pointerType='mouse',rendered=skin.positions(),lastExpression='rest';
 let hand=null,armed=null,mouse={x:0,y:0},gaze={x:0,y:0},lastMove=0,nextBlink=performance.now()+2800,blinkAt=-10000,last=performance.now(),active=false;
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
 window.addEventListener('pointermove',e=>{const p=pos(e);lastPointer=p;pointerType=e.pointerType;mouse=gazeTarget(p,{x:.488,y:.387});lastMove=performance.now();
 if(armed&&e.pointerId===armed.id){const distance=Math.hypot(e.clientX-armed.cx,e.clientY-armed.cy);if(distance>7&&!hand){if(Math.abs(e.clientY-armed.cy)>Math.abs(e.clientX-armed.cx)*1.4){armed=null;return;}begin(armed);}}
 if(hand&&hand.id===e.pointerId){const dx=p.x-hand.x,dy=p.y-hand.y,d=Math.hypot(dx,dy),limit=.8,scale=d?limit*Math.tanh(d/limit)/d:1;hand.dx=dx*scale;hand.dy=dy*scale;}});
 function begin(p){hand={...p,dx:0,dy:0};armed=null;canvas.classList.add('dragging');stage.classList.add('dragging');try{canvas.setPointerCapture(p.id);}catch{}root.querySelector('[data-portrait-tip]').style.opacity='0';status.textContent=labels.pulling;}
 hero.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('a,button,input,textarea,select,label,summary'))return;const p=pos(e);if(!occupied(p))return;if(e.pointerType!=='touch')e.preventDefault();lastPointer=p;pointerType=e.pointerType;const grab={...p,id:e.pointerId,cx:e.clientX,cy:e.clientY};if(e.pointerType==='touch'){armed=grab;setTimeout(()=>{if(armed===grab)begin(grab);},340);}else begin(grab);});
 function release(event){if(hand&&event?.pointerId!==undefined&&event.pointerId!==hand.id)return;if(hand){const pull=Math.hypot(hand.dx,hand.dy);const cancelled=!!event&&event.type!=='pointerup';mood.release(performance.now(),pull,cancelled);hand=null;canvas.classList.remove('dragging');stage.classList.remove('dragging');}armed=null;}
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
 hero.addEventListener('touchmove',e=>{if(hand&&e.cancelable)e.preventDefault();},{passive:false});
 document.documentElement.addEventListener('pointerleave',()=>{lastMove=0;lastPointer=null;});
 function resetPortrait(){release();skin.reset();mood.reset();fromFace=toFace='rest';faceMix=1;lastPointer=null;gaze={x:0,y:0};mouse={x:0,y:0};lastMove=0;status.textContent=labels.reset;root.querySelector('[data-portrait-tip]').style.opacity='1';}

 canvas.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();blinkAt=performance.now();}if(e.key==='Escape')resetPortrait();});
 function updateActivity(){
  const next=visible&&!document.hidden;if(next===active)return;active=next;
  if(active){last=performance.now();frameId=requestAnimationFrame(frame);}
  else{cancelAnimationFrame(frameId);frameId=null;release({type:'pointercancel'});lastPointer=null;lastMove=0;}
 }
 document.addEventListener('visibilitychange',updateActivity);
 if(typeof IntersectionObserver!=='undefined'){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.target===hero){visible=entry.isIntersecting;updateActivity();}
  });
  observer.observe(hero);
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
 const bounds=layout();rendered=skin.positions(bounds||undefined);
 const wasRecovering=!!mood.pending;
 const expression=mood.update(now,{settled:skin.settled(),hover:pointerType==='mouse'&&lastPointer!==null&&occupied(lastPointer),held:!!hand,pull:hand?Math.hypot(hand.dx,hand.dy):0});
 if(wasRecovering&&!mood.pending&&expression==='dizzy'){skin.reset();rendered=skin.positions(bounds||undefined);}
 canvas.dataset.recovering=String(!!mood.pending);
 const wanted=textures[expression]?expression:'rest';
 if(wanted!==toFace){fromFace=faceMix<.5?fromFace:toFace;toFace=wanted;transitionAt=now;faceMix=0;}
 faceMix=Math.min(1,(now-transitionAt)/(toFace==='rest'?240:130));
 canvas.dataset.expression=expression;

 if(expression!==lastExpression){status.textContent=labels[expression];lastExpression=expression;}
 const calm=fromFace==='rest'&&toFace==='rest';
 const watching=calm&&!mood.pending&&now-lastMove<1800,goal=watching?mouse:{x:0,y:0};const ease=1-Math.exp(-elapsed*(watching?22:7));gaze.x+=(goal.x-gaze.x)*ease;gaze.y+=(goal.y-gaze.y)*ease;
 if(now>nextBlink){blinkAt=now;nextBlink=now+2600+Math.random()*3200;}const t=(now-blinkAt)/210;const blink=t>=0&&t<=1?Math.sin(t*Math.PI):0;
 gl.clear(gl.COLOR_BUFFER_BIT);gl.bindBuffer(gl.ARRAY_BUFFER,dynamic);gl.bufferSubData(gl.ARRAY_BUFFER,0,rendered);gl.uniform2f(gazeUniform,calm?gaze.x:0,calm?gaze.y:0);gl.uniform1f(blinkUniform,reduced||!calm?0:blink);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,textures[fromFace]);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,textures[toFace]);
 gl.uniform1f(expressionMixUniform,faceMix);gl.uniform2f(exprOnUniform,fromFace==='rest'?0:1,toFace==='rest'?0:1);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);if(faceMix===1)fromFace=toFace;
 frameId=requestAnimationFrame(frame);
 }
 layout();canvas.dataset.ready='true';root.querySelector('img').hidden=true;updateActivity();
}

}
