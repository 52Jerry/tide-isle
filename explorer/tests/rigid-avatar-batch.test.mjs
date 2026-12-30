import test from'node:test';import assert from'node:assert/strict';import * as T from'../dist/vendor/three.module.js';
import{createCompanion}from'../dist/companion-model.js';import{batchRigidAvatar}from'../dist/rigid-avatar-batch.js';import{releaseSceneResources}from'../dist/scene-resources.js';
function triangles(root){let total=0;root.traverseVisible(o=>{if(o.isMesh)total+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});return total;}

test('rigid batching preserves visible geometry, materials and independent facial/morph parts',t=>{
 const model=createCompanion(),before=triangles(model.group),parents=new Map(),excluded=[];model.group.traverse(o=>{if(o.isMesh){parents.set(o,o.parent);if(o.isSkinnedMesh||o.isInstancedMesh||o.geometry.userData.cpuDeformed||Object.keys(o.geometry.morphAttributes).length)excluded.push({object:o,visible:o.visible});}});
 const batch=batchRigidAvatar(model.group);t.after(()=>{batch.dispose();releaseSceneResources([model.group]);});const d=batch.diagnostics();assert.ok(d.sourceDraws>25,'exercise the real avatar');assert.ok(batch.batches.length<d.sourceDraws/2,'combine multiple rigid nodes per draw');assert.equal(triangles(model.group),before);
 for(const[o,parent]of parents)assert.equal(o.parent,parent);for(const e of excluded)assert.equal(e.object.visible,e.visible);for(const r of batch.ranges)assert.equal(r.batch.material,r.source.material);
});

test('batched vertex positions, normals and culling bounds follow walking, greeting and sitting exactly',t=>{
 const model=createCompanion(),batch=batchRigidAvatar(model.group),point=new T.Vector3(),wanted=new T.Vector3(),normal=new T.Vector3(),expectedNormal=new T.Vector3(),skin=new T.Matrix4(),temporary=new T.Matrix4(),normalMatrix=new T.Matrix3(),pose={x:0,z:0,heading:0,speed:0};t.after(()=>{batch.dispose();releaseSceneResources([model.group]);});
 for(let frame=0;frame<420;frame++){
  if(frame===120)model.react('greeting');const walk=frame>=240&&frame<300;if(walk){pose.x+=.02;pose.heading+=.01;}pose.speed=walk?1.2:0;const blend=frame<330?0:Math.min(1,(frame-330)/60);model.group.position.set(pose.x,.22,pose.z);model.group.rotation.y=pose.heading;model.update(1/60,walk?.02:0,frame/60,false,{...pose,pose:blend?'sit':'idle',seatBlend:blend});batch.sync();
  if(frame%15)continue;
  for(const r of batch.ranges){const g=r.source.geometry,b=r.batch,skeleton=b.skeleton;for(const i of[0,Math.floor(r.count/2),r.count-1]){
   wanted.fromBufferAttribute(g.attributes.position,i).applyMatrix4(r.source.matrixWorld);point.fromBufferAttribute(b.geometry.attributes.position,r.start+i);b.applyBoneTransform(r.start+i,point);point.applyMatrix4(b.matrixWorld);assert.ok(point.distanceTo(wanted)<2e-5,'world vertex drift at '+frame+' '+r.source.name);
   const bone=b.geometry.attributes.skinIndex.getX(r.start+i);skin.multiplyMatrices(skeleton.bones[bone].matrixWorld,skeleton.boneInverses[bone]);temporary.multiplyMatrices(b.bindMatrixInverse,skin).multiply(b.bindMatrix);
   expectedNormal.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(normalMatrix.getNormalMatrix(r.source.matrixWorld)).normalize();normal.fromBufferAttribute(b.geometry.attributes.normal,r.start+i).transformDirection(temporary).applyMatrix3(normalMatrix.getNormalMatrix(b.matrixWorld)).normalize();assert.ok(normal.distanceTo(expectedNormal)<2e-4,'world normal drift');
   const bounds=b.boundingSphere.clone().applyMatrix4(b.matrixWorld);assert.ok(bounds.distanceToPoint(wanted)<2e-5,'animated geometry outside frustum bound');
  }}
 }
});

test('disposing the batch releases only new geometry/skeleton data and restores transform drivers',t=>{
 const model=createCompanion(),batch=batchRigidAvatar(model.group);t.after(()=>releaseSceneResources([model.group]));let originalDisposed=0,newDisposed=0,boneTextureDisposed=0;for(const r of batch.ranges)r.source.geometry.addEventListener('dispose',()=>originalDisposed++);for(const b of batch.batches)b.geometry.addEventListener('dispose',()=>newDisposed++);
 const skeleton=batch.batches[0].skeleton;skeleton.computeBoneTexture();skeleton.boneTexture.addEventListener('dispose',()=>boneTextureDisposed++);batch.dispose();batch.dispose();batch.sync();assert.equal(originalDisposed,0);assert.equal(newDisposed,batch.batches.length);assert.equal(boneTextureDisposed,1);assert.ok(batch.ranges.every(r=>r.source.visible));assert.ok(batch.batches.every(b=>!b.parent));
});

test('reflected pieces retain their original winding and renderer culling behavior',t=>{
 const root=new T.Group(),geometry=new T.BoxGeometry(),material=new T.MeshStandardMaterial(),parts=Array.from({length:3},()=>new T.Mesh(geometry,material));parts[2].scale.x=-1;root.add(...parts);const batch=batchRigidAvatar(root);t.after(()=>{batch.dispose();releaseSceneResources([root]);});assert.equal(batch.batches.length,1);assert.equal(batch.ranges.length,2);assert.equal(parts[2].visible,true);assert.ok(batch.ranges.every(r=>r.source!==parts[2]));
});
