import {petalGeometry,leafGeometry} from './plant-geometry.js?v=assets-v4312';
import * as THREE from './vendor/three.module.js';
import {keepsCirculationClear} from './island-circulation.js?v=assets-v4312';
import {terrainHeight} from './natural-world.js?v=assets-v4312';
import {findPlantingSite} from './planting-sites.mjs?v=assets-v4312';
import {createFlowerContact} from './flower-contact.js';
export const WORLD_COLORS=Object.freeze({white:0xeaf0f4,cream:0xf6e4be,ground:0x729453,edge:0xd6b587,sand:0xe6c990,blue:0x286ac0,deep:0x2c5966,light:0x9bcad6,leaf:0x4f8f5c,glass:0x79b9c2,road:0xe7e1cf,dark:0x37555b,steel:0x728c8a,wood:0xbc986b,coral:0xcf745b,rose:0xdc95af,amber:0xdfae53,teal:0x438e88,lilac:0x927bb7,peach:0xf0ceaa});
export function foliageColor(x,z,blossom=false){const i=Math.abs(Math.round(x*13+z*7));return blossom?[0x617b68,0x78917b,0x526f5d][i%3]:[0x3e5e52,0x557265,0x6b8877,0x819789][i%4];}
export function addFlowerMeadows({scene,C,material,flowerMaterial=material,leafMaterial,obstacles=[]}){
  const clusters=[[-9.7,-6.6],[-3.8,4.3],[10.8,1.7],[-16,-6],[15,-9],[17,4.5],[1.6,-11],[10.5,15.0],[-12,12],[12.4,6.5]];
  const flowers=[];for(let i=0;i<clusters.length;i++){const [x,z]=clusters[i];for(let j=0;j<9;j++){const a=j*2.39996,r=Math.sqrt(j/9)*.92;flowers.push({x:x+Math.cos(a)*r,z:z+Math.sin(a)*r,height:.28+(j%3)*.08,color:(i+j)%4});}}
  const clearFlowers=flowers.filter(f=>keepsCirculationClear(f.x,f.z,.18)).flatMap(f=>{const site=findPlantingSite(f.x,f.z,.18,{obstacles});return site?[{...f,...site}]:[];});flowers.splice(0,flowers.length,...clearFlowers);
  const count=flowers.length,matrix=new THREE.Matrix4(),q=new THREE.Quaternion(),position=new THREE.Vector3(),scale=new THREE.Vector3();
  const stems=new THREE.InstancedMesh(new THREE.CylinderGeometry(.009,.014,1,5),material(0x477c49),count);stems.name='meadow-stems';stems.castShadow=false;
  const hearts=new THREE.InstancedMesh(new THREE.SphereGeometry(.035,8,5),material(0xd7d9ad),count);hearts.name='meadow-flower-centers';
  const petals=[0x9eb6d2,0xc5c9e0,0xe1e9ef,0xaaa7c8].map((color,i)=>{const mesh=new THREE.InstancedMesh(petalGeometry,flowerMaterial(color),flowers.filter(f=>f.color===i).length*6);mesh.name=`meadow-petals-${i}`;mesh.castShadow=false;scene.add(mesh);return mesh;});
  const leaflets=new THREE.InstancedMesh(leafGeometry,leafMaterial||material(0x597d65),count*2);leaflets.name='meadow-flower-leaves';leaflets.castShadow=false;const up=new THREE.Vector3(0,1,0),indices=[0,0,0,0];
  flowers.forEach((f,i)=>{
    const root=terrainHeight(f.x,f.z)-.006;f.root=root;f.firstPetal=indices[f.color];
    q.identity();position.set(f.x,root+f.height/2,f.z);scale.set(1,f.height,1);matrix.compose(position,q,scale);stems.setMatrixAt(i,matrix);
    position.set(f.x,root+.02+f.height,f.z);scale.set(1,.75,1);matrix.compose(position,q,scale);hearts.setMatrixAt(i,matrix);
    for(let leaf=0;leaf<2;leaf++){q.setFromEuler(new THREE.Euler(.7,i*2.4+leaf*Math.PI,.55));position.set(f.x,root-.03+f.height*(.3+leaf*.28),f.z);scale.set(.07,.085,.07);matrix.compose(position,q,scale);leaflets.setMatrixAt(i*2+leaf,matrix);}
    for(let p=0;p<6;p++){const a=p*Math.PI/3;q.setFromAxisAngle(up,a);position.set(f.x,root+.015+f.height,f.z);scale.set(.115,.115,.115);matrix.compose(position,q,scale);petals[f.color].setMatrixAt(indices[f.color]++,matrix);}
  });
  scene.add(stems,hearts,leaflets);[stems,hearts,leaflets,...petals].forEach(mesh=>{mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();});
  // Bounds cover the full bend without rebuilding every frame.
  for(const mesh of[stems,hearts,leaflets,...petals]){mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);if(mesh.boundingSphere)mesh.boundingSphere.radius+=.6;}
  return createFlowerContact({flowers,stems,hearts,leaflets,petals});
}
