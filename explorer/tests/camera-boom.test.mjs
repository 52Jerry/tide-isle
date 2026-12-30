import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {createCameraRig} from '../dist/camera-rig.js';
import {architectureMaterials,createLandmark} from '../dist/landmark-models.js';
import {ARCHITECTURE,modelObstacles} from '../dist/architecture-spec.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {createCompanion} from '../dist/companion-model.js';
import {walkSurfaceHeight} from '../dist/island-circulation.js';
import {COAST_SEAT,createSeatMotion} from '../dist/seat-motion.mjs';
import {stepVehicle} from '../dist/vehicle.mjs';

function fixture(t){
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,key)=>o[key]||(()=>{})})})};
 const scene=new T.Scene(),mats=architectureMaterials(null,{}),models=[];
 for(const [key,spec]of Object.entries(ARCHITECTURE)){const model=createLandmark(key,mats);model.group.position.set(spec.x,0,spec.z);scene.add(model.group);models.push(model.group);}
 scene.updateMatrixWorld(true);globalThis.document=previous;t.after(()=>releaseSceneResources([scene]));
 return models;
}
function clearSight(models,target,eye){
 const ray=new T.Raycaster(),direction=eye.clone().sub(target).normalize(),distance=eye.distanceTo(target);
 ray.set(target,direction);ray.near=.08;ray.far=Math.max(.08,distance-.02);if(ray.intersectObjects(models,true).length)return false;
 direction.negate();ray.set(eye,direction);return ray.intersectObjects(models,true).length===0;
}

test('returning to the island restores the chosen camera framing without changing the avatar bearing',()=>{
 const player={x:4,z:6,y:.05,heading:.29};
 function rigAt(subject){
  const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:subject,reducedMotion:true});
  rig.resize(1366,900);
  return rig;
 }
 for(const mode of ['first','third','portrait','free']){
  const before=rigAt(player);
  before.setMode(mode);before.rotate(132,-68);before.zoomBy(.2);
  if(mode==='free')before.pan(55,-32);
  const look=before.snapshotLook(),{eye,lookAt,zoom}=before.getState();
  const after=rigAt({x:0,z:0,y:0,heading:0});
  const returned={...player};
  after.reset(returned);after.setMode(mode,{zoom,look});
  const end=after.getState();
  assert.deepEqual(returned,player,mode);
  assert.deepEqual(after.snapshotLook(),look,mode);
  assert.deepEqual(end.eye,eye,mode);
  assert.deepEqual(end.lookAt,lookAt,mode);
  assert.equal(end.zoom,zoom,mode);
 }
});

test('camera follow clears real architecture throughout turning and perimeter walking at several frame cadences',t=>{
 const models=fixture(t),spec=ARCHITECTURE.about,rx=spec.width/2+1,rz=spec.depth/2+1;
 for(const hz of [30,60,120])for(const mode of ['third','portrait','rest'])for(const route of hz===60?['turn','walk']:['turn']){
  const dt=1/hz,initial={x:spec.x+rx,z:spec.z,y:.06,heading:0},rig=createCameraRig({camera:new T.OrthographicCamera(),initial,cameraBlockers:models});rig.resize(1280,800);rig.setMode(mode);
  const last=rig.getCamera().position.clone(),target=new T.Vector3();
  for(let i=1;i<=hz*12;i++){
   const a=i/(hz*12)*Math.PI*2,player=route==='walk'?{x:spec.x+Math.cos(a)*rx,z:spec.z+Math.sin(a)*rz,y:.06,heading:Math.atan2(-Math.sin(a)*rx,Math.cos(a)*rz)}:{...initial,heading:a};
   rig.update(dt,player);const eye=rig.getCamera().position;target.set(player.x,(mode==='portrait'?1.65:mode==='rest'?1.45:1.4)+player.y,player.z);if(mode==='rest')target.add(new T.Vector3(Math.sin(player.heading)*.7,0,Math.cos(player.heading)*.7));
   assert.ok(clearSight(models,target,eye),mode+' '+route+' crossed a wall at '+hz+' Hz, frame '+i);
   assert.ok(last.distanceTo(eye)<18*dt,mode+' '+route+' abruptly moved '+last.distanceTo(eye)+' at '+hz+' Hz, frame '+i);last.copy(eye);
  }
 }
});

test('starting a walk blends from the front portrait into third person without a camera cut or FOV jump',t=>{
 const models=fixture(t),initial={x:-4.2,z:7.05,y:.06,heading:Math.PI/2},rig=createCameraRig({camera:new T.OrthographicCamera(),initial,cameraBlockers:models});rig.resize(1280,800);
 const before=rig.getCamera().position.clone(),fov=rig.getCamera().fov;let player={...initial};
 rig.orientMovement(player,true);assert.equal(rig.getState().mode,'third');assert.ok(before.distanceTo(rig.getCamera().position)<1e-9);assert.equal(rig.getCamera().fov,fov);
 const previous=before.clone(),target=new T.Vector3();let previousFov=fov;
 for(let i=1;i<=180;i++){
  player={...initial,x:initial.x+Math.min(i,60)*2/60};rig.update(1/60,player);const camera=rig.getCamera();target.set(player.x,1.4+player.y,player.z);
  assert.ok(clearSight(models,target,camera.position));assert.ok(previous.distanceTo(camera.position)<.6,'automatic view transition must travel around the character');assert.ok(Math.abs(camera.fov-previousFov)<4);previous.copy(camera.position);previousFov=camera.fov;
 }
 const camera=rig.getCamera();assert.ok(camera.position.x<player.x-6,'the blend should finish behind the walking character');assert.ok(Math.abs(camera.fov-62)<.001);
});

test('the coastal bench blends the eye, aim and lens while sitting and rising',t=>{
 const models=fixture(t),zoom=1.4;
 for(const hz of [30,60,120]){
  const initial={x:20.65,z:2.8,y:.06,heading:0},dt=1/hz;
  const rig=createCameraRig({camera:new T.OrthographicCamera(),initial,cameraBlockers:models});
  const seat=createSeatMotion(),direction=new T.Vector3();
  rig.resize(1366,900);
  rig.setMode('third',{zoom});
  let pose=seat.start(initial,[{x:COAST_SEAT.approachX,z:COAST_SEAT.z}]),seatedFrames=0,transitions=0;
  for(let frame=0;frame<14*hz;frame++){
   const camera=rig.getCamera(),eye=camera.position.clone(),aim=camera.getWorldDirection(new T.Vector3()),fov=camera.fov;
   const before=pose.phase;
   pose=seat.step(dt);
   if(pose.phase!==before&&['lower','exit'].includes(pose.phase)){
    rig.setResting(pose.phase==='lower');
    assert.equal(rig.getState().mode,pose.phase==='lower'?'rest':'third');
    assert.equal(rig.getState().zoom,zoom);
    assert.ok(eye.distanceTo(camera.position)<1e-9,'the eye jumps when the camera mode changes');
    assert.ok(aim.distanceTo(camera.getWorldDirection(direction))<1e-9,'the camera aim jumps at the mode change');
    assert.equal(camera.fov,fov);
    transitions++;
   }
   rig.update(dt,pose);
   if(transitions){
    assert.ok(eye.distanceTo(camera.position)<18*dt,`camera eye moved too far at ${hz} Hz, ${pose.phase}`);
    assert.ok(aim.angleTo(camera.getWorldDirection(direction))<3.4*dt,`camera aim changed too fast at ${hz} Hz, ${pose.phase}`);
    assert.ok(Math.abs(camera.fov-fov)<110*dt,`camera lens changed too fast at ${hz} Hz, ${pose.phase}`);
    const {x,y,z}=rig.getState().lookAt;
    assert.ok(clearSight(models,new T.Vector3(x,y,z),camera.position),'the moving camera looks through a building');
   }
   if(pose.seated&&++seatedFrames===3*hz){
    assert.ok(Math.abs(camera.fov-52/zoom)<.001);
    pose=seat.stand();
   }
   if(transitions===2&&pose.phase==='idle')break;
  }
  assert.equal(transitions,2);
  assert.equal(pose.phase,'idle');
  assert.equal(pose.x,COAST_SEAT.approachX);
 }
});

test('a chosen first-person or overhead view stays active during a bench stop',()=>{
 const initial={x:COAST_SEAT.standingX,z:COAST_SEAT.z,y:.06,heading:COAST_SEAT.heading};
 const rig=createCameraRig({camera:new T.OrthographicCamera(),initial});
 rig.resize(1366,900);
 for(const mode of ['first','overview','free']){
  rig.setMode(mode,{zoom:1.4});
  rig.setResting(true);
  rig.update(1/60,{...initial,seatBlend:1});
  assert.equal(rig.getState().mode,mode);
  assert.equal(rig.getState().zoom,1.4);
  if(mode==='first')assert.ok(Math.abs(rig.getCamera().position.y-2)<1e-9);
  rig.setResting(false);
  assert.equal(rig.getState().mode,mode);
 }
 rig.setMode('third');
 rig.setResting(true);
 rig.setMode('first');
 rig.setResting(false);
 assert.equal(rig.getState().mode,'first','an explicit seat view change takes precedence');
 const reduced=createCameraRig({camera:new T.OrthographicCamera(),initial,reducedMotion:true});
 reduced.setMode('third');
 reduced.setResting(true);
 assert.equal(reduced.getCamera().fov,52);
 const eye=reduced.getCamera().position.clone();
 reduced.update(1/60,initial);
 assert.equal(eye.distanceTo(reduced.getCamera().position),0,'reduced motion reaches the seated view immediately');
 reduced.setResting(false);
 assert.equal(reduced.getCamera().fov,62);
});

test('manual views, first-person steering, zoom and reduced-motion endpoints stay usable',()=>{
 let reduced=false;const player={x:0,z:0,y:.06,heading:0},rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,getReducedMotion:()=>reduced});rig.resize(1280,800);rig.setMode('third');assert.equal(rig.getCamera().fov,62);
 rig.setMode('first');assert.equal(rig.getCamera().fov,72);rig.rotate(-50,0);rig.orientMovement(player,true);assert.ok(Math.abs(player.heading-.25)<1e-9);rig.zoomBy(Math.log(1.2));for(let i=0;i<180;i++)rig.update(1/60,player);assert.ok(Math.abs(rig.getCamera().fov-60)<.001);
 reduced=true;rig.setMode('portrait');rig.orientMovement(player,true);const reducedEye=rig.getCamera().position.clone();rig.update(1/60,player);assert.ok(reducedEye.distanceTo(rig.getCamera().position)<1e-9);assert.equal(rig.getCamera().fov,62);
 rig.reset(player);assert.equal(rig.getState().zoom,1);assert.equal(rig.getState().mode,'third');
});

test('third-person mouse drags beside the observatory ease across a wall edge',t=>{
 const models=fixture(t),x=5.3,z=-15,player={x,z,y:walkSurfaceHeight(x,z)-.28,heading:0};
 const target=new T.Vector3(x,1.4+player.y,z),look={yaw:-3.79,elevation:.32};
 for(const hz of [30,60,120]){
  const dt=1/hz,rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});
  rig.resize(1280,800);
  rig.setMode('third',{look});
  const camera=rig.getCamera(),start=camera.position.clone();
  let narrowest=Infinity,widest=0;
  for(let frame=0;frame<5*hz;frame++){
   const previous=camera.position.clone(),fov=camera.fov;
   if(frame<2*hz){
    rig.rotate(120*dt,0);
    assert.ok(previous.distanceTo(camera.position)<1e-9,'pointer events must not jump before the frame update');
    assert.equal(camera.fov,fov);
   }
   rig.update(dt,player);
   if(frame===0)assert.ok(start.distanceTo(camera.position)>.002,'the drag starts moving on the first frame');
   assert.ok(previous.distanceTo(camera.position)<16*dt,'the boom must move continuously across the wall edge');
   assert.ok(Math.abs(fov-camera.fov)<180*dt,'the lens must follow the boom smoothly');
   assert.ok(clearSight(models,target,camera.position),'the wall must not cover the character');
   narrowest=Math.min(narrowest,camera.fov);
   widest=Math.max(widest,camera.fov);
  }
  assert.ok(widest-narrowest>20,'the tested drag must cross a real obstruction');
  const settled=camera.position.clone(),fov=camera.fov;
  rig.setMode('third',{look:rig.snapshotLook()});
  assert.ok(settled.distanceTo(camera.position)<.001,'the boom must settle at the requested clear framing');
  assert.ok(Math.abs(fov-camera.fov)<.005);
 }
});

test('rest orbits ease after a drag while first-person, overhead and reduced-motion aiming stays direct',()=>{
 const player={x:COAST_SEAT.x,z:COAST_SEAT.z,y:.06,heading:COAST_SEAT.heading,seatBlend:1};
 let reduced=false;
 const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,getReducedMotion:()=>reduced});
 rig.resize(1280,800);
 rig.setMode('rest');
 const resting=rig.getCamera().position.clone();
 rig.rotate(80,8);
 assert.ok(resting.distanceTo(rig.getCamera().position)<1e-9);
 rig.update(1/60,player);
 assert.ok(resting.distanceTo(rig.getCamera().position)>.01);

 rig.setMode('first');
 const facing=rig.getCamera().getWorldDirection(new T.Vector3());
 rig.rotate(80,8);
 assert.ok(facing.angleTo(rig.getCamera().getWorldDirection(new T.Vector3()))>.3);

 rig.setMode('overview');
 const overview=rig.getCamera().position.clone();
 rig.rotate(80,8);
 assert.equal(rig.getState().mode,'free');
 assert.ok(overview.distanceTo(rig.getCamera().position)>1);

 reduced=true;
 rig.setMode('third');
 const third=rig.getCamera().position.clone();
 rig.rotate(80,8);
 assert.ok(third.distanceTo(rig.getCamera().position)>2);
});

test('an obstructed side-view turn keeps the real character head and feet framed without FOV feedback',t=>{
 const models=fixture(t),model=createCompanion(),bounds=new T.Box3().setFromObject(model.group),anchor=new T.Vector3();t.after(()=>releaseSceneResources([model.group]));
 for(const hz of [30,60,120]){
  const player={x:11.264,z:-8.293,heading:2.9549,y:walkSurfaceHeight(11.264,-8.293)-.28},rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});rig.resize(1280,800);
  rig.setMode('third',{zoom:Math.exp(.2),look:{yaw:-1.4,elevation:.32}});
  const nominal=rig.getCamera().fov;let maximumFov=nominal;
  for(let i=0;i<=hz*2;i++){
   player.heading=2.9549+Math.min(i/hz*2.1,Math.PI/2);rig.update(1/hz,player);const camera=rig.getCamera();maximumFov=Math.max(maximumFov,camera.fov);
   for(const y of [bounds.min.y,bounds.max.y]){anchor.set(player.x,.22+player.y+y,player.z).project(camera);assert.ok(Math.abs(anchor.y)<.9,`body framing cropped at ${hz} Hz, frame ${i}: ${anchor.y}`);}
   const target=new T.Vector3(player.x,1.4+player.y,player.z);assert.ok(clearSight(models,target,camera.position),'framing must not move the camera through architecture');
  }
  assert.ok(maximumFov>nominal+10,'the real wall must shorten this camera route');
  for(let i=0;i<hz*3;i++)rig.update(1/hz,player);const held=rig.getCamera().fov;for(let i=0;i<hz;i++)rig.update(1/hz,player);assert.ok(Math.abs(held-rig.getCamera().fov)<.001,'compensated FOV must not feed back into itself');
  player.heading=2.9549;for(let i=0;i<hz*5;i++)rig.update(1/hz,player);assert.ok(Math.abs(rig.getCamera().fov-nominal)<.01,'the clear view must restore the requested zoom');
 }
});

test('turning beside the gallery exhibits keeps the avatar readable until the trailing view clears',t=>{
 const models=fixture(t),avatar=createCompanion(),bounds=new T.Box3().setFromObject(avatar.group);
 t.after(()=>releaseSceneResources([avatar.group]));
 const x=ARCHITECTURE.work.x,z=-5.232,player={x,z,y:walkSurfaceHeight(x,z)-.28,heading:Math.PI,speed:0};
 const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});
 const dt=1/60,obstacles=modelObstacles('work'),target=new T.Vector3(),anchor=new T.Vector3();
 rig.resize(1170,800);rig.setMode('third');
 let previous=rig.getCamera().position.clone();
 function advance(input){
  stepVehicle(player,input,dt,obstacles);
  player.y=walkSurfaceHeight(player.x,player.z)-.28;
  rig.update(dt,player);
  const {lookAt}=rig.getState(),camera=rig.getCamera();
  target.set(lookAt.x,lookAt.y,lookAt.z);
  assert.ok(clearSight(models,target,camera.position),`the camera hit a wall at z=${player.z}, heading=${player.heading}, eye=${camera.position.toArray()}`);
  assert.ok(previous.distanceTo(camera.position)<18*dt,'the camera must move continuously');
  previous.copy(camera.position);
  for(const y of [bounds.min.y,bounds.max.y]){
   anchor.set(player.x,.22+player.y+y,player.z).project(camera);
   assert.ok(Math.abs(anchor.y)<.92,`the gallery camera cropped the avatar at z=${player.z} (frame y=${anchor.y})`);
  }
 }
 for(let i=0;i<150&&player.heading>.09;i++)advance({right:true});
 assert.ok(player.heading<.09,'the character must turn towards the exit');
 for(let i=0;i<60;i++)advance({});
 assert.ok(rig.getCamera().position.distanceTo(target)>2.65,'the rear wall must not push the camera into the avatar');
 for(let i=0;i<600&&player.z<1.6;i++)advance({forward:true});
 assert.ok(player.z>=1.6,'the character must walk through the door');
 for(let i=0;i<300;i++)advance({});
 assert.equal(rig.getState().mode,'third');
 assert.ok(Math.abs(rig.getCamera().fov-62)<.01,'the open trailing view must recover its original lens');
 assert.ok(rig.getCamera().position.z<player.z-6,'the eye must return to the trailing bearing');
});

