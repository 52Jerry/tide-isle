import * as THREE from './vendor/three.module.js';
import {leafGeometry,blossomGeometry} from './plant-geometry.js?v=assets-v4312';
import {random} from './natural-materials.js?v=assets-v4312';

const UP=new THREE.Vector3(0,1,0);
const bloomTints=[0x9eb5df,0xb3a8d3,0xc2d4ee,0xe0e9ee];
const leafTints=[0x68867c,0x739289,0x7b9985,0x597c77];

export function addGardenPlanting(group){
 const rand=random(4781),stems=[],leaves=[],blooms=[];
 const vector=(x,y,z)=>new THREE.Vector3(x,y,z);

 function stem(start,end,radius){
  const direction=end.clone().sub(start);
  stems.push({
   position:start.clone().lerp(end,.5),
   rotation:new THREE.Quaternion().setFromUnitVectors(UP,direction.clone().normalize()),
   scale:vector(radius,direction.length()+.009,radius)
  });
 }

 function leaf(root,angle,length,rise){
  const blade=vector(Math.cos(angle),rise,Math.sin(angle)).normalize();
  const face=UP.clone().addScaledVector(blade,-blade.y).normalize();
  const right=blade.clone().cross(face);
  leaves.push({
   position:root.clone().addScaledVector(blade,length/2),
   rotation:new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,blade,face)),
   scale:vector(length*.56,length/1.8,length*.43),
   color:leafTints[Math.floor(rand()*leafTints.length)]
  });
 }

 for(const side of [-1,1]){
  for(let i=0;i<8;i++){
   const root=vector(side*(2.24+(rand()-.5)*.18),.885,-1.07+i*.30+(rand()-.5)*.10);
   const crown=root.clone().add(vector((rand()-.5)*.14,.32+rand()*.23,(rand()-.5)*.15));
   const elbow=root.clone().lerp(crown,.58).add(vector((rand()-.5)*.07,0,0));
   stem(root,elbow,.011);
   stem(elbow,crown,.008);
   for(let tier=0;tier<2;tier++){
    const here=tier===0?root.clone().lerp(elbow,.62):elbow.clone().lerp(crown,.38);
    const angle=rand()*Math.PI*2;
    leaf(here,angle,.23+rand()*.12,.30+rand()*.43);
    leaf(here,angle+Math.PI,.21+rand()*.15,.34+rand()*.35);
   }
   const count=4+Math.floor(rand()*3),tint=bloomTints[Math.floor(rand()*bloomTints.length)];
   for(let j=0;j<count;j++){
    const yaw=j*2.4+rand()*.75,spread=j===0?0:.075+rand()*.095;
    const pedicel=crown.clone().add(vector(Math.cos(yaw)*spread,.02+rand()*.095,Math.sin(yaw)*spread));
    stem(crown,pedicel,.0055);
    const size=.81+rand()*.61;
    blooms.push({
     position:pedicel,
     rotation:new THREE.Quaternion().setFromEuler(new THREE.Euler((rand()-.5)*.74,yaw,(rand()-.5)*.78)),
     scale:vector(size,size,size),
     color:rand()<.17?bloomTints[3]:tint
    });
   }
  }

  // Follow the outside of the front column, rooted in the nearby flower bed.
  let previous=vector(side*2.18,.885,.94);
  for(let i=1;i<=24;i++){
   const t=i/24,phase=t*18;
   const reach=.36*(1-THREE.MathUtils.smoothstep(t,0,.18));
   const point=vector(side*(1.79+Math.cos(phase)*.033+reach),.885+t*2.67,.95+Math.sin(phase)*.105);
   stem(previous,point,.014-t*.007);
   if(i%3!==0){
    const angle=(side>0?0:Math.PI)+(i%2===0?1:-1)*(.64+rand()*1.06);
    leaf(point,angle,.13+rand()*.14,.4+rand()*.75);
   }
   previous=point;
  }
 }

 const branchMaterial=new THREE.MeshStandardMaterial({color:0x4b665b,roughness:.92});
 const leafMaterial=new THREE.MeshStandardMaterial({roughness:.87,side:THREE.DoubleSide});
 const bloomMaterial=new THREE.MeshStandardMaterial({roughness:.79,side:THREE.DoubleSide});
 const matrix=new THREE.Matrix4(),color=new THREE.Color();
 for(const [name,geometry,material,items] of [
  ['garden-plant-stems',new THREE.CylinderGeometry(1,1,1,6,1,true),branchMaterial,stems],
  ['garden-plant-leaves',leafGeometry,leafMaterial,leaves],
  ['garden-plant-blossoms',blossomGeometry,bloomMaterial,blooms]
 ]){
  const batch=new THREE.InstancedMesh(geometry,material,items.length);
  batch.name=name;
  batch.castShadow=batch.receiveShadow=true;
  items.forEach((item,i)=>{
   batch.setMatrixAt(i,matrix.compose(item.position,item.rotation,item.scale));
   if(item.color!==undefined)batch.setColorAt(i,color.setHex(item.color));
  });
  batch.computeBoundingBox();
  batch.computeBoundingSphere();
  group.add(batch);
 }
}
