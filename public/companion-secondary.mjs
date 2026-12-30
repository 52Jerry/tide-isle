const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Exact critically damped response: motion settles without oscillating or a
// frame-rate-dependent overshoot. The foot planner owns the ground contacts.
function spring(state,target,frequency,dt){const delta=state.x-target,j=state.v+frequency*delta,e=Math.exp(-frequency*dt);state.x=target+(delta+j*dt)*e;state.v=(state.v-frequency*j*dt)*e;return state.x;}
export function createSecondaryMotion(){
 const channels=Object.fromEntries([
  ['headYaw',14],['hairYaw',9],['hairPitch',9],['shoulderYaw',14],['shoulderPitch',14],
  ['shoulderRoll',13],['supportRoll',22],['tailYaw',8],['tailPitch',8],
  ['clothX',12],['clothZ',10],
 ].map(([key,frequency])=>[key,{x:0,v:0,frequency}]));
 let filteredSpeed=null;
 function reset(){filteredSpeed=null;for(const s of Object.values(channels)){s.x=s.v=0;}}
 function step(dt,{speed=0,turnRate=0,phase=0,blend=0,seated=0,supportX=0,reduced=false}={}){
  if(reduced){reset();return Object.fromEntries(Object.keys(channels).map(k=>[k,0]));}
  dt=clamp(Number.isFinite(dt)?dt:0,0,.1);speed=clamp(Number.isFinite(speed)?speed:0,-1.2,1.8);turnRate=clamp(Number.isFinite(turnRate)?turnRate:0,-3,3);
  filteredSpeed??=speed;
  const next=filteredSpeed+(speed-filteredSpeed)*(1-Math.exp(-8*dt)),acceleration=dt>0?clamp((next-filteredSpeed)/dt,-5,5):0;filteredSpeed=next;
  const standing=1-clamp(seated,0,1),stride=Math.sin(phase)*clamp(blend,0,1)*standing;
  const target={
   headYaw:clamp(turnRate*.044,-.1,.1)*standing,
   hairYaw:clamp(-turnRate*.018,-.046,.046)*standing,
   hairPitch:clamp(acceleration*.007,-.030,.030)*standing,
   shoulderYaw:clamp(turnRate*.016,-.04,.04)*standing+stride*.006,
   shoulderPitch:clamp(acceleration*.0015,-.006,.006)*standing,
   shoulderRoll:clamp(-speed*turnRate*.015,-.055,.055)*standing,
   supportRoll:clamp(-supportX*.24,-.046,.046)*standing,
   tailYaw:clamp(-turnRate*.095,-.18,.18)*standing,
   tailPitch:clamp(acceleration*.013,-.054,.054)*standing,
   clothX:clamp(stride*.038-turnRate*.026,-.060,.060)*standing,
   clothZ:clamp(-acceleration*.009+Math.cos(phase*2)*blend*.009,-.045,.045)*standing,
  };
  const result={};for(const [key,state] of Object.entries(channels))result[key]=spring(state,target[key],state.frequency,dt);return result;
 }
 return{step,reset};
}
