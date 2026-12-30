import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createCompanion} from '../dist/companion-model.js';
import {seatedGarmentPoint} from '../dist/companion-cloth.js';
import {createSeatMotion,COAST_SEAT} from '../dist/seat-motion.mjs';
import {createCameraCollision} from '../dist/camera-obstruction.js';
const start={x:COAST_SEAT.approachX,z:COAST_SEAT.z,heading:Math.PI/2,speed:0};
function apply(model,pose,time){model.group.position.set(pose.x,.28,pose.z);model.group.rotation.y=pose.heading;model.update(1/60,0,time,false,{...pose,pose:pose.seated?'sit':'idle'});model.group.updateMatrixWorld(true);}
function ankles(model){const result=[];model.group.traverse(o=>{if(o.name==='companion-ankle')result.push(o)});return result;}

test('detail batches preserve the full triangle surface,named rig and independently animated eyes',()=>{
 const model=createCompanion(),meshes=[];model.group.traverse(o=>{if(o.isMesh)meshes.push(o);});assert.ok(meshes.length<=120);
 // The apron trim has 20 broad gathers instead of the former 28 narrow ones.
 assert.equal(meshes.reduce((n,m)=>n+(m.geometry.index?.count??m.geometry.attributes.position.count)/3*(m.isInstancedMesh?m.count:1),0),188968);
 for(const name of ['companion-head','companion-skirt','whale-maid-apron','companion-lower-body','companion-upper-body'])assert.ok(model.group.getObjectByName(name),name);
 const eye=model.group.getObjectByName('companion-eye'),part=eye.children[0],values=[];assert.ok(eye.children.length>=4);
 for(let i=0;i<240;i++){model.update(1/30,0,i/30,false,{x:0,z:0,heading:0,speed:0});values.push(part.geometry.attributes.position.getY(0));}assert.ok(Math.max(...values)-Math.min(...values)>.01,'eye shape should remain live');
 const cloth=model.group.getObjectByName('companion-lower-body').children.filter(o=>o.isMesh&&o.name.includes('-static-'));assert.ok(cloth.length>=2);model.update(1/30,0,8,false,{x:0,z:0,heading:0,speed:0,seatBlend:1,pose:'sit'});assert.ok(cloth.every(m=>m.morphTargetInfluences?.[0]===1));
});

test('lowering and rising keep actual ankle bones over fixed contacts, with continuous posture',()=>{
 const motion=createSeatMotion(),model=createCompanion({groundHeight:()=>.34});motion.start(start,[start]);let samples=0,maxError=0,last=0,time=0;
 for(let i=0;i<500;i++){
  const pose=motion.step(1/60);time+=1/60;apply(model,pose,time);assert.ok(Math.abs(pose.seatBlend-last)<.05);last=pose.seatBlend;
  if(pose.seatFeet){ankles(model).forEach((bone,j)=>{const p=new THREE.Vector3().setFromMatrixPosition(bone.matrixWorld),f=pose.seatFeet[j];maxError=Math.max(maxError,Math.hypot(p.x-f.x,p.z-f.z),Math.abs(p.y-.52));samples++;});}
  if(pose.seated){motion.stand();}else if(i>250&&pose.phase==='idle')break;
 }
 assert.ok(samples>100);assert.ok(maxError<.0001,`contact error ${maxError}`);assert.equal(motion.get().phase,'idle');assert.equal(motion.get().seatBlend,0);
});

test('sitting waits for physical settling and rises back to walking across frame cadences',()=>{
 for(const cadence of [0,1,2]){
  const model=createCompanion({groundHeight:()=>.34}),motion=createSeatMotion({isSettled:()=>model.isSettled()}),initial={...start,z:start.z+(cadence===2?1:0)};motion.start(initial,[start]);let previous={...initial},lastY=null,maximumRatio=0,stood=false,handoffs=0,time=0;
  for(let i=0;i<500;i++){
   const dt=cadence===0?1/60:cadence===1?1/30:[1/72,.035,1/48,1/144][i%4],pose=motion.step(dt),distance=Math.hypot(pose.x-previous.x,pose.z-previous.z);time+=dt;model.group.position.set(pose.x,.28,pose.z);model.group.rotation.y=pose.heading;model.update(dt,distance,time,false,{...pose,pose:pose.seated?'sit':'idle'});model.group.updateMatrixWorld(true);const y=new THREE.Vector3().setFromMatrixPosition(model.group.getObjectByName('companion-head').matrixWorld).y;
   if(lastY!==null)maximumRatio=Math.max(maximumRatio,Math.abs(y-lastY)/dt);if(previous.seatFeet&&!pose.seatFeet)handoffs++;if(pose.seated&&!stood){motion.stand();stood=true;}lastY=y;previous=pose;
  }
  // The eased sit/rise reaches about 1.24 units/s; allow cadence and breathing
  // variation while rejecting an instantaneous transition between controllers.
  assert.equal(handoffs,1);assert.ok(maximumRatio<1.5,`head changed at ${maximumRatio} units/s during the handoff`);assert.equal(motion.get().phase,'idle');
 }
});

test('a fixed settle timer cannot start lowering before the character is ready',()=>{
 let ready=false;const motion=createSeatMotion({isSettled:()=>ready});motion.start(start,[start]);for(let i=0;i<200;i++)motion.step(1/60);assert.equal(motion.get().phase,'settle');assert.ok(!motion.get().seatFeet);ready=true;motion.step(1/60);assert.equal(motion.get().phase,'lower');assert.equal(motion.get().seatFeet.length,2);
});

test('bench approach turns before walking and ramps speed at the end of each leg',()=>{
 const motion=createSeatMotion(),dt=1/60;
 let pose=motion.start({...start,x:start.x+.95,heading:start.heading-Math.PI/2},[start]);
 const phases={approach:[],back:[],exit:[]};
 let stood=false;
 for(let i=0;i<600;i++){
  const next=motion.step(dt);
  const pace=Math.hypot(next.x-pose.x,next.z-pose.z)/dt;
  if(pace>1e-5&&phases[pose.phase]){
   const desired=pose.phase==='approach'?-Math.PI/2:COAST_SEAT.heading;
   assert.ok(Math.cos(next.heading-desired)>.55,'a moving character still faces away from the route');
   phases[pose.phase].push(pace);
  }
  pose=next;
  if(pose.seated&&!stood){motion.stand();stood=true;}
  if(stood&&pose.phase==='idle')break;
 }
 assert.equal(pose.phase,'idle');
 assert.ok(Math.abs(pose.x-COAST_SEAT.approachX)<1e-6);
 for(const [phase,speeds] of Object.entries(phases)){
  assert.ok(speeds.length>20,phase);
  assert.ok(speeds[0]<.12,phase+' started at full speed');
  assert.ok(Math.max(...speeds)>1,phase+' never reached its walking pace');
  assert.ok(speeds.at(-2)<.42,phase+' stopped abruptly');
 }
});

test('seated lap fabric stays above both knees and cloth morph restores its bind pose',()=>{
 const model=createCompanion({groundHeight:()=>.34}),motion=createSeatMotion({reducedMotion:true});const seated=motion.start(start,[start]);apply(model,seated,0);
 const apron=model.group.getObjectByName('whale-maid-apron'),knees=[];model.group.traverse(o=>{if(o.name==='companion-calf')knees.push(o)});
 for(const knee of knees){const p=new THREE.Vector3().setFromMatrixPosition(knee.matrixWorld),ray=new THREE.Raycaster(p,new THREE.Vector3(0,1,0),0,1);const hit=ray.intersectObject(apron)[0];assert.ok(hit&&hit.distance>.06,'lap fabric should cover the knee with skin clearance');}
 const skirt=model.group.getObjectByName('companion-skirt');assert.equal(skirt.morphTargetInfluences[0],1);model.resetMotion();apply(model,{...start,seatBlend:0},0);assert.equal(skirt.morphTargetInfluences[0],0);
 for(const x of [-.3,0,.3])assert.deepEqual(seatedGarmentPoint(x,1.5,.2),{x,y:1.5,z:.2});
});
test('greeting turns the upper body without rotating planted feet around the root',()=>{
 const model=createCompanion({groundHeight:()=>.34});const pose={x:0,z:0,heading:0,speed:0};apply(model,pose,0);const before=ankles(model).map(b=>new THREE.Vector3().setFromMatrixPosition(b.matrixWorld));model.pet(Math.PI);
 for(let i=1;i<90;i++){apply(model,pose,i/60);ankles(model).forEach((b,j)=>assert.ok(new THREE.Vector3().setFromMatrixPosition(b.matrixWorld).distanceTo(before[j])<.0001));}
 assert.equal(model.group.getObjectByName('companion-greeting-turn').rotation.y,0);
});
test('reduced motion reaches seated and standing endpoints without automatic travel',()=>{
 const m=createSeatMotion({reducedMotion:true});assert.equal(m.start(start,[start]).seated,true);const pose=m.stand();assert.equal(pose.phase,'idle');assert.equal(pose.seatBlend,0);assert.equal(pose.x,COAST_SEAT.approachX);
});
test('portrait collision finds a clear angle around a wall without changing an unobstructed eye',()=>{
 const wall=new THREE.Mesh(new THREE.BoxGeometry(2,3,1),new THREE.MeshBasicMaterial());wall.position.set(0,1,3);wall.updateMatrixWorld(true);const collision=createCameraCollision([wall]),target=new THREE.Vector3(0,1,0),eye=new THREE.Vector3(0,1,6);collision.adjust(target,eye,true);assert.ok(Math.abs(eye.x)>1);const ray=new THREE.Raycaster(target,eye.clone().sub(target).normalize(),.08,eye.distanceTo(target));assert.equal(ray.intersectObject(wall).length,0);
 const clear=new THREE.Vector3(6,1,0);collision.adjust(target,clear,true);assert.deepEqual(clear.toArray(),[6,1,0]);wall.geometry.dispose();wall.material.dispose();
});

test('an interior target cannot place a portrait camera beyond a front-face-only room wall',()=>{
 const room=new THREE.Mesh(new THREE.BoxGeometry(4,4,4),new THREE.MeshBasicMaterial());room.position.y=1;room.updateMatrixWorld(true);const target=new THREE.Vector3(0,1,0),eye=new THREE.Vector3(0,1,6);createCameraCollision([room]).adjust(target,eye,true);assert.ok(eye.z<2&&eye.z>0);room.geometry.dispose();room.material.dispose();
});
