import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {sampleFooting} from '../dist/companion-footing.mjs';
import {createFootsteps} from '../dist/companion-footsteps.js';
import {createCompanion} from '../dist/companion-model.js';
import {shoeSoleGeometry} from '../dist/companion-tailoring.js';
import {walkSurfaceHeight as height} from '../dist/island-circulation.js';
import {WORLD_BOUNDS} from '../dist/island-data.mjs';
import {groundHeight} from '../dist/natural-world.js';
import {stepPointWalk,stepVehicle} from '../dist/vehicle.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';

test('the raised shoe descends continuously as the garden guide reaches its final footprint',t=>{
 const start={x:6.8,z:9},target={x:5.7,z:7.4};
 let reducedMotion=false;
 const model=createCompanion({groundHeight:height,getReducedMotion:()=>reducedMotion});
 t.after(()=>releaseSceneResources([model.group]));
 for(const hz of [30,60,120])for(const reduced of [false,true]){
  reducedMotion=reduced;
  model.resetMotion();
  const car={...start,heading:Math.atan2(target.x-start.x,target.z-start.z),speed:0,turnRate:0};
  const dt=1/hz;
  model.update(0,0,0,false,car);
  let arrivingFoot=-1,previousLift=0,landed=false,settled=false;
  for(let frame=1;frame<3*hz;frame++){
   const {x,z}=car;
   const reached=arrivingFoot<0&&stepPointWalk(car,target,dt,[])==='arrived';
   const distance=Math.hypot(car.x-x,car.z-z);
   model.update(dt,distance,frame*dt,false,{...car,speed:Math.sign(car.speed)*distance/dt});
   const feet=model.group.userData.footContacts;
   if(reached){
    arrivingFoot=feet.findIndex(foot=>!foot.planted&&foot.lift>.018);
    assert.ok(arrivingFoot>=0,`expected a pending contact on arrival at ${hz} Hz`);
    assert.equal(model.isSettled(),false);
    previousLift=feet[arrivingFoot].lift;
   }else if(arrivingFoot>=0&&!landed){
    const foot=feet[arrivingFoot];
    assert.ok(foot.lift<=previousLift+1e-9,`raised shoe lifted again at ${hz} Hz`);
    previousLift=foot.lift;
    landed=foot.planted;
   }
   if(arrivingFoot>=0&&model.isSettled()){
    assert.deepEqual({x:car.x,z:car.z},target);
    assert.ok(landed&&feet.every(foot=>foot.planted&&foot.lift===0));
    settled=true;
    break;
   }
  }
  assert.ok(settled,`arrival never settled at ${hz} Hz (reduced motion: ${reduced})`);
 }
});

test('the real sole rests on an analytic slope in every heading with an orthonormal basis',()=>{
 const geometry=shoeSoleGeometry(),positions=geometry.attributes.position,terrain=(x,z)=>.34+.12*x-.18*z,matrix=new T.Matrix4(),v=new T.Vector3();
 for(const yaw of [0,.6,1.5,3.1,-2.2]){const s=sampleFooting(2,3,yaw,terrain),right=new T.Vector3(s.right.x,s.right.y,s.right.z),up=new T.Vector3(s.normal.x,s.normal.y,s.normal.z),forward=new T.Vector3(s.forward.x,s.forward.y,s.forward.z);assert.ok(Math.abs(right.length()-1)<1e-12);assert.ok(Math.abs(up.dot(right))+Math.abs(up.dot(forward))+Math.abs(right.dot(forward))<1e-12);matrix.makeBasis(right,up,forward).setPosition(s.x,s.y,s.z);let minimum=Infinity;for(let i=0;i<positions.count;i++){v.fromBufferAttribute(positions,i);v.y-=.16;v.applyMatrix4(matrix);minimum=Math.min(minimum,v.y-terrain(v.x,v.z));}assert.ok(minimum>.002&&minimum<.004,`sole clearance ${minimum}`);}geometry.dispose();
});

test('steep edges keep a finite foot orientation within thirty degrees',()=>{
 const s=sampleFooting(0,0,.4,(x,z)=>x>0?.8:.28);assert.ok(s.normal.y>=Math.cos(Math.PI/6)-1e-12);assert.ok([s.x,s.y,s.z,...Object.values(s.normal)].every(Number.isFinite));
 const flat=sampleFooting(1,2,-.8,()=>.34);assert.equal(flat.x,1);assert.equal(flat.z,2);assert.ok(Math.abs(flat.y-.52)<1e-12);
});

test('the asymmetric outsole clears the curved inner-road edge at a turning contact',()=>{
 const surface=sampleFooting(11.098491409425456,3.584410233168786,-10.70890371101826,height),geometry=shoeSoleGeometry(),matrix=new T.Matrix4();
 const vector=o=>new T.Vector3(o.x,o.y,o.z);
 matrix.makeBasis(vector(surface.right),vector(surface.normal),vector(surface.forward)).setPosition(surface.x,surface.y,surface.z);
 let minimum=Infinity;const point=new T.Vector3(),positions=geometry.attributes.position;
 for(let i=0;i<positions.count;i++){point.fromBufferAttribute(positions,i);point.y-=.16;point.applyMatrix4(matrix);minimum=Math.min(minimum,point.y-height(point.x,point.z));}
 geometry.dispose();assert.ok(minimum>-.005,`the rendered outsole penetrated the road edge ${minimum}`);
});

test('actual ankle bones and sole vertices stay grounded through slopes,turns,reversals and pavement edges',()=>{
 const paths=[
  t=>({x:0,z:-2+t*.8,heading:0,speed:.8}),t=>({x:0,z:2-t*.8,heading:0,speed:-.8}),
  t=>({x:13+2*Math.cos(t*.8),z:7+2*Math.sin(t*.8),heading:Math.atan2(-Math.sin(t*.8),Math.cos(t*.8)),speed:1.6}),
  t=>({x:15,z:5,heading:t*2.1,speed:0}),t=>({x:-17+t*1.5,z:7,heading:Math.PI/2,speed:1.5})
 ].map(fn=>Array.from({length:601},(_,i)=>fn(i/60)));
 const car={x:13,z:5,heading:0,speed:0},vehicle=[{...car}];for(let i=1;i<=1800;i++){const t=i/60%10;stepVehicle(car,t<2?{forward:true}:t<3?{brake:true}:t<5?{back:true}:t<6?{left:true}:{forward:true,right:t<8},1/60);vehicle.push({...car})}paths.push(vehicle);
 const model=createCompanion({groundHeight:height,reducedMotion:true}),planner=createFootsteps({groundHeight:height}),ankles=[],soles=[];model.group.traverse(o=>{if(o.name==='companion-ankle')ankles.push(o)});
 for(const bone of ankles){const mesh=bone.getObjectByName('shoe-outsole');mesh.geometry.computeBoundingBox();const pos=mesh.geometry.attributes.position,min=mesh.geometry.boundingBox.min.y,points=[];for(let i=0;i<pos.count;i+=3)if(pos.getY(i)<min+.00001)points.push(new T.Vector3().fromBufferAttribute(pos,i));soles.push({mesh,points})}
 let checks=0,maximumSlide=0,minimumClearance=Infinity,maximumHipStep=0;const v=new T.Vector3();
 for(const frames of paths){model.resetMotion();planner.reset();let last=frames[0],before=null;
  for(let i=0;i<frames.length;i++){const c=frames[i],distance=Math.hypot(c.x-last.x,c.z-last.z),plan=planner.step(1/60,distance,c);model.group.position.set(c.x,height(c.x,c.z)-.06,c.z);model.group.rotation.y=c.heading;model.update(1/60,distance,i/60,false,c);model.group.updateMatrixWorld(true);const actual=[];
   ankles.forEach((bone,j)=>{const p=new T.Vector3().setFromMatrixPosition(bone.matrixWorld),f=plan.feet[j];actual.push(p);if(f.planted){const target=new T.Vector3(f.surface.x,f.surface.y,f.surface.z);assert.ok(p.distanceTo(target)<1e-5,`unreachable ankle at ${i}: ${p.distanceTo(target)}`);checks++;if(before?.feet[j].planted&&Math.hypot(f.worldX-before.feet[j].worldX,f.worldZ-before.feet[j].worldZ)<1e-8)maximumSlide=Math.max(maximumSlide,p.distanceTo(before.actual[j]));}if(i%30===0)for(const point of soles[j].points){v.copy(point).applyMatrix4(soles[j].mesh.matrixWorld);minimumClearance=Math.min(minimumClearance,v.y-height(v.x,v.z));}});
   const lower=model.group.getObjectByName('companion-lower-body'),upper=model.group.getObjectByName('companion-upper-body'),worldHip=model.group.position.y+model.group.getObjectByName('companion-pelvis').position.y;assert.ok(Math.abs(upper.position.y-lower.position.y-.46)<.025,'waist separates when pelvis follows a slope');if(before)maximumHipStep=Math.max(maximumHipStep,Math.abs(worldHip-before.worldHip));before={feet:plan.feet,actual,worldHip};last=c;
  }
 }
 assert.ok(checks>5000);assert.ok(maximumSlide<1e-5,`planted ankle slid ${maximumSlide}`);assert.ok(minimumClearance>-.005,`sole penetrated ${minimumClearance}`);assert.ok(maximumHipStep<.03,`torso height snapped ${maximumHipStep}`);releaseSceneResources([model.group]);
});

test('turning a stationary character transfers foot yaw during the lift instead of snapping at landing',()=>{
 const planner=createFootsteps();let previous=null,maximum=0;for(let i=0;i<600;i++){const heading=i/60*2.1,s=planner.step(1/60,0,{x:0,z:0,heading,speed:0}),yaws=s.feet.map(f=>f.yaw+heading);if(previous)yaws.forEach((yaw,j)=>maximum=Math.max(maximum,Math.abs(Math.atan2(Math.sin(yaw-previous[j]),Math.cos(yaw-previous[j])))));previous=yaws;}assert.ok(maximum<.15,`foot yaw jumped ${maximum}`);
});

test('crossing the east path does not tip an airborne shoe to match the road underneath',t=>{
 const model=createCompanion({groundHeight:height,reducedMotion:true,detail:'lite'});
 t.after(()=>releaseSceneResources([model.group]));
 const ankles=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
 assert.equal(ankles.length,2);
 for(const [hz,x,z,heading] of [[30,17,-2,0],[60,16,-3,.3],[120,17,-1.8,0]]){
  model.resetMotion();
  const car={x,z,heading,speed:0},dt=1/hz;
  let previous=[],swingPairs=0;
  for(let frame=0;frame<hz*3.5;frame++){
   const time=frame*dt,oldX=car.x,oldZ=car.z;
   if(frame>0)stepVehicle(car,{forward:time<2.6},dt);
   model.group.position.set(car.x,height(car.x,car.z)-.06,car.z);
   model.group.rotation.y=car.heading;
   model.update(dt,Math.hypot(car.x-oldX,car.z-oldZ),time,false,car);
   model.group.updateMatrixWorld(true);
   previous=ankles.map((ankle,i)=>{
    const {lift,planted}=model.group.userData.footContacts[i];
    const normal=new T.Vector3(0,1,0).transformDirection(ankle.matrixWorld);
    if(lift>.05&&previous[i]?.lift>.05){
     swingPairs++;
     assert.ok(normal.angleTo(previous[i].normal)<.08,`shoe tilt jumped at ${hz} Hz, ${time.toFixed(3)} s`);
    }
    return {lift,planted,normal};
   });
  }
  assert.ok(swingPairs>0,'the route should cross the road with a raised foot');
  assert.ok(previous.every(foot=>foot.planted),'both shoes should settle after stopping');
 }
});

test('a short recovery step rolls toward the landing plane before the shoe touches down',t=>{
 const model=createCompanion({groundHeight:height,detail:'lite',reducedMotion:true});
 t.after(()=>releaseSceneResources([model.group]));
 const ankles=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
 assert.equal(ankles.length,2);
 const car={x:16,z:-3,heading:.3,speed:0},dt=1/60;
 let previous=[],recoverySamples=0;
 for(let frame=0;frame<210;frame++){
  const time=frame*dt,oldX=car.x,oldZ=car.z;
  if(frame>0)stepVehicle(car,{forward:time<2.6},dt);
  model.group.position.set(car.x,height(car.x,car.z)-.06,car.z);
  model.group.rotation.y=car.heading;
  model.update(dt,Math.hypot(car.x-oldX,car.z-oldZ),time,false,car);
  model.group.updateMatrixWorld(true);
  previous=ankles.map((ankle,i)=>{
   const foot=model.group.userData.footContacts[i],before=previous[i];
   const normal=new T.Vector3(0,1,0).transformDirection(ankle.matrixWorld);
   if(time>=3 && before && (!foot.planted||!before.planted)){
    recoverySamples++;
    assert.ok(normal.angleTo(before.normal)<.09,`shoe tilt jumped during recovery at ${time.toFixed(3)} s`);
   }
   if(foot.planted){
    const {x,y,z}=foot.surface;
    assert.ok(ankle.getWorldPosition(new T.Vector3()).distanceTo(new T.Vector3(x,y,z))<1e-5);
   }
   return {planted:foot.planted,normal};
  });
 }
 assert.ok(recoverySamples>8,'the foot must take a short recovery step at the road edge');
 assert.ok(previous.every(foot=>foot.planted),'both shoes finish planted');
});

test('full steps leave the east path smoothly and prepare for a turning landing',t=>{
 const model=createCompanion({groundHeight:height,detail:'lite',reducedMotion:true});
 t.after(()=>releaseSceneResources([model.group]));
 const ankles=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
 assert.equal(ankles.length,2);
 const routes=[
  {hz:30,z:-2,foot:1,first:20,last:22,limit:.13,input:()=>({forward:true})},
  {hz:120,z:-1.8,foot:0,first:197,last:220,limit:.08,input:time=>{
   if(time<1.3)return {forward:true};
   if(time<1.64)return {forward:true,left:true};
   return {back:true};
  }}
 ];
 for(const {hz,z,foot,first,last,limit,input} of routes){
  model.resetMotion();
  const car={x:17,z,heading:0,speed:0},dt=1/hz;
  let previous,airborne=0;
  for(let frame=0;frame<=last;frame++){
   const x=car.x,z=car.z,time=frame*dt;
   if(frame>0)stepVehicle(car,input(time),dt);
   model.group.position.set(car.x,height(car.x,car.z)-.06,car.z);
   model.group.rotation.y=car.heading;
   model.update(dt,Math.hypot(car.x-x,car.z-z),time,false,car);
   model.group.updateMatrixWorld(true);
   const normal=new T.Vector3(0,1,0).transformDirection(ankles[foot].matrixWorld);
   const contact=model.group.userData.footContacts[foot];
   if(frame>=first){
    if(!contact.planted)airborne++;
    assert.ok(normal.angleTo(previous)<limit,`shoe pitched abruptly at ${hz} Hz, frame ${frame}`);
   }
   previous=normal;
  }
  assert.ok(airborne>0,'the examined frames must include the swing');
 }
});

test('after a quick reversal, the recovery step clears the raised path with the rendered outsole',t=>{
 const model=createCompanion({groundHeight:height,detail:'lite',reducedMotion:true});
 t.after(()=>releaseSceneResources([model.group]));
 const ankles=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
 assert.equal(ankles.length,2);
 const soles=ankles.map(ankle=>ankle.getObjectByName('shoe-outsole'));
 const car={x:17,z:-.60,heading:0,speed:0},dt=1/120,point=new T.Vector3();
 const releaseTime=1.16;
 const inputs=[
  [.64,{forward:true}],
  [.83,{forward:true,left:true}],
  [1.02,{back:true,right:true}],
  [releaseTime,{forward:true}]
 ];
 let previous=[],clearance=Infinity,maximumTilt=0,landings=0;
 for(let frame=0;frame<=270;frame++){
  const x=car.x,z=car.z,time=frame*dt;
  const input=inputs.find(([until])=>time<until)?.[1]??{};
  if(frame>0)stepVehicle(car,input,dt);
  model.group.position.set(car.x,height(car.x,car.z)-.06,car.z);
  model.group.rotation.y=car.heading;
  model.update(dt,Math.hypot(car.x-x,car.z-z),time,false,car);
  model.group.updateMatrixWorld(true);
  previous=ankles.map((ankle,i)=>{
   const {planted}=model.group.userData.footContacts[i];
   const normal=new T.Vector3(0,1,0).transformDirection(ankle.matrixWorld);
   if(time>=releaseTime&&(!planted||!previous[i].planted)){
    maximumTilt=Math.max(maximumTilt,normal.angleTo(previous[i].normal));
    if(planted)landings++;
    const {geometry,matrixWorld}=soles[i],positions=geometry.attributes.position;
    for(let j=0;j<positions.count;j++){
     point.fromBufferAttribute(positions,j).applyMatrix4(matrixWorld);
     clearance=Math.min(clearance,point.y-height(point.x,point.z));
    }
   }
   return {planted,normal};
  });
 }
 assert.ok(maximumTilt<.08,`recovery pitch changed by ${maximumTilt} radians`);
 assert.ok(clearance>-.002,`outsole clipped through the path by ${-clearance} m`);
 assert.ok(landings>0,'the recovery must land on the tested paths');
 assert.ok(model.isSettled(),'both feet must settle after releasing movement');
});

test('stationary and planted terrain contacts reuse their surface samples',()=>{
 let calls=0;const planner=createFootsteps({groundHeight:(x,z)=>{calls++;return .34+.04*x}});planner.step(1/60,0,{x:0,z:0,heading:0});calls=0;for(let i=0;i<300;i++)planner.step(1/60,0,{x:0,z:0,heading:0});assert.ok(calls<=600,`idle terrain queried ${calls} times`);
});

test('cross-island road shoulders meet flat paths continuously',()=>{
 for(const [x,z]of [[15,1.6],[15,-1.6],[1.6,10],[-1.6,10]]){const eastWest=Math.abs(x)>11,a=eastWest?groundHeight(x,z-.00001):groundHeight(x-.00001,z),b=eastWest?groundHeight(x,z+.00001):groundHeight(x+.00001,z);assert.ok(Math.abs(a-b)<.0001,`shoulder jumped ${Math.abs(a-b)}`);}
 for(const x of [-20,-15,15,20])assert.equal(groundHeight(x,0),.28);for(const z of [-15,-10,10,15])assert.equal(groundHeight(0,z),.28);
});

test('rendered arms counter the opposite leg through forward and backward strides',t=>{
 let reduced=false;
 const model=createCompanion({detail:'lite',getReducedMotion:()=>reduced});
 t.after(()=>releaseSceneResources([model.group]));
 const arms=[-1,1].map(side=>model.group.getObjectByName('companion-arm-'+side));
 const ankles=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')ankles.push(node);});
 const axis=new T.Vector3(),position=new T.Vector3();
 for(const hz of [30,60,120])for(const direction of [1,-1]){
  model.resetMotion();
  const dt=1/hz,speed=direction*1.2;
  let pronounced=0,sameSide=0;
  for(let frame=0;frame<=4*hz;frame++){
   const z=frame*dt*speed;
   model.group.position.z=z;
   model.update(dt,frame?dt*Math.abs(speed):0,frame*dt,false,{x:0,z,heading:0,speed});
   if(frame<hz)continue;
   model.group.updateMatrixWorld(true);
   const leg=ankles[0].getWorldPosition(position).z-ankles[1].getWorldPosition(position).z;
   const arm=axis.set(0,-1,0).applyQuaternion(arms[0].quaternion).z-axis.set(0,-1,0).applyQuaternion(arms[1].quaternion).z;
   if(Math.abs(leg)<.1||Math.abs(arm)<.05)continue;
   pronounced++;
   if(leg*arm>0)sameSide++;
  }
  assert.ok(pronounced>hz,'the test must observe a real stride');
  assert.ok(sameSide/pronounced<.08,`The same arm and leg swung together in ${sameSide}/${pronounced} poses at ${hz} Hz, direction ${direction}`);
 }
 const pitch=arms.map(arm=>arm.rotation.x);
 assert.ok(Math.abs(pitch[0]-pitch[1])>.05,'the last reverse step must have visible arm separation');
 reduced=true;
 model.update(1/120,0,4,true,{x:0,z:-4.8,heading:0,speed:-1.2});
 arms.forEach((arm,i)=>assert.ok(Math.abs(arm.rotation.x-pitch[i])<.001,'a reduced motion toggle must keep the paused reverse stride'));
});

test('the arms carry their pose across gait rephasing and resume a full walking swing',t=>{
 const model=createCompanion({detail:'lite'}),arms=[];
 model.group.traverse(node=>{if(node.name==='companion-hand-shapes')arms.push(node.parent.parent.parent);});
 t.after(()=>releaseSceneResources([model.group]));
 const dt=1/60;
 model.update(dt,0,0,false,{x:0,z:0,heading:0,speed:0});
 const rest=arms.map(arm=>arm.rotation.x);
 let reversalJump=0,steadySwing=0;
 for(const reverseAt of [1,1.39,1.65]){
  model.resetMotion();
  const car={x:0,z:0,heading:0,speed:0};
  for(let frame=0;frame<=300;frame++){
   const time=frame*dt,x=car.x,z=car.z,previous=arms.map(arm=>arm.rotation.x);
   stepVehicle(car,time<reverseAt?{forward:true}:time<reverseAt+1.15?{back:true}:{},dt);
   model.update(dt,Math.hypot(car.x-x,car.z-z),time,false,car);
   arms.forEach((arm,i)=>{
    if(time>.65&&time<reverseAt-.08)steadySwing=Math.max(steadySwing,Math.abs(arm.rotation.x-rest[i]));
    if(Math.abs(time-reverseAt-.4)<.13)reversalJump=Math.max(reversalJump,Math.abs(arm.rotation.x-previous[i]));
   });
  }
  arms.forEach((arm,i)=>assert.ok(Math.abs(arm.rotation.x-rest[i])<.001));
 }
 assert.ok(steadySwing>.12,'the ordinary arm swing was lost');
 assert.ok(reversalJump<.024,'the shoulder pitch jumped by '+reversalJump+' radians');
});

test('creeping along the shore finishes short steps instead of suspending a foot for several seconds',()=>{
 for(const hz of [30,60,120]){
  for(const approach of [.06,.21,.29]){
   const dt=1/hz,planner=createFootsteps({groundHeight:height});
   const car={x:WORLD_BOUNDS.walkX-.17,z:0,heading:Math.PI/2-approach,speed:0};
   const airborne=[0,0];
   let plan,landings=0;
   for(let frame=0;frame<=9*hz;frame++){
    const oldX=car.x,oldZ=car.z;
    stepVehicle(car,frame<8*hz?{forward:true}:{brake:true},dt);
    plan=planner.step(dt,Math.hypot(car.x-oldX,car.z-oldZ),car);
    assert.ok(plan.feet.some(foot=>foot.planted),'the body lost both supporting feet');
    plan.feet.forEach((foot,i)=>{
     if(foot.planted){
      if(airborne[i]>0)landings++;
      airborne[i]=0;
     }else{
      airborne[i]+=dt;
      assert.ok(airborne[i]<.65,'foot hung in the air at '+hz+' Hz, approach '+approach);
     }
    });
   }
   assert.ok(car.z>.5&&landings>10,'the character must keep taking steps as it moves');
   assert.ok(!plan.adjusting&&!plan.moving&&plan.feet.every(foot=>foot.planted),'braking should finish on both feet');
  }
 }
});

test('settling the raised shoe during quick reversals preserves its landing and supporting foot',t=>{
 const model=createCompanion({groundHeight:()=>.34});
 t.after(()=>releaseSceneResources([model.group]));
 const ankles=[];
 model.group.traverse(part=>{if(part.name==='companion-ankle')ankles.push(part);});
 assert.equal(ankles.length,2);
 for(const hz of [30,60,120])for(const reverseStart of [1.20,1.24,1.29]){
  model.resetMotion();
  const car={x:-4.2,z:7.05,heading:Math.PI/2,speed:0};
  const dt=1/hz,airborneSince=[null,null];
  let previous,landings=0,walkedBack=false,walkedForwardAfter=false;
  for(let i=0;i<=hz*5.5;i++){
   const time=i*dt,{x,z}=car;
   const forward=time>.5&&time<reverseStart||time>1.91&&time<3.44;
   const back=time>=reverseStart&&time<=1.91||time>3.44&&time<4.4;
   stepVehicle(car,{forward,back},dt);
   const distance=Math.hypot(car.x-x,car.z-z);
   const speed=Math.sign(car.speed)*distance/dt;
   model.group.position.set(car.x,.34-.06,car.z);
   model.group.rotation.y=car.heading;
   model.update(dt,distance,time,false,{...car,speed});
   model.group.updateMatrixWorld(true);
   const feet=model.group.userData.footContacts;
   const actual=ankles.map(bone=>new T.Vector3().setFromMatrixPosition(bone.matrixWorld));
   assert.ok(feet.some(foot=>foot.planted),'at least one support shoe must stay down');
   if(speed<-.65)walkedBack=true;
   if(walkedBack&&speed>.65)walkedForwardAfter=true;
   for(const [index,foot] of feet.entries()){
    if(!foot.planted)airborneSince[index]??=time;
    if(foot.planted&&previous){
     const travel=actual[index].distanceTo(previous.actual[index]);
     if(previous.feet[index].planted)assert.ok(travel<1e-5,'supporting shoe slid');
     else{
      landings++;
      assert.ok(travel<.17,`ankle snapped ${travel} scene units on landing at ${hz} Hz, switch ${reverseStart}s`);
      assert.ok(time-airborneSince[index]<.75,`reversal left the shoe suspended at ${hz} Hz`);
      airborneSince[index]=null;
     }
    }
   }
   previous={feet,actual};
  }
  assert.ok(walkedBack&&walkedForwardAfter&&landings>=6&&model.isSettled(),`expected both directions and a resting pose at ${hz} Hz`);
 }
});
