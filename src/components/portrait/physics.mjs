// Independent damped elastic sheet in normalized stage coordinates.
// Ease toward an inset boundary instead of letting WebGL clip stretched hair.
function boundedOffset(home,offset,min,max){
 const room=Math.max(0,(offset<0?home-min:max-home)-.015);
 return room?room*Math.tanh(offset/room):0;
}
export class Skin {
 constructor(n=64){this.n=n;this.s=n+1;this.u=new Float32Array(this.s*this.s*2);this.v=new Float32Array(this.u.length);this.a=new Float32Array(this.u.length);this.out=new Float32Array(this.u.length);this.head=new Float32Array(6);}
 reset(){this.u.fill(0);this.v.fill(0);this.head.fill(0);}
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
  // Reduce excessive strain before triangles fold or squeeze into a thin line.
  // Blending toward home keeps the continuous deformation and canvas bounds.
  const h=1/n,minArea=.12*h*h;
  const valid=scale=>{
   const area=(i,j,k,bx,by,cx,cy)=>(bx+scale*(out[j]-out[i]))*(cy+scale*(out[k+1]-out[i+1]))-(by+scale*(out[j+1]-out[i+1]))*(cx+scale*(out[k]-out[i]));
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const a=(y*s+x)*2,b=a+2,c=a+2*s,d=c+2;
    if(area(a,b,c,h,0,0,h)<minArea||area(b,d,c,0,h,-h,h)<minArea)return false;
   }
   return true;
  };
  if(!valid(1)){
   let low=0,high=1;
   for(let i=0;i<10;i++){const middle=(low+high)/2;if(valid(middle))low=middle;else high=middle;}
   for(let i=0;i<out.length;i++)out[i]*=low;
  }
  return out;
 }
 step(dt,hand){
  const {n,s,u,v,a,head}=this;dt=Math.min(dt,1/120);
  const targets=hand?[hand.dx*.38,hand.dy*.24,hand.dx*.22]:[0,0,0];
  for(let i=0;i<3;i++){head[i+3]+=(62*(targets[i]-head[i])-5.5*head[i+3])*dt;head[i]+=head[i+3]*dt;}
  for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){
   const k=(y*s+x)*2;
   for(let d=0;d<2;d++){
    const i=k+d;const lap=u[x?i-2:i]+u[x<n?i+2:i]+u[y?i-2*s:i]+u[y<n?i+2*s:i]-4*u[i];
    a[i]=150*lap-105*u[i]-8*v[i];
    if(hand){const r2=((x/n-hand.x)**2+(y/n-hand.y)**2)/.09;
     const w=Math.exp(-r2*1.35);a[i]+=850*w*((d===0?hand.dx:hand.dy)*.68-u[i])-30*w*v[i];}
   }
  }
  for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)for(let d=0;d<2;d++){
   const i=(y*s+x)*2+d;v[i]+=a[i]*dt;u[i]+=v[i]*dt;
  }
 }
}
