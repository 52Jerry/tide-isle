const inRange=(value,min,max)=>Number.isFinite(value)&&value>=min&&value<=max;
const wrap=value=>Math.abs(value)<=Math.PI?value:Math.atan2(Math.sin(value),Math.cos(value));

export function normalizeCameraLook(view,look){
 if(!look||typeof look!=='object')return null;
 if(view==='first'&&Number.isFinite(look.yaw)&&inRange(look.pitch,-1.1,.8)){
  return {yaw:wrap(look.yaw),pitch:look.pitch};
 }
 if((view==='third'||view==='portrait')&&Number.isFinite(look.yaw)
   &&inRange(look.elevation,view==='portrait'?.20:.08,view==='portrait'?.55:1.05)){
  return {yaw:wrap(look.yaw),elevation:look.elevation};
 }
 if(view==='free'&&Number.isFinite(look.azimuth)&&inRange(look.elevation,.4,1.5)
   &&inRange(look.x,-29,29)&&inRange(look.z,-23,23)){
  return {azimuth:wrap(look.azimuth),elevation:look.elevation,x:look.x,z:look.z};
 }
 return null;
}
