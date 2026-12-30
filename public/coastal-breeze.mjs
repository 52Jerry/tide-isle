const BASE=.57;
const SWELL={x:.27,z:.12,rate:.75,amount:.29};
const RIPPLE={x:.62,z:.29,rate:1.34,amount:.11};
export const BREEZE_DIRECTION=Object.freeze({x:Math.cos(.42),z:Math.sin(.42)});

// Sample the same traveling gust at a plant's world-space root on CPU and GPU.
export function breezeStrength(x,z,time){
 return BASE+SWELL.amount*Math.sin(time*SWELL.rate-x*SWELL.x-z*SWELL.z)
  +RIPPLE.amount*Math.sin(time*RIPPLE.rate-x*RIPPLE.x-z*RIPPLE.z);
}

export const COASTAL_BREEZE_GLSL=`
float coastalBreeze(vec2 ground, float time){
 return ${BASE}+${SWELL.amount}*sin(time*${SWELL.rate}-ground.x*${SWELL.x}-ground.y*${SWELL.z})
  +${RIPPLE.amount}*sin(time*${RIPPLE.rate}-ground.x*${RIPPLE.x}-ground.y*${RIPPLE.z});
}
const vec3 coastalBreezeDirection=vec3(${BREEZE_DIRECTION.x},0.,${BREEZE_DIRECTION.z});
`;
