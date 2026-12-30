import * as THREE from './vendor/three.module.js';

const FACE_SAMPLES=[[0,0],[-.26,.08],[.26,.08],[-.20,-.13],[.20,-.13]];
const SAMPLE_INTERVAL=.125;
const MOVE_THRESHOLD=.12;
const SETTLE_DISTANCE=.035;
const STILL_STEP=.015;
const SETTLE_TIME=.25;

function fixedCasterMesh(source){
 if(!source.isInstancedMesh)return source;
 // The detached raycast mesh shares the original static data. Its count is
 // independent of the viewer's distance and render quality.
 const mesh=new THREE.InstancedMesh(source.geometry,source.material,0);
 mesh.count=source.count;
 mesh.instanceMatrix=source.instanceMatrix;
 mesh.layers.mask=source.layers.mask;
 mesh.matrixWorldAutoUpdate=false;
 mesh.matrixWorld.copy(source.matrixWorld);
 mesh.computeBoundingSphere();
 return mesh;
}

// Only the supplied static landscape roots contribute. Skip transparent panes
// and the moving windmill sails, which have no fixed set of bounds.
export function createSunVisibilitySampler(roots,sun){
 const casters=[];
 function collect(object){
  if(!object.visible||object.name==='windmill-sails')return;
  if(object.isMesh&&object.castShadow&&!object.isSkinnedMesh&&object.material&&!Array.isArray(object.material)&&!object.material.transparent){
   const box=new THREE.Box3().setFromObject(object);
   if(!box.isEmpty())casters.push({mesh:fixedCasterMesh(object),box});
  }
  for(const child of object.children)collect(child);
 }
 for(const root of roots){root.updateWorldMatrix(true,true);collect(root);}
 const direction=sun.getWorldPosition(new THREE.Vector3()).sub(sun.target.getWorldPosition(new THREE.Vector3())).normalize();
 const downward=direction.clone().negate();
 const side=new THREE.Vector3(direction.z,0,-direction.x).normalize();
 if(!side.lengthSq())side.set(1,0,0);
 const origin=new THREE.Vector3(),lightPoint=new THREE.Vector3(),hitPoint=new THREE.Vector3();
 const towardSun=new THREE.Ray(),raycaster=new THREE.Raycaster(),hits=[];
 // All large local casters end below the lighthouse. Cast from well above
 // the highest roof so one-sided meshes are tested from the light-facing side.
 const reach=24;
 raycaster.far=reach-.035;
 return point=>{
  let visible=0;
  for(const [width,height] of FACE_SAMPLES){
   origin.copy(point).addScaledVector(side,width);
   origin.y+=height;
   towardSun.set(origin,direction);
   lightPoint.copy(origin).addScaledVector(direction,reach);
   raycaster.set(lightPoint,downward);
   const blocked=casters.some(({mesh,box})=>{
    if(!towardSun.intersectBox(box,hitPoint)||hitPoint.distanceToSquared(origin)>reach*reach)return false;
    hits.length=0;
    raycaster.intersectObject(mesh,false,hits);
    return hits.length>0;
   });
   if(!blocked)visible++;
  }
  return visible/FACE_SAMPLES.length;
 };
}

export function createCompanionShade(avatar,sampleVisibility){
 const point=new THREE.Vector3(),sampledPoint=new THREE.Vector3(),observedPoint=new THREE.Vector3();
 let sinceObservation=0,stillTime=0,target=1,applied=1,hasSample=false;
 return {
  update(dt){
   sinceObservation+=dt;
   if(!hasSample||sinceObservation>=SAMPLE_INTERVAL){
    avatar.getEyePosition(point);
    const still=hasSample&&point.distanceToSquared(observedPoint)<=STILL_STEP*STILL_STEP;
    stillTime=still?stillTime+sinceObservation:0;
    sinceObservation=0;
    observedPoint.copy(point);
    const travel=point.distanceToSquared(sampledPoint);
    // Refresh a short last step after settling, without casting for idle sway.
    const settledShortStep=stillTime>=SETTLE_TIME&&travel>=SETTLE_DISTANCE*SETTLE_DISTANCE;
    if(!hasSample||travel>=MOVE_THRESHOLD*MOVE_THRESHOLD||settledShortStep){
     target=sampleVisibility(point);
     sampledPoint.copy(point);
     stillTime=0;
     hasSample=true;
    }
   }
   applied=avatar.setSunVisibility(target,dt);
  },
  reset(){hasSample=false;},
  visibility:()=>applied,
 };
}
