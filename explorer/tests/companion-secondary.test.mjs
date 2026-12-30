import test from 'node:test';import assert from 'node:assert/strict';
import {createSecondaryMotion} from '../dist/companion-secondary.mjs';import {createCompanion} from '../dist/companion-model.js';import {releaseSceneResources} from '../dist/scene-resources.js';
import * as THREE from '../dist/vendor/three.module.js';
import {createVehicle,stepVehicle} from '../dist/vehicle.mjs';
function settle(system,hz,input,seconds=2){let value;for(let i=0;i<seconds*hz;i++)value=system.step(1/hz,input);return value;}
test('turn anticipation stays small and frame-rate independent, then settles without an oscillating body',()=>{
 const results=[];for(const hz of [30,60,144]){const system=createSecondaryMotion();system.step(0,{});const value=settle(system,hz,{speed:0,turnRate:1.8,phase:0,blend:0,seated:0});assert.ok(value.hairYaw<-.03&&value.hairYaw>-.047);assert.ok(value.headYaw>.07&&value.headYaw<.1);assert.ok(value.shoulderYaw>.02&&value.shoulderYaw<.04);results.push(value);const rest=settle(system,hz,{speed:0,turnRate:0,phase:0,blend:0,seated:0});assert.ok(Object.values(rest).every(n=>Math.abs(n)<1e-5));}for(const r of results)for(const k of Object.keys(r))assert.ok(Math.abs(r[k]-results[0][k])<1e-6);
});
test('acceleration and braking give opposite hair lag without moving a foot or exaggerating the torso',()=>{
 const system=createSecondaryMotion();system.step(1/60,{speed:0,phase:0});let start,stop;for(let i=0;i<15;i++)start=system.step(1/60,{speed:1.8,phase:0});assert.ok(start.hairPitch>0&&start.hairPitch<.031);settle(system,60,{speed:1.8,phase:0});for(let i=0;i<15;i++)stop=system.step(1/60,{speed:0,phase:0});assert.ok(stop.hairPitch<0&&stop.hairPitch>-.031);assert.ok(Math.abs(stop.shoulderPitch)<.007);
});
test('reduced motion and explicit resets remove all retained secondary displacement',()=>{const system=createSecondaryMotion();settle(system,60,{speed:0,turnRate:2,phase:1,blend:1});system.reset();assert.ok(Object.values(system.step(0,{speed:0,phase:0})).every(n=>n===0));settle(system,60,{speed:0,turnRate:2,phase:1,blend:1});assert.ok(Object.values(system.step(1/60,{speed:1,turnRate:2,phase:1,blend:1,reduced:true})).every(n=>n===0));});
test('seated posture fades the lag without continuing a turn sway',()=>{const system=createSecondaryMotion();settle(system,60,{speed:0,turnRate:2,phase:1,blend:1});const rest=settle(system,60,{speed:1,turnRate:2,phase:1,blend:1,seated:1});assert.ok(Object.values(rest).every(n=>Math.abs(n)<1e-5));});
test('actual hair follows turning while supporting ankle bones stay planted, and pause freezes the layer',t=>{
 const model=createCompanion();t.after(()=>releaseSceneResources([model.group]));const pose={x:0,z:0,heading:0,speed:0},ankles=[];model.group.traverse(o=>{if(o.name==='companion-ankle')ankles.push(o);});model.group.position.y=.22;
 let maximum=0,previous=null,supportChecks=0;
 for(let i=0;i<120;i++){const heading=i/60;model.group.rotation.y=heading;model.update(1/60,0,i/60,false,{...pose,heading});model.group.updateMatrixWorld(true);const contacts=model.group.userData.footContacts,actual=ankles.map(b=>new THREE.Vector3().setFromMatrixPosition(b.matrixWorld));maximum=Math.max(maximum,Math.abs(model.group.getObjectByName('companion-hair-1').rotation.y));if(previous)contacts.forEach((f,j)=>{if(f.planted&&previous.contacts[j].planted){assert.ok(actual[j].distanceTo(previous.actual[j])<1e-5);supportChecks++;}});previous={contacts,actual};}
 assert.ok(maximum>.01&&maximum<.047);assert.ok(supportChecks>30);model.update(1/60,0,3,true,pose);const held=model.group.getObjectByName('companion-hair-1').rotation.y;model.update(1/60,0,4,true,pose);assert.equal(model.group.getObjectByName('companion-hair-1').rotation.y,held);
});

test('the torso leans with lateral acceleration while the tail follows the turn more slowly',()=>{
 for(const hz of [30,60,144]){
  for(const turnRate of [-2.1,2.1]){
   const system=createSecondaryMotion();
   const pivot=settle(system,hz,{turnRate});
   assert.equal(pivot.shoulderRoll,0);
   assert.ok(pivot.tailYaw*turnRate<-.3);
   system.reset();
   const bend=settle(system,hz,{turnRate,speed:1.8},.5);
   assert.ok(bend.shoulderRoll*turnRate<-.10);
   assert.ok(Math.abs(bend.shoulderRoll)<=.055&&Math.abs(bend.tailYaw)<.18);
   const braking=settle(system,hz,{turnRate:0,speed:0},.3);
   assert.ok(braking.tailPitch<-.01,'tail should have some follow-through under braking');
   assert.ok(Math.abs(braking.tailYaw)>.025,'tail should still be catching up after the turn');
   assert.ok(Math.abs(braking.shoulderRoll)<Math.abs(bend.shoulderRoll)*.12);
   const cooled=settle(system,hz,{turnRate:0,speed:0});
   assert.ok(Object.values(cooled).every(value=>Math.abs(value)<1e-5));
   const reverse=settle(system,hz,{turnRate,speed:-1.2});
   assert.ok(reverse.shoulderRoll*turnRate>.05);
  }
 }
});

test('the rendered curve moves the torso and tail while the support ankle stays anchored',t=>{
 let reduced=false;
 const model=createCompanion({getReducedMotion:()=>reduced});
 t.after(()=>releaseSceneResources([model.group]));
 const torso=model.group.getObjectByName('companion-upper-body');
 const tail=model.group.getObjectByName('companion-whale-tail');
 const ankles=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
 const car=createVehicle(),dt=1/60;
 let previous,maxLean=0,tailLag=0,supportChecks=0;
 for(let frame=0;frame<104;frame++){
  const {x,z}=car;
  stepVehicle(car,{forward:true,left:frame>=45},dt);
  model.group.position.set(car.x,.22,car.z);
  model.group.rotation.y=car.heading;
  model.update(dt,Math.hypot(car.x-x,car.z-z),frame*dt,false,car);
  model.group.updateMatrixWorld(true);
  maxLean=Math.max(maxLean,-torso.rotation.z);
  tailLag=Math.max(tailLag,-tail.rotation.y);
  const contacts=model.group.userData.footContacts;
  const points=ankles.map(node=>node.getWorldPosition(new THREE.Vector3()));
  contacts.forEach((contact,i)=>{
   if(contact.planted&&previous?.contacts[i].planted){
    assert.ok(points[i].distanceTo(previous.points[i])<1e-5,'support ankle moved during a walking turn');
    supportChecks++;
   }
  });
  previous={contacts,points};
 }
 assert.ok(maxLean>.04&&maxLean<=.055);
 assert.ok(tailLag>.12&&tailLag<.24);
 assert.ok(supportChecks>75);
 const held=[torso.rotation.z,tail.rotation.y];
 model.update(dt,0,2,true,car);
 assert.deepEqual([torso.rotation.z,tail.rotation.y],held);
 reduced=true;
 model.update(dt,0,2,true,car);
 assert.deepEqual([torso.rotation.z,tail.rotation.y],[0,0]);
});

test('walking and pivots carry the chest toward each supporting foot and settle with the feet planted',t=>{
 for(const hz of [30,60,144])for(const direction of [-1,0,1]){
  const model=createCompanion(),car=createVehicle(),dt=1/hz;
  t.after(()=>releaseSceneResources([model.group]));
  const torso=model.group.getObjectByName('companion-upper-body');
  const head=model.group.getObjectByName('companion-head');
  const ankles=[];
  model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
  let previous,peak=0,matches=0,airborne=0,settlingLean=0;
  const shiftedSides=new Set();

  for(let frame=0;frame<=4*hz;frame++){
   const time=frame*dt,{x,z}=car;
   const moving=time>=.35&&time<1.8;
   stepVehicle(car,{forward:moving&&direction===0,left:moving&&direction>0,right:moving&&direction<0},dt);
   const distance=Math.hypot(car.x-x,car.z-z);
   model.group.position.set(car.x,.22,car.z);
   model.group.rotation.y=car.heading;
   model.update(dt,distance,time,false,car);
   model.group.updateMatrixWorld(true);
   const feet=model.group.userData.footContacts;
   const points=ankles.map(ankle=>ankle.getWorldPosition(new THREE.Vector3()));
   const lean=torso.rotation.z,headRoll=lean+head.rotation.z;
   peak=Math.max(peak,Math.abs(lean));
   if(feet[0].planted!==feet[1].planted){
    const index=feet[0].planted?0:1;
    const support=feet[index];
    if(feet[1-index].lift>.02){
     const lateral=Math.cos(car.heading)*(support.x-car.x)-Math.sin(car.heading)*(support.z-car.z);
     airborne++;
     if(lateral*lean<0)matches++;
    }
    if(!moving&&time>1.8)settlingLean=Math.max(settlingLean,Math.abs(lean));
   }
   if(Math.abs(lean)>.014)shiftedSides.add(Math.sign(lean));
   if(previous){
    assert.ok(Math.abs(headRoll-previous.headRoll)/dt<.4,'head roll should remain steadier than the chest');
    feet.forEach((foot,index)=>{
     if(foot.planted&&previous.feet[index].planted)assert.ok(points[index].distanceTo(previous.points[index])<1e-5);
    });
   }
   previous={feet,points,headRoll};
  }

  assert.ok(peak>.025&&peak<=.055);
  assert.equal(shiftedSides.size,2);
  assert.ok(airborne>15&&matches/airborne>.70);
  assert.ok(settlingLean>.004);
  assert.ok(model.isSettled());
  assert.ok(Math.abs(torso.rotation.z)<1e-6);
 }
});
