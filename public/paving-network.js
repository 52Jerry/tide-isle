import * as THREE from './vendor/three.module.js';
import {createTriangleHeightQuery} from './connection-surface.mjs?v=assets-v4312';
import {cutFlatPaving} from './paving-cutout.js';

export const PAVING_TOP=.34;
const SPOKE_THICKNESS=.035;
let records,innerSouthEdge;
function mainPaving(){
 if(records)return records;
 const source=[];
 for(const [id,ox,oz,ix,iz,segments]of[['inner',12.4,8.15,10.05,5.87,80],['outer',23,16.7,20.6,14.4,96]]){
  const outline=new THREE.Shape();outline.absellipse(0,0,ox,oz,0,Math.PI*2,false,0);const hole=new THREE.Path();hole.absellipse(0,0,ix,iz,0,Math.PI*2,true,0);outline.holes.push(hole);
  if(id==='inner')innerSouthEdge=outline.getPoints(segments)
    .filter(point=>point.y<0).map(({x,y})=>[Math.fround(x),Math.fround(-y)]).sort((a,b)=>a[0]-b[0]);
  const g=new THREE.ShapeGeometry(outline,segments);g.rotateX(-Math.PI/2);g.translate(0,PAVING_TOP,0);source.push({id,g,castShadow:false});
 }
 for(const [id,x,z,w,d]of[['east',17,0,11,2.4],['west',-17,0,11,2.4],['north',0,-11.5,2.4,8.6],['south',0,11.7,2.4,8.6]]){
  const g=new THREE.BoxGeometry(w,SPOKE_THICKNESS,d);g.translate(x,PAVING_TOP-SPOKE_THICKNESS/2,z);source.push({id,g,castShadow:true,thickness:SPOKE_THICKNESS});
 }
 records=source.map(({id,g,castShadow,thickness=0})=>{
  const positions=g.attributes.position.array,normals=g.attributes.normal.array,indices=g.index.array,uvs=new Float32Array(g.attributes.uv.array.length);
  for(let i=0;i<positions.length/3;i++)uvs.set([positions[i*3]/2,positions[i*3+2]/2],i*2);
  const record={id,positions,normals,uvs,indices,castShadow,thickness,height:createTriangleHeightQuery({positions,indices})};g.dispose();return record;
 });
 return records;
}

// Use the same tessellated Float32 edge as the visible inner road.
export function innerPavingSouthEdge(fromX,toX){
 mainPaving();
 function at(x){
  const right=innerSouthEdge.findIndex(point=>point[0]>=x);
  const [leftX,leftZ]=innerSouthEdge[right-1],[rightX,rightZ]=innerSouthEdge[right];
  return [x,leftZ+(rightZ-leftZ)*(x-leftX)/(rightX-leftX)];
 }
 return [at(fromX),...innerSouthEdge.filter(([x])=>x>fromX&&x<toX),at(toX)];
}

export function addMainRoads(scene,material,cutouts={}){
 return mainPaving().map(data=>{
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(data.positions,3));g.setAttribute('normal',new THREE.BufferAttribute(data.normals,3));g.setAttribute('uv',new THREE.BufferAttribute(data.uvs,2));g.setIndex(new THREE.BufferAttribute(data.indices,1));
  for(const outline of cutouts[data.id]??[])cutFlatPaving(g,outline,PAVING_TOP);
  const mesh=new THREE.Mesh(g,material);mesh.name='main-paving-'+data.id;mesh.castShadow=data.castShadow;mesh.receiveShadow=true;mesh.userData.pavingThickness=data.thickness;scene.add(mesh);return mesh;
 });
}

export function mainPavingHeight(x,z){
 let top=-Infinity;for(const surface of mainPaving()){const value=surface.height(x,z);if(value!==null)top=Math.max(top,value);}return top===-Infinity?null:top;
}
export function mainPavingContains(x,z,radius=0){return mainPaving().some(surface=>surface.height.contains(x,z,radius));}

// Use actual world XZ on every road, including rotated legacy planes.
export function applyWorldPavingUVs(root,material){
 const point=new THREE.Vector3();root.updateWorldMatrix(true,true);
 root.traverse(mesh=>{if(!mesh.isMesh||mesh.material!==material)return;const p=mesh.geometry.attributes.position,uv=mesh.geometry.attributes.uv;if(!p||!uv)return;
  for(let i=0;i<p.count;i++){point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);uv.setXY(i,point.x/2,point.z/2);}uv.needsUpdate=true;
 });
}
