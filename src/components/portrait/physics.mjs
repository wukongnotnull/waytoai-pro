// Independent damped elastic sheet in normalized stage coordinates.
// Ease toward an inset boundary instead of letting WebGL clip stretched hair.
function boundedOffset(home,offset,min,max){
 const room=Math.max(0,(offset<0?home-min:max-home)-.015);
 return room?room*Math.tanh(offset/room):0;
}
export class Skin {
 constructor(n=64){this.n=n;this.s=n+1;this.u=new Float32Array(this.s*this.s*2);this.v=new Float32Array(this.u.length);this.a=new Float32Array(this.u.length);this.out=new Float32Array(this.u.length);this.head=new Float32Array(6);this.grab=null;}
 reset(){this.u.fill(0);this.v.fill(0);this.head.fill(0);this.grab=null;}
 energy(){return this.head.reduce((a,b)=>a+b*b,0)+this.u.reduce((a,b)=>a+b*b,0)+this.v.reduce((a,b)=>a+b*b,0);}
 settled(){
  for(let i=0;i<this.u.length;i++)if(Math.abs(this.u[i])>.002||Math.abs(this.v[i])>.02)return false;
  return Math.abs(this.head[0])<.002&&Math.abs(this.head[1])<.002&&Math.abs(this.head[2])<.006&&this.head.slice(3).every(v=>Math.abs(v)<.025);
 }
 positions(bounds={left:0,top:0,right:1,bottom:1}){
  const {n,s,u,out,head}=this,ct=Math.cos(head[2]),st=Math.sin(head[2]);
  for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){
   const i=(y*s+x)*2,rx=x/n-.5,ry=y/n-.61;
   // The bust follows at half strength, while the head follows fully.
   const t=Math.max(0,Math.min(1,(.79-y/n)/.25)),weight=.5+.5*t*t*(3-2*t);
   out[i]=boundedOffset(x/n,u[i]+weight*(ct*rx-st*ry-rx+head[0]),bounds.left,bounds.right);
   out[i+1]=boundedOffset(y/n,u[i+1]+weight*(st*rx+ct*ry-ry+head[1]),bounds.top,bounds.bottom);
  }
  return out;
 }
 step(dt,hand){
  const {n,s,u,v,a,head}=this,elapsed=Math.min(dt,.05);
  if(elapsed<=0)return;
  const radius=Math.max(.085,1.5/n),wave=(1.7*n)**2,viscosity=.4*n;
  const stable=.75/(Math.sqrt(8*wave+1568)+4.5+8*viscosity);
  let fromX=0,fromY=0,toX=0,toY=0;
  if(hand){
   if(!this.grab||this.grab.x!==hand.x||this.grab.y!==hand.y)this.grab={x:hand.x,y:hand.y,lastX:hand.x,lastY:hand.y};
   fromX=this.grab.lastX;fromY=this.grab.lastY;toX=hand.x+hand.dx;toY=hand.y+hand.dy;
  }else this.grab=null;
  // Subdivide the hand's path as well as time: a quick swipe must keep hold.
  const travel=Math.hypot(toX-fromX,toY-fromY);
  const steps=Math.min(64,Math.max(1,Math.ceil(elapsed/stable),Math.ceil(travel/(radius*.35))));
  const h=elapsed/steps,handVx=(toX-fromX)/elapsed,handVy=(toY-fromY)/elapsed;
  for(let tick=1;tick<=steps;tick++){
   const goals=hand?[hand.dx*.24,hand.dy*.1,hand.dx*.32]:[0,0,0];
   for(let d=0;d<3;d++){head[d+3]+=(60*(goals[d]-head[d])-5.5*head[d+3])*h;head[d]+=head[d+3]*h;}
   for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)for(let d=0;d<2;d++){
    const i=(y*s+x)*2+d,l=x?i-2:i,r=x<n?i+2:i,t=y?i-2*s:i,b=y<n?i+2*s:i;
    const k=i-d,strength=196*(1+Math.min(4,(u[k]*u[k]+u[k+1]*u[k+1])/.36));
    a[i]=wave*(u[l]+u[r]+u[t]+u[b]-4*u[i])-strength*u[i]-4.5*v[i]+viscosity*(v[l]+v[r]+v[t]+v[b]-4*v[i]);
   }
   const bx=fromX+(toX-fromX)*tick/steps,by=fromY+(toY-fromY)*tick/steps,ct=Math.cos(head[2]),st=Math.sin(head[2]);
   for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){
    const i=(y*s+x)*2;
    v[i]+=a[i]*h;v[i+1]+=a[i+1]*h;
    if(hand){
     const rx=x/n-.5,ry=y/n-.61,t=Math.max(0,Math.min(1,(.79-y/n)/.25)),weight=.5+.5*t*t*(3-2*t);
     const px=x/n+u[i]+weight*(ct*rx-st*ry-rx+head[0]),py=y/n+u[i+1]+weight*(st*rx+ct*ry-ry+head[1]);
     const distance=((px-bx)**2+(py-by)**2)/(radius*radius);
     if(distance<1){
      const grip=-Math.expm1(-3000*(1-distance)**2*h);
      const sx=weight*(head[3]+(-st*rx-ct*ry)*head[5]),sy=weight*(head[4]+(ct*rx-st*ry)*head[5]);
      v[i]+=(handVx-sx-v[i])*grip;v[i+1]+=(handVy-sy-v[i+1])*grip;
     }
    }
    u[i]+=v[i]*h;u[i+1]+=v[i+1]*h;
   }
  }
  if(this.grab){this.grab.lastX=toX;this.grab.lastY=toY;}
 }
}
