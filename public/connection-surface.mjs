// The rendered strip and walking support share these Float32 triangles.
export function createConnectionSurface({curve,width,height,steps=64,lanes=6}){
 const stride=lanes+1,positions=new Float32Array((steps+1)*stride*3),uvs=new Float32Array((steps+1)*stride*2),indices=new Uint16Array(steps*lanes*6);
 let cursor=0;
 function triangle(a,b,c){
  const ax=positions[a*3],az=positions[a*3+2],bx=positions[b*3],bz=positions[b*3+2],cx=positions[c*3],cz=positions[c*3+2];
  // Tight bends can fold one side of a ribbon. Its visible top still faces up.
  if((bz-az)*(cx-ax)-(bx-ax)*(cz-az)<0)[b,c]=[c,b];
  indices.set([a,b,c],cursor);cursor+=3;
 }
 for(let i=0;i<=steps;i++){
  const point=curve.getPoint(i/steps),tangent=curve.getTangent(i/steps);
  for(let j=0;j<=lanes;j++){
   const offset=(j/lanes*2-1)*width/2,x=point.x-tangent.z*offset,z=point.z+tangent.x*offset,k=i*stride+j;
   positions.set([x,height(x,z),z],k*3);uvs.set([x/2,z/2],k*2);
  }
 }
 for(let i=0;i<steps;i++)for(let j=0;j<lanes;j++){const k=i*stride+j;triangle(k,k+1,k+stride);triangle(k+1,k+stride+1,k+stride);}
 return{positions,uvs,indices,height:createTriangleHeightQuery({positions,indices})};
}

export function createTriangleHeightQuery({positions,indices}){
 const cells=new Map(),cellSize=.5,key=(x,z)=>x+','+z;
 let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3,x0=Math.min(positions[a],positions[b],positions[c]),x1=Math.max(positions[a],positions[b],positions[c]),z0=Math.min(positions[a+2],positions[b+2],positions[c+2]),z1=Math.max(positions[a+2],positions[b+2],positions[c+2]);
  minX=Math.min(minX,x0);maxX=Math.max(maxX,x1);minZ=Math.min(minZ,z0);maxZ=Math.max(maxZ,z1);
  for(let x=Math.floor(x0/cellSize);x<=Math.floor(x1/cellSize);x++)for(let z=Math.floor(z0/cellSize);z<=Math.floor(z1/cellSize);z++){const id=key(x,z);if(!cells.has(id))cells.set(id,[]);cells.get(id).push(i);}
 }
 function at(x,z){
  if(x<minX||x>maxX||z<minZ||z>maxZ)return null;
  const candidates=cells.get(key(Math.floor(x/cellSize),Math.floor(z/cellSize)));if(!candidates)return null;
  let result=-Infinity;
  for(const i of candidates){
   const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3,ax=positions[a],az=positions[a+2],bx=positions[b],bz=positions[b+2],cx=positions[c],cz=positions[c+2],den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);
   if(Math.abs(den)<1e-12)continue;
   const u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den,v=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den,w=1-u-v;
   if(Math.min(u,v,w)>=-1e-7)result=Math.max(result,u*positions[a+1]+v*positions[b+1]+w*positions[c+1]);
  }
  return result===-Infinity?null:result;
 }
 // Circle/triangle footprint tests share the height query's spatial index.
 // They keep an entire plant clear, including overhanging petals and leaves.
 const seen=new Uint32Array(indices.length/3);let stamp=0;
 at.contains=(x,z,radius=0)=>{
  if(radius<=0)return at(x,z)!==null;
  if(x+radius<minX||x-radius>maxX||z+radius<minZ||z-radius>maxZ)return false;
  stamp=(stamp+1)>>>0;if(!stamp){seen.fill(0);stamp=1;}
  const r2=radius*radius;
  for(let cx=Math.floor((x-radius)/cellSize);cx<=Math.floor((x+radius)/cellSize);cx++)for(let cz=Math.floor((z-radius)/cellSize);cz<=Math.floor((z+radius)/cellSize);cz++){
   const candidates=cells.get(key(cx,cz));if(!candidates)continue;
   for(const i of candidates){
    const id=i/3;if(seen[id]===stamp)continue;seen[id]=stamp;
    const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3,ax=positions[a],az=positions[a+2],bx=positions[b],bz=positions[b+2],dx=positions[c],dz=positions[c+2],area=(bx-ax)*(dz-az)-(bz-az)*(dx-ax);
    if(Math.abs(area)>1e-12){const u=((bx-x)*(dz-z)-(bz-z)*(dx-x))/area,v=((dx-x)*(az-z)-(dz-z)*(ax-x))/area,w=1-u-v;if(Math.min(u,v,w)>=-1e-7)return true;}
    for(let edge=0;edge<3;edge++){const p=indices[i+edge]*3,q=indices[i+(edge+1)%3]*3,ex=positions[q]-positions[p],ez=positions[q+2]-positions[p+2],t=Math.max(0,Math.min(1,((x-positions[p])*ex+(z-positions[p+2])*ez)/(ex*ex+ez*ez||1)));if((x-positions[p]-ex*t)**2+(z-positions[p+2]-ez*t)**2<=r2)return true;}
   }
  }
  return false;
 };
 return at;
}
