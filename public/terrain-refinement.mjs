const triangleEdges=([a,b,c])=>[[a,b],[b,c],[c,a]];
const edgeKey=(a,b)=>a<b?a+':'+b:b+':'+a;

// Refine only the cells at the pond. On the outer boundary, new edge
// vertices stay on the old planes and adjacent triangles share their indices.
export function refineTerrain({positions,uvs,indices,rimSize,sampleHeight,detail}){
 const {minX,maxX,minZ,maxZ,divisions}=detail;
 const selected=new Set(),edges=new Map();
 const getTriangle=offset=>[indices[offset],indices[offset+1],indices[offset+2]];
 for(let offset=0;offset<indices.length;offset+=3){
  const triangle=getTriangle(offset);
  const x=triangle.map(index=>positions[index*3]),z=triangle.map(index=>positions[index*3+2]);
  if(Math.max(...x)<minX||Math.min(...x)>maxX||Math.max(...z)<minZ||Math.min(...z)>maxZ)continue;
  selected.add(offset);
  for(const [a,b] of triangleEdges(triangle)){
   const key=edgeKey(a,b),edge=edges.get(key);
   if(edge)edge.interior=true;
   else edges.set(key,{interior:false,points:null});
  }
 }
 if(!selected.size)return null;

 const originalCount=positions.length/3,extraPositions=[],extraUVs=[];
 function addVertex(a,b,c,u,v,useTerrain){
  const w=1-u-v,blend=(data,size,axis)=>data[a*size+axis]*w+data[b*size+axis]*u+data[c*size+axis]*v;
  const x=blend(positions,3,0),z=blend(positions,3,2);
  const index=originalCount+extraPositions.length/3;
  extraPositions.push(x,useTerrain?sampleHeight(x,z):blend(positions,3,1),z);
  extraUVs.push(blend(uvs,2,0),blend(uvs,2,1));
  return index;
 }
 function edgePoints(a,b){
  const edge=edges.get(edgeKey(a,b));
  if(!edge)return [a,b];
  if(!edge.points){
   const first=Math.min(a,b),last=Math.max(a,b),points=[first];
   for(let step=1;step<divisions;step++)points.push(addVertex(first,last,first,step/divisions,0,edge.interior));
   points.push(last);
   edge.points=points;
  }
  return a<b?edge.points:edge.points.slice().reverse();
 }
 function subdivide([a,b,c]){
  const ab=edgePoints(a,b),ac=edgePoints(a,c),bc=edgePoints(b,c),grid=[],result=[];
  for(let row=0;row<=divisions;row++){
   const line=[];
   for(let column=0;column<=divisions-row;column++){
    if(row===0)line.push(ac[column]);
    else if(column===0)line.push(ab[row]);
    else if(row+column===divisions)line.push(bc[column]);
    else line.push(addVertex(a,b,c,row/divisions,column/divisions,true));
   }
   grid.push(line);
  }
  for(let row=0;row<divisions;row++)for(let column=0;column<divisions-row;column++){
   const next=grid[row+1],line=grid[row];
   result.push(line[column],next[column],line[column+1]);
   if(column<divisions-row-1)result.push(next[column],next[column+1],line[column+1]);
  }
  return result;
 }
 function stitch(triangle){
  const [a,b,c]=triangle;
  if(!edges.has(edgeKey(a,b))&&!edges.has(edgeKey(b,c))&&!edges.has(edgeKey(c,a)))return null;
  const perimeter=triangleEdges(triangle).flatMap(([start,end])=>edgePoints(start,end).slice(0,-1));
  const center=addVertex(a,b,c,1/3,1/3,false),result=[];
  for(let i=0;i<perimeter.length;i++)result.push(center,perimeter[i],perimeter[(i+1)%perimeter.length]);
  return result;
 }

 const ranges=new Map(),triangles=[];
 for(let offset=0;offset<indices.length;offset+=3){
  const triangle=getTriangle(offset),replacement=selected.has(offset)?subdivide(triangle):stitch(triangle);
  if(replacement)ranges.set(offset,[triangles.length,triangles.length+replacement.length]);
  triangles.push(...(replacement||triangle));
 }
 const extraCount=extraPositions.length/3,rimStart=originalCount-rimSize;
 // The beach is sewn to the final ring. Keep its vertices last and retain
 // their exact original positions and indices along the shared edge.
 function remap(index){
  if(index<rimStart)return index;
  return index<originalCount?index+extraCount:index-rimSize;
 }
 function pack(data,extra,width){
  const result=new Float32Array(data.length+extra.length),rim=rimStart*width;
  result.set(data.subarray(0,rim));
  result.set(extra,rim);
  result.set(data.subarray(rim),rim+extra.length);
  return result;
 }
 const Index=originalCount+extraCount>65535?Uint32Array:Uint16Array;
 return {positions:pack(positions,extraPositions,3),uvs:pack(uvs,extraUVs,2),indices:Index.from(triangles,remap),ranges,remap};
}
