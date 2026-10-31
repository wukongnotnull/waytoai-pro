// Close quickly, hold the lids together briefly, then reopen more slowly.
export function blinkAmount(age) {
 if(age<0||age>=260)return 0;
 const ease=t=>t*t*(3-2*t);
 if(age<70)return ease(age/70);
 if(age<130)return 1;
 return 1-ease((age-130)/130);
}

// Calibrated to the same 1254px portrait as the iris shader. Only the eye
// opening moves; frames, brows and the surrounding face keep their original UVs.
export const blinkShader=`
vec3 closeEye(vec2 at,vec2 center,vec3 original){
 vec2 size=vec2(1254.);vec2 q=(at-center)*size;
 float mask=1.-smoothstep(.85,1.,length(q/vec2(62.,29.)));
 float arc=max(0.,1.-pow(q.x/56.,2.));
 float restTop=2.-18.*arc;
 float restBottom=2.+14.*arc;
 float openTop=restTop;
 float openBottom=restBottom;
 float seam=10.-3.*arc;
 float top=mix(openTop,seam,blink),bottom=mix(openBottom,seam,blink);
 float aperture=smoothstep(top-1.,top+1.,q.y)*(1.-smoothstep(bottom-1.,bottom+1.,q.y));
 if(blink>.999)aperture=0.;
 float sourceY=mix(openTop,openBottom,clamp((q.y-top)/max(1.,bottom-top),0.,1.));
 vec2 openingAt=center+vec2(q.x,sourceY)/size;
 vec3 opening=followEyes(openingAt,texture2D(photo,openingAt).rgb,17.);
 // The ouch expression already has fully closed lids. Shift its eyelid seam
 // into the resting eye opening, rather than painting over it with flat skin.
 vec3 lids=texture2D(closedEyes,at-vec2(0.,11.)/size).rgb;
 return mix(original,mix(lids,opening,aperture),mask*smoothstep(0.,.12,blink));
}`;
