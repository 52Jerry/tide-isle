export const COAST_SEAT=Object.freeze({x:18.32,z:2.8,heading:Math.PI/2,standingX:18.82,approachX:19.7});
const WALK_SPEED=1.2,ACCELERATION=3.2,BRAKING=4.8,TURN_SPEED=2.2;
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x)),ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};

// Lower and rise around fixed foot contacts; walking happens before/after them.
export function createSeatMotion({reducedMotion=false,getReducedMotion=()=>reducedMotion,isSettled=()=>true}={}){
 let phase='idle',pose={x:0,z:0,heading:0,speed:0,seatBlend:0,seatFeet:null},route=[],elapsed=0;
 const feet=()=>[-.19,.19].map(side=>({x:COAST_SEAT.standingX,z:COAST_SEAT.z-side,planted:true}));
 const snapshot=()=>({...pose,seatFeet:pose.seatFeet?.map(f=>({...f})),phase,seated:phase==='seated',busy:phase!=='idle'&&phase!=='seated'});
 function enter(next){phase=next;elapsed=0;pose.speed=0;}
 function move(target,dt,{back=false,next}={}){
  const dx=target.x-pose.x,dz=target.z-pose.z,distance=Math.hypot(dx,dz);
  if(distance<.001){pose.x=target.x;pose.z=target.z;return true;}
  const routeHeading=Math.atan2(dx,dz),desired=back?COAST_SEAT.heading:routeHeading;
  pose.heading+=clamp(angle(desired-pose.heading),-TURN_SPEED*dt,TURN_SPEED*dt);
  if(dt===0)return false;

  // Turn in place when facing away. Ease into the walk as the body aligns.
  const alignment=ease((Math.cos(desired-pose.heading)-.55)/.45);
  const nextHeading=next?Math.atan2(next.x-target.x,next.z-target.z):routeHeading;
  const cornerSpeed=next?WALK_SPEED*ease((Math.cos(nextHeading-routeHeading)-.55)/.45):0;
  const approachSpeed=Math.sqrt(cornerSpeed**2+2*BRAKING*distance);
  const speedLimit=Math.min(WALK_SPEED*alignment,approachSpeed);
  const previous=Math.abs(pose.speed);
  const speed=previous+clamp(speedLimit-previous,-BRAKING*dt,ACCELERATION*dt);
  const amount=Math.min(distance,Math.min(speed,WALK_SPEED*alignment)*dt);
  pose.x+=dx/distance*amount;pose.z+=dz/distance*amount;
  pose.speed=(back?-1:1)*amount/dt;
  return amount===distance;
 }
 return{
  start(position,waypoints){pose={...position,speed:0,seatBlend:0,seatFeet:null};route=waypoints.map(p=>({x:p.x,z:p.z}));enter('approach');if(getReducedMotion()){pose={...pose,x:COAST_SEAT.x,z:COAST_SEAT.z,heading:COAST_SEAT.heading,seatBlend:1,seatFeet:feet()};enter('seated');}return snapshot();},
  stand(){if(phase!=='seated')return snapshot();enter('rise');if(getReducedMotion()){pose={...pose,x:COAST_SEAT.approachX,seatBlend:0,seatFeet:null};enter('idle');}return snapshot();},
  step(dt){dt=Math.max(0,Math.min(.1,dt));elapsed+=dt;
   if(phase==='approach'){if(!route.length)enter('face');else if(move(route[0],dt,{next:route[1]}))route.shift();}
   else if(phase==='face'){const delta=angle(COAST_SEAT.heading-pose.heading);pose.heading+=clamp(delta,-TURN_SPEED*dt,TURN_SPEED*dt);if(Math.abs(delta)<.02){pose.heading=COAST_SEAT.heading;enter('back');}}
   else if(phase==='back'){if(move({x:COAST_SEAT.standingX,z:COAST_SEAT.z},dt,{back:true}))enter('settle');}
   else if(phase==='settle'){if(elapsed>=.5&&isSettled()){pose.seatFeet=feet();enter('lower');}}
   else if(phase==='lower'||phase==='rise'){const t=ease(elapsed/.7);pose.seatBlend=phase==='lower'?t:1-t;pose.x=COAST_SEAT.standingX-.5*pose.seatBlend;pose.z=COAST_SEAT.z;pose.heading=COAST_SEAT.heading;if(t===1){if(phase==='lower')enter('seated');else{pose.seatFeet=null;enter('exit');}}}
   else if(phase==='exit'){if(move({x:COAST_SEAT.approachX,z:COAST_SEAT.z},dt))enter('idle');}
   return snapshot();
  },
  reset(){enter('idle');pose.seatBlend=0;pose.seatFeet=null;},get:snapshot
 };
}
