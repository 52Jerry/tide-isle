import * as THREE from './vendor/three.module.js';
import {CONNECTORS} from './architecture-spec.mjs?v=assets-v4312';
import {keepsCirculationClear} from './island-circulation.js?v=assets-v4312';
import {terrainHeight} from './natural-world.js?v=assets-v4312';
import {findPlantingSite} from './planting-sites.mjs?v=assets-v4312';
import {roundedBox} from './soft-geometry.js?v=assets-v4312';
import {addRestArea} from './rest-surfaces.js?v=assets-v4312';

export function addSampleDistrict(scene,{obstacles=[]}={}){
 if(!scene.getObjectByName('seaside-bench-rest-pad'))addRestArea(scene,'coast',new THREE.MeshStandardMaterial({color:0xc4d1da,roughness:.96}));
 const segments=[],dummy=new THREE.Object3D();
 // The garden entry joins its terrace flush, without decorative curb stones.
 for(const route of CONNECTORS.slice(0,3).filter(route=>route.key!=='garden')){const curve=new THREE.CatmullRomCurve3(route.points.map(([x,z])=>new THREE.Vector3(x,.36,z)));for(let i=0;i<48;i++){const a=curve.getPoint(i/48),b=curve.getPoint((i+1)/48),t=curve.getTangent((i+.5)/48),normal=new THREE.Vector3(-t.z,0,t.x);for(const side of[-1,1])segments.push({p:a.clone().add(b).multiplyScalar(.5).addScaledVector(normal,(route.width/2+.02)*side),length:a.distanceTo(b),yaw:Math.atan2(b.x-a.x,b.z-a.z)});}}
 const curbs=new THREE.InstancedMesh(roundedBox(.09,.075,1,.018,2),new THREE.MeshStandardMaterial({color:0xaebdc9,roughness:.94}),segments.length);curbs.name='sample-district-curbs';segments.forEach((s,i)=>{dummy.position.copy(s.p);dummy.rotation.set(0,s.yaw,0);dummy.scale.set(1,1,s.length*1.03);dummy.updateMatrix();curbs.setMatrixAt(i,dummy.matrix);});curbs.receiveShadow=true;scene.add(curbs);
 const beds=[[-9.8,-3.8],[-8.7,-5.8],[-4.1,-3.8],[1.55,-5.5],[8.95,-5.5],[2.05,2.3],[9.4,4.0],[9.2,6.9],[-6.8,2.2],[1.5,3.6]],leaves=[],blooms=[];
 let seed=271;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<700;i++){const [bx,bz]=beds[i%beds.length],a=random()*Math.PI*2,r=Math.sqrt(random())*.47,px=bx+Math.cos(a)*r,pz=bz+Math.sin(a)*r;if(!keepsCirculationClear(px,pz,.22))continue;const h=.17+random()*.27,site=findPlantingSite(px,pz,.22,{obstacles});if(!site)continue;const {x,z}=site,y=terrainHeight(x,z);leaves.push({x,y:y+h*.48,z,h,angle:a});if(i%5===0)blooms.push({x,y:y+h,z,color:i%3});}
 const leaf=new THREE.SphereGeometry(1,8,5),foliage=new THREE.InstancedMesh(leaf,new THREE.MeshStandardMaterial({color:0x789487,roughness:.98}),leaves.length);foliage.name='district-groundcover';leaves.forEach((l,i)=>{dummy.position.set(l.x,l.y,l.z);dummy.rotation.set(.3,l.angle,-.2);dummy.scale.set(.06,l.h,.025);dummy.updateMatrix();foliage.setMatrixAt(i,dummy.matrix);});foliage.receiveShadow=true;scene.add(foliage);
 const flowers=new THREE.InstancedMesh(new THREE.SphereGeometry(.055,8,5),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95}),blooms.length*5),tint=new THREE.Color();flowers.name='district-flower-petals';blooms.forEach((b,i)=>{for(let p=0;p<5;p++){const a=p/5*Math.PI*2;dummy.position.set(b.x+Math.cos(a)*.045,b.y,b.z+Math.sin(a)*.045);dummy.rotation.set(0,a,0);dummy.scale.set(1,.43,1);dummy.updateMatrix();flowers.setMatrixAt(i*5+p,dummy.matrix);tint.set([0xd6dfea,0xa3b9d5,0xbab7d9][b.color]);flowers.setColorAt(i*5+p,tint);}});scene.add(flowers);
}
