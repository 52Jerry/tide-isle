import {keepsPlantingClear} from './island-circulation.js?v=assets-v4312';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
import {START,PLAYER_RADIUS} from './vehicle.mjs?v=assets-v4312';
import {COAST_SEAT} from './seat-motion.mjs?v=assets-v4312';
import {STAR_POSITIONS} from './star-hunt.mjs?v=assets-v4312';

const directions=[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8];
export function plantingObstaclesClear(x,z,radius,obstacles){return obstacles.every(o=>{if(o.r)return Math.hypot(x-o.x,z-o.z)>=o.r+radius;const dx=Math.abs(x-o.x)-o.w/2,dz=Math.abs(z-o.z)-o.d/2;return Math.hypot(Math.max(0,dx),Math.max(0,dz))+Math.min(Math.max(dx,dz),0)>=radius;});}

// Search only near the existing planting, with deterministic outward-first ties.
// Unaffected plants keep their exact XZ position and layout seed.
export function findPlantingSite(x,z,radius,{maxDistance=1.5,obstacles=[],accept=()=>true}={}){
 const valid=(px,pz)=>keepsPlantingClear(px,pz,radius)&&plantingObstaclesClear(px,pz,radius,obstacles)&&accept(px,pz);
 if(valid(x,z))return{x,z};
 const angle=Math.atan2(z,x);
 for(let distance=.25;distance<=maxDistance+1e-7;distance+=.25)for(const direction of directions){const a=angle+direction*Math.PI/8,px=x+Math.cos(a)*distance,pz=z+Math.sin(a)*distance;if(valid(px,pz))return{x:px,z:pz};}
 return null;
}
export function planIslandPlantings(requests,obstacles){
 const base=[...obstacles,{x:START.x,z:START.z,r:PLAYER_RADIUS},{x:COAST_SEAT.approachX,z:COAST_SEAT.z,r:PLAYER_RADIUS},...STAR_POSITIONS.map(p=>({x:p.x,z:p.z,r:.6}))],placed=[];
 const settings=p=>({maxDistance:p.shrub?1.5:3,accept:(x,z)=>p.shrub||Object.values(ARCHITECTURE).every(s=>Math.hypot(Math.max(0,Math.abs(x-s.x)-s.width/2),Math.max(0,Math.abs(z-s.z)-s.depth/2))>=p.scale*1.35)});
 // Reserve good original sites before moving a neighbour into nearby grass.
 const anchors=requests.map(p=>findPlantingSite(p.x,p.z,p.scale*(p.shrub?.4:.38),{...settings(p),maxDistance:0,obstacles:base}));
 const reserved=[...base,...requests.flatMap((p,i)=>anchors[i]&&!p.shrub?[{x:p.x,z:p.z,r:.12*p.scale}]:[])];
 for(const [i,p]of requests.entries()){
  const site=anchors[i]||findPlantingSite(p.x,p.z,p.scale*(p.shrub?.4:.38),{...settings(p),obstacles:reserved});
  if(!site)continue;placed.push({...p,...site});if(!p.shrub&&!anchors[i])reserved.push({x:site.x,z:site.z,r:.12*p.scale});
 }
 return placed;
}
