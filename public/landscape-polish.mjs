export const LANDSCAPE_REGION=Object.freeze({x:-12,z:3,rx:13,rz:10});
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
export function landscapeWeight(x,z){return 1-smooth(.78,1,Math.hypot((x-LANDSCAPE_REGION.x)/LANDSCAPE_REGION.rx,(z-LANDSCAPE_REGION.z)/LANDSCAPE_REGION.rz));}
function ellipseDistance(x,z,rx,rz){const a=Math.hypot(x/rx,z/rz),b=Math.hypot(x/(rx*rx),z/(rz*rz));return b>1e-6?a*(a-1)/b:-Math.min(rx,rz);}
function boxDistance(x,z,cx,cz,hx,hz){const qx=Math.abs(x-cx)-hx,qz=Math.abs(z-cz)-hz;return Math.hypot(Math.max(0,qx),Math.max(0,qz))+Math.min(Math.max(qx,qz),0);}
export function pavingEdgeDistance(x,z){return Math.min(...[[12.4,8.15],[10.05,5.87],[23,16.7],[20.6,14.4]].map(r=>Math.abs(ellipseDistance(x,z,...r))),Math.abs(boxDistance(x,z,-17,0,5.5,1.2)),Math.abs(boxDistance(x,z,0,-11.5,1.2,4.3)),Math.abs(boxDistance(x,z,0,11.7,1.2,4.3)));}
export function landscapeEdgeWear(x,z){return landscapeWeight(x,z)*(1-smooth(.025,.24,pavingEdgeDistance(x,z)));}
// The blend affects color only. Walking triangles and paving heights stay exact.
export const LANDSCAPE_GLSL=`
float landscapeHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float landscapeNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(landscapeHash(i),landscapeHash(i+vec2(1.,0.)),f.x),mix(landscapeHash(i+vec2(0.,1.)),landscapeHash(i+vec2(1.,1.)),f.x),f.y);}
float landscapeRegion(vec2 p){return 1.-smoothstep(.78,1.,length((p-vec2(${LANDSCAPE_REGION.x.toFixed(1)},${LANDSCAPE_REGION.z.toFixed(1)}))/vec2(${LANDSCAPE_REGION.rx.toFixed(1)},${LANDSCAPE_REGION.rz.toFixed(1)})));}
`;
export const LANDSCAPE_FRAGMENT=`
float polish=landscapeRegion(meadowPosition);
if(polish>.001){
 float variation=landscapeNoise(meadowPosition*.65)*.65+landscapeNoise(meadowPosition*2.8)*.25+landscapeNoise(meadowPosition*7.1)*.10;
 vec3 meadowTint=vec3(.91,1.01,.96)*mix(.92,1.08,variation);
 diffuseColor.rgb*=mix(vec3(1.),meadowTint,polish);
}
`;
