import test from 'node:test';
import assert from 'node:assert/strict';
import {createFootsteps} from '../dist/companion-footsteps.js';
import {stepVehicle} from '../dist/vehicle.mjs';
import {createCompanion} from '../dist/companion-model.js';
import * as THREE from '../dist/vendor/three.module.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

function* sequence(hz,walk,braking,reverse){
 const dt=1/hz,car={x:0,z:0,heading:0,speed:0};
 for(let i=0;i<=Math.ceil((walk+braking+.8)*hz);i++){
  const time=i/hz,input=time<walk?{forward:true}:time<walk+braking?{brake:true}:reverse?{back:true}:{forward:true},before={...car};
  stepVehicle(car,input,dt);yield {dt,time,car:{...car},distance:Math.hypot(car.x-before.x,car.z-before.z)};
 }
}

test('a swing lands at the same world contact across steady and uneven frame rates',()=>{
 const cycle=1.05,reach=cycle*.58/2;
 for(const cadence of [[30],[60],[144],[30,144,60,30,60]])for(const direction of [1,-1]){
  const planner=createFootsteps();let z=0,elapsed=0,previous=null,landings=0;
  for(let i=0;elapsed<4;i++){
   const dt=1/cadence[i%cadence.length],distance=1.8*dt;
   elapsed+=dt;z+=distance*direction;
   const state=planner.step(dt,distance,{x:0,z,heading:0,speed:1.8*direction});
   if(previous&&elapsed>.5)state.feet.forEach((foot,j)=>{
    if(!foot.planted||previous[j].planted)return;
    const stancePhase=(state.phase/(Math.PI*2)+j*.5)%1;
    const expected=z+(reach-stancePhase*cycle)*direction;
    assert.ok(Math.abs(foot.worldZ-expected)<.001,`${cadence} Hz landing fell short at ${z}`);
    landings++;
   });
   previous=state.feet;
  }
  assert.ok(landings>=10);
 }
});

test('braking and restarting in either direction never drops an airborne foot into stance in one frame',()=>{
 let checked=0;
 for(const hz of [30,60,144])for(const walk of [.35,.6,.9,1.2,1.5,1.8])for(const braking of [.05,.1,.2,.3,.4,.5,.6])for(const reverse of [false,true]){
  const planner=createFootsteps();let previous=null,maxDrop=0;
  for(const {dt,car,distance}of sequence(hz,walk,braking,reverse)){
   const state=planner.step(dt,distance,car);
   assert.ok(state.feet.some(f=>f.planted),'there must be a supporting foot during the transition');
   if(previous)state.feet.forEach((f,j)=>{
    maxDrop=Math.max(maxDrop,(previous.feet[j].y-f.y)/dt);
    if(f.planted&&previous.feet[j].planted)assert.ok(Math.hypot(f.worldX-previous.feet[j].worldX,f.worldZ-previous.feet[j].worldZ)<1e-8,'the planted foot may not move when another step restarts');
   });
   previous=state;
  }
  assert.ok(maxDrop<2,`${hz} Hz / walk ${walk} / brake ${braking} / reverse ${reverse}: foot fell at ${maxDrop} units/s`);checked++;
 }
 assert.equal(checked,252);
});

test('short movement and ordinary steps settle promptly after travel stops',()=>{
 for(const hz of [30,60,144])for(const duration of [.12,.25,.55,1.5])for(const direction of [1,-1]){
  const planner=createFootsteps(),car={x:0,z:0,heading:0,speed:0},dt=1/hz;
  let lastMovement=0,lastSwing=0,previous=null,peakLift=0;
  for(let frame=0;frame<3*hz;frame++){
   const before=car.z,held=frame>0&&frame<=Math.round(duration*hz);
   stepVehicle(car,{forward:held&&direction===1,back:held&&direction===-1},dt);
   const moved=Math.abs(car.z-before),{feet}=planner.step(dt,moved,car);
   if(moved>0)lastMovement=frame;
   if(feet.some(f=>!f.planted))lastSwing=frame;
   assert.ok(feet.some(f=>f.planted));
   feet.forEach((foot,index)=>{
    peakLift=Math.max(peakLift,foot.lift);
    if(foot.planted&&previous?.[index].planted)assert.equal(foot.worldZ,previous[index].worldZ);
   });
   previous=feet;
  }
  assert.ok(car.z*direction>0);
  assert.ok((lastSwing+1-lastMovement)*dt<=.15,`foot recovery at ${hz} Hz after ${duration}s`);
  if(duration===.12)assert.ok(peakLift<.035,'a short adjustment used an exaggerated lift');
 }
});

test('rendered ankles retain support and continuous height when actual controls reverse direction',t=>{
 for(const hz of [60,144]){
  const model=createCompanion({groundHeight:()=>.28}),planner=createFootsteps();t.after(()=>releaseSceneResources([model.group]));
  const ankles=[];model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
  let previous=null,maxDrop=0,maxSupportSlide=0,maxHipVelocity=0;
  for(const {dt,time,car,distance}of sequence(hz,1.8,.05,true)){
   const state=planner.step(dt,distance,car);model.group.position.set(car.x,.22,car.z);model.group.rotation.y=car.heading;
   model.update(dt,distance,time,false,car);model.group.updateMatrixWorld(true);
   const actual=ankles.map(node=>new THREE.Vector3().setFromMatrixPosition(node.matrixWorld));
   const hip=model.group.getObjectByName('companion-pelvis').position.y;
   actual.forEach((point,j)=>{
    const foot=state.feet[j];if(previous)maxDrop=Math.max(maxDrop,(previous.actual[j].y-point.y)/dt);
    if(foot.planted){
     assert.ok(point.distanceTo(new THREE.Vector3(foot.surface.x,foot.surface.y,foot.surface.z))<1e-5);
     if(previous?.feet[j].planted)maxSupportSlide=Math.max(maxSupportSlide,point.distanceTo(previous.actual[j]));
    }
   });
   if(previous)maxHipVelocity=Math.max(maxHipVelocity,Math.abs(hip-previous.hip)/dt);
   previous={actual,feet:state.feet,hip};
  }
  assert.ok(maxDrop<2,`rendered ankle fell at ${maxDrop} units/s`);
  assert.ok(maxSupportSlide<1e-5,`support ankle slid ${maxSupportSlide}`);
  assert.ok(maxHipVelocity<2,`body height jumped at ${maxHipVelocity} units/s`);
 }
});
