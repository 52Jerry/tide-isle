import test from'node:test';import assert from'node:assert/strict';import{createCompanion}from'../dist/companion-model.js';import{createVehicle,stepVehicle}from'../dist/vehicle.mjs';import{releaseSceneResources}from'../dist/scene-resources.js';
test('rendered elbows return continuously to their relaxed rest pose at 30, 60 and 120 Hz',t=>{
 for(const hz of[30,60,120]){const model=createCompanion(),car=createVehicle(),elbows=[];t.after(()=>releaseSceneResources([model.group]));model.group.traverse(o=>{if(o.name==='companion-hand-shapes')elbows.push(o.parent.parent);});const rest=elbows.map(b=>b.rotation.x);assert.ok(rest.every(angle=>angle>-.9&&angle<-.4));assert.notEqual(rest[0],rest[1]);let previous=null,peak=0,moving=false,stopped=false;
  for(let i=0;i<hz*5;i++){const dt=1/hz,old={x:car.x,z:car.z};stepVehicle(car,{forward:i<hz*1.4},dt,[]);model.update(dt,Math.hypot(car.x-old.x,car.z-old.z),i*dt,false,car);const angles=elbows.map(b=>b.rotation.x);if(previous)peak=Math.max(peak,...angles.map((v,j)=>Math.abs(v-previous[j])/dt));if(model.group.userData.motion==='walk')moving=true;if(i>hz*2.5&&model.group.userData.motion==='idle')stopped=true;previous=angles;}
  assert.ok(moving&&stopped);assert.ok(peak<6,`${hz}Hz elbow rate ${peak}rad/s`);assert.ok(elbows.every((b,i)=>Math.abs(b.rotation.x-rest[i])<1e-6));assert.ok(model.isSettled());
 }
});
test('pausing preserves an in-progress start and a rapid stop/restart remains continuous',t=>{
 const model=createCompanion(),car=createVehicle(),elbows=[];t.after(()=>releaseSceneResources([model.group]));model.group.traverse(o=>{if(o.name==='companion-hand-shapes')elbows.push(o.parent.parent);});let previous=null,peak=0;
 for(let i=0;i<240;i++){const dt=1/60,old={x:car.x,z:car.z};stepVehicle(car,{forward:i<35||i>42&&i<88},dt,[]);model.update(dt,Math.hypot(car.x-old.x,car.z-old.z),i*dt,false,car);const angles=elbows.map(b=>b.rotation.x);if(previous)peak=Math.max(peak,...angles.map((v,j)=>Math.abs(v-previous[j])/dt));if(i===20){for(let j=0;j<30;j++)model.update(dt,0,i*dt,true,car);assert.deepEqual(elbows.map(b=>b.rotation.x),angles);}previous=angles;}
 assert.ok(peak<6,`Restart elbow rate ${peak}rad/s`);assert.ok(model.isSettled());
});

test('a return during a stride uses relaxed arms and planted feet on the first frame',t=>{
 for(const hz of [30,60,120]){
  const model=createCompanion(),car=createVehicle(),origin={...car},dt=1/hz;
  t.after(()=>releaseSceneResources([model.group]));
  const arms=[-1,1].map(side=>model.group.getObjectByName('companion-arm-'+side));
  const angles=()=>arms.map(arm=>[arm.rotation.x,arm.rotation.z]);
  const update=(delta,distance,time)=>{
   model.group.position.set(car.x,.22,car.z);
   model.group.rotation.y=car.heading;
   model.update(delta,distance,time,false,car);
  };
  update(0,0,0);
  const rest=angles();
  for(let frame=1;frame<=Math.round(hz*1.75);frame++){
   const {x,z}=car;
   stepVehicle(car,{forward:true},dt);
   update(dt,Math.hypot(car.x-x,car.z-z),frame*dt);
  }
  assert.equal(model.group.userData.motion,'walk');
  assert.notDeepEqual(angles(),rest);
  const time=1.75;
  model.resetMotion();
  Object.assign(car,origin,{x:origin.x+1});
  update(0,0,time);
  assert.equal(model.group.userData.motion,'idle');
  assert.deepEqual(angles(),rest);
  const feet=model.group.userData.footContacts;
  assert.ok(feet.every(foot=>foot.planted&&foot.lift===0&&Math.hypot(foot.x-car.x,foot.z-car.z)<.25));
  model.update(dt,0,time,true,car);
  assert.deepEqual(angles(),rest);
  assert.equal(model.group.userData.footContacts,feet);
 }
});
