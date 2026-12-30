import * as THREE from './vendor/three.module.js';

// Root-local bounds of a mesh hierarchy swept through a complete local Z turn.
export function zRotationBounds(root,rotor){
 root.updateWorldMatrix(true,true);const inverse=rotor.matrixWorld.clone().invert(),toRoot=root.matrixWorld.clone().invert().multiply(rotor.matrixWorld),point=new THREE.Vector3(),base=new THREE.Matrix4(),matrix=new THREE.Matrix4(),instance=new THREE.Matrix4();let radius=0,near=Infinity,far=-Infinity;
 rotor.traverse(mesh=>{
  const positions=mesh.geometry?.attributes.position;if(!positions)return;
  base.multiplyMatrices(inverse,mesh.matrixWorld);
  const copies=mesh.isInstancedMesh?mesh.count:1;
  for(let copy=0;copy<copies;copy++){
   if(mesh.isInstancedMesh){mesh.getMatrixAt(copy,instance);matrix.multiplyMatrices(base,instance)}else matrix.copy(base);
   for(let i=0;i<positions.count;i++){point.fromBufferAttribute(positions,i).applyMatrix4(matrix);radius=Math.max(radius,Math.hypot(point.x,point.y));near=Math.min(near,point.z);far=Math.max(far,point.z);}
  }
 });
 return near===Infinity?new THREE.Box3():new THREE.Box3(new THREE.Vector3(-radius,-radius,near),new THREE.Vector3(radius,radius,far)).applyMatrix4(toRoot);
}
