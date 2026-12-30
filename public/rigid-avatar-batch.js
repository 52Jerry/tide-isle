import * as THREE from './vendor/three.module.js';

// Rigid pieces share draw calls while the original nodes continue driving their
// transforms. Deformed faces, cloth/hair morphs and existing skinning stay intact.
export function batchRigidAvatar(root){
 root.updateWorldMatrix(true,true);
 const buckets=new Map(),inverseRoot=root.matrixWorld.clone().invert(),relativeMatrix=new THREE.Matrix4();
 root.traverse(part=>{
  const g=part.geometry,m=part.material;
  if(!part.isMesh||part.isInstancedMesh||part.isSkinnedMesh||part.children.length||!part.visible||!m||Array.isArray(m)||m.transparent||m.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile||part.customDepthMaterial||part.customDistanceMaterial)return;
  if(!g||g.userData.cpuDeformed||Object.keys(g.morphAttributes).length||g.drawRange.start!==0||g.drawRange.count!==Infinity||part.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender||part.onAfterRender!==THREE.Object3D.prototype.onAfterRender)return;
  // A reflected node also changes front-face winding in the renderer. Leave
  // those pieces independent rather than changing their culling semantics.
  if(relativeMatrix.multiplyMatrices(inverseRoot,part.matrixWorld).determinant()<=0)return;
  const names=Object.keys(g.attributes).sort();if(!names.includes('position')||names.includes('skinIndex')||names.some(n=>{const a=g.attributes[n];return a.isInterleavedBufferAttribute||!(a.array instanceof Float32Array)||a.count!==g.attributes.position.count;}))return;
  const layout=names.map(n=>{const a=g.attributes[n];return[n,a.itemSize,a.normalized,a.gpuType].join(':')}).join('|');
  const key=[m.uuid,part.castShadow,part.receiveShadow,part.layers.mask,part.renderOrder,part.frustumCulled,layout].join(';');
  if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(part);
 });
 const groups=[...buckets.values()].filter(parts=>parts.length>1),drivers=groups.flat();
 if(!drivers.length)return{sync(){},dispose(){},diagnostics:()=>({sourceDraws:0,batchDraws:0}),batches:[],ranges:[]};
 const bones=drivers.map((part,i)=>{const bone=new THREE.Bone();bone.name='rigid-driver-'+i;bone.matrixWorld.copy(part.matrixWorld);return bone;}),inverses=drivers.map(p=>p.matrixWorld.clone().invert()),skeleton=new THREE.Skeleton(bones,inverses),indicesByPart=new Map(drivers.map((p,i)=>[p,i])),batches=[],ranges=[];
 for(const parts of groups){
  const first=parts[0],names=Object.keys(first.geometry.attributes),copies=parts.map(part=>part.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverseRoot,part.matrixWorld))),vertices=copies.reduce((n,g)=>n+g.attributes.position.count,0),indexCount=copies.reduce((n,g)=>n+(g.index?.count??g.attributes.position.count),0),geometry=new THREE.BufferGeometry();
  for(const name of names){const a=first.geometry.attributes[name],array=new Float32Array(vertices*a.itemSize);let offset=0;for(const copy of copies){array.set(copy.attributes[name].array,offset);offset+=copy.attributes[name].array.length;}const attribute=new THREE.BufferAttribute(array,a.itemSize,a.normalized);attribute.gpuType=a.gpuType;geometry.setAttribute(name,attribute);}
  const skinIndex=new Uint16Array(vertices*4),skinWeight=new Float32Array(vertices*4),index=vertices>65535?new Uint32Array(indexCount):new Uint16Array(indexCount);let base=0,offset=0;const localRanges=[];
  for(let i=0;i<parts.length;i++){
   const part=parts[i],copy=copies[i],count=copy.attributes.position.count,bone=indicesByPart.get(part);for(let j=0;j<count;j++){skinIndex[(base+j)*4]=bone;skinWeight[(base+j)*4]=1;}const countIndices=copy.index?.count??count;for(let j=0;j<countIndices;j++)index[offset++]=(copy.index?copy.index.getX(j):j)+base;
   if(!part.geometry.boundingSphere)part.geometry.computeBoundingSphere();localRanges.push({source:part,start:base,count,localSphere:part.geometry.boundingSphere.clone()});base+=count;copy.dispose();
  }
  geometry.setIndex(new THREE.BufferAttribute(index,1));geometry.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(skinIndex,4));geometry.setAttribute('skinWeight',new THREE.Float32BufferAttribute(skinWeight,4));geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const mesh=new THREE.SkinnedMesh(geometry,first.material);mesh.name='rigid-avatar-batch-'+batches.length;mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;mesh.layers.mask=first.layers.mask;mesh.renderOrder=first.renderOrder;mesh.frustumCulled=first.frustumCulled;mesh.boundingSphere=new THREE.Sphere();root.add(mesh);mesh.bind(skeleton,root.matrixWorld.clone());
  batches.push(mesh);for(const range of localRanges)ranges.push({...range,batch:mesh});parts.forEach(part=>{part.visible=false;});
 }
 let closed=false;const sphere=new THREE.Sphere(),worldBounds=new Map(batches.map(mesh=>[mesh,new THREE.Sphere()])),toLocal=new THREE.Matrix4();
 function sync(){
  if(closed)return;root.updateWorldMatrix(true,true);drivers.forEach((part,i)=>bones[i].matrixWorld.copy(part.matrixWorld));
  for(const mesh of batches){mesh.bindMatrixInverse.copy(mesh.matrixWorld).invert();worldBounds.get(mesh).makeEmpty();}
  for(const range of ranges){sphere.copy(range.localSphere).applyMatrix4(range.source.matrixWorld);worldBounds.get(range.batch).union(sphere);}
  for(const mesh of batches){toLocal.copy(mesh.matrixWorld).invert();mesh.boundingSphere.copy(worldBounds.get(mesh)).applyMatrix4(toLocal);}
 }
 sync();
 return{sync,batches,ranges,diagnostics:()=>({sourceDraws:drivers.length,batchDraws:batches.length}),dispose(){if(closed)return;closed=true;for(const mesh of batches){root.remove(mesh);mesh.geometry.dispose();}skeleton.dispose();drivers.forEach(part=>part.visible=true);}};
}
