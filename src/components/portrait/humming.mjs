export const SINGING_DURATION=5000;
export const SINGING_RELEASE=2000;
const ease=t=>{if(t<=0)return 0;if(t>=1-1e-12)return 1;return Math.max(0,Math.min(1,t*t*t*(t*(t*6-15)+10)));};
export function singingEnvelope(age,release=0){
 if(age<=0)return 0;
 return ease(age/400)*(1-ease((release-.5)/.5));
}
export function singingMotion(age,release=0){
 const envelope=singingEnvelope(age);
 const recovery=singingRecovery(release);
 if(!envelope)return {mouth:0,eyes:0,cheeks:0};
 const beat=(delay,period=880)=>.5-.5*Math.cos((age-delay)*Math.PI*2/period);
 return {
  mouth:envelope*(1-recovery.mouth)*(.22+.78*beat(0)),
  eyes:envelope*(1-recovery.eyes)*(.15+.65*beat(120)+.2*beat(0,1760)),
  cheeks:envelope*(1-recovery.cheeks)*(.1+.75*beat(65)+.15*beat(0,1760)),
 };
}
export function hummingAmount(age,release=0){return singingMotion(age,release).mouth;}

// One registered texture, continuously deformed inside the lips, eye openings
// and cheeks. The masks leave the glasses rims and the nose bridge stationary.
export const singingShader=`
float songMask(vec2 at,vec2 center,vec2 radius){
 return 1.-smoothstep(.45,1.,length((at-center)/radius));
}
vec2 singingUV(vec2 at){
 if(singing<=0.)return at;
 vec2 result=at,lip=at-vec2(.49,.604);
 float mouth=songMask(at,vec2(.49,.604),vec2(.07,.04));
 result+=lip*(vec2(.18,-.20)*songMotion.x+vec2(-.12,.22)*songRelax.x)*mouth;
 float left=songMask(at,vec2(.407,.435),vec2(.047,.022));
 float right=songMask(at,vec2(.570,.434),vec2(.047,.022));
 result.y+=songMotion.y*.32*((at.y-.435)*left+(at.y-.434)*right);
 float cheeks=(songMask(at,vec2(.36,.535),vec2(.055,.05))+songMask(at,vec2(.628,.533),vec2(.055,.05)))*smoothstep(.49,.515,at.y);
 result.y+=.004*songMotion.z*cheeks;
 return result;
}`;

export function singingRecovery(release){
 return {mouth:ease(release/.3),rest:ease((release-.55)/.45),eyes:ease((release-.45)/.55),cheeks:ease((release-.5)/.5)};
}
