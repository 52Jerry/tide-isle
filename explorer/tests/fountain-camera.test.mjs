import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {createCentralFountain} from '../dist/central-fountain.js';
import {createCameraRig} from '../dist/camera-rig.js';
import {walkSurfaceHeight} from '../dist/island-circulation.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

test('portrait after a native walk keeps the fountain out of the character sight line',t=>{
 const material=new T.MeshStandardMaterial(),fountain=createCentralFountain({white:material,stone:material,blue:material,water:material});t.after(()=>releaseSceneResources([fountain.group]));fountain.group.updateMatrixWorld(true);
 const player={x:-3.323,z:4.913,heading:2.752,y:walkSurfaceHeight(-3.323,4.913)-.28},target=new T.Vector3(player.x,1.65+player.y,player.z),nominal=new T.Vector3(player.x+Math.sin(player.heading)*6.8,2+player.y,player.z+Math.cos(player.heading)*6.8);
 const bodyTarget=target.clone();bodyTarget.y-=1.1;const ray=new T.Raycaster(bodyTarget,nominal.clone().sub(bodyTarget).normalize(),.08,bodyTarget.distanceTo(nominal));assert.ok(ray.intersectObject(fountain.group,true).length,'the actual native route must reproduce the obstruction');
 const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:[fountain.group].filter(o=>o.userData.cameraObstacle)});rig.resize(1366,900);rig.setMode('portrait');
 const eye=rig.getCamera().position;ray.set(bodyTarget,eye.clone().sub(bodyTarget).normalize());ray.far=bodyTarget.distanceTo(eye)-.02;
 assert.equal(ray.intersectObject(fountain.group,true).length,0,'fountain must not cover the portrait');assert.ok(eye.distanceTo(target)>6.5,'orbit around the fountain instead of pushing into the face');assert.ok(eye.distanceTo(nominal)>.5,'blocked nominal angle must change');
});

test('the rounded pool contains the water and the spray meets the ripple origins',t=>{
 const stone=new T.MeshStandardMaterial();
 const waterReflection={skyMap:{value:new T.Texture()},skyRotation:{value:.37}};
 const {group,spray,update}=createCentralFountain({white:stone,stone,blue:stone,waterReflection});
 t.after(()=>releaseSceneResources([group,spray]));
 group.updateMatrixWorld(true);
 const pool=group.getObjectByName('fountain-basin-water');
 assert.equal(pool.material.defines.BASIN_SKY_REFLECTION,1);
 assert.equal(pool.material.uniforms.skyMap,waterReflection.skyMap);
 assert.equal(pool.material.uniforms.skyRotation,waterReflection.skyRotation);
 const rim=group.getObjectByName('fountain-stone-basin');
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
 const downAt=radius=>{
  ray.ray.origin.set(group.position.x+radius,2,group.position.z);
  return ray.intersectObject(group,true)[0];
 };
 const outside=downAt(1.7),inside=downAt(1.24);
 assert.equal(outside.object,rim);
 assert.equal(inside.object,pool);
 assert.ok(outside.point.y-inside.point.y>.085);
 assert.ok(new T.Box3().setFromObject(rim).max.x-group.position.x<1.9);
 const {impactPoints,cycle}=pool.material.uniforms;
 impactPoints.value.forEach((impact,i)=>{
  const point=spray.children[i].geometry.parameters.path.getPoint(1);
  assert.equal(point.y,pool.position.y);
  assert.equal(point.x,impact.x);
  assert.equal(-point.z,impact.y);
 });
 const drops=spray.getObjectByName('fountain-water-drops');
 const before=new T.Matrix4(),after=new T.Matrix4();
 drops.getMatrixAt(0,before);
 update(.4);
 drops.getMatrixAt(0,after);
 assert.ok(cycle.value>0&&!before.equals(after));
 const version=drops.instanceMatrix.version;
 update(.4);
 assert.equal(drops.instanceMatrix.version,version,'a frozen scene must not advance or upload new droplets');
 assert.equal(spray.userData.cameraObstacle,undefined);
});
