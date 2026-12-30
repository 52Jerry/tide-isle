import * as THREE from './vendor/three.module.js';

// A batch's overall box includes empty space between instances. Labels need
// the individual opaque bounds so a doorway or central passage stays open.
export function labelOcclusionBoxes(root){
 root.updateWorldMatrix(true,true);const boxes=[],instance=new THREE.Matrix4(),world=new THREE.Matrix4();
 root.traverse(object=>{
  if(!object.isMesh||!object.userData.labelOccluder)return;
  if(object.userData.labelOcclusionParts){for(const part of object.userData.labelOcclusionParts){world.multiplyMatrices(object.matrixWorld,part.matrix);boxes.push(part.box.clone().applyMatrix4(world));}return;}
  if(!object.isInstancedMesh){boxes.push(new THREE.Box3().setFromObject(object));return;}
  if(!object.geometry.boundingBox)object.geometry.computeBoundingBox();
  for(let i=0;i<object.count;i++){object.getMatrixAt(i,instance);world.multiplyMatrices(object.matrixWorld,instance);boxes.push(object.geometry.boundingBox.clone().applyMatrix4(world));}
 });return boxes;
}
