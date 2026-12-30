import test from 'node:test';
import assert from 'node:assert/strict';
import {createFootsteps} from '../dist/companion-footsteps.js';
import {createCompanion} from '../dist/companion-model.js';
import {createVehicle,stepVehicle} from '../dist/vehicle.mjs';
import * as THREE from '../dist/vendor/three.module.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

const angle=value=>Math.atan2(Math.sin(value),Math.cos(value));

test('slow turns accumulate below a single-frame threshold and settle across frame cadences and angle wraps',()=>{
 for(const hz of [30,60,144])for(const direction of [-1,1]){
  const planner=createFootsteps(),dt=1/hz;let state,previous,maxLag=0;
  const frames=Math.round(12*hz),initial=direction*(Math.PI-.03);
  for(let i=0;i<=frames+hz;i++){
   const heading=angle(initial+direction*.1*Math.min(i,frames)/hz);
   state=planner.step(dt,0,{x:0,z:0,heading,speed:0});
   state.feet.forEach((foot,j)=>{
    maxLag=Math.max(maxLag,Math.abs(angle(foot.yaw)));
    if(foot.planted&&previous?.[j].planted){
     assert.ok(Math.hypot(foot.worldX-previous[j].worldX,foot.worldZ-previous[j].worldZ)<1e-9,'supporting foot must not slide during the turn');
    }
   });
   previous=state.feet;
  }
  assert.ok(maxLag<.12,`${hz} Hz turn left a foot ${maxLag} radians behind the body`);
  assert.ok(state.feet.every(f=>f.planted&&Math.abs(angle(f.yaw))<.041),'both feet should finish facing the stopped body');
 }
});

test('small stationary heading noise does not repeatedly lift both feet',()=>{
 for(const hz of [30,60,144]){
  const planner=createFootsteps();planner.step(1/hz,0,{x:0,z:0,heading:0,speed:0});
  for(let i=1;i<=hz*3;i++){
   const state=planner.step(1/hz,0,{x:0,z:0,heading:.012*Math.sin(i/hz*8*Math.PI*2),speed:0});
   assert.ok(state.feet.every(f=>f.planted),'minor heading noise should stay inside the standing tolerance');
  }
 }
});

test('actual ankle bones follow slowly turning contacts on a slope without a support slide',t=>{
 const height=(x,z)=>.28+.12*x-.08*z,planner=createFootsteps({groundHeight:height}),model=createCompanion({groundHeight:height});
 t.after(()=>releaseSceneResources([model.group]));
 const ankles=[];model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
 let previous,maxLag=0,maxActualLag=0,maxSlide=0;
 for(let i=0;i<=540;i++){
  const heading=.1*Math.min(i,480)/60,pose={x:0,z:0,heading,speed:0},state=planner.step(1/60,0,pose);
  model.group.position.set(0,height(0,0)-.06,0);model.group.rotation.y=heading;
  model.update(1/60,0,i/60,false,pose);model.group.updateMatrixWorld(true);
  const actual=ankles.map(node=>new THREE.Vector3().setFromMatrixPosition(node.matrixWorld));
  state.feet.forEach((foot,j)=>{
   maxLag=Math.max(maxLag,Math.abs(angle(foot.yaw)));
   const forward=new THREE.Vector3().setFromMatrixColumn(ankles[j].matrixWorld,2);
   maxActualLag=Math.max(maxActualLag,Math.abs(angle(Math.atan2(forward.x,forward.z)-heading)));
   if(foot.planted){
    assert.ok(actual[j].distanceTo(new THREE.Vector3(foot.surface.x,foot.surface.y,foot.surface.z))<1e-5,'the real support ankle must reach its planned contact');
    if(previous?.feet[j].planted)maxSlide=Math.max(maxSlide,actual[j].distanceTo(previous.actual[j]));
   }
  });
  previous={feet:state.feet,actual};
 }
 assert.ok(maxLag<.12,`ankle orientation lagged ${maxLag} radians`);
 assert.ok(maxActualLag<.12,`rendered ankle orientation lagged ${maxActualLag} radians`);
 assert.ok(maxSlide<1e-5,`support ankle slid ${maxSlide}`);
});


test('left and right keyboard pivots tighten the step without sliding the support shoe',()=>{
 for(const hz of [30,60,144])for(const direction of [-1,1]){
  const car=createVehicle(),planner=createFootsteps(),dt=1/hz;
  let previous,firstLift,maxLag=0,finalPose;
  for(let frame=0;frame<=2.5*hz;frame++){
   const time=frame*dt,turning=time>=.35&&time<1.1;
   stepVehicle(car,{left:turning&&direction>0,right:turning&&direction<0},dt);
   finalPose=planner.step(dt,0,car);
   assert.ok(finalPose.feet.some(foot=>foot.planted));
   finalPose.feet.forEach((foot,index)=>{
    maxLag=Math.max(maxLag,Math.abs(angle(foot.yaw)));
    if(foot.planted&&previous?.[index].planted)assert.equal(Math.hypot(foot.worldX-previous[index].worldX,foot.worldZ-previous[index].worldZ),0);
    if(!foot.planted&&previous?.[index].planted&&firstLift===undefined)firstLift=index;
   });
   previous=finalPose.feet;
  }
  assert.equal(firstLift,direction>0?1:0);
  assert.ok(maxLag<.42,'Keyboard pivot lagged '+maxLag+' radians');
  assert.ok(!finalPose.adjusting&&finalPose.feet.every(foot=>foot.planted&&Math.abs(angle(foot.yaw))<=.04));
 }
});

test('a tiny input shifts the body without lifting either supporting shoe',()=>{
 for(const hz of [30,60,144]){
  const car=createVehicle(),planner=createFootsteps(),dt=1/hz;
  const lifted=new Set();
  let previous,travel=0,finalPose;
  for(let frame=0;frame<=hz*2;frame++){
   const time=frame*dt,x=car.x,z=car.z;
   stepVehicle(car,{forward:time>=.35&&time<.4},dt);
   const distance=Math.hypot(car.x-x,car.z-z);
   travel+=distance;
   finalPose=planner.step(dt,distance,car);
   finalPose.feet.forEach((foot,index)=>{
    if(!foot.planted&&previous?.[index].planted)lifted.add(index);
   });
   previous=finalPose.feet;
  }
  assert.ok(travel>0&&travel<.055);
  assert.equal(lifted.size,0);
  assert.ok(!finalPose.adjusting&&finalPose.feet.every(foot=>foot.planted));
 }
});
