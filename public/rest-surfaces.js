import * as THREE from './vendor/three.module.js';
import {createTriangleHeightQuery} from './connection-surface.mjs?v=assets-v4312';
import {PAVING_TOP} from './paving-network.js?v=assets-v4312';

export const REST_AREAS=Object.freeze({garden:{name:'garden-side-rest-area',x:2.3,z:4.4,rx:1.2,rz:1.05},coast:{name:'seaside-bench-rest-pad',x:18.2,z:2.8,rx:1.65,rz:1.65}});
// Join the rest pad to the east road, lighthouse entrance and outer loop.
// Keep the new edge inside their shared footprint except at the narrow joins.
const LIGHTHOUSE_JOIN=[
 [18.47,1.16],[19.65,1.16],[20.60,2.58],[20.64,3.05],[20.40,3.72],
 [20.14,3.97],[19.86,4.04],[19.50,4.04],[19.23,3.99],[19.48,2.59],
 [19.11,1.85],[18.68,1.43],
];
const surfaces=new Map();
function surface(key){
 if(surfaces.has(key))return surfaces.get(key);
 const spec=REST_AREAS[key],geometry=new THREE.CircleGeometry(1,48);geometry.rotateX(-Math.PI/2);geometry.scale(spec.rx,1,spec.rz);geometry.translate(spec.x,PAVING_TOP,spec.z);
 let positions=geometry.attributes.position.array,indices=geometry.index.array;
 if(key==='coast'){
  const join=new THREE.ShapeGeometry(new THREE.Shape(LIGHTHOUSE_JOIN.map(([x,z])=>new THREE.Vector2(x,-z))));
  join.rotateX(-Math.PI/2);join.translate(0,PAVING_TOP,0);
  const joinPositions=join.attributes.position.array,joinIndices=join.index.array,vertexOffset=positions.length/3;
  const combinedPositions=new Float32Array(positions.length+joinPositions.length),combinedIndices=new Uint16Array(indices.length+joinIndices.length);
  combinedPositions.set(positions);combinedPositions.set(joinPositions,positions.length);
  combinedIndices.set(indices);combinedIndices.set(joinIndices.map(index=>index+vertexOffset),indices.length);
  positions=combinedPositions;indices=combinedIndices;join.dispose();
 }
 const uvs=new Float32Array(positions.length/3*2);
 for(let i=0;i<positions.length/3;i++)uvs.set([positions[i*3]/2,positions[i*3+2]/2],i*2);
 const result={positions,indices,uvs,height:createTriangleHeightQuery({positions,indices})};geometry.dispose();surfaces.set(key,result);return result;
}
export function restSurfaceHeight(x,z){let height=null;for(const key of Object.keys(REST_AREAS)){const y=surface(key).height(x,z);if(y!==null)height=Math.max(height??-Infinity,y);}return height;}
export function restSurfaceContains(x,z,radius=0){return Object.keys(REST_AREAS).some(key=>surface(key).height.contains(x,z,radius));}
export function addRestArea(scene,key,material){
 const spec=REST_AREAS[key],existing=scene.getObjectByName(spec.name);if(existing)return existing;
 // The paved surfaces share a height and finish. Bias only the depth test so
 // overlap does not flicker or introduce a step in the walking surface.
 if(key==='coast'){const source=material;material=source.clone();material.onBeforeCompile=source.onBeforeCompile;material.customProgramCacheKey=source.customProgramCacheKey;material.polygonOffset=true;material.polygonOffsetFactor=-1;material.polygonOffsetUnits=-1;}
 const data=surface(key),geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(data.positions,3));geometry.setAttribute('uv',new THREE.BufferAttribute(data.uvs,2));geometry.setIndex(new THREE.BufferAttribute(data.indices,1));geometry.computeVertexNormals();
 const mesh=new THREE.Mesh(geometry,material);mesh.name=spec.name;mesh.receiveShadow=true;scene.add(mesh);return mesh;
}
