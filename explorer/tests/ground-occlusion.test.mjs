import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {bakeGroundOcclusion} from '../dist/ground-occlusion.js';
import {addTerrain,terrainHeight} from '../dist/natural-world.js';
import {ARCHITECTURE} from '../dist/architecture-spec.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';

test('hill contact shading belongs to the actual terrain and preserves all visible and walking triangles',t=>{
 const scene=new T.Scene(),materials=new Map(),material=colour=>{if(!materials.has(colour))materials.set(colour,new T.MeshStandardMaterial());return materials.get(colour);};
 const terrain=addTerrain({scene,material,C:{ground:1,edge:2}}),root=new T.Group();root.name='branching-tree';root.position.set(10.8,terrainHeight(10.8,10.4)-.12,10.4);root.scale.setScalar(1.2);scene.add(root);
 t.after(()=>releaseSceneResources([scene]));const geometry=terrain.geometry,originals=Object.fromEntries(['position','normal','uv'].map(k=>[k,geometry.attributes[k].array.slice()])),indices=geometry.index.array.slice(),objects=scene.children.slice();
 bakeGroundOcclusion(terrain,[root]);assert.equal(terrain.material.vertexColors,true);assert.deepEqual(scene.children,objects,'contact shading must not add another flat surface');
 for(const key of Object.keys(originals))assert.deepEqual(geometry.attributes[key].array,originals[key]);assert.deepEqual(geometry.index.array,indices);
 const p=geometry.attributes.position,c=geometry.attributes.color;let near=1,far=0;
 for(let i=0;i<p.count;i++){const shade=c.getX(i);assert.ok(Number.isFinite(shade)&&shade>=.68&&shade<=1);assert.equal(shade,c.getY(i));assert.equal(shade,c.getZ(i));if(Math.hypot(p.getX(i)-root.position.x,p.getZ(i)-root.position.z)<.65)near=Math.min(near,shade);if(p.getX(i)<-15){assert.equal(shade,1);far++;}}
 assert.ok(near<.9,'the root must receive visible local contact on the hill');assert.ok(far>100,'unrelated terrain stays untouched');
});

test('building contact reaches the foundation edge and follows the scene transforms',t=>{
 const scene=new T.Scene(),terrain=new T.Mesh(new T.PlaneGeometry(20,16,80,64),new T.MeshStandardMaterial());terrain.rotation.x=-Math.PI/2;scene.add(terrain);
 const parent=new T.Group(),root=new T.Group();parent.position.set(1,0,-1);parent.rotation.y=.38;root.userData.place='work';parent.add(root);scene.add(parent);scene.updateMatrixWorld(true);t.after(()=>releaseSceneResources([scene]));
 bakeGroundOcclusion(terrain,[root]);const probe=new T.Vector3(),p=terrain.geometry.attributes.position,c=terrain.geometry.attributes.color,half=ARCHITECTURE.work.floor.w/2;let edge=1,far=0;
 for(let i=0;i<p.count;i++){probe.fromBufferAttribute(p,i).applyMatrix4(terrain.matrixWorld);root.worldToLocal(probe);if(Math.abs(probe.z)<.3&&probe.x>half&&probe.x<half+.3)edge=Math.min(edge,c.getX(i));if(probe.x>half+1){assert.equal(c.getX(i),1);far++;}}
 assert.ok(edge<.9,'the foundation edge lies outside the old small centre decal');assert.ok(far>100);
});
