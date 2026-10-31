// A shared fixation keeps the eyes aligned, including close to the face.
export function gazeTarget(p,centre={x:.488,y:.387}){
 const dx=p.x-centre.x,dy=p.y-centre.y,d=Math.hypot(dx,dy);
 if(!d)return {x:0,y:0};
 const extent=Math.tanh(d*2.6);
 return {x:dx/d*extent,y:dy/d*extent};
}

const irisScale=1.65;
export function irisMotion(direction){
 return {x:Math.max(-1,Math.min(1,direction.x))*3.2,
  y:Math.max(-1,Math.min(1,direction.y))*1.4,radius:16*irisScale};
}

export const gazeShader=`
vec3 poseEye(vec2 at,vec2 center,float side,vec3 original,float height){
 vec2 q=(at-center)*1254.;
 // The aperture is fixed in portrait coordinates: gaze never samples a lid.
 float arc=max(0.,1.-pow(q.x/42.,2.));
 float top=3.-15.*arc*height/17.,bottom=3.+11.*arc*height/17.;
 float mask=smoothstep(top,top+1.,q.y)*(1.-smoothstep(bottom-1.,bottom,q.y));
 mask*=1.-smoothstep(40.,42.,abs(q.x));
 if(mask<=0.)return original;
 // Enlarge one neutral iris, then translate its interior by only a few pixels.
 // Fixed aperture clips it behind the original eyelids, with no displaced copy.
 vec2 patch=(q-gazeOffset)/${irisScale.toFixed(2)}/vec2(160.,80.)+.5;
 vec2 sampleAt=(vec2(1.,1.)+vec2((side+patch.x)*.5,patch.y))/3.;
 return mix(original,texture2D(gazeAtlas,sampleAt).rgb,mask);
}
vec3 followEyes(vec2 at,vec3 original,float height){
 if(height<=0.||gazeReady<.5)return original;
 vec3 color=poseEye(at,vec2(509.,547.)/1254.,0.,original,height);
 return poseEye(at,vec2(714.,545.)/1254.,1.,color,height);
}`;

export function eyeHeight(expression){
 return ({rest:17,angry:12,shock:22})[expression]||0;
}
