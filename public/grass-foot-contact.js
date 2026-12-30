import {Vector4} from './vendor/three.module.js';

const SUPPORTS=2,TRACES=4,FOOT_RANGE=.34,FADE_LIMIT=.006;
const count=SUPPORTS+TRACES;

export const GRASS_FOOT_UNIFORMS=`
uniform vec4 grassFootprints[${count}];
uniform vec4 grassFootBounds;
`;

export const GRASS_FOOT_BEND=/* glsl */`
// Grass instances are in scene coordinates. The roots stay fixed, and
// only blades overlapping the planted soles are compressed and pushed.
vec2 tuft=instanceMatrix[3].xz;
if(all(greaterThanEqual(tuft,grassFootBounds.xy)) && all(lessThanEqual(tuft,grassFootBounds.zw))){
  float press=0.;
  vec2 push=vec2(0.);
  for(int slot=0;slot<${count};slot++){
    vec4 footprint=grassFootprints[slot];
    if(footprint.z<=0.)continue;
    vec2 forward=vec2(sin(footprint.w),cos(footprint.w));
    vec2 side=vec2(forward.y,-forward.x);
    vec2 offset=tuft-footprint.xy;
    vec2 sole=vec2(dot(offset,side)/.22,dot(offset,forward)/${FOOT_RANGE});
    float amount=(1.-smoothstep(.04,1.,length(sole)))*footprint.z;
    vec2 outward=offset+side*.032;
    push+=outward/max(length(outward),.055)*amount;
    press=max(press,amount);
  }
  push/=max(1.,length(push));
  vec2 localPush=vec2(dot(push,normalize(instanceMatrix[0].xz)),dot(push,normalize(instanceMatrix[2].xz)));
  float bladeHeight=max(position.y,0.);
  transformed.xz+=localPush*bladeHeight*.42;
  transformed.y*=1.-.60*press;
}
`;

export function createGrassFootContact(){
 const footprints=Array.from({length:count},()=>new Vector4(0,0,0,0));
 const bounds=new Vector4();
 const uniforms={grassFootprints:{value:footprints},grassFootBounds:{value:bounds}};
 let nextTrace=SUPPORTS;
 function clearBounds(){bounds.set(1e6,1e6,-1e6,-1e6);}
 function reset(){
  clearBounds();
  for(const footprint of footprints)footprint.z=0;
  nextTrace=SUPPORTS;
 }
 reset();
 function update(dt,feet,paused=false,reduced=false){
  if(reduced){reset();return;}
  if(paused||!Number.isFinite(dt)||dt<=0)return;
  dt=Math.min(dt,.1);
  const recovery=Math.exp(-4.7*dt);
  for(let i=SUPPORTS;i<count;i++){
   const trace=footprints[i];
   trace.z*=recovery;
   if(trace.z<FADE_LIMIT)trace.z=0;
  }
  const step=1-Math.exp(-24*dt);
  for(let i=0;i<SUPPORTS;i++){
   const foot=feet?.[i],stamp=footprints[i];
   const planted=foot?.planted&&Number.isFinite(foot.x)&&Number.isFinite(foot.z);
   if(stamp.z>0&&(!planted||Math.hypot(foot.x-stamp.x,foot.z-stamp.y)>.032)){
    footprints[nextTrace].copy(stamp);
    nextTrace=SUPPORTS+(nextTrace+1-SUPPORTS)%TRACES;
    stamp.z=0;
   }
   if(!planted)continue;
   if(stamp.z===0)stamp.set(foot.x,foot.z,0,Number.isFinite(foot.yaw)?foot.yaw:0);
   stamp.z+=(1-stamp.z)*step;
  }
  clearBounds();
  for(const {x,y,z} of footprints){
   if(z===0)continue;
   bounds.x=Math.min(bounds.x,x-FOOT_RANGE);
   bounds.y=Math.min(bounds.y,y-FOOT_RANGE);
   bounds.z=Math.max(bounds.z,x+FOOT_RANGE);
   bounds.w=Math.max(bounds.w,y+FOOT_RANGE);
  }
 }
 return {uniforms,update,reset};
}
