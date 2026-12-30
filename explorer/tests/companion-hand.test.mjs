import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createCompanion} from '../dist/companion-model.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
const hands=model=>{const result=[];model.group.traverse(o=>{if(o.name==='companion-hand')result.push(o)});return result};
test('hand picking follows the animated forearm and survives a nonuniform character transform',()=>{
 const model=createCompanion({groundHeight:()=>.34}),ray=new THREE.Raycaster(),center=new THREE.Vector3(),axis=new THREE.Vector3(),matrix=new THREE.Matrix4();model.group.position.set(2,.28,-3);model.group.rotation.set(.1,.7,-.08);model.group.scale.set(1.2,.9,1.1);model.pet(.5);let picked=0;
 for(let frame=0;frame<180;frame++){
  model.update(1/60,frame<60?.02:0,frame/60,false,{x:2,z:-3,heading:.7,speed:frame<60?1.2:0,seatBlend:frame>=120?1:0,pose:frame>=120?'sit':'idle'});model.group.updateMatrixWorld(true);
  if(frame%30)continue;
  for(const hand of hands(model)){
   const shapes=hand.getObjectByName('companion-hand-shapes');shapes.getMatrixAt(0,matrix);center.setFromMatrixPosition(matrix).applyMatrix4(shapes.matrixWorld);axis.setFromMatrixColumn(shapes.matrixWorld,2).normalize();ray.set(center.clone().addScaledVector(axis,.3),axis.clone().negate());ray.near=0;ray.far=.6;
   const hit=ray.intersectObject(hand,true)[0];assert.ok(hit&&Number.isInteger(hit.instanceId));assert.equal(hit.object,shapes);assert.equal(hit.object.parent,hand);picked++;
  }
 }
 assert.equal(picked,12);releaseSceneResources([model.group]);
});
test('both hands share geometry inside one character and release independently of another character',()=>{
 const a=createCompanion(),b=createCompanion(),aa=hands(a).map(h=>h.getObjectByName('companion-hand-shapes')),bb=hands(b).map(h=>h.getObjectByName('companion-hand-shapes'));assert.equal(aa.length,2);assert.equal(aa[0].geometry,aa[1].geometry);assert.notEqual(aa[0].geometry,bb[0].geometry);let first=0,second=0,instances=0;
 aa[0].geometry.addEventListener('dispose',()=>first++);bb[0].geometry.addEventListener('dispose',()=>second++);aa.forEach(mesh=>mesh.addEventListener('dispose',()=>instances++));releaseSceneResources([a.group]);assert.equal(first,1);assert.equal(instances,2);assert.equal(second,0);releaseSceneResources([b.group]);assert.equal(second,1);
});
