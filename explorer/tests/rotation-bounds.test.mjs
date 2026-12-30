import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createLandmark,architectureMaterials} from '../dist/landmark-models.js';
import {createCameraCollision} from '../dist/camera-obstruction.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {zRotationBounds} from '../dist/rotation-bounds.js';
test('windmill sweep contains blade vertices through a full rotation in root-local coordinates',()=>{
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};const model=createLandmark('grove',architectureMaterials(null,{}));
 try{
  const rotor=model.group.getObjectByName('windmill-sails'),sweep=model.group.userData.cameraSweepBounds,point=new THREE.Vector3();assert.ok(sweep&&!sweep.isEmpty());const padded=sweep.clone().expandByScalar(1e-6);
  for(let angle=0;angle<360;angle+=5){rotor.rotation.z=angle*Math.PI/180;model.group.updateMatrixWorld(true);rotor.traverse(mesh=>{const p=mesh.geometry?.attributes.position;if(p)for(let i=0;i<p.count;i++){point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);assert.ok(padded.containsPoint(point),`angle ${angle}`)}});}
 }finally{releaseSceneResources([model.group]);globalThis.document=previous;}
});
test('camera sees a live windmill blade beyond its initial visible bounds without stale matrices',()=>{
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};const model=createLandmark('grove',architectureMaterials(null,{}));
 try{
  // Batching conservatively expands coarse boxes around empty corners. Measure
  // actual vertices here; the separate control below covers broad-phase misses.
  model.group.position.set(-19,2,1.5);model.group.updateMatrixWorld(true);const initial=new THREE.Box3().setFromObject(model.group,true),collision=createCameraCollision([model.group]),rotor=model.group.getObjectByName('windmill-sails');rotor.rotation.z=-.08366890764865643;
  const target=new THREE.Vector3(-19.006,9.16747124348115,7.5),eye=new THREE.Vector3(-19.006,9.16747124348115,-4.5);assert.ok(target.y>initial.max.y);collision.adjust(target,eye);assert.ok(eye.z>3,`eye z=${eye.z}`);
 }finally{releaseSceneResources([model.group]);globalThis.document=previous;}
});

test('a sweep is required to find a rotated blade outside the actual initial broad-phase box',()=>{
 for(const withSweep of [false,true]){
  const root=new THREE.Group(),rotor=new THREE.Group(),blade=new THREE.Mesh(new THREE.BoxGeometry(.2,4,.2),new THREE.MeshBasicMaterial());root.add(rotor);rotor.add(blade);blade.position.y=2;rotor.rotation.z=Math.PI/2;
  try{
   if(withSweep)root.userData.cameraSweepBounds=zRotationBounds(root,rotor);root.position.set(3,2,-4);root.updateMatrixWorld(true);const initial=new THREE.Box3().setFromObject(root),collision=createCameraCollision([root]);
   const target=new THREE.Vector3(3,5.5,-1),eye=new THREE.Vector3(3,5.5,-7);assert.ok(target.y>initial.max.y);rotor.rotation.z=0;collision.adjust(target,eye);
   if(withSweep){assert.ok(eye.z>-4&&eye.z<target.z,`blade was missed: ${eye.z}`);}else assert.equal(eye.z,-7,'negative control must miss the newly exposed blade');
  }finally{releaseSceneResources([root]);}
 }
});
