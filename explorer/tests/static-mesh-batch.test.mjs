import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {batchStaticChildren} from '../dist/static-mesh-batch.js';
import {labelOcclusionBoxes} from '../dist/label-occlusion.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {architectureMaterials,createLandmark} from '../dist/landmark-models.js';
import {bindPoseMorph,seatedGarmentPoint} from '../dist/companion-cloth.js';
import {galleryExhibits,SITE_CONTENT} from '../dist/site-content.js';

test('an inclusion predicate keeps independently animated geometry outside a batch',()=>{
 const parent=new THREE.Group(),material=new THREE.MeshBasicMaterial(),parts=Array.from({length:3},()=>new THREE.Mesh(new THREE.BoxGeometry(),material));parent.add(...parts);const moving=parts[1],original=moving.geometry;const batches=batchStaticChildren(parent,{include:part=>part!==moving});assert.equal(batches.length,1);assert.equal(parent.children.length,2);assert.ok(parent.children.includes(moving));assert.equal(moving.geometry,original);moving.geometry.attributes.position.setX(0,3);assert.equal(batches[0].geometry.attributes.position.count,48);releaseSceneResources([parent]);
});

test('batching before garment binding preserves interpolated seated vertices under parent motion',()=>{
 const reference=new THREE.Group(),subject=new THREE.Group(),material=new THREE.MeshStandardMaterial();
 for(const x of[-.2,.2]){const mesh=new THREE.Mesh(new THREE.BoxGeometry(.15,.8,.1),material);mesh.position.set(x,.4,.3);mesh.rotation.set(.04,.1,-.02);reference.add(mesh);const copy=mesh.clone();copy.geometry=mesh.geometry.clone();subject.add(copy);}
 const before=bindPoseMorph(reference,()=>true,seatedGarmentPoint,{heightOffset:1.02});assert.equal(batchStaticChildren(subject).length,1);const after=bindPoseMorph(subject,()=>true,seatedGarmentPoint,{heightOffset:1.02});
 function vertices(root){root.updateMatrixWorld(true);const result=[],p=new THREE.Vector3(),target=new THREE.Vector3();root.traverse(mesh=>{if(!mesh.isMesh)return;const a=mesh.geometry.attributes.position,b=mesh.geometry.morphAttributes.position[0],blend=mesh.morphTargetInfluences[0];for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i);target.fromBufferAttribute(b,i);result.push(p.lerp(target,blend).applyMatrix4(mesh.matrixWorld).clone());}});return result;}
 for(const amount of[0,.25,.5,.75,1]){before.set(amount);after.set(amount);for(const parent of[reference,subject]){parent.position.set(.4,.7,-.2);parent.rotation.set(.1,amount*.8,-.05);}const a=vertices(reference),b=vertices(subject);assert.equal(a.length,b.length);a.forEach((p,i)=>assert.ok(p.distanceTo(b[i])<1e-5,`garment changed at blend ${amount}`));}releaseSceneResources([reference,subject]);
});

test('static batching preserves every attribute,triangle,material and rigid child transform without modifying shared input',()=>{
 const parent=new THREE.Group(),material=new THREE.MeshStandardMaterial(),parts=[];
 parent.position.set(-3,1,4);parent.rotation.set(.2,.5,-.1);parent.scale.set(1.2,.8,1.1);
 for(let i=0;i<3;i++){let geometry=new THREE.BoxGeometry(.5+i,.8,.3);if(i===1){const indexed=geometry;geometry=geometry.toNonIndexed();indexed.dispose();}const part=new THREE.Mesh(geometry,material);part.position.set(i*2,.4*i,-i);part.rotation.set(.1*i,.3*i,.2);part.scale.setScalar(1+i*.2);part.castShadow=part.receiveShadow=true;part.layers.set(2);part.renderOrder=4;parent.add(part);parts.push(part);}
 parent.updateMatrixWorld(true);const originals=parts.map(p=>p.geometry.attributes.position.array.slice()),expected=parts.map(p=>p.geometry.clone().applyMatrix4(p.matrix)),world=parts.map(p=>p.matrixWorld.clone());let sourceDisposals=0;parts.forEach(p=>p.geometry.addEventListener('dispose',()=>sourceDisposals++));
 const batches=batchStaticChildren(parent);assert.equal(batches.length,1);const merged=batches[0];assert.equal(parent.children.length,1);assert.equal(merged.material,material);assert.equal(merged.castShadow,true);assert.equal(merged.receiveShadow,true);assert.equal(merged.layers.mask,4);assert.equal(merged.renderOrder,4);
 parent.updateMatrixWorld(true);let base=0,indexOffset=0;const point=new THREE.Vector3(),actual=new THREE.Vector3();
 for(let j=0;j<parts.length;j++){
  const copy=expected[j],source=parts[j].geometry;assert.deepEqual(source.attributes.position.array,originals[j]);
  for(const name of Object.keys(copy.attributes)){const a=copy.attributes[name],b=merged.geometry.attributes[name];assert.equal(a.itemSize,b.itemSize);for(let i=0;i<a.array.length;i++)assert.ok(Math.abs(a.array[i]-b.array[base*a.itemSize+i])<1e-6,`${name} changed`);}
  for(let i=0;i<source.attributes.position.count;i++){point.fromBufferAttribute(source.attributes.position,i).applyMatrix4(world[j]);actual.fromBufferAttribute(merged.geometry.attributes.position,base+i).applyMatrix4(merged.matrixWorld);assert.ok(point.distanceTo(actual)<1e-5);}
  const count=copy.index?.count??copy.attributes.position.count;for(let i=0;i<count;i++)assert.equal(merged.geometry.index.getX(indexOffset++),(copy.index?copy.index.getX(i):i)+base);base+=copy.attributes.position.count;
 }
 assert.equal(sourceDisposals,0);let mergedDisposals=0;merged.geometry.addEventListener('dispose',()=>mergedDisposals++);releaseSceneResources([parent]);assert.equal(mergedDisposals,1);assert.equal(sourceDisposals,0);expected.forEach(g=>g.dispose());parts.forEach(p=>p.geometry.dispose());
});

test('batching leaves independent controls,transparent,morph,skinned,instanced and incompatible objects intact',()=>{
 const parent=new THREE.Group(),material=new THREE.MeshStandardMaterial(),keep=[];
 const add=()=>{const mesh=new THREE.Mesh(new THREE.BoxGeometry(),material);parent.add(mesh);return mesh;};add();add();
 let mesh=add();mesh.name='named-control';keep.push(mesh);mesh=add();mesh.userData.interaction='exhibit:1';keep.push(mesh);mesh=add();mesh.material=material.clone();mesh.material.transparent=true;keep.push(mesh);mesh=add();mesh.geometry.morphAttributes.position=[mesh.geometry.attributes.position.clone()];keep.push(mesh);mesh=add();mesh.scale.set(1,2,1);keep.push(mesh);mesh=add();mesh.scale.setScalar(-1);keep.push(mesh);mesh=add();mesh.add(new THREE.Group());keep.push(mesh);mesh=add();mesh.onBeforeRender=()=>{};keep.push(mesh);mesh=add();mesh.onBeforeShadow=()=>{};keep.push(mesh);mesh=add();mesh.matrixAutoUpdate=false;keep.push(mesh);mesh=add();mesh.geometry.setDrawRange(0,3);keep.push(mesh);mesh=add();mesh.material=[material];keep.push(mesh);mesh=add();mesh.geometry.setAttribute('color',new THREE.Uint8BufferAttribute(new Uint8Array(24*3),3,true));keep.push(mesh);mesh=add();mesh.visible=false;keep.push(mesh);
 const instance=new THREE.InstancedMesh(new THREE.BoxGeometry(),material,2),skin=new THREE.SkinnedMesh(new THREE.BoxGeometry(),material);parent.add(instance,skin);keep.push(instance,skin);
 const batches=batchStaticChildren(parent);assert.equal(batches.length,1);assert.equal(parent.children.length,keep.length+1);for(const part of keep)assert.ok(parent.children.includes(part));releaseSceneResources([parent]);
});

test('merged occluders keep individual boxes and exact passage ray hits under a transformed parent',()=>{
 const parent=new THREE.Group(),reference=new THREE.Group(),material=new THREE.MeshBasicMaterial();
 parent.position.set(5,2,-3);parent.rotation.y=.4;reference.copy(parent,false);
 for(const x of[-2,2]){const mesh=new THREE.Mesh(new THREE.BoxGeometry(1,3,.4),material);mesh.position.set(x,1.5,0);mesh.userData.labelOccluder=true;parent.add(mesh);reference.add(mesh.clone());}
 parent.updateMatrixWorld(true);reference.updateMatrixWorld(true);const before=labelOcclusionBoxes(parent),batches=batchStaticChildren(parent),after=labelOcclusionBoxes(parent);assert.equal(batches.length,1);assert.equal(after.length,2);
 for(let i=0;i<2;i++){assert.ok(after[i].min.distanceTo(before[i].min)<1e-6);assert.ok(after[i].max.distanceTo(before[i].max)<1e-6);}
 const direction=new THREE.Vector3(0,0,-1).transformDirection(parent.matrixWorld),origin=new THREE.Vector3();
 for(const x of[-2.5,-2,-1.5,0,1.5,2,2.5]){origin.set(x,1.5,4).applyMatrix4(parent.matrixWorld);const ray=new THREE.Raycaster(origin,direction),a=ray.intersectObject(parent,true),b=ray.intersectObject(reference,true);assert.equal(a.length,b.length,`ray x=${x}`);if(a.length){assert.ok(Math.abs(a[0].distance-b[0].distance)<1e-5);assert.ok(a[0].uv.distanceTo(b[0].uv)<1e-5);}else if(x===0)assert.equal(a.length,0);}
 releaseSceneResources([parent,reference]);
});

test('large batches choose 32-bit indices and keep the last triangle valid',()=>{
 const parent=new THREE.Group(),material=new THREE.MeshBasicMaterial();
 for(let i=0;i<2;i++){const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(36000*3),3));const mesh=new THREE.Mesh(geometry,material);mesh.position.x=i;parent.add(mesh);}
 const mesh=batchStaticChildren(parent)[0];assert.equal(mesh.geometry.attributes.position.count,72000);assert.ok(mesh.geometry.index.array instanceof Uint32Array);assert.equal(mesh.geometry.index.getX(71999),71999);releaseSceneResources([parent]);
});

test('work and lighthouse retain root picking metadata,glass,exhibits and named entrance parts',()=>{
 const previous=globalThis.document;
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
 const material=architectureMaterials(null,{});
 const gallery=galleryExhibits(SITE_CONTENT.works).map(exhibit=>({...exhibit,image:''}));
 try{
  for(const key of ['work','lighthouse']){
   const model=createLandmark(key,material,gallery);
   assert.equal(model.group.userData.place,key);
   assert.equal(model.group.userData.cameraObstacle,true);
   if(key==='lighthouse'){
    assert.ok(model.group.getObjectByName('door-panel'));
    assert.ok(model.group.getObjectByName('door-surround'));
   }
   let batches=0,glass=0;
   const exhibitTargets=new Set();
   model.group.traverse(mesh=>{
    if(mesh.name.includes('-static-'))batches++;
    if(mesh.material===material.glass)glass++;
    if(mesh.userData.interaction?.startsWith('exhibit:'))exhibitTargets.add(mesh.userData.interaction);
   });
   assert.ok(batches>=3);
   assert.ok(glass>=2);
   assert.equal(exhibitTargets.size,key==='work'?gallery.length:0);
   assert.deepEqual(model.exhibits.map(art=>art.userData.interaction),[...exhibitTargets]);
   if(key==='work'){
    const heads=model.group.getObjectByName('gallery-track-heads');
    const lenses=model.group.getObjectByName('gallery-track-lenses');
    assert.equal(heads.count,gallery.length);
    assert.equal(lenses.count,gallery.length);
    const matrix=new THREE.Matrix4();
    for(const [i,art] of model.exhibits.entries()){
     heads.getMatrixAt(i,matrix);
     assert.ok(Math.abs(matrix.elements[12]-art.position.x)<1e-6);
     assert.ok(matrix.elements[13]>art.position.y+1);
    }
    assert.ok(!model.group.children.some(child=>child.isLight),'gallery lighting must stay local');
   }
   assert.ok(model.group.children.length<(key==='work'?33:32));
   releaseSceneResources([model.group]);
  }
 }finally{globalThis.document=previous;}
});

test('windmill blades retain rigid motion and the full camera sweep after nested static batching',()=>{
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){},beginPath(){},moveTo(){},bezierCurveTo(){},stroke(){}})})};
 const materials=architectureMaterials(null,{});let model;
 try{
  model=createLandmark('grove',materials);const root=model.group,rotor=root.getObjectByName('windmill-sails');assert.ok(rotor);assert.equal(rotor.parent,root);assert.equal(rotor.children.length,4);
  root.position.set(3,.2,-4);root.rotation.set(.1,.6,-.08);root.scale.set(1.2,.8,1.1);root.updateMatrixWorld(true);
  const inverse=rotor.matrixWorld.clone().invert(),rootInverse=root.matrixWorld.clone().invert(),points=[],fixed=[],p=new THREE.Vector3();
  root.traverse(mesh=>{if(!mesh.isMesh||mesh.isInstancedMesh)return;let moving=false;for(let parent=mesh.parent;parent;parent=parent.parent)if(parent===rotor)moving=true;const positions=mesh.geometry.attributes.position;
   if(moving){const relative=inverse.clone().multiply(mesh.matrixWorld);for(let i=0;i<positions.count;i++)points.push({mesh,index:i,local:p.fromBufferAttribute(positions,i).applyMatrix4(relative).clone()});}
   else for(let i=0;i<positions.count;i++)fixed.push({mesh,index:i,world:p.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld).clone()});
  });assert.ok(points.length>1000);assert.ok(fixed.length>1000);const sweep=root.userData.cameraSweepBounds.clone().expandByScalar(1e-5);
  for(let turn=0;turn<12;turn++){
   model.update(Math.PI/6/.22);root.updateMatrixWorld(true);
   for(const point of points){const actual=p.fromBufferAttribute(point.mesh.geometry.attributes.position,point.index).applyMatrix4(point.mesh.matrixWorld),expected=point.local.clone().applyMatrix4(rotor.matrixWorld);assert.ok(actual.distanceTo(expected)<1e-5);assert.ok(sweep.containsPoint(actual.clone().applyMatrix4(rootInverse)));}
   for(const point of fixed){const actual=p.fromBufferAttribute(point.mesh.geometry.attributes.position,point.index).applyMatrix4(point.mesh.matrixWorld);assert.ok(actual.distanceTo(point.world)<1e-5);}
  }
  const angle=rotor.rotation.z;model.update(1,true,false);model.update(1,false,true);assert.equal(rotor.rotation.z,angle);assert.equal(root.userData.place,'grove');assert.equal(root.userData.cameraObstacle,true);
 }finally{if(model)releaseSceneResources([model.group]);globalThis.document=previous;}
});
