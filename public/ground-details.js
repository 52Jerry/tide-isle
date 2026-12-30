import * as THREE from './vendor/three.module.js';
import {groundHeight} from './natural-world.js?v=assets-v4312';
import {random} from './natural-materials.js?v=assets-v4312';
import {bakeGroundOcclusion} from './ground-occlusion.js?v=assets-v4312';

export function addGroundDetails(scene){
  const roots=scene.children.filter(o=>o.userData.cameraObstacle),rand=random(2871),dummy=new THREE.Object3D(),tint=new THREE.Color();
  bakeGroundOcclusion(scene.getObjectByName('rolling-grass-terrain'),roots);
  const leafShape=new THREE.Shape();leafShape.moveTo(0,-1);leafShape.bezierCurveTo(.7,-.3,.7,.6,0,1);leafShape.bezierCurveTo(-.7,.4,-.7,-.3,0,-1);
  const trees=roots.filter(o=>o.name==='branching-tree'),fallen=new THREE.InstancedMesh(new THREE.ShapeGeometry(leafShape,3),new THREE.MeshStandardMaterial({color:0xc5a16d,roughness:1,side:THREE.DoubleSide}),trees.length*7);let index=0;
  for(const root of roots){
    const tree=root.name==='branching-tree';
    if(tree)for(let i=0;i<7;i++){
      const angle=rand()*Math.PI*2,radius=.25+rand()*.95,x=root.position.x+Math.cos(angle)*radius,z=root.position.z+Math.sin(angle)*radius;
      dummy.position.set(x,groundHeight(x,z)+.025,z);dummy.rotation.set(-Math.PI/2,0,rand()*Math.PI*2);dummy.scale.set(.035+rand()*.035,.055+rand()*.045,1);dummy.updateMatrix();fallen.setMatrixAt(index,dummy.matrix);tint.setRGB(.65+rand()*.35,.67+rand()*.25,.5+rand()*.25);fallen.setColorAt(index++,tint);
    }
  }
  fallen.name='scattered-fallen-leaves';fallen.receiveShadow=true;scene.add(fallen);
}
