import * as THREE from './vendor/three.module.js';
import {createCanopyAvoidance} from './camera-canopy.js';

const MAX_FOREGROUND_AREA=.03;
const WALL_MARGIN=.28;
const SHELTER_ANGLES=[0,15,-15,30,-30,45,-45,60,-60,75,-75,90,-90,105,-105,120,-120,150,-150,180];

// The projected tangent rays bound the whole sphere, including a prop that
// falls between the body and frame-edge rays used for physical obstruction.
function visibleSphereSpan(lateral,depth,radius,tan,offset,min,max){
 const denominator=depth*depth-radius*radius;
 const center=lateral*depth/denominator/tan+offset;
 const halfSpan=radius*Math.sqrt(lateral*lateral+denominator)/denominator/tan;
 return Math.max(0,Math.min(max,center+halfSpan)-Math.max(min,center-halfSpan));
}

// Broad phase avoids raycasting every leaf when only a nearby wall can block us.
export function createCameraCollision(objects){
 const blockers=objects.map(object=>{const box=new THREE.Box3().setFromObject(object);if(object.userData.cameraSweepBounds)box.union(object.userData.cameraSweepBounds.clone().applyMatrix4(object.matrixWorld));return{object,box}}),ray=new THREE.Raycaster(),direction=new THREE.Vector3(),point=new THREE.Vector3(),candidate=new THREE.Vector3(),clearanceEye=new THREE.Vector3(),right=new THREE.Vector3(),centreDirection=new THREE.Vector3(),refreshed=new Set(),subjectTarget=new THREE.Vector3();
 const furniture=blockers.filter(({object})=>object.userData.portraitObstacle);
 const worldBlockers=blockers.filter(({object})=>!object.userData.portraitObstacle||object.userData.cameraObstacle);
 const buildingBounds=blockers.filter(({object})=>object.userData.architecture).map(({box})=>box);
 const compositionBlockers=blockers.filter(({object})=>object.userData.cameraCompositionObstacle);
 const foregroundVolumes=[];
 for(const {object} of compositionBlockers)object.traverse(part=>{
  if(!part.isMesh||!part.userData.cameraForeground)return;
  if(!part.geometry.boundingSphere)part.geometry.computeBoundingSphere();
  foregroundVolumes.push(part.geometry.boundingSphere.clone().applyMatrix4(part.matrixWorld));
 });
 const up=new THREE.Vector3(),relative=new THREE.Vector3();
 const shoulder=new THREE.Vector3(),anticipatedShoulder=new THREE.Vector3();
 const architectureParts=new Map();
 let actors=[],actorAngle=0,shoulderYaw=null;
 function foregroundTooLarge(target,eye,frame){
  if(!frame||!foregroundVolumes.length)return false;
  centreDirection.subVectors(eye,target);
  const distance=centreDirection.length();
  centreDirection.normalize();
  right.set(centreDirection.z,0,-centreDirection.x).normalize();
  up.crossVectors(centreDirection,right);
  const {xMin,xMax,xOffset,tanX,tanY}=frame;
  for(const {center,radius} of foregroundVolumes){
   relative.subVectors(center,eye);
   const depth=-relative.dot(centreDirection);
   if(depth+radius<=.1||depth-radius>=distance)continue;
   const x=relative.dot(right),y=relative.dot(up);
   if(depth<=radius+.1){
    const left=(xMin-xOffset)*tanX,right=(xMax-xOffset)*tanX;
    if(x-left*depth < -radius*Math.hypot(1,left)||x-right*depth > radius*Math.hypot(1,right)||
      Math.abs(y)-depth*tanY > radius*Math.hypot(1,tanY))continue;
    return true;
   }
   const width=visibleSphereSpan(x,depth,radius,tanX,xOffset,xMin,xMax);
   const height=visibleSphereSpan(y,depth,radius,tanY,0,-1,1);
   if(width*height>MAX_FOREGROUND_AREA*2*(xMax-xMin))return true;
  }
  return false;
 }
 function refreshActors(){for(const actor of actors){actor.object.updateWorldMatrix(true,false);actor.box.setFromObject(actor.object);}}
 function cameraParts(object){
  if(!object.userData.architecture||object.userData.cameraSweepBounds)return [object];
  if(!architectureParts.has(object))architectureParts.set(object,object.children.flatMap(mesh=>{
   const ranges=mesh.userData.cameraRaycastRanges;
   if(!ranges)return [mesh];
   // The render batch keeps one draw while camera rays test its original parts.
   // These off-scene meshes share the exact positions and indices.
   return ranges.map(({box,start,count})=>{
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',mesh.geometry.attributes.position);geometry.setIndex(mesh.geometry.index);
    geometry.setDrawRange(start,count);geometry.boundingBox=box;geometry.boundingSphere=box.getBoundingSphere(new THREE.Sphere());
    const part=new THREE.Mesh(geometry,mesh.material);part.layers.mask=mesh.layers.mask;part.matrixWorld.copy(mesh.matrixWorld);
    return part;
   });
  }));
  return architectureParts.get(object);
 }
 function hitRay(target,eye,includeActors=false,source=worldBlockers){
  direction.subVectors(eye,target);const distance=direction.length();direction.normalize();ray.set(target,direction);ray.near=.08;ray.far=distance;
  // A segment wholly inside a building still crosses its internal walls and glass.
  const overlaps=box=>box.containsPoint(target)||(ray.ray.intersectBox(box,point)&&point.distanceTo(target)<distance);
  const nearby=source.filter(({box})=>overlaps(box)).map(({object})=>object);
  if(includeActors)for(const{object,box}of actors)if(overlaps(box))nearby.push(object);
  if(!nearby.length)return null;
  for(const object of nearby)if(object.userData.cameraSweepBounds&&!refreshed.has(object)){object.updateWorldMatrix(true,true);refreshed.add(object);}
  const parts=nearby.flatMap(cameraParts);
  const forward=ray.intersectObjects(parts,true)[0];if(forward)return forward;
  // A target inside a room sees the backs of its walls. Check from the eye as
  // well, so front-face-only materials cannot hide an intervening wall.
  direction.negate();ray.set(eye,direction);const reverse=ray.intersectObjects(parts,true)[0];return reverse?{...reverse,distance:distance-reverse.distance}:null;
 }
 function hit(target,eye,clearance=false,subjectHeight=0,frameWidth=0,includeActors=false){
  const viewBlockers=subjectHeight?blockers:worldBlockers;
  let nearest=hitRay(target,eye,includeActors,viewBlockers);
  if(!clearance&&!subjectHeight&&!frameWidth)return nearest;
  centreDirection.subVectors(eye,target).normalize();right.set(centreDirection.z,0,-centreDirection.x).normalize();
  for(const side of clearance?[-1,1]:[]){
   clearanceEye.copy(eye).addScaledVector(right,side*.22);const contact=hitRay(target,clearanceEye,includeActors,viewBlockers);
   if(contact){const distance=point.copy(contact.point).sub(target).dot(centreDirection);if(!nearest||distance<nearest.distance)nearest={...contact,distance};}
  }
  for(const height of subjectHeight?[-subjectHeight,subjectHeight]:[]){
   subjectTarget.copy(target);subjectTarget.y+=height;const contact=hitRay(subjectTarget,eye,includeActors,viewBlockers);
   if(contact){const distance=point.copy(contact.point).sub(target).dot(centreDirection);if(distance>.08&&(!nearest||distance<nearest.distance))nearest={...contact,distance};}
  }
  // The lower body ray reaches the knees. Check both shoes separately
  // against low furniture, including the gaps in a real slatted bench.
  for(const side of subjectHeight&&furniture.length?[-.23,.23]:[]){
   subjectTarget.copy(target).addScaledVector(right,side);
   subjectTarget.y-=1.38;
   const contact=hitRay(subjectTarget,eye,false,furniture);
   if(contact){
    const distance=point.copy(contact.point).sub(target).dot(centreDirection);
    if(distance>.08&&(!nearest||distance<nearest.distance))nearest={...contact,distance};
   }
  }
  // Portraits need space beside the body too: a small prop near the lens can
  // dominate an otherwise unobstructed shot. Only orbit selection uses this.
  for(const side of frameWidth&&compositionBlockers.length?[-1,1]:[])for(const height of subjectHeight?[-subjectHeight,0,subjectHeight]:[0]){
   subjectTarget.copy(target).addScaledVector(right,side*frameWidth);subjectTarget.y+=height;
   const contact=hitRay(subjectTarget,eye,false,compositionBlockers);
   if(contact){const distance=point.copy(contact.point).sub(target).dot(centreDirection);if(distance>.08&&(!nearest||distance<nearest.distance))nearest={...contact,distance};}
  }
  return nearest;
 }
 function adjustThirdPerson(target,eye,minimum,previousEye,anticipatedTarget){
  if(!buildingBounds.some(box=>box.containsPoint(target))){shoulderYaw=null;return;}
  refreshed.clear();
  const wall=hit(target,eye);
  if(!wall||wall.distance-WALL_MARGIN>=minimum+(shoulderYaw===null?0:.5)){shoulderYaw=null;return;}
  const x=eye.x-target.x,y=eye.y-target.y,z=eye.z-target.z;
  const nominal=Math.hypot(x,y,z),radius=Math.min(nominal,minimum+.5),scale=radius/nominal;
  const readableRadius=Math.min(2.65,minimum);
  const requestedYaw=Math.atan2(x,z),horizontal=Math.hypot(x,z)*scale;
  function tryShoulder(yaw){
   shoulder.set(target.x+Math.sin(yaw)*horizontal,target.y+y*scale,target.z+Math.cos(yaw)*horizontal);
   const obstruction=hit(target,shoulder,true,.8,0,true);
   const room=obstruction?obstruction.distance-WALL_MARGIN:radius;
   if(room<readableRadius)return false;
   if(anticipatedTarget){
    anticipatedShoulder.copy(anticipatedTarget).add(shoulder).sub(target);
    const ahead=hit(anticipatedTarget,anticipatedShoulder);
    if(ahead&&ahead.distance-WALL_MARGIN<readableRadius)return false;
   }
   shoulderYaw=yaw;eye.copy(target).lerp(shoulder,Math.min(room,radius)/radius);return true;
  }
  // Keep an established view while the same wall crowds the nominal boom.
  // Starting from the current bearing avoids turning across the obstruction.
  const existing=shoulderYaw??(previousEye?Math.atan2(previousEye.x-target.x,previousEye.z-target.z):null);
  if(existing!==null&&tryShoulder(existing))return;
  for(const degrees of SHELTER_ANGLES)if(tryShoulder(requestedYaw+THREE.MathUtils.degToRad(degrees)))return;
  shoulderYaw=null;
 }
 const canopy=createCanopyAvoidance(objects,{clear:(target,eye)=>!hit(target,eye,true,0,0,true)});
 return{adjustThirdPerson,resetThirdPerson:()=>{shoulderYaw=null;},adjustCanopies(target,eye){refreshed.clear();refreshActors();return canopy.adjust(target,eye);},canopyDiagnostics:canopy.diagnostics,canopyClearance:canopy.clearance,setActors(objects=[]){if(objects.length===actors.length&&objects.every((object,i)=>actors[i].object===object))return;actors=objects.map(object=>({object,box:new THREE.Box3()}));actorAngle=0;},actorDiagnostics:(enabled=true)=>({count:actors.length,angle:enabled?actorAngle:0}),adjustActors(target,eye){
  actorAngle=0;if(!actors.length)return eye;refreshed.clear();refreshActors();if(!hitRay(target,eye,true,[]))return eye;
  const x=eye.x-target.x,z=eye.z-target.z;
  for(const amount of[1,-1,2,-2,3,-3,4,-4]){const a=amount*Math.PI/12;candidate.set(target.x+x*Math.cos(a)+z*Math.sin(a),eye.y,target.z-x*Math.sin(a)+z*Math.cos(a));if(!hit(target,candidate,true,0,0,true)){actorAngle=a;return eye.copy(candidate);}}
  return eye;
 },adjust(target,eye,orbit=false,subjectHeight=0,frameWidth=0,portraitFrame){
  refreshed.clear();
  if(orbit){actorAngle=0;refreshActors();}
  let obstruction=hit(target,eye,orbit,subjectHeight,frameWidth,orbit);
  if(!obstruction&&!foregroundTooLarge(target,eye,portraitFrame))return eye;
  if(orbit){
   const x=eye.x-target.x,z=eye.z-target.z;
   const actorBlocked=!!hitRay(target,eye,true,[]);
   for(const amount of actorBlocked?[1,-1,2,-2,3,-3,4,-4]:[1,-1,2,-2,3,-3,4,-4,6,-6,8,-8,12]){
    const a=amount*Math.PI/12;candidate.set(target.x+x*Math.cos(a)+z*Math.sin(a),eye.y,target.z-x*Math.sin(a)+z*Math.cos(a));
    if(!foregroundTooLarge(target,candidate,portraitFrame)&&!hit(target,candidate,true,subjectHeight,frameWidth,true)){actorAngle=actorBlocked?a:0;return eye.copy(candidate);}
   }
   // Companions are composition hints. If no modest orbit clears them, keep
   // the original static-world safety instead of pushing into the hero's face.
   if(actors.length){obstruction=hit(target,eye,orbit,subjectHeight,frameWidth,false);if(!obstruction)return eye;}
  }
  // An edge-of-frame prop must not push the camera into the character's face.
  if(frameWidth)obstruction=hit(target,eye,orbit,subjectHeight);
  if(!obstruction)return eye;
  direction.subVectors(eye,target).normalize();return eye.copy(target).addScaledVector(direction,Math.max(.1,obstruction.distance-WALL_MARGIN));
 }};
}
