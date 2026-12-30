import test from'node:test';import assert from'node:assert/strict';
import * as T from'../dist/vendor/three.module.js';import{createCameraRig}from'../dist/camera-rig.js';import{createCameraCollision}from'../dist/camera-obstruction.js';import{createCentralFountain}from'../dist/central-fountain.js';import{architectureMaterials,createLandmark}from'../dist/landmark-models.js';import{ARCHITECTURE}from'../dist/architecture-spec.mjs';import{walkSurfaceHeight}from'../dist/island-circulation.js';import{releaseSceneResources}from'../dist/scene-resources.js';
import {createStreetBench,createStreetLamp} from '../dist/street-furniture.js';
function fixture(t){
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]||(()=>{})})})};
 const scene=new T.Scene(),models=[];t.after(()=>releaseSceneResources([scene]));
 try{const materials=architectureMaterials(null,{});
 for(const[key,spec]of Object.entries(ARCHITECTURE)){const model=createLandmark(key,materials);model.group.position.set(spec.x,0,spec.z);scene.add(model.group);models.push(model.group);}
 const material=new T.MeshStandardMaterial(),fountain=createCentralFountain({white:material,stone:material,blue:material,water:material});scene.add(fountain.group);models.push(fountain.group);scene.updateMatrixWorld(true);return{models,fountain};}finally{globalThis.document=previous;}
}
function visibleOrbArea(orb,camera){
 const p=orb.geometry.attributes.position,v=new T.Vector3(),bounds=new T.Box2();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(orb.matrixWorld).project(camera);bounds.expandByPoint(new T.Vector2(v.x,v.y));}
 return Math.max(0,Math.min(1,bounds.max.x)-Math.max(-1,bounds.min.x))*Math.max(0,Math.min(1,bounds.max.y)-Math.max(-1,bounds.min.y))/4;
}
const makePlayer=(x=-3.28,z=4.898,heading=2.7376)=>({x,z,heading,y:walkSurfaceHeight(x,z)-.28});
test('the real native portrait route keeps the foreground orb from dominating the shot without changing subject scale',t=>{
 const{models,fountain}=fixture(t);
 for(const player of[makePlayer(),makePlayer(-3.323,4.913,2.752)]){
  fountain.group.userData.cameraCompositionObstacle=false;const baseline=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});baseline.resize(1366,900);baseline.setMode('portrait');
  fountain.group.userData.cameraCompositionObstacle=true;const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});rig.resize(1366,900);rig.setMode('portrait');
  const before=visibleOrbArea(fountain.orb,baseline.getCamera()),after=visibleOrbArea(fountain.orb,rig.getCamera());assert.ok(before>.05,'fixture must reproduce the large visible orb: '+before);assert.ok(after<.03,'visible orb bounds must occupy less than3% of the frame: '+after);
  const target=new T.Vector3(player.x,1.65+player.y,player.z);assert.ok(Math.abs(rig.getCamera().position.distanceTo(target)-baseline.getCamera().position.distanceTo(target))<.01,'do not enlarge the character to hide the orb');assert.equal(rig.getCamera().fov,baseline.getCamera().fov);
 }
});
test('an oversized orb between the sampled rays still moves out of the portrait at desktop widths',t=>{
 const {models,fountain}=fixture(t),player=makePlayer(-3.207,5.196,2.6498);
 const target=new T.Vector3(player.x,1.65+player.y,player.z);
 for(const width of[1366,1840]){
  const rig=()=>{const camera=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});camera.resize(width,900);camera.setMode('portrait');return camera.getCamera();};
  // Preserve the original body and frame-edge rays in the comparison.
  fountain.orb.userData.cameraForeground=false;
  const original=rig();
  fountain.orb.userData.cameraForeground=true;
  const next=rig();
  const before=visibleOrbArea(fountain.orb,original),after=visibleOrbArea(fountain.orb,next);
  assert.ok(before>.09,`${width}px must reproduce the foreground prop: ${before}`);
  assert.ok(after<.03,`${width}px leaves too much foreground prop: ${after}`);
  assert.ok(Math.abs(next.position.distanceTo(target)-original.position.distanceTo(target))<.01);
  assert.equal(next.fov,original.fov);
 }
});
test('foreground composition does not change first person,third person,rest or overview endpoints',t=>{
 const{models,fountain}=fixture(t),player=makePlayer();fountain.group.userData.cameraCompositionObstacle=false;const base=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});base.resize(1366,900);fountain.group.userData.cameraCompositionObstacle=true;const next=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});next.resize(1366,900);
 for(const mode of['first','third','rest','overview']){base.setMode(mode);next.setMode(mode);assert.ok(base.getCamera().position.distanceTo(next.getCamera().position)<1e-9,mode);assert.deepEqual(base.getCamera().projectionMatrix.elements,next.getCamera().projectionMatrix.elements);}
});
test('when every wider framing is blocked,keep the original clear body view',t=>{
 const material=new T.MeshBasicMaterial({side:T.DoubleSide}),ring=new T.Mesh(new T.RingGeometry(2,10,64),material);ring.rotation.x=-Math.PI/2;ring.position.y=.65;ring.userData.cameraCompositionObstacle=true;ring.updateWorldMatrix(true,true);t.after(()=>releaseSceneResources([ring]));
 const collision=createCameraCollision([ring]),target=new T.Vector3(0,1.65,0),eye=new T.Vector3(0,2,6.8),expected=eye.clone();collision.adjust(target,eye,true,1.1,3);assert.ok(eye.distanceTo(expected)<1e-9,'a corner prop must not contract the camera into the face');
});
test('portrait turns near the actual fountain and architecture retain physical clearance and bounded motion',t=>{
 const{models}=fixture(t),ray=new T.Raycaster(),target=new T.Vector3();
 for(const hz of[30,60,120]){
  const player=makePlayer(),rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});rig.resize(1366,900);rig.setMode('portrait');const previous=rig.getCamera().position.clone();
  for(let i=1;i<=hz*12;i++){
   player.heading=2.7376+i/(hz*12)*Math.PI*2;rig.update(1/hz,player);const eye=rig.getCamera().position;assert.ok(previous.distanceTo(eye)<18/hz,'portrait turn jumped at '+hz+'Hz frame'+i+': '+previous.distanceTo(eye));previous.copy(eye);
   target.set(player.x,1.65+player.y-1.1,player.z);ray.set(target,eye.clone().sub(target).normalize());ray.near=.08;ray.far=target.distanceTo(eye)-.02;assert.equal(ray.intersectObjects(models,true).length,0,'body must stay visible at '+hz+'Hz frame'+i);
  }
 }
});
test('small portrait drag events keep camera motion continuous through a full orbit and settle back to a clear composition',t=>{
 const{models,fountain}=fixture(t),player=makePlayer();
 for(const hz of[30,60,120]){
  const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:models});rig.resize(1366,900);rig.setMode('portrait');const previous=rig.getCamera().position.clone(),steps=hz*12,dx=-Math.PI*2/(steps*.005);
  for(let i=0;i<steps;i++){
   rig.rotate(dx,0);assert.ok(previous.distanceTo(rig.getCamera().position)<1e-9,'pointer events update the target instead of cutting the camera');
   rig.update(1/hz,player);assert.ok(previous.distanceTo(rig.getCamera().position)<18/hz,'drag motion exceeded the camera speed budget at '+hz+'Hz frame'+i);previous.copy(rig.getCamera().position);
  }
  assert.ok(Math.abs(rig.getState().rotation.yaw-Math.PI*2)<1e-9);
  for(let i=0;i<hz*6;i++)rig.update(1/hz,player);const held=rig.getCamera().position.clone();for(let i=0;i<hz;i++)rig.update(1/hz,player);
  assert.ok(held.distanceTo(rig.getCamera().position)<.01,'standing view must settle');assert.ok(visibleOrbArea(fountain.orb,rig.getCamera())<.03);
 }
});


function furnitureFixture(t){
 const material=new T.MeshStandardMaterial(),surfaceHeight=walkSurfaceHeight;
 const bench=(x,z,rotation)=>createStreetBench({x,z,rotation,surfaceHeight,timber:material,metal:material});
 const plaza=bench(-5.3,3.25,-.15),coast=bench(18.2,2.8,Math.PI/2);
 const lamp=createStreetLamp({x:-3.6,z:9,surfaceHeight,metal:material,white:material,blue:material});
 const props=[plaza,lamp,coast];props.forEach(prop=>prop.updateMatrixWorld(true));
 t.after(()=>releaseSceneResources(props));
 return props;
}
function furnitureRig(player,cameraBlockers){
 const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers});
 rig.resize(1280,800);rig.zoomBy(Math.log(1.22));rig.update(0,player,true);
 return rig;
}
function furnitureRays(player,camera,props,samples){
 const ray=new T.Raycaster(),right=new T.Vector3(camera.position.z-player.z,0,player.x-camera.position.x).normalize();
 return samples.map(([side,height])=>{
  const direction=new T.Vector3(player.x,player.y+height,player.z).addScaledVector(right,side).sub(camera.position);
  ray.set(camera.position,direction.clone().normalize());ray.near=.08;ray.far=direction.length()-.01;
  return ray.intersectObjects(props,true).length>0;
 });
}
const shoes=[[-.23,.27],[.23,.27]];

test('keep both shoes in frame at the exact bench shot from desktop play, and sidestep actual lamps and seaside furniture',t=>{
 const furniture=furnitureFixture(t);
 const samples=[...shoes,[0,.55],[0,1.65],[0,2.75]];
 const poses=[makePlayer(-4.2,7.05,3.2329),makePlayer(-4.2,7.05,Math.atan2(.6,1.95)),makePlayer(19.7,2.8,-Math.PI/2)];
 for(const player of poses){
  const target=new T.Vector3(player.x,1.65+player.y,player.z);
  const original=furnitureRig(player,[]).getCamera(),present=furnitureRig(player,furniture).getCamera();
  assert.ok(furnitureRays(player,original,furniture,samples).some(Boolean),'original shot must be obstructed');
  assert.ok(furnitureRays(player,present,furniture,samples).every(value=>!value),'new shot must clear the legs and body');
  assert.ok(Math.abs(present.position.distanceTo(target)-original.position.distanceTo(target))<.01);
  assert.equal(present.fov,original.fov);
 }
});

test('furniture clearance keeps a continuous orbit and does not alter walking or seated cameras',t=>{
 const furniture=furnitureFixture(t);
 for(const hz of [30,60,120]){
  const player=makePlayer(-4.2,7.05,Math.PI/2),rig=furnitureRig(player,furniture);
  const previous=rig.getCamera().position.clone();
  for(let i=0;i<=12*hz;i++){
   player.heading=Math.PI/2+i/(hz*12)*Math.PI*2;rig.update(1/hz,player);
   const camera=rig.getCamera();
   assert.ok(previous.distanceTo(camera.position)<16/hz,'camera moved faster than the portrait speed budget');
   assert.ok(furnitureRays(player,camera,furniture,shoes).every(value=>!value));
   previous.copy(camera.position);
  }
 }
 const player=makePlayer(19.7,2.8,-Math.PI/2);
 const original=furnitureRig(player,[]),present=furnitureRig(player,furniture);
 for(const mode of ['first','third','rest','overview']){
  original.setMode(mode);present.setMode(mode);
  assert.ok(original.getCamera().position.distanceTo(present.getCamera().position)<1e-9,mode);
  assert.deepEqual(present.getCamera().projectionMatrix.elements,original.getCamera().projectionMatrix.elements);
 }
});
