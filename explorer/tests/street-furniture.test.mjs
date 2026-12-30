import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {addTerrain,createNaturalTree,terrainHeight} from '../dist/natural-world.js';
import {addConnections,keepsPlantingClear,walkSurfaceHeight} from '../dist/island-circulation.js';
import {addMainRoads} from '../dist/paving-network.js';
import {addRestArea,restSurfaceHeight,REST_AREAS} from '../dist/rest-surfaces.js';
import {createFurnitureSurface,createStreetBench,createStreetLamp} from '../dist/street-furniture.js';
import {architectureMaterials,createLandmark} from '../dist/landmark-models.js';
import {ARCHITECTURE,COAST_ROADSIDE_LAMPS,PLAZA_ROADSIDE_LAMPS,SOUTH_PLAZA_LAMP} from '../dist/architecture-spec.mjs';
import {createCameraRig} from '../dist/camera-rig.js';
import {PLAYER_RADIUS} from '../dist/vehicle.mjs';
import {createCompanion} from '../dist/companion-model.js';import {createSeatMotion,COAST_SEAT} from '../dist/seat-motion.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';

function fixture(t){
 const scene=new T.Scene(),paving=new T.MeshStandardMaterial(),ground=new T.MeshStandardMaterial(),metal=new T.MeshStandardMaterial(),timber=new T.MeshStandardMaterial(),white=new T.MeshStandardMaterial(),blue=new T.MeshStandardMaterial();
 addTerrain({scene,material:c=>c===1?ground:paving,C:{ground:1,edge:2}});addMainRoads(scene,paving);addConnections(scene,paving);const pads=Object.keys(REST_AREAS).map(key=>addRestArea(scene,key,paving));
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,key)=>o[key]||(()=>{})})})};const mats=architectureMaterials(null,{});
 for(const [key,s]of Object.entries(ARCHITECTURE)){const m=createLandmark(key,mats);m.group.position.set(s.x,0,s.z);scene.add(m.group);}globalThis.document=previous;
 const surfaceHeight=createFurnitureSurface(scene,{paving,floor:mats.floor});t.after(()=>releaseSceneResources([scene]));return{scene,pads,paving,metal,timber,white,blue,surfaceHeight};
}
const ray=new T.Raycaster(),point=new T.Vector3(),down=new T.Vector3(0,-1,0);

test('both rest platforms use the same visible triangles for walking, including their polygon boundaries',t=>{
 const {scene,pads,paving}=fixture(t);scene.updateMatrixWorld(true);
 for(const [key,s]of Object.entries(REST_AREAS)){
  assert.equal(addRestArea(scene,key,paving),scene.getObjectByName(s.name));
  for(const [dx,dz]of[[0,0],[.6,0],[-.4,.5],[0,-.8]]){const x=s.x+dx*s.rx,z=s.z+dz*s.rz;ray.set(new T.Vector3(x,2,z),down);const hit=ray.intersectObjects(pads)[0];assert.ok(hit);assert.ok(Math.abs(restSurfaceHeight(x,z)-hit.point.y)<1e-7);assert.ok(Math.abs(walkSurfaceHeight(x,z)-hit.point.y)<1e-7);}
  const a=24.5/48*Math.PI*2,r=(1+Math.cos(Math.PI/48))/2,x=s.x+Math.cos(a)*s.rx*r,z=s.z-Math.sin(a)*s.rz*r;ray.set(new T.Vector3(x,2,z),down);assert.equal(ray.intersectObjects(pads).length,0);assert.equal(restSurfaceHeight(x,z),null);assert.ok(Math.abs(walkSurfaceHeight(x,z)-terrainHeight(x,z))<1e-7,'an analytic circle must not create invisible support beyond the polygon');
 }
});

test('all seven benches have level seats and four grounded feet on the actual island surfaces',t=>{
 const f=fixture(t);
 for(const [x,z,rotation]of[[2.3,4.4,Math.PI/2],[-5.3,3.25,-.15],[.9,-.1,-Math.PI/2],[18.2,2.8,Math.PI/2],[-16.2,.9,1.5],[-3.9,-13.1,-.4],[2.6,13.8,.4]]){
  const group=createStreetBench({...f,x,z,rotation});f.scene.add(group);group.updateMatrixWorld(true);const legs=group.children.find(m=>m.material===f.metal),p=legs.geometry.attributes.position;let feet=0;
  for(const dx of[-.6,.6])for(const dz of[-.25,.25]){
   const vertices=[];for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i)-dx)<.056&&Math.abs(p.getZ(i)-dz)<.056)vertices.push(i);
   const bottom=Math.min(...vertices.map(i=>p.getY(i)));let contacts=0;
   for(const i of vertices)if(p.getY(i)<bottom+1e-6){point.fromBufferAttribute(p,i).applyMatrix4(legs.matrixWorld);const gap=point.y-f.surfaceHeight(point.x,point.z);assert.ok(gap<=.000001&&gap>-.09,'bench foot gap '+gap+' at '+x+','+z);contacts++;}
   assert.ok(contacts>=4);feet++;
  }
  assert.equal(feet,4);assert.equal(group.children.length,2,'fixed furniture parts should stay batched');
  const seat=group.children.find(m=>m.material===f.timber),sp=seat.geometry.attributes.position,sn=seat.geometry.attributes.normal;let topVertices=0;
  for(let i=0;i<sp.count;i++)if(sp.getY(i)>.579&&sp.getY(i)<.581&&sn.getY(i)>.99){point.fromBufferAttribute(sp,i).applyMatrix4(seat.matrixWorld);assert.ok(Math.abs(point.y-(group.position.y+.58))<1e-6);topVertices++;}assert.ok(topVertices>=12,'all three seat boards must keep one horizontal top');
 }
});

test('all twelve lamp poles attach to low surfaces and ignore decorative objects',t=>{
 const f=fixture(t),deco=new T.Mesh(new T.BoxGeometry(10,.1,10),new T.MeshBasicMaterial());deco.position.set(-11,.9,3);f.scene.add(deco);const height=createFurnitureSurface(f.scene,{paving:f.paving});
 for(const [x,z]of[...PLAZA_ROADSIDE_LAMPS,...COAST_ROADSIDE_LAMPS,[-15.3,3],[3.5,-11.8],[15,7],[-12,12],[-9,-13],[10,-12]]){
  const group=createStreetLamp({...f,x,z,surfaceHeight:height});f.scene.add(group);group.updateMatrixWorld(true);const pole=group.children[0],p=pole.geometry.attributes.position;let count=0;
  for(let i=0;i<p.count;i++)if(p.getY(i)<-1.2+1e-6){point.fromBufferAttribute(p,i).applyMatrix4(pole.matrixWorld);const gap=point.y-height(point.x,point.z);assert.ok(gap<=.000001&&gap>-.09,'lamp base gap '+gap);count++;}assert.ok(count>8);
 }
 assert.ok(height(-11,3)<.5,'decorative foliage must not lift a pole');
});

test('the south plaza lamp stays clear of the paved path and the low third-person orbit',t=>{
 const f=fixture(t);
 const [x,z]=SOUTH_PLAZA_LAMP;
 assert.ok(keepsPlantingClear(x,z,PLAYER_RADIUS+.075),'lamp and the player footprint must fit outside the path');
 const former=createStreetLamp({...f,x:-3.6,z:9}),lamp=createStreetLamp({...f,x,z});
 const tree=createNaturalTree({scene:f.scene,x:-6,z:9.4,scale:.75,bark:f.timber,leafMaterial:f.metal,blossom:true});
 f.scene.add(former,lamp);
 f.scene.updateMatrixWorld(true);
 const sight=new T.Raycaster();
 let formerHits=0;
 for(const px of [-3,-2.73,-2.5]){
  const player={x:px,z:7.05,heading:Math.PI/2,y:walkSurfaceHeight(px,7.05)-.28};
  const rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,reducedMotion:true,cameraBlockers:[tree]});
  rig.resize(1366,900);
  rig.setMode('third');
  rig.zoomBy(.6);
  rig.rotate(-61,-44);
  const camera=rig.getCamera(),offset=new T.Vector3(),shoulders=new T.Vector3();
  for(const dx of [0,12,12,12,12,14,14,14,14]){
   rig.rotate(-dx,0);
   shoulders.setFromMatrixColumn(camera.matrixWorld,0);
   for(const height of [.42,1.4,2.35,2.72])for(const side of [-.48,0,.48]){
    point.set(player.x,player.y+height,player.z).addScaledVector(shoulders,side);
    offset.subVectors(point,camera.position);
    sight.near=.1;
    sight.far=offset.length()-.02;
    sight.set(camera.position,offset.normalize());
    formerHits+=Number(sight.intersectObject(former,true).length>0);
    assert.equal(sight.intersectObject(lamp,true).length,0,'lamp blocked the character on the orbit');
   }
  }
 }
 assert.ok(formerHits>0,'the fixture must reproduce the original occlusion');
});

test('the coast seat preserves its existing seat height and the seated character soles remain over the visible pad',t=>{
 const f=fixture(t),bench=createStreetBench({...f,x:18.2,z:2.8,rotation:Math.PI/2});f.scene.add(bench);f.scene.updateMatrixWorld(true);ray.set(new T.Vector3(18.2,2,COAST_SEAT.z),down);assert.ok(Math.abs(ray.intersectObject(bench,true)[0].point.y-.79)<1e-6);
 const motion=createSeatMotion({reducedMotion:true}),pose=motion.start({x:COAST_SEAT.approachX,z:COAST_SEAT.z,heading:COAST_SEAT.heading},[]),model=createCompanion({groundHeight:walkSurfaceHeight});f.scene.add(model.group);model.group.position.set(pose.x,walkSurfaceHeight(pose.x,pose.z)-.06,pose.z);model.group.rotation.y=pose.heading;model.update(1/60,0,0,false,{...pose,pose:'sit'});model.group.updateMatrixWorld(true);
 let minimum=Infinity,count=0;model.group.traverse(mesh=>{if(mesh.name!=='shoe-outsole')return;const p=mesh.geometry.attributes.position;mesh.geometry.computeBoundingBox();for(let i=0;i<p.count;i++)if(p.getY(i)<mesh.geometry.boundingBox.min.y+1e-7){point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);ray.set(new T.Vector3(point.x,2,point.z),down);const hit=ray.intersectObjects(f.pads)[0];assert.ok(hit);minimum=Math.min(minimum,point.y-hit.point.y);count++;}});
 assert.ok(count>20);assert.ok(minimum>.001&&minimum<.006,'the seated shoe clearance was '+minimum);
});

