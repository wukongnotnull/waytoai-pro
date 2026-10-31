// A shared fixation keeps the eyes aligned, including close to the face.
export function gazeTarget(p,centre={x:.488,y:.387}){
 const dx=p.x-centre.x,dy=p.y-centre.y,d=Math.hypot(dx,dy);
 if(!d)return {x:0,y:0};
 const extent=Math.tanh(d*2.6);
 return {x:dx/d*extent,y:dy/d*extent};
}

// Move iris pixels only inside the eye opening. The photograph's eyelids,
// glasses and eyebrows keep their original coordinates.
export const gazeShader=`
vec3 iris(sampler2D source,vec2 at,vec2 center,vec3 original,float height){
 if(height<=0.)return original;
 vec2 size=vec2(1254.);vec2 q=(at-center)*size;
 float aperture=1.-smoothstep(.9,1.,length(vec2(q.x/48.,(q.y-2.)/height)));
 if(aperture<.001)return original;
 vec2 move=gaze*vec2(12.,7.);
 float oldIris=1.-smoothstep(.95,1.12,length(q/vec2(24.,24.)));
 float newIris=1.-smoothstep(.85,1.12,length((q-move)/vec2(19.,19.)));
 vec2 whiteAt=center+vec2(q.x<0.?-30.:30.,q.y*.4)/size;
 vec3 sclera=texture2D(source,whiteAt).rgb;
 vec3 cleaned=mix(original,sclera,oldIris);
 vec3 pupil=texture2D(source,at-move/size).rgb;
 vec3 result=mix(cleaned,pupil,newIris);
 return mix(original,result,aperture*smoothstep(0.,.06,length(gaze)));
}
vec3 followEyes(sampler2D source,vec2 at,vec3 original,float height){
 vec3 color=iris(source,at,vec2(509.,547.)/1254.,original,height);
 return iris(source,at,vec2(714.,545.)/1254.,color,height);
}`;

export function eyeHeight(expression){
 return ({rest:17,angry:12,shock:22})[expression]||0;
}
