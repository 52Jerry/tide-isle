import * as THREE from './vendor/three.module.js';

// Treat a crown as a composition volume: a centre ray through a gap between
// leaves does not mean the character is readable. These boxes never render.
export function createCanopyAvoidance(objects,{clear=()=>true}={}){
 const boxes=[];
 for(const tree of objects){
  if(tree.name!=='branching-tree')continue;
  tree.updateWorldMatrix(true,true);
  const leaves=tree.getObjectByName('individual-foliage');if(!leaves)continue;
  const box=new THREE.Box3().setFromObject(leaves),blooms=tree.getObjectByName('tree-blossoms');if(blooms)box.union(new THREE.Box3().setFromObject(blooms));
  if(!box.isEmpty())boxes.push(box.expandByScalar(.08));
 }
 const ray=new THREE.Ray(),from=new THREE.Vector3(),direction=new THREE.Vector3(),point=new THREE.Vector3(),candidate=new THREE.Vector3();
 let angle=0,fallback=false;
 function blocked(target,eye){
  if(boxes.some(box=>box.distanceToPoint(eye)<.65))return true;
  for(const height of[-.8,0,1.1]){
   from.copy(target);from.y+=height;direction.subVectors(eye,from);const distance=direction.length();if(distance<.01)continue;ray.set(from,direction.normalize());
   for(const box of boxes){if(box.containsPoint(from))continue;const hit=ray.intersectBox(box,point);if(hit&&hit.distanceTo(from)<distance-.08)return true;}
  }
  return false;
 }
 return{adjust(target,eye){
  fallback=false;const previous=angle;angle=0;if(!boxes.length||!blocked(target,eye))return eye;
  const x=eye.x-target.x,z=eye.z-target.z,angles=[...(previous?[previous]:[]),...([1,-1,2,-2,3,-3,4,-4,6,-6].map(n=>n*Math.PI/12))];
  for(const a of angles){candidate.set(target.x+x*Math.cos(a)+z*Math.sin(a),eye.y,target.z-x*Math.sin(a)+z*Math.cos(a));if(!blocked(target,candidate)&&clear(target,candidate)){angle=a;return eye.copy(candidate);}}
  // Dense overlapping crowns can leave no valid orbit. The existing exact
  // wall/branch collision remains authoritative instead of inventing a cut.
  fallback=true;return eye;
 },diagnostics:(enabled=true)=>({count:boxes.length,angle:enabled?angle:0,fallback:enabled&&fallback}),clearance:eye=>boxes.length?Math.min(...boxes.map(box=>box.distanceToPoint(eye))):null};
}
