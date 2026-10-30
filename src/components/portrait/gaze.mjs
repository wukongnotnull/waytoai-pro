// Both eyes share one fixation. Near the face, look forward rather than cross-eyed.
export function gazeTarget(p,centre={x:.5,y:.359}){
 const dx=p.x-centre.x,dy=p.y-centre.y,d=Math.hypot(dx,dy);
 if(d<.16)return {x:0,y:0};
 const extent=Math.tanh((d-.16)*1.5);
 return {x:dx/d*extent,y:dy/d*extent*.62};
}
