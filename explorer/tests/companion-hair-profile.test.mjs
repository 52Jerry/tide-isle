import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from '../dist/vendor/three.module.js';
import {sideHairProfile,sideHairTone,createCrownHair,createBackDrape,hairRibbonTone} from '../dist/companion-hair.mjs';import {createStrandGeometry} from '../dist/companion-strand.mjs';import {bindPoseMorph,seatedHairPoint} from '../dist/companion-cloth.js';
import {createCompanion} from '../dist/companion-model.js';
import {createVehicle,stepVehicle} from '../dist/vehicle.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';
const sideProfiles=[-1,1].flatMap(s=>[0,1,2].map(i=>sideHairProfile(s,i)));
const buildLocks=profiles=>profiles.map(p=>({root:p.root,geometry:createStrandGeometry(p.points,p.widths,p.depth,true)}));
const buildHair=()=>[...buildLocks(sideProfiles),{geometry:createBackDrape()}];

function assertSealed(g){
 assert.ok([...g.attributes.position.array,...g.attributes.normal.array].every(Number.isFinite));
 const vertices=g.attributes.position;
 const keys=Array.from({length:vertices.count},(_,i)=>[vertices.getX(i),vertices.getY(i),vertices.getZ(i)].map(v=>Math.round(v*1e6)).join(','));
 const edges=new Map();
 for(let i=0;i<g.index.count;i+=3){
  const ids=[0,1,2].map(j=>keys[g.index.getX(i+j)]);
  for(let j=0;j<3;j++){
   const a=ids[j],b=ids[(j+1)%3];assert.notEqual(a,b);
   const key=[a,b].sort().join('|');edges.set(key,(edges.get(key)||0)+1);
  }
 }
 assert.ok([...edges.values()].every(n=>n===2));
}

test('side locks and the layered back hair remain sealed with fewer rear triangles',()=>{
 const front=buildLocks(sideProfiles),back=createBackDrape();
 try{
  for(const {geometry:g} of front)assert.equal(g.index.count/3,924);
  for(const {geometry:g} of front)assertSealed(g);
  assertSealed(back);
  assert.ok(back.index.count/3<9*924);
 }finally{for(const {geometry} of front)geometry.dispose();back.dispose();}
});
test('the back hair follows the crown edge without a gap or hard normal break',()=>{
 const crown=createCrownHair(),drape=createBackDrape(),edge=new Map();
 try{
  const crownUV=crown.attributes.uv,drapeUV=drape.attributes.uv;
  for(let i=0;i<crownUV.count;i++)if(crownUV.getY(i)===0)edge.set(crownUV.getX(i),i);
  let matched=0;
  for(let i=0;drapeUV.getY(i)===0;i++){
   const j=edge.get(drapeUV.getX(i));
   assert.notEqual(j,undefined);
   for(const attribute of ['position','normal']){
    const a=new THREE.Vector3().fromBufferAttribute(crown.attributes[attribute],j);
    const b=new THREE.Vector3().fromBufferAttribute(drape.attributes[attribute],i);
    assert.ok(a.distanceTo(b)<1e-6,attribute);
   }
   matched++;
  }
  assert.ok(matched>=20);
  assert.ok(seatedHairPoint(.0001,-1,-.55).x-seatedHairPoint(-.0001,-1,-.55).x<.001);
 }finally{crown.dispose();drape.dispose();}
});
test('lock shading flows from the crown into the back hair and wraps around the scalp',()=>{
 const values=[];
 for(let i=0;i<=96;i++){
  const u=i/96;
  assert.equal(hairRibbonTone(u,1),1);
  const crown=hairRibbonTone(u,1e-5),drape=hairRibbonTone(u,-1e-5);
  assert.ok(Math.abs(crown-drape)<.001);
  if(u>.38&&u<.62)values.push(hairRibbonTone(u,0));
 }
 assert.ok(Math.max(...values)-Math.min(...values)>.18);
 for(const v of [1,.73,0,-.55]){
  assert.ok(Math.abs(hairRibbonTone(0,v)-hairRibbonTone(1,v))<1e-8);
 }
});
test('temple pivots keep the roots fixed during hair response while moving only the free ends',()=>{
 for(const sign of [-1,1]){const p=sideHairProfile(sign,0),pivot=new THREE.Group();pivot.position.fromArray(p.root);const root=new THREE.Vector3(...p.points[0]),tip=new THREE.Vector3(...p.points.at(-1)),rootBefore=pivot.localToWorld(root.clone()),tipBefore=pivot.localToWorld(tip.clone());pivot.rotation.y=.046;pivot.rotation.x=.03;pivot.updateMatrixWorld(true);assert.ok(pivot.localToWorld(root.clone()).distanceTo(rootBefore)<.002);const movement=pivot.localToWorld(tip.clone()).distanceTo(tipBefore);assert.ok(movement>.02&&movement<.09);}
});
test('the fuller temple locks turn separately without folded faces or eye overlap',()=>{
 const ringSize=15,ringCount=33;
 for(const sign of [-1,1]){
  const profiles=[0,1,2].map(i=>sideHairProfile(sign,i));
  const tips=profiles.map(({points})=>points.at(-1));
  assert.ok(tips[0][2]>0&&tips[1][2]<-.10&&tips[2][2]<-.25);
  assert.ok(tips[1][1]<Math.min(tips[0][1],tips[2][1])-.07);
  for(const {root,points,widths,depth} of profiles){
   const curve=new THREE.CatmullRomCurve3(points.map(point=>new THREE.Vector3(...point)));
   const centers=Array.from({length:ringCount},(_,row)=>curve.getPoint(row/(ringCount-1)));
   const g=createStrandGeometry(points,widths,depth,true),position=g.attributes.position;
   const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),radial=new THREE.Vector3();
   const firstEdge=new THREE.Vector3(),secondEdge=new THREE.Vector3();
   try{
    const index=g.index.array;
    for(let i=0;i<(ringCount-1)*(ringSize-1)*6;i+=3){
     const first=index[i],second=index[i+1],third=index[i+2];
     a.fromBufferAttribute(position,first);b.fromBufferAttribute(position,second);c.fromBufferAttribute(position,third);
     radial.copy(a).add(b).add(c).sub(centers[Math.floor(first/ringSize)]).sub(centers[Math.floor(second/ringSize)]).sub(centers[Math.floor(third/ringSize)]);
     assert.ok(firstEdge.subVectors(b,a).cross(secondEdge.subVectors(c,a)).dot(radial)>0);
    }
    for(let i=0;i<position.count;i++){
     const x=Math.abs(position.getX(i)+root[0]),y=position.getY(i)+root[1];
     if(x>.06&&x<.40&&y>-.22&&y<.07)assert.ok(position.getZ(i)+root[2]<.30);
    }
   }finally{g.dispose();}
  }
 }
});
test('temple lock color follows the length and stays continuous through its wrap and root',()=>{
 const around=[];
 for(let i=0;i<=40;i++){
  const t=i/40;
  assert.equal(sideHairTone(t,0),1);
  assert.ok(Math.abs(sideHairTone(0,t)-sideHairTone(1,t))<1e-9);
  around.push(sideHairTone(t,.75));
 }
 assert.ok(Math.max(...around)-Math.min(...around)>.16);
 assert.ok(around.every(tone=>tone>.92&&tone<1.17));
});
test('each hair surface keeps finite seated morphs in the crown frame',()=>{
 for(const {geometry,root:origin} of buildHair()){const root=new THREE.Group(),mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial());if(origin)mesh.position.fromArray(origin);root.add(mesh);try{const morph=bindPoseMorph(root,()=>true,seatedHairPoint);morph.set(1);assert.ok([...mesh.geometry.morphAttributes.position[0].array,...mesh.geometry.morphAttributes.normal[0].array].every(Number.isFinite));}finally{geometry.dispose();mesh.material.dispose();}}
});

test('the rear hair bends during a walking turn, holds its roots and switches cleanly to reduced motion',t=>{
 let reduced=false;
 const model=createCompanion({getReducedMotion:()=>reduced});
 t.after(()=>releaseSceneResources([model.group]));
 const hair=model.group.getObjectByName('companion-head-static-0'),{position,normal}=hair.geometry.attributes;
 const root=[],tips=[],point=new THREE.Vector3(),base=new THREE.Vector3();
 for(let i=0;i<position.count;i++){
  if(position.getY(i)>-.25)root.push(i);
  if(position.getY(i)<-.87&&position.getZ(i)<-.4)tips.push(i);
 }
 assert.ok(root.length>100&&tips.length>10);
 const car=createVehicle(),dt=1/60;
 for(let frame=0;frame<62;frame++){
  const {x,z}=car;
  stepVehicle(car,{forward:true,left:frame>20},dt);
  model.update(dt,Math.hypot(car.x-x,car.z-z),frame*dt,false,car);
 }
 for(const [index,pose] of hair.geometry.morphAttributes.position.entries()){
  const targetNormal=hair.geometry.morphAttributes.normal[index];
  for(const i of root){
   assert.ok(point.fromBufferAttribute(pose,i).distanceTo(base.fromBufferAttribute(position,i))<1e-7);
   assert.ok(point.fromBufferAttribute(targetNormal,i).distanceTo(base.fromBufferAttribute(normal,i))<1e-7);
  }
 }
 const tipOffset=()=>Math.max(...tips.map(i=>hair.getVertexPosition(i,point).distanceTo(base.fromBufferAttribute(position,i))));
 const bent=tipOffset();
 assert.ok(bent>.04&&bent<.09);
 model.update(dt,0,2,true,car);
 assert.equal(tipOffset(),bent);
 reduced=true;
 model.update(dt,0,2,true,car);
 assert.equal(tipOffset(),0);
 model.update(dt,0,3,false,{...car,pose:'sit',seatBlend:1});
 assert.equal(hair.morphTargetInfluences[0],1);
 assert.ok(hair.morphTargetInfluences.slice(1).every(weight=>weight===0));
 model.resetMotion();
 assert.equal(tipOffset(),0);
});
