import calibration from './eye-layer-calibration.json';

// A shared fixation keeps the eyes aligned, including close to the face.
export function gazeTarget(p,centre={x:.488,y:.387}){
 const dx=p.x-centre.x,dy=p.y-centre.y,d=Math.hypot(dx,dy);
 if(!d)return {x:0,y:0};
 const extent=Math.tanh(d*6.);
 return {x:dx/d*extent,y:dy/d*extent};
}

// Exponential easing takes the same time at different display frame rates.
export function smoothGaze(current,target,elapsed,returning=false,returnSeconds=.1){
 // Tracking reaches 95% in 180ms; callers can soften the return without slowing pursuit.
 const amount=1-Math.exp(-Math.max(0,elapsed)/(returning ? returnSeconds : .06));
 return {x:current.x+(target.x-current.x)*amount,y:current.y+(target.y-current.y)*amount};
}

// Fixed-size irises move behind the unchanged aperture; normal lid occlusion is allowed.
export function layeredGazeOffset(gaze){
 const magnitude=Math.min(1,Math.hypot(gaze.x,gaze.y));
 if(!magnitude)return {x:0,y:0};
 const limits=calibration.motionLimits,n=limits.length;
 const angle=(Math.atan2(gaze.y,gaze.x)+Math.PI*2)%(Math.PI*2);
 const position=angle*n/(Math.PI*2),index=Math.floor(position),fraction=position-index;
 const a=limits[index],b=limits[(index+1)%n];
 return {x:(a[0]+(b[0]-a[0])*fraction)*magnitude,y:(a[1]+(b[1]-a[1])*fraction)*magnitude};
}

export const gazeShader=`
vec3 poseEye(vec2 at,vec2 center,float side,vec3 original){
 vec2 q=(at-center)*1254.;
 if(abs(q.x)>=79.||abs(q.y)>=39.)return original;
 vec2 patch=q/vec2(160.,80.)+.5;
 vec2 uv=(vec2(side,0.)+patch)/vec2(2.,1.);
 float aperture=texture2D(eyeMask,uv).r;
 if(aperture<=0.)return original;
 vec2 irisUv=(vec2(side,0.)+(q-irisMotion)/vec2(160.,80.)+.5)/vec2(2.,1.);
 vec4 iris=texture2D(irisLayer,irisUv);
 vec3 eye=mix(texture2D(scleraLayer,uv).rgb,iris.rgb,iris.a);
 return mix(original,eye,aperture*smoothstep(0.,.08,length(gaze)));
}
vec3 followEyes(vec2 at,vec3 original,float height){
 // The registered layers belong to the resting photo. Other expressions keep
 // their own photographed eyelids until their transition back to rest finishes.
 if(height!=17.||gazeReady<.5)return original;
 vec3 color=poseEye(at,vec2(${calibration.centres[0][0]}.,${calibration.centres[0][1]}.)/1254.,0.,original);
 return poseEye(at,vec2(${calibration.centres[1][0]}.,${calibration.centres[1][1]}.)/1254.,1.,color);
}`;

export function eyeHeight(expression){
 return ({rest:17,angry:12,shock:22})[expression]||0;
}
