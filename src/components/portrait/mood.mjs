// Expression timing waits for the elastic sheet to settle before the reaction.
export class Mood {
 constructor(){this.reset();}
 reset(){this.hoverSince=null;this.until=0;this.reaction='rest';this.grabs=[];this.pending=null;this.after=null;}
 release(now,pull,cancelled=false){
  this.pending=null;this.after=null;
  if(cancelled){this.until=0;return;}
  if(pull<.035){this.reaction='shock';this.until=now+350;return;}
  this.grabs=this.grabs.filter(t=>now-t<9000);this.grabs.push(now);
  this.after=this.grabs.length>=4?'angry':null;
  if(this.after)this.grabs=[];
  this.until=0;
  this.pending={duration:900+Math.min(pull,.5)*2000,stableSince:null};
 }
 update(now,{hover=false,held=false,pull=0,settled=false}={}){
  if(hover){if(this.hoverSince===null)this.hoverSince=now;}else this.hoverSince=null;
  if(held){this.until=0;this.pending=null;this.after=null;return pull>.07?'ouch':'shock';}
  if(this.pending){
   if(!settled)this.pending.stableSince=null;
   else if(this.pending.stableSince===null)this.pending.stableSince=now;
   if(this.pending.stableSince!==null&&now-this.pending.stableSince>=180){
    this.reaction='dizzy';this.until=now+this.pending.duration;this.pending=null;
   }else return 'rest';
  }
  if(now<this.until)return this.reaction;
  if(this.after){this.reaction=this.after;this.after=null;this.until=now+1600;return this.reaction;}
  return this.hoverSince!==null&&now-this.hoverSince>=120?'angry':'rest';
 }
}
