import * as THREE from './vendor/three.module.js';

const angle=value=>Math.atan2(Math.sin(value),Math.cos(value));
const clamp=THREE.MathUtils.clamp;

// Follow in orbit coordinates, not along a chord through a nearby wall.
// A short look-ahead starts contracting before a corner reaches the sight line.
// The final collision check always wins over the spring when space is tight.
export function createCameraBoom(collision){
 const previousTarget=new THREE.Vector3(),rawOffset=new THREE.Vector3(),offset=new THREE.Vector3(),probe=new THREE.Vector3(),probeTarget=new THREE.Vector3(),targetVelocity=new THREE.Vector3(),safeEye=new THREE.Vector3(),trial=new THREE.Vector3();
 let initialized=false,previousYaw=0;
 return{move(camera,target,desired,{dt=0,rate=8,snap=false,reduced=false,orbit=false,subjectHeight=0,frameWidth=0,portraitFrame,maxSpeed=0}={}){
  rawOffset.subVectors(desired,target);const rawRadius=rawOffset.length(),rawYaw=Math.atan2(rawOffset.x,rawOffset.z),rawPitch=Math.atan2(rawOffset.y,Math.hypot(rawOffset.x,rawOffset.z));
  if(snap||reduced||!initialized){collision.adjust(target,desired,orbit,subjectHeight,frameWidth,portraitFrame);camera.position.copy(desired);previousTarget.copy(target);previousYaw=rawYaw;initialized=true;return;}
  if(!(dt>0))return;
  collision.adjust(target,desired,orbit,subjectHeight,frameWidth,portraitFrame);
  if(camera.position.distanceToSquared(desired)<1e-10){camera.position.copy(desired);previousTarget.copy(target);previousYaw=rawYaw;return;}
  offset.subVectors(camera.position,target);const radius=offset.length(),yaw=Math.atan2(offset.x,offset.z),pitch=Math.atan2(offset.y,Math.hypot(offset.x,offset.z));
  const goalYaw=Math.atan2(desired.x-target.x,desired.z-target.z),goalPitch=Math.atan2(desired.y-target.y,Math.hypot(desired.x-target.x,desired.z-target.z));
  const alpha=1-Math.exp(-dt*rate);let nextYaw=yaw+clamp(angle(goalYaw-yaw)*alpha,-2.8*dt,2.8*dt),nextPitch=pitch+clamp((goalPitch-pitch)*alpha,-1.5*dt,1.5*dt);
  const lead=.4,turn=clamp(angle(rawYaw-previousYaw)/dt*lead,-.7,.7),aheadYaw=yaw+clamp(angle(goalYaw-yaw)+turn,-.7,.7);
  targetVelocity.subVectors(target,previousTarget).multiplyScalar(lead/dt).clampLength(0,1.6);
  let allowed=Math.min(rawRadius,desired.distanceTo(target));
  const forecasting=targetVelocity.lengthSq()>1e-8||Math.abs(angle(aheadYaw-yaw))>.0001||Math.abs(rawPitch-pitch)>.0001;
  for(let i=1;forecasting&&i<=4;i++){
   const t=i/4,a=yaw+angle(aheadYaw-yaw)*t,p=pitch+(rawPitch-pitch)*t;
   probeTarget.copy(target).addScaledVector(targetVelocity,t);
   probe.set(Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)).multiplyScalar(rawRadius).add(probeTarget);
   collision.adjust(probeTarget,probe,false,subjectHeight);allowed=Math.min(allowed,probe.distanceTo(probeTarget));
  }
  const damped=THREE.MathUtils.damp(radius,allowed,allowed<radius?10:3,dt),nextRadius=radius+clamp(damped-radius,-12*dt,3*dt);
  // A new composition can require turning and contracting together. Reserve
  // the necessary radial clearance first, then bound the combined orbit speed.
  if(frameWidth||maxSpeed>0){const radial=nextRadius-radius,budget=(maxSpeed||16)*dt,tangentBudget=Math.sqrt(Math.max(0,budget*budget-radial*radial)),yawStep=angle(nextYaw-yaw),pitchStep=nextPitch-pitch,bound=Math.max(radius,nextRadius)*Math.hypot(yawStep,pitchStep);if(bound>tangentBudget){const scale=tangentBudget/bound;nextYaw=yaw+yawStep*scale;nextPitch=pitch+pitchStep*scale;}}
  camera.position.set(Math.sin(nextYaw)*Math.cos(nextPitch),Math.sin(nextPitch),Math.cos(nextYaw)*Math.cos(nextPitch)).multiplyScalar(nextRadius).add(target);
  safeEye.copy(camera.position);collision.adjust(target,safeEye,false,subjectHeight);
  if((frameWidth||maxSpeed>0)&&safeEye.distanceToSquared(camera.position)>1e-8){
   // Stop sweeping through a narrow obstacle while the boom contracts. Taking
   // the corrected endpoint directly would turn a thin wall into a camera cut.
   const retreat=Math.min(nextRadius,Math.max(.1,radius-Math.min(12*dt,Math.max(0,radius-safeEye.distanceTo(target)))));let found=false;
   for(const fraction of[.5,.25,.125,.0625,0]){
    const a=yaw+angle(nextYaw-yaw)*fraction,p=pitch+(nextPitch-pitch)*fraction;
    trial.set(Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)).multiplyScalar(retreat).add(target);
    safeEye.copy(trial);collision.adjust(target,safeEye,false,subjectHeight);
    if(safeEye.distanceToSquared(trial)<1e-8){camera.position.copy(trial);found=true;break;}
   }
   if(!found)camera.position.copy(safeEye);
  }else camera.position.copy(safeEye);
  previousTarget.copy(target);previousYaw=rawYaw;
 }};
}
