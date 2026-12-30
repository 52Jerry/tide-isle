import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {architectureMaterials,createLandmark} from '../dist/landmark-models.js';
import {modelObstacles} from '../dist/architecture-spec.mjs';
import {PAVING_TOP} from '../dist/paving-network.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

test('the cottage wall head meets both roof panels at the eaves and gables',()=>{
 const previous=globalThis.document;
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
 const mats=architectureMaterials(null,{});
 const {group}=createLandmark('about',mats);
 try{
  group.updateMatrixWorld(true);
  const walls=[],roofPanels=[];
  group.traverse(part=>{
   if(part.material===mats.wall)walls.push(part);
   if(part.material===mats.roof&&part.parent!==group)roofPanels.push(part);
  });
  assert.equal(roofPanels.length,2);
  for(const z of[-1.85,0,1.80]){
   for(const x of[-2.10,-1.60,-.90,0,.90,1.60,2.10]){
    const above=new THREE.Raycaster(new THREE.Vector3(x,8,z),new THREE.Vector3(0,-1,0));
    const below=new THREE.Raycaster(new THREE.Vector3(x,3,z),new THREE.Vector3(0,1,0));
    const wallTop=above.intersectObjects(walls,false)[0]?.point.y;
    const underside=below.intersectObjects(roofPanels,false)[0]?.point.y;
    const overlap=wallTop-underside;
    assert.ok(overlap>=.01&&overlap<=.03,`expected roof support at ${x}, ${z}, got overlap ${overlap}`);
   }
  }
 }finally{
  globalThis.document=previous;
  releaseSceneResources([group]);
 }
});

test('instanced architectural repeats preserve the original placements, bounds and ray hits',()=>{
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
 const mats=architectureMaterials(null,{}),about=createLandmark('about',mats),tower=createLandmark('lighthouse',mats),reference=new THREE.Group();
 try{
  const seams=[];about.group.traverse(node=>{if(node.name==='roof-seams')seams.push(node)});assert.equal(seams.length,2);
  for(const mesh of seams){assert.equal(mesh.count,9);const matrix=new THREE.Matrix4();for(let i=0;i<9;i++){mesh.getMatrixAt(i,matrix);const p=new THREE.Vector3().setFromMatrixPosition(matrix);assert.ok(p.distanceTo(new THREE.Vector3(0,.09,-2.18+i*.54))<1e-6);}}
  const posts=tower.group.getObjectByName('rail-posts');assert.equal(posts.count,24);assert.equal(posts.castShadow,true);assert.equal(posts.receiveShadow,true);
  for(let i=0;i<24;i++){const angle=i/24*Math.PI*2,mesh=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.59,6),mats.metal);mesh.position.set(Math.cos(angle)*1.49,7.31+.59/2,Math.sin(angle)*1.49);reference.add(mesh);}
  tower.group.updateMatrixWorld(true);reference.updateMatrixWorld(true);const actual=new THREE.Box3().setFromObject(posts),expected=new THREE.Box3().setFromObject(reference);assert.ok(actual.min.distanceTo(expected.min)<1e-6);assert.ok(actual.max.distanceTo(expected.max)<1e-6);
  const ray=new THREE.Raycaster(new THREE.Vector3(3,7.31+.59/2,0),new THREE.Vector3(-1,0,0));const a=ray.intersectObject(posts)[0],b=ray.intersectObject(reference,true)[0];assert.ok(a&&b);assert.ok(Math.abs(a.distance-b.distance)<1e-6);
 }finally{globalThis.document=previous;releaseSceneResources([about.group,tower.group,reference]);}
});

test('the observatory telescope stands inside its original footprint and has a recessed objective',()=>{
 const mats=architectureMaterials(null,{});
 const previous=globalThis.document;
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
 const {group,spec}=createLandmark('observatory',mats);
 try{
  group.updateMatrixWorld(true);
  const scope=group.getObjectByName('observatory-telescope');
  const contact=scope.getObjectByName('telescope-foot-contact');
  const optics=scope.getObjectByName('telescope-optics');
  const obstacle=modelObstacles('observatory')[1];
  assert.equal(scope.position.x+spec.x,obstacle.x);
  assert.equal(scope.position.z+spec.z,obstacle.z);
  const point=new THREE.Vector3();
  const groundParts=scope.children.filter(part=>part.isMesh&&part!==contact);
  for(const part of groundParts){
   const positions=part.geometry.attributes.position;
   for(let i=0;i<positions.count;i++){
    part.localToWorld(point.fromBufferAttribute(positions,i));
    if(point.y<=.54)assert.ok(Math.hypot(point.x-scope.position.x,point.z-scope.position.z)<=obstacle.r);
   }
  }
  const pavingBelow=new THREE.Raycaster(new THREE.Vector3(),new THREE.Vector3(0,1,0),0,.15);
  const centers=contact.geometry.attributes.position;
  for(let foot=0;foot<3;foot++){
   const center=point.fromBufferAttribute(centers,foot*(centers.count/3)).add(scope.position);
   pavingBelow.ray.origin.set(center.x,PAVING_TOP-.1,center.z);
   const support=pavingBelow.intersectObjects(groundParts)[0]?.point.y;
   assert.ok(Number.isFinite(support)&&Math.abs(support-PAVING_TOP)<.002);
   assert.equal(pavingBelow.intersectObject(contact).length,0);
  }
  const position=optics.localToWorld(new THREE.Vector3(0,1.05,0));
  const direction=new THREE.Vector3(0,-1,0).transformDirection(optics.matrixWorld);
  const view=new THREE.Raycaster(position,direction);
  const hit=view.intersectObject(optics,true)[0];
  assert.equal(hit?.object.name,'telescope-objective');
  const recessed=optics.worldToLocal(hit.point);
  assert.ok(recessed.y>.73&&recessed.y<.80);
  const offCenter=optics.localToWorld(new THREE.Vector3(.205,1.05,0));
  view.set(offCenter,direction);
  const lip=view.intersectObject(optics,true)[0];
  assert.ok(optics.worldToLocal(lip.point).y-recessed.y>.12);
 }finally{
  globalThis.document=previous;
  releaseSceneResources([group]);
 }
});
