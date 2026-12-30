import {BufferGeometry,Color,Float32BufferAttribute,Mesh,MeshStandardMaterial,Vector3} from './vendor/three.module.js';

const OUTSIDE_PROBE=.012;
const MAX_SEGMENT=.22;
const MIN_RISE=.004;
const SOIL_OVERLAP=.004;

function topBoundary(mesh){
 mesh.updateWorldMatrix(true,false);
 const {position}=mesh.geometry.attributes,index=mesh.geometry.index;
 const vertices=Array.from({length:position.count},(_,i)=>new Vector3().fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld));
 const edges=new Map();
 function countEdge(from,to){
  const key=from<to?from+':'+to:to+':'+from;
  const edge=edges.get(key);
  if(edge)edge.count++;
  else edges.set(key,{from,to,count:1});
 }
 for(let i=0;i<(index?.count??position.count);i+=3){
  const a=index?index.getX(i):i,b=index?index.getX(i+1):i+1,c=index?index.getX(i+2):i+2;
  const first=vertices[a],second=vertices[b],third=vertices[c];
  const normalY=(second.z-first.z)*(third.x-first.x)-(second.x-first.x)*(third.z-first.z);
  if(normalY<=1e-10)continue;
  countEdge(a,b);countEdge(b,c);countEdge(c,a);
 }
 return Array.from(edges.values()).filter(edge=>edge.count===1).map(edge=>[vertices[edge.from],vertices[edge.to]]);
}

function exposedLimit(sample,inside,outside){
 // Follow the point where the space underneath is first covered by a road.
 for(let i=0;i<8;i++){
  const mid=sample((inside.t+outside.t)/2);
  if(mid.exposed)inside=mid;
  else outside=mid;
 }
 return inside;
}

const pointKey=point=>[point.x,point.y,point.z].map(n=>Math.round(n*1e5)).join(',');

export function addPavingEdges(scene,roads,roadMaterial,terrainHeight,walkSurfaceHeight){
 const positions=[],uvs=[],indices=[],seen=new Set();
 function addFace(a,b,useX){
  if(Math.hypot(a.x-b.x,a.z-b.z)<.0001)return;
  const aKey=pointKey(a),bKey=pointKey(b),key=aKey<bKey?aKey+':'+bKey:bKey+':'+aKey;
  if(seen.has(key))return;
  seen.add(key);
  const base=positions.length/3,uA=(useX?a.x:a.z)/2,uB=(useX?b.x:b.z)/2;
  positions.push(a.x,a.y,a.z,a.x,a.bottom,a.z,b.x,b.y,b.z,b.x,b.bottom,b.z);
  uvs.push(uA,a.y/2,uA,a.bottom/2,uB,b.y/2,uB,b.bottom/2);
  indices.push(base,base+1,base+2,base+2,base+1,base+3);
 }
 for(const mesh of roads){
  const thickness=mesh.userData.pavingThickness??0;
  for(const [a,b] of topBoundary(mesh)){
   const dx=b.x-a.x,dz=b.z-a.z,length=Math.hypot(dx,dz);
   if(length<.0001)continue;
   const outwardX=-dz/length*OUTSIDE_PROBE,outwardZ=dx/length*OUTSIDE_PROBE;
   const steps=Math.ceil(length/MAX_SEGMENT),useX=Math.abs(dx)>=Math.abs(dz);
   const sample=t=>{
    const x=a.x+t*dx,z=a.z+t*dz,y=a.y+t*(b.y-a.y)-thickness;
    const floor=Math.max(terrainHeight(x,z),walkSurfaceHeight(x+outwardX,z+outwardZ));
    return {t,x,y,z,bottom:floor-SOIL_OVERLAP,exposed:y-floor>MIN_RISE};
   };
   let previous=sample(0);
   for(let i=1;i<=steps;i++){
    const next=sample(i/steps);
    if(previous.exposed&&next.exposed)addFace(previous,next,useX);
    else if(previous.exposed)addFace(previous,exposedLimit(sample,previous,next),useX);
    else if(next.exposed)addFace(exposedLimit(sample,next,previous),next,useX);
    previous=next;
   }
  }
 }
 if(!indices.length)return null;
 const geometry=new BufferGeometry();
 geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
 geometry.setAttribute('uv',new Float32BufferAttribute(uvs,2));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 const color=(roadMaterial.color?.clone()??new Color(0xb4bec4)).lerp(new Color(0x89969d),.35);
 const material=new MeshStandardMaterial({color,map:roadMaterial.map??null,roughness:.94,normalMap:roadMaterial.normalMap??null});
 if(material.normalMap)material.normalScale.copy(roadMaterial.normalScale).multiplyScalar(.4);
 const sides=new Mesh(geometry,material);
 sides.name='paving-stone-sides';
 sides.receiveShadow=true;
 scene.add(sides);
 return sides;
}
