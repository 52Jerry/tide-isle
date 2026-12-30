import * as THREE from './vendor/three.module.js';
import {terrainHeight} from './natural-world.js?v=assets-v4312';
import {roundedBox} from './soft-geometry.js?v=assets-v4312';
import {batchStaticChildren} from './static-mesh-batch.js?v=assets-v4312';

// Paving and foundations use actual mesh hits. The island terrain shares its
// triangles with terrainHeight, so each furniture foot can sample it directly.
export function createFurnitureSurface(scene,{paving,floor,terrain}={}){
 const receivers=[];
 const surfaces=new Set(['rolling-grass-terrain','garden-side-rest-area','seaside-bench-rest-pad','lighthouse-entrance-path']);
 scene.updateMatrixWorld(true);
 scene.traverse(mesh=>{
  if(!mesh.isMesh||mesh===terrain)return;
  const {material,name}=mesh;
  if(surfaces.has(name)||material===paving||material===floor||material.name==='lighthouse-foundation-stone')receivers.push(mesh);
 });
 const ray=new THREE.Raycaster(),origin=new THREE.Vector3(),down=new THREE.Vector3(0,-1,0);ray.far=4;
 return(x,z)=>{
  ray.set(origin.set(x,1,z),down);
  const surface=ray.intersectObjects(receivers,false)[0]?.point.y;
  if(surface===undefined)return terrainHeight(x,z);
  return terrain?Math.max(surface,terrainHeight(x,z)):surface;
 };
}
function mesh(parent,geometry,material,x,y,z){const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
function box(parent,w,h,d,material,x,y,z){return mesh(parent,roundedBox(w,h,d,undefined,Math.min(w,h,d)<.18?2:3),material,x,y,z);}

export function createStreetBench({x,z,rotation=0,surfaceHeight,timber,metal}){
 const group=new THREE.Group();group.name='street-bench';group.userData.portraitObstacle=true;group.position.set(x,0,z);group.rotation.y=rotation;
 const world=(dx,dz)=>({x:x+Math.cos(rotation)*dx+Math.sin(rotation)*dz,z:z-Math.sin(rotation)*dx+Math.cos(rotation)*dz});
 const feet=[];for(const dx of[-.6,.6])for(const dz of[-.25,.25]){
  const heights=[];for(const ox of[-.055,0,.055])for(const oz of[-.055,0,.055]){const p=world(dx+ox,dz+oz);heights.push(surfaceHeight(p.x,p.z));}feet.push({dx,dz,low:Math.min(...heights),high:Math.max(...heights)});
 }
 group.userData.groundContacts=feet.map(({dx,dz})=>({...world(dx,dz),radius:.28,strength:.34}));
 const top=Math.max(...feet.map(f=>f.high))+.45;group.position.y=top-.58;
 for(let i=0;i<3;i++)box(group,1.7,.09,.2,timber,0,.535,(i-1)*.25);
 for(const y of[.78,1.04])box(group,1.7,.19,.095,timber,0,y,-.37);
 for(const dx of[-.6,.6]){box(group,.11,.08,.75,metal,dx,.46,-.04);box(group,.07,.60,.07,metal,dx,.74,-.40);}
 for(const f of feet){const bottom=f.low-.012,upper=top-.12+.015;box(group,.11,upper-bottom,.11,metal,f.dx,(bottom+upper)/2-group.position.y,f.dz);}
 batchStaticChildren(group);return group;
}
export function createStreetLamp({x,z,surfaceHeight,metal,white,blue}){
 const group=new THREE.Group();group.name='street-lamp';group.userData.portraitObstacle=true;const heights=[surfaceHeight(x,z)];for(let i=0;i<8;i++){const a=i*Math.PI/4;heights.push(surfaceHeight(x+Math.cos(a)*.075,z+Math.sin(a)*.075));}group.position.set(x,Math.min(...heights)-.012,z);
 group.userData.groundContacts=[{x,z,radius:.26,strength:.32}];
 mesh(group,new THREE.CylinderGeometry(.055,.075,2.4,8),metal,0,1.2,0);box(group,.58,.18,.48,white,0,2.45,0).rotation.y=.1;mesh(group,new THREE.CylinderGeometry(.18,.22,.1,10),blue,0,2.58,0);return group;
}
