import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {leafGeometry} from '../dist/plant-geometry.js';
import {createNaturalMaterials} from '../dist/natural-materials.js';
test('a native canvas failure after PBR decode releases every partially initialized texture',async t=>{
 const original=globalThis.document,error=new Error('canvas unavailable'),textures=[];t.after(()=>{globalThis.document=original});globalThis.document={createElement(){return{getContext(){throw error}}}};
 const assets={async texture(){const texture=new THREE.Texture();texture.userData.disposals=0;texture.addEventListener('dispose',()=>texture.userData.disposals++);textures.push(texture);return texture;}};
 await assert.rejects(createNaturalMaterials({},{assets}),e=>e===error);assert.equal(textures.length,21);assert.ok(textures.every(texture=>texture.userData.disposals===1));
});


test('leaf light uses the shadowed sun and leaf outlines keep the existing triangle budget',async t=>{
 const previous=globalThis.document;
 t.after(()=>{globalThis.document=previous;});
 const noop=()=>{},context=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(target,key)=>target[key]??noop});
 globalThis.document={createElement:()=>({getContext:()=>context})};
 const assets={texture:async()=>new THREE.Texture()};
 const materials=await createNaturalMaterials({}, {assets});
 t.after(()=>materials.dispose());

 const build=material=>{
  const shader={uniforms:{},vertexShader:'#include <begin_vertex>\n#include <project_vertex>\n#include <worldpos_vertex>',fragmentShader:'#include <lights_fragment_begin>'};
  material.onBeforeCompile(shader);
  assert.match(shader.vertexShader,/islandWind/);
  return shader;
 };
 const leaf=materials.foliage(0x668875);
 const light=build(leaf).fragmentShader,sun=light.indexOf('getDirectionalLightInfo( directionalLight, directLight );');
 const shadow=light.indexOf('directLight.color *=',sun),transmission=light.indexOf('float leafBack',sun);
 assert.ok(sun>=0&&shadow>sun&&transmission>shadow);
 assert.ok(light.slice(transmission).includes('material.diffuseColor*directLight.color'));
 assert.doesNotMatch(build(materials.grass).fragmentShader,/leafBack/);
 assert.notEqual(leaf.customProgramCacheKey(),materials.grass.customProgramCacheKey());

 const crown=materials.foliage(0x668875,{crown:true}),crownShader=build(crown);
 assert.equal(materials.foliage(0x668875,{crown:true}),crown);
 assert.equal(crown.map,leaf.map);
 assert.equal(crown.transparent,false);
 assert.notEqual(crown.customProgramCacheKey(),leaf.customProgramCacheKey());
 assert.match(crownShader.vertexShader,/modelViewMatrix\*instanceMatrix\[3\]/);
 assert.match(crownShader.vertexShader,/breezeRoot=\(modelMatrix\*instanceMatrix\[3\]\).xz/);
 assert.match(crownShader.vertexShader,/mvPosition.xyz\+=\(viewMatrix\*vec4\(coastalBend,0.\)\).xyz/);
 assert.match(crownShader.vertexShader,/worldPosition.xyz\+=coastalBend/);
 assert.doesNotMatch(build(leaf).vertexShader,/closeCanopy/);
 for(const mode of ['third','portrait','rest','first','overview','follow']){
  materials.setCanopyView(mode);
  assert.equal(crownShader.uniforms.closeCanopy.value,Number(['third','portrait','rest'].includes(mode)));
 }

 const p=leafGeometry.attributes.position,indices=leafGeometry.index.array;
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
 assert.equal(indices.length/3,20);
 for(let i=0;i<indices.length;i+=3){
  a.fromBufferAttribute(p,indices[i]);b.fromBufferAttribute(p,indices[i+1]).sub(a);c.fromBufferAttribute(p,indices[i+2]).sub(a);
  assert.ok(b.cross(c).lengthSq()>1e-8);
 }
});
