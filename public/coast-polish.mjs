import {landscapeWeight,pavingEdgeDistance} from './landscape-polish.mjs';
export const COAST_REGION=Object.freeze({x:13,z:3,rx:13,rz:9});
export const COAST_PAD=Object.freeze({x:18.2,z:2.8,r:1.65});
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
export function coastWeight(x,z){return 1-smooth(.78,1,Math.hypot((x-COAST_REGION.x)/COAST_REGION.rx,(z-COAST_REGION.z)/COAST_REGION.rz));}
export function treePolishWeight(x,z){return Math.max(landscapeWeight(x,z),coastWeight(x,z));}
function eastRoadEdge(x,z){const qx=Math.abs(x-17)-5.5,qz=Math.abs(z)-1.2;return Math.abs(Math.hypot(Math.max(0,qx),Math.max(0,qz))+Math.min(Math.max(qx,qz),0));}
export function coastContact(x,z){const d=Math.min(pavingEdgeDistance(x,z),eastRoadEdge(x,z),Math.abs(Math.hypot(x-COAST_PAD.x,z-COAST_PAD.z)-COAST_PAD.r));return coastWeight(x,z)*(1-smooth(.025,.24,d));}
// Reuse the existing meadow noise functions; only color changes, never height.
export const COAST_GLSL=`
float coastRegion(vec2 p){return 1.-smoothstep(.78,1.,length((p-vec2(13.,3.))/vec2(13.,9.)));}
`;
export const COAST_FRAGMENT=`
float coastPolish=coastRegion(meadowPosition)*(1.-landscapeRegion(meadowPosition));
if(coastPolish>.001){
 float coastVariation=landscapeNoise(meadowPosition*.65)*.65+landscapeNoise(meadowPosition*2.8)*.25+landscapeNoise(meadowPosition*7.1)*.10;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.91,1.01,.96)*mix(.92,1.08,coastVariation),coastPolish);
}
`;
