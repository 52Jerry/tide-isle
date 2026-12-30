import * as THREE from './vendor/three.module.js';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';

// Bake only local ambient contact into the receiving terrain. A horizontal
// decal can disappear below a hill or float over it; these colours use the
// actual rendered vertices and need no extra surface, texture or draw call.
export function bakeGroundOcclusion(terrain,roots){
 if(!terrain?.isMesh)return;
 terrain.updateWorldMatrix(true,false);
 const sources=roots.flatMap(root=>{
  const tree=root.name==='branching-tree',floor=ARCHITECTURE[root.userData.place]?.floor;
  if(!tree&&!floor)return[];
  root.updateWorldMatrix(true,false);
  return[{inverse:root.matrixWorld.clone().invert(),tree,floor}];
 });
 const positions=terrain.geometry.attributes.position,colours=new Float32Array(positions.count*3),world=new THREE.Vector3(),local=new THREE.Vector3();
 for(let i=0;i<positions.count;i++){
  world.fromBufferAttribute(positions,i).applyMatrix4(terrain.matrixWorld);let shade=1;
  for(const source of sources){
   local.copy(world).applyMatrix4(source.inverse);
   const distance=source.tree?Math.hypot(local.x,local.z):Math.hypot(Math.max(0,Math.abs(local.x)-source.floor.w/2),Math.max(0,Math.abs(local.z)-source.floor.d/2));
   const fade=1-THREE.MathUtils.smoothstep(distance,0,source.tree?.78:.65);
   shade=Math.min(shade,1-fade*(source.tree?.32:.20));
  }
  colours.set([shade,shade,shade],i*3);
 }
 terrain.geometry.setAttribute('color',new THREE.BufferAttribute(colours,3));
 terrain.material.vertexColors=true;terrain.material.needsUpdate=true;
}
