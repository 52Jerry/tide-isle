import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createContactShadow} from '../dist/companion-grounding.js';
import {createCompanion} from '../dist/companion-model.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

function fixture(t,height=()=>.28){
 const previous=globalThis.document;
 const ctx={createRadialGradient:()=>({addColorStop(){}}),fillRect(){},
  save(){},translate(){},beginPath(){},moveTo(){},bezierCurveTo(){},closePath(){},stroke(){},fill(){},restore(){}};
 globalThis.document={createElement:()=>({getContext:()=>ctx})};
 t.after(()=>{globalThis.document=previous;});
 const scene=new THREE.Scene(),shadow=createContactShadow(scene,height);
 t.after(()=>releaseSceneResources([scene]));
 const batch=scene.getObjectByName('companion-contact-patches');
 return {scene,shadow,batch,patches:()=>[0,1,2].map(i=>{const matrix=new THREE.Matrix4(),position=new THREE.Vector3(),quaternion=new THREE.Quaternion(),scale=new THREE.Vector3();batch.getMatrixAt(i,matrix);matrix.decompose(position,quaternion,scale);return{matrix,quaternion,geometry:batch.geometry};})};
}
const normalOf=mesh=>new THREE.Vector3(0,0,1).applyQuaternion(mesh.quaternion);
const along=mesh=>new THREE.Vector3(0,-1,0).applyQuaternion(mesh.quaternion);

test('foot shadows retain the planted foot heading while the body turns',t=>{
 const {shadow,patches:readPatches,batch}=fixture(t),yaw=Math.PI/4;
 const feet=[{x:-.19,z:0,yaw,planted:true},{x:.19,z:0,yaw:0,planted:false}];
 for(const heading of [0,.6,1.2]){
  shadow.update({x:0,z:0,heading},feet,true,false);
  const patches=readPatches();
  assert.ok(along(patches[1]).distanceTo(new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)))<1e-6);
  assert.ok(along(patches[0]).distanceTo(new THREE.Vector3(Math.sin(heading),0,Math.cos(heading)))<1e-6);
 }
 assert.ok(Math.abs(batch.geometry.attributes.contactOpacity.getX(1)-.64)<1e-6);assert.ok(batch.geometry.attributes.contactOpacity.getX(2)<.2);
 shadow.update({x:0,z:0,heading:0},feet,false,false);assert.ok(Math.abs(batch.geometry.attributes.contactOpacity.getX(0)-.045)<1e-6);
});

test('the rendered foot-shadow plane follows a sloping walk surface',t=>{
 const height=(x,z)=>.28+.16*x-.21*z,{shadow,patches:readPatches}=fixture(t,height);
 const normal=new THREE.Vector3(-.16,1,.21).normalize(),forward=new THREE.Vector3(0,-.21,1).normalize(),right=new THREE.Vector3().crossVectors(normal,forward).normalize();
 shadow.update({x:0,z:0,heading:0},[{x:.4,z:.5,yaw:0,planted:true,surface:{normal,right,forward}}],true,false);
 const mesh=readPatches()[1];assert.ok(normalOf(mesh).distanceTo(normal)<1e-6);
 for(let i=0;i<mesh.geometry.attributes.position.count;i++){
  const vertex=new THREE.Vector3().fromBufferAttribute(mesh.geometry.attributes.position,i).applyMatrix4(mesh.matrix);
  assert.ok(Math.abs(vertex.y-height(vertex.x,vertex.z)-.009)<1e-6,'shadow should stay above the slope rather than cutting through it');
 }
 // Fixed sitting contacts have no planner surface: reset the old slope tilt.
 shadow.update({x:0,z:0,heading:Math.PI/2},[{x:1,z:2,planted:true}],true,true);
 const seated=readPatches()[1];assert.ok(normalOf(seated).distanceTo(new THREE.Vector3(0,1,0))<1e-6);
 assert.ok(along(seated).distanceTo(new THREE.Vector3(1,0,0))<1e-6);
});

test('the character supplies the heading and surface of each actual planned contact',t=>{
 const height=(x,z)=>.28+.12*x+.08*z,model=createCompanion({groundHeight:height});
 t.after(()=>releaseSceneResources([model.group]));
 const heading=.7;
 model.update(1/60,0,0,false,{x:0,z:0,heading,speed:0});
 for(const foot of model.group.userData.footContacts){
  assert.ok(Math.abs(foot.yaw-heading)<1e-9);
  const normal=foot.surface.normal;
  assert.ok(new THREE.Vector3(normal.x,normal.y,normal.z).distanceTo(new THREE.Vector3(-.12,1,-.08).normalize())<1e-8);
 }
});
