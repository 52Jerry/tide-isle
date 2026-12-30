import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {addFlowerMeadows,WORLD_COLORS as C} from '../dist/world-colors.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {BREEZE_DIRECTION,breezeStrength} from '../dist/coastal-breeze.mjs';
function fixture(t){
 const scene=new T.Scene(),material=()=>new T.MeshBasicMaterial(),contact=addFlowerMeadows({scene,C,material});t.after(()=>releaseSceneResources([scene]));
 const stems=scene.getObjectByName('meadow-stems'),m=new T.Matrix4();stems.getMatrixAt(0,m);const root=new T.Vector3(0,-.5,0).applyMatrix4(m),meshes=scene.children.filter(o=>o.isInstancedMesh),rest=new Map(meshes.map(mesh=>[mesh,mesh.instanceMatrix.array.slice()]));
 return{scene,contact,stems,root,meshes,rest};
}
function instance(mesh,index){const m=new T.Matrix4();mesh.getMatrixAt(index,m);return m;}
function top(f){return new T.Vector3(0,.5,0).applyMatrix4(instance(f.stems,0));}
function closeMatrix(a,b){for(let i=0;i<16;i++)assert.ok(Math.abs(a.elements[i]-b.elements[i])<3e-5,'Flower joints changed relative pose at '+i);}

test('actual flower roots stay planted while heads, petals and leaves bend together away from a visitor',t=>{
 const f=fixture(t),restStem=instance(f.stems,0),parts=[[f.scene.getObjectByName('meadow-flower-centers'),0],[f.scene.getObjectByName('meadow-flower-leaves'),0],[f.scene.getObjectByName('meadow-flower-leaves'),1]];
 for(const mesh of f.meshes.filter(m=>m.name.startsWith('meadow-petals-')))for(let i=0;i<mesh.count;i++){const p=new T.Vector3().setFromMatrixPosition(instance(mesh,i));if(Math.hypot(p.x-f.root.x,p.z-f.root.z)<1e-5)parts.push([mesh,i]);}
 assert.equal(parts.length,9);const joints=parts.map(([mesh,i])=>restStem.clone().invert().multiply(instance(mesh,i))),geometries=f.meshes.map(mesh=>mesh.geometry.attributes.position.array.slice());
 for(let i=0;i<90;i++)f.contact.update(1/60,[{x:f.root.x-.24,z:f.root.z}]);
 const stem=instance(f.stems,0),root=new T.Vector3(0,-.5,0).applyMatrix4(stem);assert.ok(root.distanceTo(f.root)<2e-6);assert.ok(top(f).x-f.root.x>.15);assert.ok(f.contact.diagnostics().active>0);
 parts.forEach(([mesh,i],n)=>closeMatrix(stem.clone().invert().multiply(instance(mesh,i)),joints[n]));f.meshes.forEach((mesh,i)=>assert.deepEqual(mesh.geometry.attributes.position.array,geometries[i]));assert.equal(f.scene.children.length,7,'Contact must reuse the original seven instanced draws');
});

test('flowers fully recover without matrix drift or idle instance uploads after repeated crossings',t=>{
 const f=fixture(t);for(let pass=0;pass<4;pass++){for(let i=0;i<80;i++)f.contact.update(1/60,[{x:f.root.x+(pass%2?-.1:.1),z:f.root.z}]);for(let i=0;i<240;i++)f.contact.update(1/60,[]);}
 assert.equal(f.contact.diagnostics().active,0);for(const mesh of f.meshes)assert.deepEqual(mesh.instanceMatrix.array,f.rest.get(mesh));const uploads=f.contact.diagnostics().uploads;for(let i=0;i<120;i++)f.contact.update(1/60,[]);assert.equal(f.contact.diagnostics().uploads,uploads);
});

test('paused flowers freeze; reduced motion uses a stable contact pose and ignores invalid visitors',t=>{
 const f=fixture(t),point={x:f.root.x-.2,z:f.root.z};f.contact.update(1/60,[point]);const frozen=f.meshes.map(m=>m.instanceMatrix.array.slice());for(let i=0;i<30;i++)f.contact.update(1/60,[],true);f.meshes.forEach((m,i)=>assert.deepEqual(m.instanceMatrix.array,frozen[i]));
 f.contact.update(1/60,[point],false,true);const tip=top(f),uploads=f.contact.diagnostics().uploads;for(let i=0;i<30;i++)f.contact.update(1/60,[point],false,true);assert.ok(top(f).distanceTo(tip)<1e-7);assert.equal(f.contact.diagnostics().uploads,uploads);
 f.contact.update(1/60,[null,{x:NaN,z:0},{x:0,z:Infinity}],false,true);for(const mesh of f.meshes)assert.deepEqual(mesh.instanceMatrix.array,f.rest.get(mesh));
});

test('contact response is consistent at30,60 and120Hz and remains continuous across a root',t=>{
 const samples=[];for(const hz of[30,60,120]){const f=fixture(t),point={x:f.root.x-.24,z:f.root.z};let previous=top(f);for(let i=0;i<hz/2;i++){f.contact.update(1/hz,[point]);const next=top(f);assert.ok(next.distanceTo(previous)<.05);previous=next;}samples.push(top(f));
 for(let i=0;i<hz*2;i++){const x=f.root.x-.24+i/(hz*2)*.48;f.contact.update(1/hz,[{x,z:f.root.z}]);const next=top(f);assert.ok(next.distanceTo(previous)<.055,'Root crossing jumped at'+hz+'Hz');assert.ok(next.y>f.root.y+.14);previous=next;}}
 assert.ok(samples[0].distanceTo(samples[1])<2e-6);assert.ok(samples[1].distanceTo(samples[2])<2e-6);
});

test('multiple visitors bend nearby flowers without disturbing a distant patch',t=>{
 const f=fixture(t),last=f.stems.count-1,far=instance(f.stems,last),other=new T.Vector3(0,-.5,0).applyMatrix4(instance(f.stems,Math.floor(last/2))),visitors=[{x:f.root.x-.2,z:f.root.z},{x:other.x+.2,z:other.z}];
 for(let i=0;i<80;i++)f.contact.update(1/60,visitors);assert.ok(f.contact.diagnostics().active>=2);closeMatrix(instance(f.stems,last),far);
});

test('nearby flowers lean with the shared breeze without moving their roots or refreshing a frozen pose',t=>{
 const f=fixture(t),time=1.2,visitor={x:f.root.x+3,z:f.root.z};
 const dt=1/120,last=f.stems.count-1,far=instance(f.stems,last);
 f.contact.update(dt,[visitor],false,false,time);
 const stem=instance(f.stems,0),planted=new T.Vector3(0,-.5,0).applyMatrix4(stem),lean=top(f).sub(f.root);
 assert.ok(planted.distanceTo(f.root)<2e-6);
 const offset=lean.x*BREEZE_DIRECTION.x+lean.z*BREEZE_DIRECTION.z;
 assert.ok(offset>0&&Math.abs(lean.x*BREEZE_DIRECTION.z-lean.z*BREEZE_DIRECTION.x)<2e-6);
 assert.ok(Math.abs(Math.atan2(offset,lean.y)-.08*breezeStrength(f.root.x,f.root.z,time))<2e-6);
 closeMatrix(instance(f.stems,last),far);
 assert.equal(f.contact.diagnostics().active,0);

 const uploads=f.contact.diagnostics().uploads;
 f.contact.update(dt,[visitor],false,false,time+.001);
 f.contact.update(dt,[visitor],true,false,time+2);
 f.contact.update(dt,[visitor],false,true,time+2);
 assert.equal(f.contact.diagnostics().uploads,uploads);
 closeMatrix(instance(f.stems,0),stem);
 f.contact.update(dt,[visitor],false,false,time+2);
 assert.ok(top(f).sub(f.root).distanceTo(lean)>1e-3);
});
