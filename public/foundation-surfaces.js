import {CylinderGeometry} from './vendor/three.module.js';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
import {createTriangleHeightQuery} from './connection-surface.mjs?v=assets-v4312';
import {PAVING_TOP} from './paving-network.js?v=assets-v4312';
import {roundedSlab} from './soft-geometry.js?v=assets-v4312';

const thickness=.08;
export function createFoundationGeometry(key){
 const {w,d,corner,segments}=ARCHITECTURE[key].floor;
 const geometry=segments
  ? new CylinderGeometry(w/2-.05,w/2,thickness,segments)
  : roundedSlab(w,thickness,d,corner);
 return geometry.translate(0,PAVING_TOP-thickness/2,0);
}

let surfaces,gardenFrontZ;
const floorOutlines=new Map();
function foundationSurfaces(){
 return surfaces??=Object.entries(ARCHITECTURE).map(([key,{x,z}])=>{
  // Use the same tessellated slab and bevel that the landmark renders.
  const geometry=createFoundationGeometry(key).translate(x,0,z);
  const position=geometry.attributes.position,positions=position.array;
  // Use the level rim. Skip the lower bevel and the triangle fan's center.
  const outline=new Map();
  for(let i=0;i<position.count;i++)if(Math.abs(position.getY(i)-PAVING_TOP)<1e-7){
   const px=position.getX(i),pz=position.getZ(i);
   if(px===x&&pz===z)continue;
   const point=[px,pz];
   outline.set(point.join(','),point);
  }
  const bearing=point=>Math.atan2(point[1]-z,point[0]-x);
  const cap=[...outline.values()].sort((a,b)=>bearing(a)-bearing(b));
  floorOutlines.set(key,cap);
  if(key==='garden')gardenFrontZ=Math.max(...cap.map(point=>point[1]));
  const indices=geometry.index?.array??Uint16Array.from({length:positions.length/3},(_,i)=>i);
  const surface=createTriangleHeightQuery({positions,indices});
  geometry.dispose();
  return surface;
 });
}
// The straight part of the garden threshold spans the whole entrance apron.
export function gardenFoundationFrontZ(){foundationSurfaces();return gardenFrontZ;}
export function foundationOutline(key){foundationSurfaces();return floorOutlines.get(key);}
export function galleryFoundationOutline(){return foundationOutline('work');}
export function foundationPavingCutouts(){
 const about=foundationOutline('about'),work=foundationOutline('work'),garden=foundationOutline('garden');
 const lighthouse=foundationOutline('lighthouse'),grove=foundationOutline('grove'),observatory=foundationOutline('observatory');
 return {
  main:{
   inner:[work,garden,about],outer:[lighthouse,grove,observatory],
   east:[lighthouse],west:[grove],north:[observatory],
  },
  // The marked lighthouse approach continues between its door and the outer
  // walk in a deliberately inset strip on top of the pale slab.
  connectors:{about,work,grove},
 };
}
export function foundationHeight(x,z){
 let top=-Infinity;
 for(const surface of foundationSurfaces()){
  const height=surface(x,z);
  if(height!==null)top=Math.max(top,height);
 }
 return top===-Infinity?null:top;
}
export function foundationContains(x,z,radius=0){
 return foundationSurfaces().some(surface=>surface.contains(x,z,radius));
}
