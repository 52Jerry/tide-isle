import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createCoastalSailboat} from '../dist/coastal-sailboat.js';
import {PIER_LANDING,SEA_LEVEL,WATERLINE_STATION,shorePoint} from '../dist/shore-profile.mjs';
import {WORLD_BOUNDS} from '../dist/island-data.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';

const pierTip=shorePoint(-Math.PI/2,WATERLINE_STATION).z+1;
const outerPlank=PIER_LANDING.z+(Math.ceil((pierTip-PIER_LANDING.z)/.43)-1)*.43;
const dock={x:PIER_LANDING.x+PIER_LANDING.width*.43,y:.415,z:outerPlank};
const NEAR_SHORE_WAVE_HEIGHT=.085;

function fixture(t){
 const material=new THREE.MeshStandardMaterial();
 const result=createCoastalSailboat({dock,deckMaterial:material,metalMaterial:material});
 t.after(()=>releaseSceneResources([result.group]));
 return {...result,hull:result.group.getObjectByName('sailboat-hull'),sail:result.group.getObjectByName('sailboat-curved-sail'),
   line:result.group.getObjectByName('sailboat-mooring-line'),bollard:result.group.getObjectByName('pier-mooring-bollard')};
}

test('sailboat keeps visible freeboard and an immersed keel without reaching the pier or beach',t=>{
 const {group,update,hull,bollard}=fixture(t);
 const geometry=hull.geometry,position=geometry.attributes.position,vertex=new THREE.Vector3();
 const pierEdge=PIER_LANDING.x+PIER_LANDING.width/2;
 const bounds=new THREE.Box3().setFromObject(bollard);
 assert.ok(bounds.max.x<pierEdge&&bounds.min.x>pierEdge-.27,'the bollard stays along the outer edge of the decking');
 for(let time=0;time<48;time+=.25){
  update(time);
  group.updateMatrixWorld(true);
  let keel=Infinity,gunwale=-Infinity;
  for(let i=0;i<position.count;i++){
   vertex.fromBufferAttribute(position,i).applyMatrix4(hull.matrixWorld);
   assert.ok(vertex.x>pierEdge+.6,'animated hull stays away from the boardwalk');
   const angle=Math.atan2(-vertex.z/WORLD_BOUNDS.radiusZ,vertex.x/WORLD_BOUNDS.radiusX);
   const edge=shorePoint(angle,WATERLINE_STATION);
   assert.ok(Math.hypot(vertex.x,vertex.z)>Math.hypot(edge.x,edge.z)+.23,'hull stays seaward of the beach');
   keel=Math.min(keel,vertex.y);
   gunwale=Math.max(gunwale,vertex.y);
  }
  assert.ok(keel<SEA_LEVEL-NEAR_SHORE_WAVE_HEIGHT-.23);
  assert.ok(gunwale>SEA_LEVEL+NEAR_SHORE_WAVE_HEIGHT+.25);
 }
});

test('mast-side sail edge meets its spar, sail has camber, and the mooring remains fixed at both ends',t=>{
 const {group,update,sail,line,bollard}=fixture(t);
 const sailPositions=sail.geometry.attributes.position;
 let belly=0;
 for(let i=0;i<sailPositions.count;i++){
  belly=Math.max(belly,sailPositions.getZ(i));
  if(i%11===0&&i<sailPositions.count-1){
   const mastDistance=Math.hypot(sailPositions.getX(i)-.19,sailPositions.getZ(i));
   assert.ok(mastDistance<.027,'luff stays in contact with the mast');
  }
 }
 assert.ok(belly>.14,'sail has 3D volume beyond the flat material surface');
 const anchor=line.position.clone();
 for(const time of [0,2,4.5,12.25]){
  update(time);
  group.updateMatrixWorld(true);
  const attachment=sail.parent.localToWorld(new THREE.Vector3(-1.12,.32,-.14));
  const end=line.localToWorld(new THREE.Vector3(0,0,1));
  assert.ok(attachment.distanceTo(end)<1e-12,'rope ends at the moving boat cleat');
  assert.deepEqual(line.position.toArray(),anchor.toArray(),'dock anchor does not bob with the boat');
  assert.ok(new THREE.Box3().setFromObject(bollard).containsPoint(anchor),'dock end remains attached to the bollard');
 }
 const held=line.matrixWorld.clone();
 update(12.25);
 group.updateMatrixWorld(true);
 assert.ok(held.equals(line.matrixWorld),'a paused decorative clock holds the same pose');
});

