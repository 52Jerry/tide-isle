import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {GARDEN_POND,POND_OBSTACLE,pondBankPoint,pondDepthAt} from '../dist/pond-site.mjs';
import {createGardenPond} from '../dist/garden-pond.js';
import {terrainHeight} from '../dist/natural-world.js';
import {mainPavingHeight} from '../dist/paving-network.js';
import {isBlocked} from '../dist/vehicle.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';

test('the pond sits below the shoreline and its bank depression clears the surrounding road',()=>{
 const {x,z,waterY}=GARDEN_POND;
 assert.ok(terrainHeight(x,z)<waterY-.15);
 assert.equal(isBlocked(x,z,[POND_OBSTACLE]),true);
 assert.equal(isBlocked(7,8.9,[POND_OBSTACLE]),false);
 for(let i=0;i<96;i++){
  const angle=i/96*2*Math.PI,wet=pondBankPoint(angle,.77),dry=pondBankPoint(angle,1.2);
  assert.ok(terrainHeight(wet.x,wet.z)<waterY-.015);
  assert.ok(terrainHeight(dry.x,dry.z)>waterY+.012);
  for(const ratio of [.2,.5,.78,.98]){
   const point=pondBankPoint(angle,ratio);
   assert.equal(isBlocked(point.x,point.z,[POND_OBSTACLE]),true);
   assert.equal(mainPavingHeight(point.x,point.z),null);
  }
  assert.equal(pondDepthAt(dry.x,dry.z),0);
 }
});

test('the soil anchors the reed roots and stones while the lily pads rest on the pond surface',t=>{
 const stone=new THREE.MeshStandardMaterial(),sky=new THREE.Texture();
 const pond=createGardenPond({height:terrainHeight,stone,reflection:{skyMap:{value:sky},skyRotation:{value:0}}});
 t.after(()=>releaseSceneResources([pond.group],[sky]));
 const reeds=pond.group.getObjectByName('garden-pond-rooted-reeds');
 const pads=pond.group.getObjectByName('garden-pond-floating-leaves');
 const rocks=pond.group.getObjectByName('garden-pond-bank-stones').children;
 const water=pond.group.getObjectByName('garden-pond-water');
 const flowers=pond.group.getObjectByName('garden-pond-lily-centers');
 const petals=pond.group.getObjectByName('garden-pond-lily-petals');
 const matrix=new THREE.Matrix4(),position=new THREE.Vector3(),scale=new THREE.Vector3(),rotation=new THREE.Quaternion();
 assert.equal(rocks.length,3);
 assert.equal(rocks.reduce((total,mesh)=>total+mesh.count,0),20);
 assert.equal(pads.count,9);
 assert.equal(flowers.count,2);
 assert.equal(petals.count,28);
 const color=pads.geometry.attributes.color;
 assert.ok(Math.max(...color.array)-Math.min(...color.array)>.23,'veins and lamina use visibly different values');
 for(const mesh of [reeds,pads,...rocks,flowers,petals]){
  mesh.geometry.computeBoundingBox();
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix);
   matrix.decompose(position,rotation,scale);
   const ground=terrainHeight(position.x,position.z);
   if(mesh===reeds){
    const root=new THREE.Vector3();
    for(const vertex of reeds.geometry.userData.rootVertices){
     root.fromBufferAttribute(reeds.geometry.attributes.position,vertex).applyMatrix4(matrix);
     assert.ok(root.y<terrainHeight(root.x,root.z)-.015);
    }
   }else if(rocks.includes(mesh)){
    assert.ok(position.y+mesh.geometry.boundingBox.min.y*scale.y<ground);
    assert.ok(position.y+mesh.geometry.boundingBox.max.y*scale.y>ground+.015);
   }else if(mesh===pads){
    assert.ok(Math.abs(position.y-water.position.y-.009)<1e-6);
    assert.ok(ground<water.position.y-.05);
   }else{
    const bounds=mesh.geometry.boundingBox.clone().applyMatrix4(matrix);
    assert.ok(ground<water.position.y-.05);
    assert.ok(bounds.max.y-water.position.y<.20,'blooms stay low above the surface');
    if(mesh===flowers)assert.ok(bounds.min.y<=water.position.y&&bounds.max.y>water.position.y);
   }
  }
 }
 pond.update(1);
 assert.equal(water.material.uniforms.time.value,1);
});

test('the pond samples the rendered bed in both axes and releases its own lookup texture',t=>{
 const stone=new THREE.MeshStandardMaterial(),sky=new THREE.Texture();
 const pond=createGardenPond({height:terrainHeight,stone,reflection:{skyMap:{value:sky},skyRotation:{value:0}}});
 let released=false,bedDisposals=0,skyDisposals=0;
 function release(){if(!released){released=true;releaseSceneResources([pond.group]);}}
 t.after(()=>{release();sky.dispose();});
 const water=pond.group.getObjectByName('garden-pond-water');
 const depth=water.material.uniforms.bedDepth.value;
 const {data,width,height}=depth.image;
 const {radius}=water.geometry.parameters;
 const {x,z,radiusX,radiusZ,waterY}=GARDEN_POND;
 assert.equal(depth.format,THREE.RedFormat);
 assert.equal(depth.type,THREE.UnsignedByteType);
 assert.equal(depth.minFilter,THREE.LinearFilter);
 assert.equal(depth.magFilter,THREE.LinearFilter);
 assert.equal(depth.generateMipmaps,false);
 assert.equal(data.byteLength,4096);
 function sample(px,pz){
  const u=((px-x)/radiusX/radius*.5+.5)*width-.5;
  const v=((pz-z)/radiusZ/radius*.5+.5)*height-.5;
  const ix=Math.floor(u),iz=Math.floor(v),dx=u-ix,dz=v-iz;
  const start=iz*width+ix;
  const near=THREE.MathUtils.lerp(data[start],data[start+1],dx);
  const far=THREE.MathUtils.lerp(data[start+width],data[start+width+1],dx);
  return THREE.MathUtils.lerp(near,far,dz)/255*.27-.05;
 }
 assert.ok(sample(x,z)>.19);
 for(let i=0;i<24;i++)for(const ratio of [.70,.86,.91,.94,1.04]){
  const point=pondBankPoint(i/24*Math.PI*2,ratio),actual=waterY-terrainHeight(point.x,point.z);
  const sampled=sample(point.x,point.z);
  assert.ok(Math.abs(sampled-actual)<.006,`bed depth ${sampled} disagrees with terrain ${actual}`);
 }
 depth.addEventListener('dispose',()=>bedDisposals++);
 sky.addEventListener('dispose',()=>skyDisposals++);
 release();
 assert.equal(bedDisposals,1);
 assert.equal(skyDisposals,0);
});
