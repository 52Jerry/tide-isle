const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const follow=(value,target,rate,dt)=>value+(target-value)*(1-Math.exp(-rate*dt));

export function createGait({reducedMotion=false,getReducedMotion=()=>reducedMotion}={}){
  let phase=0,blend=0,blendVelocity=0,cadence=0;
  return {reset(){phase=blend=blendVelocity=cadence=0;},step(dt,distance,movement={}){
    const reducedMotion=getReducedMotion();
    dt=clamp(dt,0,.1);const moving=distance>.0005,speed=dt>0?distance/dt:0,direction=movement.speed<0?-1:1;
    cadence=follow(cadence,moving?clamp(.8+speed*.47,.8,1.65):0,10,dt);
    // Cap the cadence so faster travel never becomes frantic stepping.
    phase+=moving?Math.min(distance*5.75,cadence*Math.PI*2*dt)*direction:0;
    // Keep the arm transition continuous when movement starts, stops or resumes.
    const pace=clamp((speed-.18)/.60,0,1),target=moving?pace*pace*(3-2*pace):0;
    const rate=target>blend?10:8,delta=blend-target,j=blendVelocity+rate*delta,decay=Math.exp(-rate*dt);
    blend=target+(delta+j*dt)*decay;blendVelocity=(blendVelocity-rate*j*dt)*decay;
    if(blend<0||blend>1){blend=clamp(blend,0,1);blendVelocity=0;}
    return{phase,blend,sway:0,hipYaw:0,hipRoll:0,shoulderYaw:0,shoulderRoll:0,bob:reducedMotion?0:Math.sin(phase*2)*.002*blend,bank:0,lean:0};
  }};
}
