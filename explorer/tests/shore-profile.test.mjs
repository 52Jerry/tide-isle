import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {addTerrain,addNaturalDetails} from '../dist/natural-world.js';
import {createCoastalRockProfiles} from '../dist/coastal-rocks.js';
import {SEA_LEVEL,WATERLINE_STATION,SHORE_SEGMENTS,shorePoint,shoreHeight,shoreWidth,coastRadius,SHORE_PROFILE_GLSL,SHORE_WASH_GLSL,PIER_LANDING,DEEP_WATER_RATIO,WATER_DETAIL_RADIUS} from '../dist/shore-profile.mjs';
import {WORLD_BOUNDS} from '../dist/island-data.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';

function fixture(t,sandMaps={},coastalTime){
 const scene=new T.Scene(),map=new T.Texture();
 const grass=new T.MeshStandardMaterial(),sand=new T.MeshStandardMaterial({map,...sandMaps});
 const terrain=addTerrain({scene,material:color=>color===0?grass:sand,C:{ground:0,sand:1},coastalTime});
 const shore=scene.getObjectByName('sloping-coastal-sand');
 scene.updateMatrixWorld(true);
 t.after(()=>releaseSceneResources([scene]));
 return {terrain,shore,sand};
}

test('the beach starts on the exact terrain edge and drops outside the playable ground',t=>{
 const {terrain,shore}=fixture(t);
 const stride=SHORE_SEGMENTS+1,positions=shore.geometry.attributes.position,ground=terrain.geometry.attributes.position;
 for(let i=0;i<stride;i++){
  const p=new T.Vector3().fromBufferAttribute(positions,i);
  assert.deepEqual(p.toArray(),new T.Vector3().fromBufferAttribute(ground,ground.count-stride+i).toArray());
  for(let k=i+stride;k<positions.count;k+=stride){
   const y=positions.getY(k);
   assert.ok(y<positions.getY(k-stride));
   assert.ok(Math.hypot(positions.getX(k)/WORLD_BOUNDS.walkX,positions.getZ(k)/WORLD_BOUNDS.walkZ)>1);
  }
 }
 const rim=ground.count-stride,rimEdges=[],indices=terrain.geometry.index.array;
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2];
  for(const [first,second] of [[a,b],[b,c],[c,a]]){
   if(first<rim||second<rim)continue;
   assert.equal(Math.abs(first-second),1);
   rimEdges.push(Math.min(first,second)-rim);
  }
 }
 assert.deepEqual(rimEdges.sort((a,b)=>a-b),Array.from({length:SHORE_SEGMENTS},(_,i)=>i));
});

test('the visible beach meets the water and shader foam at the shared profile station',t=>{
 const {shore}=fixture(t),ray=new T.Raycaster();
 assert.equal(shoreHeight(WATERLINE_STATION),SEA_LEVEL);
 assert.match(SHORE_PROFILE_GLSL,new RegExp('shoreWaterline='+String(WATERLINE_STATION).replace('.','\\.')));
 for(let i=0;i<SHORE_SEGMENTS;i++){
  const angle=(i+.5)/SHORE_SEGMENTS*Math.PI*2,{x,z}=shorePoint(angle,WATERLINE_STATION);
  ray.set(new T.Vector3(x,1,z),new T.Vector3(0,-1,0));
  const contact=ray.intersectObject(shore)[0];
  assert.ok(contact);
  assert.ok(Math.abs(contact.point.y-SEA_LEVEL)<.001,`waterline at station ${i} was ${contact.point.y}`);
 }
});

test('the open-water shortcut starts beyond the colour blend and shore waves at every longitude',()=>{
 for(let sector=0;sector<SHORE_SEGMENTS*16;sector++){
  const angle=sector/(SHORE_SEGMENTS*16)*Math.PI*2;
  const ratio=WATER_DETAIL_RADIUS/coastRadius(angle);
  const station=(ratio-1)/shoreWidth(angle)-WATERLINE_STATION;
  assert.ok(ratio>DEEP_WATER_RATIO,'the water must already have its deep colour');
  assert.ok(station>.17,'the water must be outside both the beach chord and the foam envelope');
 }
});

test('missing sand detail maps leave a usable color and roughness transition',t=>{
 const {terrain,shore,sand}=fixture(t);
 const template=()=>({uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>\n#include <roughnessmap_fragment>'});
 const land=template(),beach=template();
 terrain.material.onBeforeCompile(land);shore.material.onBeforeCompile(beach);
 assert.equal(land.uniforms.islandSand.value,sand.map);
 assert.equal(shore.material.map,sand.map);
 assert.match(land.fragmentShader,/sandBlend/);
 assert.equal(land.uniforms.islandSandRoughness.value,sand.roughness);
 assert.equal(land.uniforms.islandSandNormal,undefined);
 assert.equal(land.uniforms.islandSandRoughnessMap,undefined);
 assert.match(beach.fragmentShader,/shoreWetness/);
 assert.match(beach.fragmentShader,/roughnessFactor=mix/);
});

test('the turf rim samples the beach color, relief and roughness with one blend weight',t=>{
 const {terrain,shore,sand}=fixture(t,{normalMap:new T.Texture(),roughnessMap:new T.Texture()});
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>\n#include <normal_fragment_maps>\n#include <roughnessmap_fragment>'};
 terrain.material.onBeforeCompile(shader);
 assert.equal(shader.uniforms.islandSandNormal.value,shore.material.normalMap);
 assert.equal(shader.uniforms.islandSandRoughnessMap.value,shore.material.roughnessMap);
 assert.equal(shader.uniforms.islandSandNormalScale.value,sand.normalScale);
 assert.match(shader.fragmentShader,/normal=normalize\(mix\(normal,sandNormal,sandBlend\)\)/);
 const turf=shader.fragmentShader.indexOf('roughnessFactor=mix(.8,1.,roughnessFactor)');
 const sandBlend=shader.fragmentShader.indexOf('roughnessFactor=mix(roughnessFactor,sandRoughness,sandBlend)');
 assert.ok(turf>=0&&sandBlend>turf,'matte turf keeps the original sand roughness at the shoreline');
});

test('beach wash uses the same metre-scaled crests and live clock as the water',t=>{
 const coastalTime={value:0};
 const {shore,terrain}=fixture(t,{},coastalTime);
 const shader=()=>({uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>\n#include <roughnessmap_fragment>'});
 const beach=shader(),inland=shader();
 shore.material.onBeforeCompile(beach);
 terrain.material.onBeforeCompile(inland);
 assert.equal(beach.uniforms.coastalTime,coastalTime);
 coastalTime.value=1.4;
 assert.equal(beach.uniforms.coastalTime.value,1.4);
 assert.ok(beach.fragmentShader.includes(SHORE_WASH_GLSL));
 assert.match(beach.fragmentShader,/shoreWavePhase\(metres,bend,coastalTime\)/);
 assert.match(SHORE_WASH_GLSL,/6\.\*metres/);
 assert.match(SHORE_PROFILE_GLSL,/dot\(p-start,normalize\(vec2\(-edge\.y,edge\.x\)\)\)/);
 assert.doesNotMatch(inland.fragmentShader,/shoreWaveFoam/);
});

test('shoreline rock profiles keep distinct weathered faces with continuous normals and non-collapsed texture charts',t=>{
 const profiles=createCoastalRockProfiles();
 assert.deepEqual(profiles.map(profile=>profile.name),['slab','crest','shoulders']);
 const {geometry:reference}=profiles[0];
 for(const {geometry} of profiles){
  t.after(()=>geometry.dispose());
  const {position,normal,uv}=geometry.attributes;
  const seamNormals=new Map();
  const vertex=new T.Vector3();
  assert.ok(geometry.index.count/3<=660,'stay within the former per-rock triangle budget');
  if(geometry!==reference)assert.notDeepEqual(position.array,reference.attributes.position.array);
  for(let i=0;i<position.count;i++){
   assert.ok(vertex.fromBufferAttribute(position,i).length()<1.044);
   const key=vertex.toArray().join(',');
   const current=vertex.fromBufferAttribute(normal,i).toArray();
   if(seamNormals.has(key))assert.deepEqual(current,seamNormals.get(key));
   else seamNormals.set(key,current);
  }
  assert.ok(seamNormals.size<position.count,'test must exercise shared edges');
  for(let i=0;i<geometry.index.count;i+=3){
   const a=geometry.index.getX(i),b=geometry.index.getX(i+1),c=geometry.index.getX(i+2);
   const abx=uv.getX(b)-uv.getX(a),aby=uv.getY(b)-uv.getY(a);
   const acx=uv.getX(c)-uv.getX(a),acy=uv.getY(c)-uv.getY(a);
   assert.ok(Math.abs(abx*acy-aby*acx)>.0004);
  }
 }
});

test('all shoreline rocks remain anchored in the rendered beach and clear of the pier',t=>{
 const {terrain,shore,sand}=fixture(t),scene=terrain.parent;
 addNaturalDetails({scene,material:()=>sand,obstacles:[]});
 const batches=scene.getObjectByName('coastal-rocks').children,matrix=new T.Matrix4(),center=new T.Vector3();
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
 assert.equal(batches.reduce((count,batch)=>count+batch.count,0),100);
 const probe=new T.Mesh(batches[0].geometry,sand);
 for(const rocks of batches){
  rocks.geometry.computeBoundingBox();
  probe.geometry=rocks.geometry;
  for(let i=0;i<rocks.count;i++){
   rocks.getMatrixAt(i,matrix);
   const box=rocks.geometry.boundingBox.clone().applyMatrix4(matrix);
   if(box.max.z>PIER_LANDING.z-.2){
    assert.ok(box.min.x>PIER_LANDING.x+PIER_LANDING.width/2||box.max.x<PIER_LANDING.x-PIER_LANDING.width/2);
   }
   center.setFromMatrixPosition(matrix);
   ray.ray.origin.copy(center).y=2;
   const ground=ray.intersectObjects([terrain,shore])[0]?.point.y;
   assert.ok(center.y<ground-.02,'rock center is under the shore surface');
   probe.matrixWorld.copy(matrix);
   const top=ray.intersectObject(probe)[0]?.point.y;
   assert.ok(top>ground+.04,'rock crosses the rendered shore surface');
  }
 }
});
