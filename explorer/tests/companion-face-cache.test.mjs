import test from 'node:test';
import assert from 'node:assert/strict';
import {createCompanion} from '../dist/companion-model.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

test('stationary lids reuse their mesh data while the eyes still shift gaze',t=>{
 const documentBefore=globalThis.document;
 const context=new Proxy({
  createLinearGradient:()=>({addColorStop(){}}),
  ellipse(x,y,radiusX,radiusY,rotation,startAngle,endAngle){
   assert.ok([x,y,radiusX,radiusY,rotation,startAngle,endAngle].every(Number.isFinite),'Canvas ellipse requires seven numeric arguments');
  },
 },{get:(object,key)=>object[key]??(()=>{})});
 let model;
 try{
  globalThis.document={createElement:()=>({getContext:()=>context})};
  model=createCompanion();
 }finally{
  if(documentBefore===undefined)delete globalThis.document;
  else globalThis.document=documentBefore;
 }
 t.after(()=>releaseSceneResources([model.group]));
 const eyes=model.group.getObjectByName('companion-head').children.filter(part=>part.name==='companion-eye');
 assert.equal(eyes.length,2);
 assert.ok(eyes.every(eye=>eye.children[0].material.toneMapped));
 const position={x:0,z:0,heading:0,speed:0};
 const tick=time=>model.update(.05,0,time,false,position);
 const apertures=()=>eyes.map(eye=>{
  const {position,uv}=eye.children[0].geometry.attributes;
  return [position.version,uv.version];
 });
 const creases=()=>eyes.map(eye=>eye.children.at(-1).geometry.attributes.position.version);
 const verifyLids=closed=>{
  for(const eye of eyes){
   assert.equal(eye.children[0].visible,!closed);
   assert.equal(eye.children.at(-1).visible,closed);
  }
 };

 const initial=apertures();
 const offset=eyes[0].children[0].material.map.offset;
 tick(1.85);
 const firstGaze=offset.x;
 tick(5);
 assert.notEqual(offset.x,firstGaze);
 assert.deepEqual(apertures(),initial);
 verifyLids(false);

 tick(2.92);
 const opening=apertures();
 assert.notDeepEqual(opening,initial);
 tick(2.92);
 assert.deepEqual(apertures(),opening);
 const previousCreases=creases();
 tick(2.83);
 verifyLids(true);
 const closed=creases();
 assert.notDeepEqual(closed,previousCreases);
 tick(2.83);
 assert.deepEqual(creases(),closed);

 tick(2.92);
 verifyLids(false);
 assert.deepEqual(apertures(),opening);
 tick(3);
 verifyLids(false);
 assert.notDeepEqual(apertures(),opening);
});

test('soft shade follows each avatar while preserving facial paints and body lighting',t=>{
 const model=createCompanion(),peer=createCompanion({detail:'lite',reducedMotion:true});
 t.after(()=>releaseSceneResources([model.group,peer.group]));
 const face=model.group.getObjectByName('companion-face-surface');
 const eye=model.group.getObjectByName('companion-eye').children[0];
 const mouth=model.group.getObjectByName('companion-smile');
 const lipColor=mouth.material.color.clone();
 const hand=model.group.getObjectByName('companion-hand-shapes');
 const handColor=hand.material.color.clone();
 const peerFace=peer.group.getObjectByName('companion-face-surface');
 assert.equal(model.setSunVisibility(1.2,0),1);
 assert.equal(peer.setSunVisibility(-.2,0),0);
 assert.equal(face.material.color.r,1);
 assert.equal(peerFace.material.color.r,.76);

 const atEdge=model.setSunVisibility(0,1/60);
 assert.ok(atEdge>.8&&atEdge<1);
 let previous=atEdge;
 for(let frame=0;frame<60;frame++){
  const visibility=model.setSunVisibility(0,1/60);
  assert.ok(visibility<=previous&&visibility>=0);
  previous=visibility;
 }
 assert.equal(previous,0);
 assert.equal(face.receiveShadow,false);
 assert.equal(face.material.color.r,.76);
 assert.equal(eye.material.color.r,.70);
 assert.equal(eye.material.toneMapped,true);
 assert.equal(mouth.material.color.r,lipColor.r*.78);
 assert.ok(hand.material.color.equals(handColor));

 const emerging=model.setSunVisibility(1,1/60);
 assert.ok(emerging>0&&emerging<.2);
 model.resetMotion();
 assert.equal(model.setSunVisibility(1,0),1);
 assert.ok(mouth.material.color.equals(lipColor));
 assert.equal(face.material.emissiveIntensity,.13);
 assert.equal(eye.material.color.r,1);
 assert.equal(peerFace.material.color.r,.76);
});
