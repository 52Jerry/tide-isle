import * as THREE from './vendor/three.module.js';
import {CONNECTORS,keepsApproachesClear} from './architecture-spec.mjs?v=assets-v4312';
import {terrainHeight,meadowContains} from './natural-world.js?v=assets-v4312';
import {createConnectionSurface,createTriangleHeightQuery} from './connection-surface.mjs?v=assets-v4312';
import {mainPavingHeight,mainPavingContains,innerPavingSouthEdge,PAVING_TOP} from './paving-network.js?v=assets-v4312';
import {restSurfaceHeight,restSurfaceContains} from './rest-surfaces.js?v=assets-v4312';
import {foundationHeight,foundationContains,gardenFoundationFrontZ} from './foundation-surfaces.js';
import {cutFlatPaving} from './paving-cutout.js';

function distanceToSegment(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);}
const paths=CONNECTORS.map(path=>({...path,curve:new THREE.CatmullRomCurve3(path.points.map(([x,z])=>new THREE.Vector3(x,0,z)))}));
const samples=paths.map(p=>({...p,points:p.curve.getPoints(48).map(v=>[v.x,v.z])}));
let surfaces;
// The two-metre garden path folds inward if a ribbon follows the tight turn.
// Its rounded outer edge keeps the approved walking corridor and joins the
// exact southern edge of the existing road, with no coincident paving faces.
const GARDEN_RIM=[
 [6.722,6.99],[6.739,7.13],[6.748,7.29],[6.748,7.40],[6.733,7.57],
 [6.706,7.70],[6.666,7.81],[6.621,7.913],[6.574,8.00],[6.505,8.10],
 [6.413,8.20],[6.294,8.30],[6.162,8.376],[6.010,8.45],[5.899,8.48],
 [5.802,8.501],[5.658,8.509],[5.517,8.499],[5.397,8.477],[5.288,8.45],
 [5.156,8.40],[5.033,8.343],[4.958,8.30],[4.796,8.20],[4.648,8.10],
 [4.505,8.00],[4.430,7.948],[4.370,7.902],[4.342,7.861],[4.336,7.830],
 [4.352,7.801],[4.400,7.720],[4.433,7.660],
];
function createGardenConnection(){
 const path=[...innerPavingSouthEdge(4.467,6.705),...GARDEN_RIM];
 // Stop at the foundation's level top. The bevel may sit below the paving,
 // but two level materials should never occupy the same patch.
 const frontZ=gardenFoundationFrontZ(),outline=[];
 for(let i=0;i<path.length;i++){
  const point=path[i],previous=path[(i+path.length-1)%path.length];
  const inside=point[1]>=frontZ,previousInside=previous[1]>=frontZ;
  if(inside!==previousInside){
   const fraction=(frontZ-previous[1])/(point[1]-previous[1]);
   outline.push([previous[0]+fraction*(point[0]-previous[0]),frontZ]);
  }
  if(inside)outline.push(point);
 }
 const shape=new THREE.Shape(outline.map(([x,z])=>new THREE.Vector2(x,-z)));
 const geometry=new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2).translate(0,PAVING_TOP,0);
 const positions=geometry.attributes.position.array,indices=geometry.index.array;
 const uvs=new Float32Array(positions.length/3*2);
 for(let i=0;i<positions.length/3;i++)uvs.set([positions[i*3]/2,positions[i*3+2]/2],i*2);
 geometry.dispose();
 return {positions,uvs,indices,height:createTriangleHeightQuery({positions,indices})};
}
const connectionSurfaces=()=>surfaces??=paths.map(path=>path.key==='garden'?createGardenConnection():
 createConnectionSurface({curve:path.curve,width:path.width,height:(x,z)=>Math.max(PAVING_TOP,terrainHeight(x,z)+.020)}));
export function keepsCirculationClear(x,z,radius=0){return keepsApproachesClear(x,z,radius)&&!samples.some(p=>p.points.some((a,i)=>i&&distanceToSegment(x,z,p.points[i-1],a)<p.width/2+radius));}
export function pavedGroundContains(x,z,radius=0){
 return foundationContains(x,z,radius)||mainPavingContains(x,z,radius)||restSurfaceContains(x,z,radius)||connectionSurfaces().some(surface=>surface.height.contains(x,z,radius));
}
export function keepsPlantingClear(x,z,radius=0){return meadowContains(x,z,radius)&&keepsApproachesClear(x,z,radius)&&!pavedGroundContains(x,z,radius);}
export function walkSurfaceHeight(x,z){
 const base=terrainHeight(x,z),main=mainPavingHeight(x,z);
 const floor=foundationHeight(x,z);
 let spur=-Infinity;for(const surface of connectionSurfaces()){const y=surface.height(x,z);if(y!==null)spur=Math.max(spur,y);}
 return Math.max(base,main??-Infinity,spur,restSurfaceHeight(x,z)??-Infinity,floor??-Infinity);
}
export function addConnections(scene,material,cutouts={}){
 return connectionSurfaces().map((surface,index)=>{
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(surface.positions,3));
  geometry.setAttribute('uv',new THREE.BufferAttribute(surface.uvs,2));
  geometry.setIndex(new THREE.BufferAttribute(surface.indices,1));
  geometry.computeVertexNormals();
  const key=paths[index].key;
  if(cutouts[key])cutFlatPaving(geometry,cutouts[key],PAVING_TOP);
  const coast=key==='lighthouse';
  const paving=coast?lighthousePavingOverlay(material):material;
  const mesh=new THREE.Mesh(geometry,paving);
  mesh.name=coast?'lighthouse-entrance-path':'accessible-entrance-path';
  mesh.receiveShadow=true;
  scene.add(mesh);
  return mesh;
 });
}

function lighthousePavingOverlay(source){
 const material=source.clone();
 material.onBeforeCompile=source.onBeforeCompile;
 material.customProgramCacheKey=source.customProgramCacheKey;
 // Keep the connector above the lighthouse porch and the main paving at
 // equal height, with a constant depth bias at every viewing angle.
 material.polygonOffset=true;
 material.polygonOffsetFactor=0;
 material.polygonOffsetUnits=-168;
 return material;
}
