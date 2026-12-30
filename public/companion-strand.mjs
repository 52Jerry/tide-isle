import * as THREE from './vendor/three.module.js';

function legacyStrandGeometry(points,widths,depth=.55,fixedFacing=false){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),steps=32,sides=14,frames=curve.computeFrenetFrames(steps,false),vertices=[],indices=[],uvs=[];
  for(let i=0;i<=steps;i++){
    const t=i/steps,p=curve.getPoint(t),f=t*(widths.length-1),j=Math.min(widths.length-2,Math.floor(f)),u=f-j,r=THREE.MathUtils.lerp(widths[j],widths[j+1],u*u*(3-2*u));
    const tangent=curve.getTangent(t),facing=new THREE.Vector3(tangent.y,-tangent.x,0).normalize();
    for(let k=0;k<=sides;k++){const a=k/sides*Math.PI*2,v=fixedFacing?p.clone().addScaledVector(facing,Math.cos(a)*r).addScaledVector(new THREE.Vector3(0,0,-1),Math.sin(a)*r*depth):p.clone().addScaledVector(frames.normals[i],Math.cos(a)*r).addScaledVector(frames.binormals[i],Math.sin(a)*r*depth);vertices.push(v.x,v.y,v.z);uvs.push(k/sides,t);if(i<steps&&k<sides){const n=i*(sides+1)+k;indices.push(n,n+1,n+sides+1,n+1,n+sides+2,n+sides+1);}}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();return g;
}


// Fixed-facing hair narrows only as required by local bend radius; other strands retain their original shape.
function hasInwardSides(vertices,indices,centers,stride){
 for(let i=0;i<indices.length;i+=3){
  const ia=indices[i],ib=indices[i+1],ic=indices[i+2],a=ia*3,b=ib*3,c=ic*3,ca=centers[Math.floor(ia/stride)],cb=centers[Math.floor(ib/stride)],cc=centers[Math.floor(ic/stride)];
  const ux=vertices[b]-vertices[a],uy=vertices[b+1]-vertices[a+1],uz=vertices[b+2]-vertices[a+2],vx=vertices[c]-vertices[a],vy=vertices[c+1]-vertices[a+1],vz=vertices[c+2]-vertices[a+2];
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,rx=(vertices[a]+vertices[b]+vertices[c]-ca.x-cb.x-cc.x)/3,ry=(vertices[a+1]+vertices[b+1]+vertices[c+1]-ca.y-cb.y-cc.y)/3,rz=(vertices[a+2]+vertices[b+2]+vertices[c+2]-ca.z-cb.z-cc.z)/3;
  const scale=Math.sqrt((nx*nx+ny*ny+nz*nz)*(rx*rx+ry*ry+rz*rz));if(scale>1e-18&&nx*rx+ny*ry+nz*rz < -1e-6*scale)return true;
 }
 return false;
}

export function createStrandGeometry(points,widths,depth=.55,fixedFacing=false){
 if(!fixedFacing)return legacyStrandGeometry(points,widths,depth,false);
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),steps=32,sides=14,vertices=[],uvs=[],indices=[],centers=[],radii=[],normals=[],binormals=[],fallback=curve.computeFrenetFrames(steps,false),zAxis=new THREE.Vector3(0,0,-1);
 function radiusAt(t){const h=1/512,a=curve.getPoint(Math.max(0,t-h)),b=curve.getPoint(Math.min(1,t+h)),ta=curve.getTangent(Math.max(0,t-h)),tb=curve.getTangent(Math.min(1,t+h));ta.z=tb.z=0;if(ta.lengthSq()<1e-12||tb.lengthSq()<1e-12)return Infinity;ta.normalize();tb.normalize();const angle=Math.acos(THREE.MathUtils.clamp(ta.dot(tb),-1,1)),distance=Math.hypot(a.x-b.x,a.y-b.y);return angle>1e-6?distance/(2*Math.sin(angle/2)):Infinity;}
 for(let i=0;i<=steps;i++){
  const t=i/steps,p=curve.getPoint(t),f=t*(widths.length-1),j=Math.min(widths.length-2,Math.floor(f)),u=f-j,r=THREE.MathUtils.lerp(widths[j],widths[j+1],u*u*(3-2*u)),tangent=curve.getTangent(t),normal=new THREE.Vector3(tangent.y,-tangent.x,0),binormal=zAxis.clone();
  if(normal.lengthSq()>1e-12)normal.normalize();else{normal.copy(fallback.normals[i]);binormal.copy(fallback.binormals[i]);}
  centers.push(p);normals.push(normal);binormals.push(binormal);radii.push(r);
  for(let k=0;k<=sides;k++){uvs.push(k/sides,t);if(i<steps&&k<sides){const n=i*(sides+1)+k;indices.push(n,n+1,n+sides+1,n+1,n+sides+2,n+sides+1);}}
 }
 function writeSides(){for(let i=0;i<=steps;i++)for(let k=0;k<=sides;k++){const a=k/sides*Math.PI*2,p=centers[i].clone().addScaledVector(normals[i],Math.cos(a)*radii[i]).addScaledVector(binormals[i],Math.sin(a)*radii[i]*depth),n=(i*(sides+1)+k)*3;vertices[n]=p.x;vertices[n+1]=p.y;vertices[n+2]=p.z;}}
 writeSides();
 // Preserve already valid silhouettes exactly; constrain only a folded strand.
 if(hasInwardSides(vertices,indices,centers,sides+1)){
  for(let i=0;i<=steps;i++){let bend=Infinity;for(const offset of[-.5,0,.5])bend=Math.min(bend,radiusAt(THREE.MathUtils.clamp((i+offset)/steps,0,1)));radii[i]=Math.max(.0005,Math.min(radii[i],bend*.85));}
  for(let i=1;i<=steps;i++)radii[i]=Math.min(radii[i],radii[i-1]+centers[i].distanceTo(centers[i-1])*.7);
  for(let i=steps-1;i>=0;i--)radii[i]=Math.min(radii[i],radii[i+1]+centers[i].distanceTo(centers[i+1])*.7);
  writeSides();
 }
 for(const [row,end]of[[0,false],[steps,true]]){const center=vertices.length/3;vertices.push(...centers[row]);uvs.push(.5,row/steps);for(let k=0;k<sides;k++){const a=row*(sides+1)+k;indices.push(center,...(end?[a,a+1]:[a+1,a]));}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();smoothStrandSeams(g);return g;
}

// UV wrap vertices stay separate for mapping, but share the surface normal.
export function smoothStrandSeams(geometry){
 const p=geometry.attributes.position,uv=geometry.attributes.uv,n=geometry.attributes.normal;if(!p||!uv||!n)return geometry;
 const groups=new Map(),sum=new THREE.Vector3(),value=new THREE.Vector3();
 for(let i=0;i<p.count;i++){
  const u=uv.getX(i);if(Math.abs(u)>1e-7&&Math.abs(u-1)>1e-7)continue;
  const key=[p.getX(i),p.getY(i),p.getZ(i),uv.getY(i)].map(x=>Math.round(x*1e6)).join(',');let row=groups.get(key);if(!row)groups.set(key,row={zero:[],one:[]});row[u<.5?'zero':'one'].push(i);
 }
 for(const {zero,one}of groups.values())if(zero.length&&one.length){sum.set(0,0,0);for(const i of [...zero,...one])sum.add(value.fromBufferAttribute(n,i));if(sum.lengthSq()>1e-12){sum.normalize();for(const i of [...zero,...one])n.setXYZ(i,sum.x,sum.y,sum.z);}}
 n.needsUpdate=true;return geometry;
}
