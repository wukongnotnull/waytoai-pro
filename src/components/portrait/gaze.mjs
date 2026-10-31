// A shared fixation keeps the eyes aligned, including close to the face.
export function gazeTarget(p,centre={x:.488,y:.387}){
 const dx=p.x-centre.x,dy=p.y-centre.y,d=Math.hypot(dx,dy);
 if(!d)return {x:0,y:0};
 const extent=Math.tanh(d*2.6);
 return {x:dx/d*extent,y:dy/d*extent};
}

// One complete registered pose per direction. Never blend shifted copies of
// an iris: doing so leaves both the old pupil and the replacement visible.
export function gazePose(direction){
 // Keep the central area relaxed; directional sprites are gentle glances.
 if(Math.hypot(direction.x,direction.y)<.18)return 4;
 const sector=(Math.round(Math.atan2(direction.y,direction.x)/(Math.PI/4))+8)%8;
 return [5,8,7,6,3,0,1,2][sector];
}

export const gazeShader=`
vec3 poseEye(vec2 at,vec2 center,float side,vec3 original,float height){
 vec2 q=(at-center)*1254.;
 float mask=1.-smoothstep(.88,1.,length(q/vec2(60.,height*1.55)));
 if(mask<=0.)return original;
 // Pull directional irises gently toward neutral within the eye interior.
 // This remaps one texture, so there is no second pupil or crossfade ghost.
 vec2 direction=vec2(mod(gazePose,3.)-1.,floor(gazePose/3.)-1.);
 vec2 retreat=direction*vec2(14.,5.);
 // The right eye's individually refined left glance is already near neutral.
 if(gazePose==3.&&side>0.5)retreat.x=-3.;
 float interior=(1.-smoothstep(0.,58.,abs(q.x)))*(1.-smoothstep(7.,25.,abs(q.y)));
 vec2 patch=(q+retreat*interior)/vec2(160.,80.)+.5;
 vec2 cell=vec2(mod(gazePose,3.),floor(gazePose/3.));
 vec2 sampleAt=(cell+vec2((side+patch.x)*.5,patch.y))/3.;
 return mix(original,texture2D(gazeAtlas,sampleAt).rgb,mask);
}
vec3 followEyes(vec2 at,vec3 original,float height){
 if(height<=0.||gazeReady<.5||gazePose==4.)return original;
 vec3 color=poseEye(at,vec2(509.,547.)/1254.,0.,original,height);
 return poseEye(at,vec2(714.,545.)/1254.,1.,color,height);
}`;

export function eyeHeight(expression){
 return ({rest:17,angry:12,shock:22})[expression]||0;
}
