import {Float32BufferAttribute} from './vendor/three.module.js';

const signedDistance=(point,a,b)=>(b[0]-a[0])*(point[2]-a[1])-(b[1]-a[1])*(point[0]-a[0]);
const area=(points)=>Math.abs(points.reduce((sum,point,i)=>{
 const next=points[(i+1)%points.length];
 return sum+point[0]*next[2]-point[2]*next[0];
},0));

function splitPolygon(points,a,b){
 const kept=[],cut=[];
 let previous=points.at(-1),prior=signedDistance(previous,a,b);
 for(const point of points){
  const distance=signedDistance(point,a,b);
  if((prior>=0)!==(distance>=0)){
   const fraction=prior/(prior-distance);
   const intersection=fraction===0?previous:fraction===1?point:previous.map((value,i)=>value+(point[i]-value)*fraction);
   kept.push(intersection);
   cut.push(intersection);
  }
  (distance>=0?kept:cut).push(point);
  previous=point;
  prior=distance;
 }
 return {kept,cut};
}

// Remove the coplanar part covered by a convex foundation. The source arrays
// still back the height queries; only this render geometry is replaced.
export function cutFlatPaving(geometry,outline,height){
 const {position,normal,uv}=geometry.attributes;
 const positions=Array.from(position.array),normals=Array.from(normal.array),uvs=Array.from(uv.array);
 const vertices=Array.from({length:position.count},(_,i)=>{
  const vertex=[position.getX(i),position.getY(i),position.getZ(i),normal.getX(i),normal.getY(i),normal.getZ(i),uv.getX(i),uv.getY(i)];
  vertex.index=i;
  return vertex;
 });
 const minX=Math.min(...outline.map(point=>point[0])),maxX=Math.max(...outline.map(point=>point[0]));
 const minZ=Math.min(...outline.map(point=>point[1])),maxZ=Math.max(...outline.map(point=>point[1]));
 const indices=[],generated=new Map();
 function indexOf(point){
  if(point.index!==undefined)return point.index;
  // A shared triangle edge can be clipped from either direction.
  const key=point.slice(0,3).map(value=>Math.round(value*1e6)).join(',');
  if(generated.has(key))return generated.get(key);
  const index=positions.length/3;
  positions.push(...point.slice(0,3));normals.push(...point.slice(3,6));uvs.push(...point.slice(6));
  generated.set(key,index);
  return index;
 }
 for(let i=0;i<geometry.index.count;i+=3){
  const triangle=[geometry.index.getX(i),geometry.index.getX(i+1),geometry.index.getX(i+2)];
  let remaining=triangle.map(index=>vertices[index]);
  if(remaining.some(point=>Math.abs(point[1]-height)>1e-6)||
    remaining.every(point=>point[0]<minX)||remaining.every(point=>point[0]>maxX)||
    remaining.every(point=>point[2]<minZ)||remaining.every(point=>point[2]>maxZ)){
   indices.push(...triangle);
   continue;
  }
  const outside=[];
  for(let edge=0;edge<outline.length&&remaining.length>=3;edge++){
   const {kept,cut}=splitPolygon(remaining,outline[edge],outline[(edge+1)%outline.length]);
   if(cut.length>=3)outside.push(cut);
   remaining=kept;
  }
  if(remaining.length<3||area(remaining)<1e-9){indices.push(...triangle);continue;}
  for(const piece of outside)for(let j=1;j<piece.length-1;j++){
   const face=[piece[0],piece[j],piece[j+1]];
   if(area(face)>=1e-9)indices.push(...face.map(indexOf));
  }
 }
 geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
 geometry.setAttribute('normal',new Float32BufferAttribute(normals,3));
 geometry.setAttribute('uv',new Float32BufferAttribute(uvs,2));
 geometry.setIndex(indices);
}
