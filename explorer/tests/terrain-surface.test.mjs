import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {createTerrainSurface} from '../dist/terrain-surface.mjs';
import {addTerrain,terrainHeight,groundHeight} from '../dist/natural-world.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {GARDEN_POND,pondBankPoint,POND_TERRAIN_DETAIL} from '../dist/pond-site.mjs';
import {SHORE_SEGMENTS,coastRadius} from '../dist/shore-profile.mjs';

test('indexed ground queries match real triangle ray hits,including sector seams and the center',()=>{
 let sourceCalls=0;const coast=a=>1+.035*Math.sin(a*3)+.018*Math.cos(a*5),surface=createTerrainSurface({radiusX:27.5,radiusZ:21.4,coastRadius:coast,sampleHeight:(x,z)=>{sourceCalls++;return .4+.3*Math.sin(x*.7)*Math.cos(z*.6)}}),geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(surface.positions,3));geometry.setIndex(new T.BufferAttribute(surface.indices,1));const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));mesh.updateMatrixWorld(true);const ray=new T.Raycaster(),samples=[[0,0]];let seed=23117;
 for(let i=0;i<200;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const a=seed/2**32*Math.PI*2;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const r=(.02+.97*seed/2**32)*coast(a);samples.push([Math.cos(a)*27.5*r,-Math.sin(a)*21.4*r])}
 for(const a of [0,1e-10,Math.PI*2-1e-10,Math.PI/2,Math.PI,Math.PI*1.5])for(const r of [.1,.5,.9])samples.push([Math.cos(a)*27.5*r,-Math.sin(a)*21.4*r]);
 const constructionCalls=sourceCalls;for(const [x,z]of samples){ray.set(new T.Vector3(x,10,z),new T.Vector3(0,-1,0));const hit=ray.intersectObject(mesh)[0];assert.ok(hit);assert.ok(Math.abs(hit.point.y-surface.height(x,z))<1e-6,`height mismatch at ${x},${z}`)}assert.equal(sourceCalls,constructionCalls,'inside queries must use the indexed mesh instead of silently falling back to the source function');assert.ok(Number.isFinite(surface.height(90,90)));assert.equal(sourceCalls,constructionCalls+1);releaseSceneResources([mesh]);
});

test('walking queries follow the rendered terrain through the pond and the surrounding path',t=>{
 const scene=new T.Scene();
 const terrain=addTerrain({scene,material:()=>new T.MeshBasicMaterial({side:T.DoubleSide}),C:{ground:0xffffff,edge:0xffffff}});
 t.after(()=>releaseSceneResources([scene]));
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),samples=[];
 for(let i=0;i<64;i++){
  const angle=i/64*Math.PI*2,r=.35+(i%7)*.07;
  samples.push({x:Math.cos(angle)*27.5*r,z:Math.sin(angle)*21.4*r});
 }
 for(let i=0;i<60;i++){
  const angle=i/60*Math.PI*2;
  for(const ratio of [.53,.86,1,1.17,1.32])samples.push(pondBankPoint(angle,ratio));
 }
 for(const {x,z} of samples){
  ray.set(new T.Vector3(x,10,z),new T.Vector3(0,-1,0));
  const hit=ray.intersectObject(terrain)[0];
  assert.ok(hit);
  assert.ok(Math.abs(hit.point.y-terrainHeight(x,z))<1e-6,`height mismatch at ${x},${z}`);
 }

 // A shared index at both ends makes the stitched boundary watertight.
 const edges=new Map(),positions=terrain.geometry.attributes.position,indices=terrain.geometry.index.array;
 const nearPond=index=>positions.getX(index)>2.25&&positions.getX(index)<11.75&&positions.getZ(index)>8.8&&positions.getZ(index)<14.25;
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2];
  for(const [v1,v2] of [[a,b],[b,c],[c,a]]){
   if(!nearPond(v1)||!nearPond(v2))continue;
   const edge=Math.min(v1,v2)*positions.count+Math.max(v1,v2);
   edges.set(edge,(edges.get(edge)??0)+1);
  }
 }
 assert.ok(edges.size>4000);
 for(const count of edges.values())assert.equal(count,2);
});

test('the pond keeps a round waterline while the rest of the terrain retains its original mesh',()=>{
 const options={radiusX:27.5,radiusZ:21.4,segments:SHORE_SEGMENTS,coastRadius,sampleHeight:groundHeight};
 const coarse=createTerrainSurface(options),detailed=createTerrainSurface({...options,detail:POND_TERRAIN_DETAIL});
 assert.equal(coarse.indices.length/3,17920);
 assert.ok(detailed.indices.length/3-coarse.indices.length/3<8000);
 assert.deepEqual(detailed.positions.slice(-(SHORE_SEGMENTS+1)*3),coarse.positions.slice(-(SHORE_SEGMENTS+1)*3));
 for(let x=-20;x<=20;x+=2)for(let z=-16;z<=16;z+=2){
  if(x>1.9&&x<12.2&&z>8.5&&z<14.5)continue;
  assert.equal(detailed.height(x,z),coarse.height(x,z));
 }
 function waterline(angle,height){
  let low=.5,high=1.25;
  for(let i=0;i<24;i++){
   const ratio=(low+high)/2,{x,z}=pondBankPoint(angle,ratio);
   if(height(x,z)<GARDEN_POND.waterY)low=ratio;else high=ratio;
  }
  return pondBankPoint(angle,(low+high)/2);
 }
 let maxCoarse=0,maxDetailed=0;
 for(let i=0;i<360;i++){
  const angle=i/360*Math.PI*2,curve=waterline(angle,groundHeight);
  const old=waterline(angle,coarse.height),next=waterline(angle,detailed.height);
  maxCoarse=Math.max(maxCoarse,Math.hypot(old.x-curve.x,old.z-curve.z));
  maxDetailed=Math.max(maxDetailed,Math.hypot(next.x-curve.x,next.z-curve.z));
 }
 assert.ok(maxDetailed<.025&&maxDetailed<maxCoarse*.1,`waterline error ${maxDetailed}`);
});
