import * as THREE from './vendor/three.module.js';

const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export const GARMENT_DRAPE_REACH=.07;

export function drapedGarmentPoint(x,y,z,side,fore){
 const looseness=1-smooth(.73,1.44,y);
 return {
  x:x+side*looseness,
  y:y+looseness*(side*x+fore*z)*.24,
  z:z+fore*looseness,
 };
}

// Coordinates are in the standing garment frame, before the pelvis is lowered.
export function seatedGarmentPoint(x,y,z){
 const lower=1-smooth(.78,1.25,y),front=smooth(-.05,.25,z);
 // Let the edge fall over the knees while the upper lap stays supported.
 const overhang=smooth(.26,.48,z)*(1-smooth(.78,.98,y));
 return{x:x*(1-.10*lower),y:y+.23*lower-.064*overhang,z:z+.20*lower*front-z*.55*lower*(1-front)-.028*overhang};
}
export function seatedHairPoint(x,y,z){
 const lower=smooth(.35,1.05,-y);
 const outward=2*smooth(-.18,.18,x)-1;
 return{x:x+outward*.075*lower,y,z:z+Math.max(0,-.23-z)*lower};
}

// Bake the GPU morph targets once. Lace, apron seams and ornaments use the
// same transform as the cloth, so they cannot remain behind in the standing pose.
export function bindPoseMorph(root,select,deform,{heightOffset=0,normalFix,additional=[],boundsPadding=0}={}){
 root.updateWorldMatrix(true,true);const inverseRoot=root.matrixWorld.clone().invert(),point=new THREE.Vector3(),bound=[];
 const poses=[deform,...additional];
 root.traverse(mesh=>{
  if(!mesh.isMesh||mesh.isSkinnedMesh||mesh.isInstancedMesh||!select(mesh))return;
  const geometry=mesh.geometry,base=geometry.attributes.position;
  const toRoot=new THREE.Matrix4().multiplyMatrices(inverseRoot,mesh.matrixWorld),toMesh=toRoot.clone().invert();
  const targetGeometry=geometry.clone(),positions=[],normals=[];
  normalFix?.(geometry);
  for(const pose of poses){
   const target=new Float32Array(base.array.length);
   for(let i=0;i<base.count;i++){
    point.fromBufferAttribute(base,i).applyMatrix4(toRoot);
    const next=pose(point.x,point.y+heightOffset,point.z);
    point.set(next.x,next.y-heightOffset,next.z).applyMatrix4(toMesh);
    point.toArray(target,i*3);
   }
   targetGeometry.setAttribute('position',new THREE.Float32BufferAttribute(target,3));
   // Each target owns its normals. computeVertexNormals otherwise reuses the
   // same attribute and changes previously baked poses.
   targetGeometry.deleteAttribute('normal');
   targetGeometry.computeVertexNormals();
   normalFix?.(targetGeometry,geometry);
   positions.push(targetGeometry.attributes.position);
   normals.push(targetGeometry.attributes.normal);
  }
  geometry.morphAttributes.position=positions;
  geometry.morphAttributes.normal=normals;
  geometry.morphTargetsRelative=false;
  mesh.updateMorphTargets();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  geometry.boundingBox.expandByScalar(boundsPadding);
  geometry.boundingSphere.radius+=boundsPadding;
  targetGeometry.dispose();
  bound.push(mesh);
 });
 return{set(...weights){
  for(const mesh of bound)for(let i=0;i<poses.length;i++)mesh.morphTargetInfluences[i]=weights[i]??0;
 },meshes:bound};
}
