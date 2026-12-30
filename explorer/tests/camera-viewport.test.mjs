import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {createCameraRig} from '../dist/camera-rig.js';

const initial={x:-4.2,z:7.05,heading:Math.PI/2};
const pixelX=(point,camera,width)=>(point.clone().project(camera).x+1)*width/2;
test('hall cameras center the subject in the area beside the panel without changing scale',()=>{
  let reads=0;
  const rig=createCameraRig({camera:new T.OrthographicCamera(),initial,getViewportInsets:()=>{reads++;return {right:360};}});
  const plain=createCameraRig({camera:new T.OrthographicCamera(),initial});
  rig.resize(1366,900);plain.resize(1366,900);
  for(const mode of ['overview','portrait','third','first','rest']){
    rig.setMode(mode);plain.setMode(mode);
    const camera=rig.getCamera(),other=plain.getCamera();
    const target=mode==='overview'?new T.Vector3():camera.position.clone().add(camera.getWorldDirection(new T.Vector3()).multiplyScalar(10));
    assert.ok(Math.abs(pixelX(target,camera,1366)-503)<1e-7,mode);
    assert.ok(camera.position.distanceTo(other.position)<1e-7,'framing must not move the physical camera');
    assert.ok(Math.abs(camera.projectionMatrix.elements[0]-other.projectionMatrix.elements[0])<1e-7,'subject scale stays the same');
    for(let i=0;i<10;i++)rig.update(1/60,initial);
  }
  assert.equal(reads,1,'layout measurements happen only on resize');
});
test('resizing restores normal framing and invalid insets remain finite',()=>{
  let insets={right:360};
  const rig=createCameraRig({camera:new T.OrthographicCamera(),initial,getViewportInsets:()=>insets});
  rig.resize(1366,900);rig.setMode('portrait');
  insets={};rig.resize(900,900);
  const camera=rig.getCamera(),target=camera.position.clone().add(camera.getWorldDirection(new T.Vector3()).multiplyScalar(10));
  assert.ok(Math.abs(pixelX(target,camera,900)-450)<1e-7);
  assert.equal(camera.view.enabled,false);
  insets={left:NaN,right:Infinity};rig.resize(1366,900);rig.setMode('overview');
  assert.ok(Math.abs(pixelX(new T.Vector3(),rig.getCamera(),1366)-1366*.63)<1e-7,'original standalone framing is preserved');
  insets={right:99999};rig.resize(1366,900);
  assert.ok(rig.getCamera().projectionMatrix.elements.every(Number.isFinite));
});

test('first-person eyes follow a curb gradually at desktop frame rates',()=>{
  for(const hz of [30,60,144])for(const rise of [.06,-.06]){
    const start={...initial,y:.06},dt=1/hz;
    const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:start});
    rig.resize(1366,900);
    rig.setMode('first');
    const original=rig.getCamera().position.y;
    const bearing=rig.getCamera().getWorldDirection(new T.Vector3());
    let previous=original;
    for(let frame=1;frame<=Math.ceil(.4*hz);frame++){
      const next={...start,y:start.y+rise,z:start.z+frame/hz};
      rig.update(dt,next);
      const eye=rig.getCamera().position;
      assert.equal(eye.x,next.x);
      assert.equal(eye.z,next.z);
      assert.ok(Math.abs(eye.y-previous)<.56*dt,'the eye height jumped');
      assert.ok((eye.y-previous)*rise>=0,'the camera rebounded');
      assert.ok(rig.getCamera().getWorldDirection(new T.Vector3()).distanceTo(bearing)<1e-8);
      previous=eye.y;
    }
    assert.ok(Math.abs(previous-original-rise)<.00007);
  }
});

test('mouse look keeps the eased eye height and resets use the new ground',()=>{
  let reduced=false;
  const start={...initial,y:0},rig=createCameraRig({camera:new T.OrthographicCamera(),initial:start,getReducedMotion:()=>reduced});
  rig.resize(1366,900);
  rig.setMode('first');
  rig.update(1/60,{...start,y:.06});
  const height=rig.getCamera().position.y,before=rig.getCamera().getWorldDirection(new T.Vector3());
  rig.rotate(90,25);
  rig.zoomBy(.1);
  rig.resize(1280,860);
  assert.equal(rig.getCamera().position.y,height);
  assert.ok(rig.getCamera().getWorldDirection(new T.Vector3()).distanceTo(before)>.35);
  rig.reset({...start,y:.35,z:2});
  assert.ok(Math.abs(rig.getCamera().position.y-2.65)<1e-9);
  reduced=true;
  rig.update(1/60,{...start,y:.16});
  assert.ok(Math.abs(rig.getCamera().position.y-2.46)<1e-9);
});


test('manual walking-view switches keep the bearing, zoom and their own tilt',()=>{
  const player={x:5.7,z:8.1,y:.06,heading:Math.PI};
  const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player});
  const bearing=()=>{
    const {x,z}=rig.getCamera().getWorldDirection(new T.Vector3());
    return new T.Vector2(x,z).normalize();
  };
  rig.resize(1280,800);
  rig.selectMode('first');
  rig.rotate(-240,45);
  rig.zoomBy(.2);
  const first=rig.getState(),heading=bearing();
  rig.selectMode('first');
  assert.deepEqual(rig.getState(),first,'reselecting the current view leaves its framing alone');
  rig.selectMode('third');
  const third=rig.getState();
  assert.equal(third.zoom,first.zoom);
  assert.ok(bearing().distanceTo(heading)<1e-8);
  assert.equal(third.rotation.elevation,.32);
  rig.rotate(0,35);
  const tilt=rig.getState().rotation.elevation;
  rig.selectMode('first');
  assert.equal(rig.getState().rotation.pitch,first.rotation.pitch);
  assert.equal(rig.getState().zoom,first.zoom);
  assert.ok(bearing().distanceTo(heading)<1e-8);
  rig.selectMode('third');
  assert.equal(rig.getState().rotation.elevation,tilt);
  rig.reset(player);
  assert.equal(rig.getState().zoom,1);
  assert.equal(rig.getState().rotation.yaw,0);
  assert.equal(rig.getState().rotation.elevation,.32);
});
