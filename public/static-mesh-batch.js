import * as THREE from './vendor/three.module.js';

// Only direct, unnamed, opaque children are eligible. Their parent remains the
// picking/collision owner; animated groups, signs and individual controls stay intact.
export function batchStaticChildren(parent,{include=()=>true}={}){
 const buckets=new Map();
 for(const mesh of parent.children){
  const geometry=mesh.geometry,material=mesh.material;
  if(!mesh.isMesh||mesh.isInstancedMesh||mesh.isSkinnedMesh||mesh.children.length||mesh.name||!mesh.visible||!material||Array.isArray(material)||material.transparent||mesh.customDepthMaterial||mesh.customDistanceMaterial)continue;
  if(!include(mesh))continue;
  if(Object.keys(mesh.userData).some(key=>key!=='labelOccluder')||Object.keys(geometry.morphAttributes).length||geometry.drawRange.start!==0||geometry.drawRange.count!==Infinity)continue;
  if(!mesh.matrixAutoUpdate||['onBeforeRender','onAfterRender','onBeforeShadow','onAfterShadow'].some(key=>mesh[key]!==THREE.Object3D.prototype[key]))continue;
  // Baking nonuniform or reflected scales can change interpolated normals/winding.
  if(mesh.scale.x<=0||mesh.scale.x!==mesh.scale.y||mesh.scale.x!==mesh.scale.z)continue;
  const names=Object.keys(geometry.attributes).sort();
  if(!names.includes('position')||names.some(key=>{const a=geometry.attributes[key];return a.isInterleavedBufferAttribute||!(a.array instanceof Float32Array)||a.count!==geometry.attributes.position.count;}))continue;
  const layout=names.map(key=>{const a=geometry.attributes[key];return`${key}:${a.itemSize}:${a.normalized}:${a.gpuType}`}).join('|');
  const key=[material.uuid,mesh.castShadow,mesh.receiveShadow,mesh.layers.mask,mesh.renderOrder,mesh.frustumCulled,!!mesh.userData.labelOccluder,layout].join(';');
  if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(mesh);
 }
 const batches=[];
 for(const parts of buckets.values()){
  if(parts.length<2)continue;
  const geometry=new THREE.BufferGeometry(),first=parts[0],names=Object.keys(first.geometry.attributes),copies=[],labelParts=[],cameraRanges=[];
  let vertices=0,indexCount=0;
  for(const part of parts){
   if(part.matrixAutoUpdate)part.updateMatrix();
   const source=part.geometry;
   if(first.userData.labelOccluder){if(!source.boundingBox)source.computeBoundingBox();labelParts.push({box:source.boundingBox.clone(),matrix:part.matrix.clone()});}
   const copy=source.clone().applyMatrix4(part.matrix);copies.push(copy);vertices+=copy.attributes.position.count;indexCount+=copy.index?.count??copy.attributes.position.count;
  }
  for(const name of names){
   const sample=first.geometry.attributes[name],array=new Float32Array(vertices*sample.itemSize);let offset=0;
   for(const copy of copies){array.set(copy.attributes[name].array,offset);offset+=copy.attributes[name].array.length;}
   const attribute=new THREE.BufferAttribute(array,sample.itemSize,sample.normalized);attribute.gpuType=sample.gpuType;geometry.setAttribute(name,attribute);
  }
  const indices=vertices>65535?new Uint32Array(indexCount):new Uint16Array(indexCount);let offset=0,base=0;
  for(const copy of copies){
   const position=copy.attributes.position,count=copy.index?.count??position.count;
   if(parent.userData.architecture)cameraRanges.push({box:new THREE.Box3().setFromBufferAttribute(position),start:offset,count});
   for(let i=0;i<count;i++)indices[offset++]=(copy.index?copy.index.getX(i):i)+base;
   base+=position.count;copy.dispose();
  }
  geometry.setIndex(new THREE.BufferAttribute(indices,1));geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const merged=new THREE.Mesh(geometry,first.material);merged.name=`${parent.name}-static-${batches.length}`;merged.castShadow=first.castShadow;merged.receiveShadow=first.receiveShadow;merged.layers.mask=first.layers.mask;merged.renderOrder=first.renderOrder;merged.frustumCulled=first.frustumCulled;merged.userData.labelOccluder=!!first.userData.labelOccluder;
  if(labelParts.length)merged.userData.labelOcclusionParts=labelParts;
  if(cameraRanges.length)merged.userData.cameraRaycastRanges=cameraRanges;
  parts.forEach(part=>parent.remove(part));parent.add(merged);batches.push(merged);
 }
 // Input geometries may be shared with another landmark or the bevel cache.
 // They are unmodified and never disposed here; only new copies belong to us.
 return batches;
}
