import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../dist/vendor/three.module.js';import {landscapeWeight} from '../dist/landscape-polish.mjs';import {coastWeight,coastContact,treePolishWeight,COAST_PAD} from '../dist/coast-polish.mjs';import {addRestArea} from '../dist/rest-surfaces.js';import {addConnections} from '../dist/island-circulation.js';import {addMainRoads} from '../dist/paving-network.js';import {applyPavingShoulders} from '../dist/paving-shoulders.js';import {createStreetBench} from '../dist/street-furniture.js';import {releaseSceneResources} from '../dist/scene-resources.js';
test('coastal treatment reaches the garden/shore and smoothly fades, retaining the western treatment exactly',()=>{for(const[x,z]of[[13,3],[18.2,2.8],[5.7,4.5]])assert.equal(coastWeight(x,z),1);for(const[x,z]of[[-19,1.5],[-4.2,7.05],[0,-15]]){assert.equal(coastWeight(x,z),0);assert.equal(treePolishWeight(x,z),landscapeWeight(x,z));}let previous=1;for(let i=0;i<=100;i++){const value=coastWeight(13+13*i/100,3);assert.ok(value>=0&&value<=previous+1e-12);previous=value;}assert.equal(previous,0);});
test('soil contact follows the east road and rest circle within a narrow band',()=>{assert.ok(coastContact(17,1.2)>.95);assert.ok(coastContact(COAST_PAD.x,COAST_PAD.z+COAST_PAD.r)>.95);assert.ok(coastContact(COAST_PAD.x,COAST_PAD.z+COAST_PAD.r+.3)<.001);for(let x=-35;x<35;x+=.7)for(let z=-25;z<25;z+=.9){const v=coastContact(x,z);assert.ok(Number.isFinite(v)&&v>=0&&v<=1);}});
test('the coastal stone finish shares paving color, texture phase and perimeter wear',t=>{
 const scene=new T.Scene();
 const paving=new T.MeshStandardMaterial({map:new T.Texture(),normalMap:new T.Texture(),roughnessMap:new T.Texture(),normalScale:new T.Vector2(.32,.32)});
 const terrain=new T.Mesh(new T.PlaneGeometry(),new T.MeshStandardMaterial());
 scene.add(terrain);
 const roads=[...addMainRoads(scene,paving),...addConnections(scene,paving),addRestArea(scene,'coast',paving)];
 const shoulder=applyPavingShoulders(terrain,roads);
 t.after(()=>releaseSceneResources([scene],[shoulder]));
 const compile=material=>{
  const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <map_fragment>'};
  material.onBeforeCompile(shader);
  return shader;
 };
 const base=compile(paving);
 assert.equal(base.uniforms.islandPavingShoulder.value,shoulder);
 for(const name of ['seaside-bench-rest-pad','lighthouse-entrance-path']){
  const {material,geometry}=scene.getObjectByName(name);
  for(const slot of ['map','normalMap','roughnessMap','roughness'])assert.equal(material[slot],paving[slot],name);
  assert.ok(material.color.equals(paving.color)&&material.normalScale.equals(paving.normalScale),name);
  assert.equal(material.customProgramCacheKey(),paving.customProgramCacheKey(),name);
  assert.deepEqual(compile(material),base,name);
  assert.ok(material.polygonOffset&&material.polygonOffsetUnits<0,name);
  assert.equal(material.polygonOffsetFactor,name==='lighthouse-entrance-path'?0:-1,name);
  const {position,uv}=geometry.attributes;
  for(let i=0;i<position.count;i++){
   assert.ok(Math.abs(2*uv.getX(i)-position.getX(i))<1e-6,name);
   assert.ok(Math.abs(2*uv.getY(i)-position.getZ(i))<1e-6,name);
  }
 }
});
test('the backrest has a real open joint while the seat height and two material batches remain intact',t=>{const timber=new T.MeshStandardMaterial(),metal=new T.MeshStandardMaterial(),bench=createStreetBench({x:0,z:0,surfaceHeight:()=>.34,timber,metal});t.after(()=>releaseSceneResources([bench]));bench.updateMatrixWorld(true);const ray=new T.Raycaster(),down=new T.Vector3(0,0,-1);ray.far=2;const at=y=>{ray.set(new T.Vector3(0,bench.position.y+y,1),down);return ray.intersectObject(bench,true);};assert.equal(bench.children.length,2);assert.ok(at(.78).length);assert.equal(at(.91).length,0);assert.ok(at(1.04).length);ray.set(new T.Vector3(0,2,0),new T.Vector3(0,-1,0));assert.ok(Math.abs(ray.intersectObject(bench,true)[0].point.y-.79)<1e-6);});
