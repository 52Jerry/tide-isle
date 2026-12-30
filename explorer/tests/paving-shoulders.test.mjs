import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {applyPavingShoulders,createPavingShoulderTexture,SHOULDER_GRID} from '../dist/paving-shoulders.js';
import {addMainRoads,PAVING_TOP} from '../dist/paving-network.js';
import {addConnections,walkSurfaceHeight} from '../dist/island-circulation.js';
import {addRestArea} from '../dist/rest-surfaces.js';
import {createStreetBench,createStreetLamp} from '../dist/street-furniture.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

function sample(texture,x,z,channel){
 const {width,height,cell}=SHOULDER_GRID;
 const col=Math.floor(x/cell+width/2),row=Math.floor(z/cell+height/2);
 return texture.image.data[2*(row*width+col)+channel]/255;
}
const distance=(texture,x,z)=>(sample(texture,x,z,0)-.5)*2*SHOULDER_GRID.range;
const shade=(texture,x,z)=>sample(texture,x,z,1);

test('only the outside perimeter of intersecting paving receives a weathered shoulder',t=>{
 const scene=new T.Scene(),material=new T.MeshStandardMaterial();
 const across=new T.Mesh(new T.BoxGeometry(6,.05,1.2),material);
 const branch=new T.Mesh(new T.BoxGeometry(1.2,.05,6),material);
 scene.add(across,branch);
 const field=createPavingShoulderTexture([across,branch]);
 t.after(()=>releaseSceneResources([scene],[field]));
 assert.ok(distance(field,.25,.65)>.3,'an overlap must stay paved beyond the internal seam');
 assert.ok(distance(field,1.75,.55)>0&&distance(field,1.75,.55)<.09);
 assert.ok(distance(field,1.75,.65)<0&&distance(field,1.75,.65)>-.09);
 assert.ok(distance(field,1.75,1.55)<-.5);
});

test('roads and rest pads share the terrain mask and weathered stone finish',t=>{
 const scene=new T.Scene(),paving=new T.MeshStandardMaterial();
 const terrain=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshStandardMaterial());
 scene.add(terrain);
 const rest=addRestArea(scene,'coast',paving);
 const roads=[...addMainRoads(scene,paving),...addConnections(scene,paving),rest];
 const bench=createStreetBench({x:18.2,z:2.8,rotation:Math.PI/2,surfaceHeight:walkSurfaceHeight,timber:paving,metal:paving});
 const lamp=createStreetLamp({x:19.3,z:4.3,surfaceHeight:walkSurfaceHeight,metal:paving,white:paving,blue:paving});
 scene.add(bench,lamp);
 const field=applyPavingShoulders(terrain,roads,[...bench.userData.groundContacts,...lamp.userData.groundContacts]);
 const shoulderOnly=createPavingShoulderTexture(roads);
 t.after(()=>releaseSceneResources([scene],[field]));
 t.after(()=>shoulderOnly.dispose());
 assert.equal(field.format,T.RGFormat);
 assert.equal(field.image.data.byteLength,655360);
 const currentData=field.image.data,baselineData=shoulderOnly.image.data;
 assert.ok(currentData.every((value,i)=>i%2||value===baselineData[i]),'adding contact leaves paving distances intact');
 for(const x of [17.95,18.45])for(const z of [2.2,3.4]){
  assert.ok(distance(field,x,z)>.30,'contact should land on the existing paved pad');
  assert.ok(shade(field,x,z)>.29,'the shadow reaches the exact rotated foot');
 }
 assert.equal(shade(field,18.2,2.8),0,'the space between the legs is not a solid dark box');
 assert.ok(shade(field,19.3,4.3)>.27,'lamp contact reaches the turf');
 assert.ok(shade(field,19.46,4.3)<shade(field,19.3,4.3),'the contact falls off softly');
 assert.equal(shade(field,19.65,4.3),0);
 assert.ok(distance(field,-4.2,7.05)>.5);
 assert.ok(distance(field,-4.2,5.02)<0);
 assert.ok(distance(field,18.2,2.8)>.5);
 assert.ok(distance(field,19.05,1.32)>.18,'the east road has no turf notch where it meets the turnout');
 assert.ok(distance(field,20.0,3.45)>.45,'the joined path has no inner soil shoulder');
 assert.ok(distance(field,19.3,4.3)<0,'the grass outside the turnout stays visible');
 for(const z of [2.82,3.15,3.45,3.70,3.93,4.11])assert.ok(Math.abs(walkSurfaceHeight(20,z)-PAVING_TOP)<1e-6,z);
 assert.ok(Math.abs(walkSurfaceHeight(19.05,1.32)-PAVING_TOP)<1e-6);
 const compile=material=>{
  const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <map_fragment>'};
  material.onBeforeCompile(shader);
  assert.equal(shader.uniforms.islandPavingShoulder.value,field);
  return shader.fragmentShader;
 };
 assert.match(compile(terrain.material),/dampSoil/);
 assert.doesNotMatch(compile(terrain.material),/stoneDry/);
 assert.match(compile(terrain.material),/diffuseColor\.rgb\*=1\.-pavingAndContact\.g/);
 const paved=compile(paving);
 assert.match(paved,/stoneDry/);
 assert.match(paved,/mossStone/);
 assert.match(paved,/diffuseColor\.rgb\*=1\.-pavingAndContact\.g/);
 assert.equal(compile(rest.material),paved);
 assert.equal(rest.material.polygonOffsetFactor,-1);
 assert.notEqual(paving.customProgramCacheKey(),terrain.material.customProgramCacheKey());
});
