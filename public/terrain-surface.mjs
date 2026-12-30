import {refineTerrain} from './terrain-refinement.mjs';

// Share immutable vertex data between the rendered mesh and ground queries.
// Sampling the source function again would miss the mesh's planar triangles.
export function createTerrainSurface({radiusX,radiusZ,segments=160,rings=56,coastRadius,sampleHeight,detail}){
 const stride=segments+1,basePositions=new Float32Array((rings+1)*stride*3),baseUVs=new Float32Array((rings+1)*stride*2),Index=(rings+1)*stride>65535?Uint32Array:Uint16Array,baseIndices=new Index(rings*segments*6),tau=Math.PI*2;
 for(let j=0;j<=rings;j++)for(let i=0;i<=segments;i++){
  const angle=i/segments*tau,r=j/rings*coastRadius(angle),x=Math.cos(angle)*radiusX*r,z=-Math.sin(angle)*radiusZ*r,k=j*stride+i;
  basePositions.set([x,sampleHeight(x,z),z],k*3);baseUVs.set([x/3,z/3],k*2);
  if(i<segments&&j<rings)baseIndices.set([k,k+stride,k+1,k+1,k+stride,k+stride+1],(j*segments+i)*6);
 }
 const refined=detail?refineTerrain({positions:basePositions,uvs:baseUVs,indices:baseIndices,rimSize:stride,sampleHeight,detail}):null;
 const positions=refined?.positions??basePositions,uvs=refined?.uvs??baseUVs,indices=refined?.indices??baseIndices;
 const remap=refined?.remap??(index=>index),ranges=refined?.ranges;
 function triangle(x,z,a,b,c){
  a*=3;b*=3;c*=3;const ax=positions[a],az=positions[a+2],bx=positions[b],bz=positions[b+2],cx=positions[c],cz=positions[c+2],den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);
  if(Math.abs(den)<1e-12)return null;
  const u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den,v=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den,w=1-u-v;
  return Math.min(u,v,w)>=-1e-7?u*positions[a+1]+v*positions[b+1]+w*positions[c+1]:null;
 }
 function sampleTriangle(x,z,offset){
  const range=ranges?.get(offset);
  if(!range)return triangle(x,z,remap(baseIndices[offset]),remap(baseIndices[offset+1]),remap(baseIndices[offset+2]));
  for(let index=range[0];index<range[1];index+=3){
   const y=triangle(x,z,indices[index],indices[index+1],indices[index+2]);
   if(y!==null)return y;
  }
  return null;
 }
 function height(x,z){
  const angle=(Math.atan2(-z/radiusZ,x/radiusX)+tau)%tau,sector=Math.floor(angle/tau*segments),ring=Math.min(rings-1,Math.floor(Math.hypot(x/radiusX,z/radiusZ)/coastRadius(angle)*rings));
  for(const di of [0,-1,1])for(const dj of [0,-1,1]){
   const i=(sector+di+segments)%segments,j=ring+dj;if(j<0||j>=rings)continue;const offset=(j*segments+i)*6;
   const a=sampleTriangle(x,z,offset);if(a!==null)return a;
   const b=sampleTriangle(x,z,offset+3);if(b!==null)return b;
  }
  // Queries beyond the mesh can arise in decorative placement; walking stays
  // inside its coast. Keep that existing source-height fallback finite.
  return sampleHeight(x,z);
 }
 return{positions,uvs,indices,height};
}
