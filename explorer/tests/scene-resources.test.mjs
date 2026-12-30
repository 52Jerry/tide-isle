import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {createCameraRig} from '../dist/camera-rig.js';

test('cleanup disposes instance buffers and shared assets once, including detached cached models',()=>{
 const geometry=new THREE.BoxGeometry(),texture=new THREE.Texture(),material=new THREE.MeshBasicMaterial({map:texture}),scene=new THREE.Scene(),cached=new THREE.Group();
 const a=new THREE.InstancedMesh(geometry,material,2),b=new THREE.InstancedMesh(geometry,[material,material],2);scene.add(a);cached.add(b);
 const counts={geometry:0,material:0,texture:0,instances:0};geometry.addEventListener('dispose',()=>counts.geometry++);material.addEventListener('dispose',()=>counts.material++);texture.addEventListener('dispose',()=>counts.texture++);for(const mesh of[a,b])mesh.addEventListener('dispose',()=>counts.instances++);
 assert.deepEqual(releaseSceneResources([scene,cached,scene],[texture]),{instances:2,geometries:1,textures:1,materials:1});assert.deepEqual(counts,{geometry:1,material:1,texture:1,instances:2});
});

test('shared skeletons release their bone texture once,including material and extra references',()=>{
 const skeleton=new THREE.Skeleton([new THREE.Bone()]);skeleton.computeBoneTexture();const texture=skeleton.boneTexture,geometry=new THREE.BoxGeometry(),material=new THREE.MeshBasicMaterial({map:texture}),root=new THREE.Group();const a=new THREE.SkinnedMesh(geometry,material),b=new THREE.SkinnedMesh(geometry,material);a.bind(skeleton);b.bind(skeleton);root.add(a,b);let skeletonCalls=0,textureCalls=0;const dispose=skeleton.dispose;skeleton.dispose=function(){skeletonCalls++;dispose.call(this);};texture.addEventListener('dispose',()=>textureCalls++);
 assert.deepEqual(releaseSceneResources([root,a],[texture]),{instances:0,geometries:1,textures:1,materials:1});assert.equal(skeletonCalls,1);assert.equal(textureCalls,1);assert.equal(skeleton.boneTexture,null);
});

test('a reusable effect geometry remains owned after its final particle leaves the scene',()=>{
 const root=new THREE.Group(),geometry=new THREE.OctahedronGeometry(.12),material=new THREE.MeshBasicMaterial(),particle=new THREE.Mesh(geometry,material);root.add(particle);root.remove(particle);material.dispose();let calls=0;geometry.addEventListener('dispose',()=>calls++);
 assert.equal(releaseSceneResources([root],[],[geometry]).geometries,1);assert.equal(calls,1);
 const activeGeometry=new THREE.OctahedronGeometry(.12),active=new THREE.Mesh(activeGeometry,new THREE.MeshBasicMaterial());root.add(active);let activeCalls=0;activeGeometry.addEventListener('dispose',()=>activeCalls++);
 assert.equal(releaseSceneResources([root],[],[activeGeometry,activeGeometry]).geometries,1);assert.equal(activeCalls,1);
});

test('owned shadow render targets and filter passes are released for repeated roots',()=>{
 const light=new THREE.DirectionalLight(),root=new THREE.Group(),map=new THREE.WebGLRenderTarget(4,4),pass=new THREE.WebGLRenderTarget(4,4);light.shadow.map=map;light.shadow.mapPass=pass;root.add(light);let maps=0,passes=0;map.addEventListener('dispose',()=>maps++);pass.addEventListener('dispose',()=>passes++);releaseSceneResources([root,light]);assert.equal(maps,1);assert.equal(passes,1);
});

test('third-person broad phase skips distant geometry while keeping a room camera inside its wall',()=>{
 const far=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial());far.position.set(80,0,0);far.updateMatrixWorld(true);let distantRaycasts=0;far.raycast=()=>distantRaycasts++;
 const room=new THREE.Mesh(new THREE.BoxGeometry(4,4,4),new THREE.MeshBasicMaterial());room.position.y=1;room.updateMatrixWorld(true);
 const player={x:0,z:0,y:0,heading:0},rig=createCameraRig({camera:new THREE.OrthographicCamera(),initial:player,cameraBlockers:[far,room]});rig.resize(1280,800);rig.setMode('third');rig.update(1/60,player,true);
 assert.equal(distantRaycasts,0);const eye=rig.getCamera().position;assert.ok(eye.z>-2&&eye.z<0,`camera z=${eye.z}`);assert.ok(Number.isFinite(eye.y));releaseSceneResources([far,room]);
});
