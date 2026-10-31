// A shared fixation keeps the eyes aligned, including close to the face.
export function gazeTarget(p,centre={x:.488,y:.387}){
 const dx=p.x-centre.x,dy=p.y-centre.y,d=Math.hypot(dx,dy);
 if(!d)return {x:0,y:0};
 const extent=Math.tanh(d*2.6);
 return {x:dx/d*extent,y:dy/d*extent};
}

// Exponential easing takes the same time at different display frame rates.
export function smoothGaze(current,target,elapsed){
 const amount=1-Math.exp(-Math.max(0,elapsed)/.12);
 return {x:current.x+(target.x-current.x)*amount,y:current.y+(target.y-current.y)*amount};
}

export const gazeShader=`
vec3 poseEye(vec2 at,vec2 center,float side,vec3 original,float height){
 vec2 q=(at-center)*1254.;
 float mask=1.-smoothstep(.88,1.,length(q/vec2(60.,height*1.55)));
 if(mask<=0.)return original;
 // Sample only the original forward-looking eyes. Move the eye interior
 // continuously while keeping the corners and lids fixed; never blend pupils.
 float interior=(1.-smoothstep(0.,58.,abs(q.x)))*(1.-smoothstep(7.,25.,abs(q.y)));
 vec2 patch=(q-gaze*vec2(5.,2.5)*interior)/vec2(160.,80.)+.5;
 vec2 cell=vec2(1.);
 vec2 sampleAt=(cell+vec2((side+patch.x)*.5,patch.y))/3.;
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
