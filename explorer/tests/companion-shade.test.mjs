import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createCompanionShade,createSunVisibilitySampler} from '../dist/companion-shade.js';

function testSun(){
 const light=new THREE.DirectionalLight();
 light.position.set(0,8,6);
 return light;
}
function slab(width=1){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(width,.48,.48),new THREE.MeshStandardMaterial());
 mesh.castShadow=true;
 mesh.position.set(0,3,2.25);
 return mesh;
}

test('opaque scenery creates lit, partly shaded and sheltered face samples',()=>{
 const face=new THREE.Vector3();
 assert.equal(createSunVisibilitySampler([slab()],testSun())(face),0);
 const narrow=createSunVisibilitySampler([slab(.25)],testSun());
 assert.equal(narrow(face),.8);
 assert.equal(narrow(face.set(2,0,0)),1);
});

test('only the supplied visible opaque static scenery can shade a face',()=>{
 const scene=new THREE.Scene(),world=new THREE.Group(),actor=new THREE.Group(),sails=new THREE.Group();
 scene.add(world,actor);world.add(sails);actor.add(slab());
 sails.name='windmill-sails';sails.add(slab());
 const glass=slab(),hidden=slab(),nonCaster=slab();
 glass.material.transparent=true;
 hidden.visible=false;
 nonCaster.castShadow=false;
 world.add(glass,hidden,nonCaster);
 assert.equal(createSunVisibilitySampler([world],testSun())(new THREE.Vector3()),1);
});

test('instanced scenery keeps the same shade when visible detail changes',()=>{
 const geometry=new THREE.BoxGeometry(1,.48,.48),material=new THREE.MeshStandardMaterial();
 const crown=new THREE.InstancedMesh(geometry,material,2),matrix=new THREE.Matrix4();
 crown.castShadow=true;
 crown.setMatrixAt(0,matrix.makeTranslation(5,3,2.25));
 crown.setMatrixAt(1,matrix.makeTranslation(0,3,2.25));
 const root=new THREE.Group();
 root.position.x=2;
 root.add(crown);
 const sample=createSunVisibilitySampler([root],testSun()),face=new THREE.Vector3(2,0,0);
 // The visible Lite crown omits the branch that covers this face.
 crown.count=1;
 crown.computeBoundingSphere();
 const liteBounds=crown.boundingSphere.clone();
 assert.equal(sample(face),0);
 assert.equal(crown.count,1);
 assert.ok(crown.boundingSphere.equals(liteBounds));
 crown.count=2;
 assert.equal(sample(face),0);
 crown.count=1;
 assert.equal(sample(face),0);
 assert.equal(sample(face.clone().addScalar(8)),1);
 assert.deepEqual(root.children,[crown]);
});

test('position sampling is throttled while smooth material updates continue',()=>{
 const eye=new THREE.Vector3(),sampled=[],updates=[];
 const avatar={getEyePosition:target=>target.copy(eye),setSunVisibility:(target,dt)=>{
  updates.push([target,dt]);
  return target;
 }};
 const shade=createCompanionShade(avatar,point=>{
  sampled.push(point.x);
  return point.x<.1?1:.4;
 });
 shade.update(0);
 eye.x=.4;
 shade.update(.05);
 assert.equal(shade.visibility(),1);
 shade.update(.075);
 assert.equal(shade.visibility(),.4);
 eye.x=.42;
 shade.update(.125);
 shade.update(.125);
 assert.deepEqual(sampled,[0,.4]);
 assert.deepEqual(updates,[[1,0],[1,.05],[.4,.075],[.4,.125],[.4,.125]]);
 shade.reset();
 shade.update(0);
 assert.deepEqual(sampled,[0,.4,.42]);
});

test('a short stop at a real shadow edge refreshes once, then ignores idle sway',()=>{
 const eye=new THREE.Vector3();
 const visibility=createSunVisibilitySampler([slab(.25)],testSun());
 const avatar={getEyePosition:target=>target.copy(eye),setSunVisibility:target=>target};
 const sampled=[];
 const shade=createCompanionShade(avatar,point=>{
  sampled.push(point.toArray());
  return visibility(point);
 });
 shade.update(0);
 assert.equal(shade.visibility(),.8);

 eye.x=.1;
 const fresh=createCompanionShade(avatar,visibility);
 fresh.update(0);
 assert.equal(fresh.visibility(),.6);
 shade.update(.125);
 shade.update(.125);
 assert.equal(shade.visibility(),.8);
 shade.update(.125);
 assert.equal(shade.visibility(),fresh.visibility());

 for(let i=0;i<600;i++){
  eye.y=.006*Math.sin(i/40);
  eye.z=.013*Math.sin(i/120);
  shade.update(1/60);
 }
 assert.deepEqual(sampled,[[0,0,0],[.1,0,0]]);
 assert.equal(shade.visibility(),fresh.visibility());
});
