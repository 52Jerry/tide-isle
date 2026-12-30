export const REACTION_DURATIONS=Object.freeze({greeting:3.2,collected:2.2});
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
const normalYaw=n=>Number.isFinite(n)?Math.atan2(Math.sin(n),Math.cos(n)):0;
function readAim(target){
 const pitch=target?.pitch;
 return{yaw:normalYaw(typeof target==='number'?target:target?.yaw),pitch:Number.isFinite(pitch)?clamp(pitch,-Math.PI/2,Math.PI/2):0};
}
export function reactionEnvelope(age,duration){return age>=0&&age<duration?ease(age/.24)*ease((duration-age)/.36):0;}

export function sampleGreetingGesture(age,strength){
 // Give the eyes time to find the visitor before the shoulder lifts. Once
 // the hand is up, the wrist supplies the wave and the shoulder holds still.
 const arm=strength*ease((age-.15)/.54)*ease((REACTION_DURATIONS.greeting-.08-age)/.78);
 const fingers=arm*ease((age-.28)/.33)*ease((2.78-age)/.35);
 const waveAge=age-.68;
 const wrist=.28*arm*ease(waveAge/.12)*ease((2.11-age)/.24)*Math.sin(waveAge*Math.PI*2/.62);
 return {arm,fingers,wrist};
}

export function createCompanionReaction(){
 let pending=null,active=null,cooldown=0,amount=0;
 const snapshot=()=>({phase:active?'playing':pending?'pending':'idle',kind:active?.kind??pending?.kind??null,age:active?.age??0,duration:REACTION_DURATIONS[active?.kind]??0,amount,yaw:active?.yaw??pending?.yaw??0,pitch:active?.pitch??pending?.pitch??0});
 function reset(){pending=active=null;cooldown=amount=0;}
 function request(kind,aim=0){
  if(!Object.hasOwn(REACTION_DURATIONS,kind))return false;
  if(kind==='collected'){if(active?.kind==='collected'||pending?.kind==='collected')return false;}
  else if(active||cooldown>0||pending)return false;
  const target=kind==='greeting'&&typeof aim==='function'?aim:null;
  pending={kind,...readAim(aim),target};return true;
 }
 function step(dt,{moving=false,settled=false,seated=0,transitioning=false,paused=false,reduced=false}={}){
  if(reduced){reset();return snapshot();}if(paused)return snapshot();dt=clamp(Number.isFinite(dt)?dt:0,0,.1);cooldown=Math.max(0,cooldown-dt);
  const ready=!moving&&!transitioning&&(settled||seated>.98);
  if(!active&&pending&&ready){active={...pending,age:0,fade:1};pending=null;}
  if(active){if(active.target)Object.assign(active,readAim(active.target()));active.age+=dt;active.fade+=(Number(ready)-active.fade)*(1-Math.exp(-dt*14));amount=reactionEnvelope(active.age,REACTION_DURATIONS[active.kind])*active.fade;
   if(active.age>=REACTION_DURATIONS[active.kind]||!ready&&active.fade<.01){active=null;amount=0;cooldown=.6;}
  }else amount=0;
  return snapshot();
 }
 return{request,step,snapshot,reset};
}
