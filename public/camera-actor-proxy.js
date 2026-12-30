import * as THREE from './vendor/three.module.js';
// A low-detail CPU raycast proxy follows the rendered companion. It is never
// added to the scene and does not change the avatar's materials or draw calls.
export function createCameraActorProxy(avatar){
 const mesh=new THREE.Mesh(new THREE.CapsuleGeometry(.85,1.6,4,8),new THREE.MeshBasicMaterial({side:THREE.DoubleSide})),position=new THREE.Vector3();mesh.visible=false;mesh.userData.cameraActorProxy=true;let disposed=false;
 return{mesh,sync(){if(disposed)return;avatar.getWorldPosition(position);mesh.position.copy(position);mesh.position.y+=1.6;mesh.updateMatrixWorld(true);},dispose(){if(disposed)return;disposed=true;mesh.geometry.dispose();mesh.material.dispose();}};
}
