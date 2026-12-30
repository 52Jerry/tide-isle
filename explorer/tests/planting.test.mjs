import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import * as T from '../dist/vendor/three.module.js';
import {createTriangleHeightQuery} from '../dist/connection-surface.mjs';
import {addMainRoads} from '../dist/paving-network.js';import {addRestArea} from '../dist/rest-surfaces.js';
import {addTerrain,addNaturalDetails,createNaturalTree} from '../dist/natural-world.js';
import {addConnections} from '../dist/island-circulation.js';import {addFlowerMeadows,WORLD_COLORS as C} from '../dist/world-colors.js';import {addSampleDistrict} from '../dist/sample-district.js';
import {architectureMaterials,createLandmark} from '../dist/landmark-models.js';import {APPROACHES,ARCHITECTURE,COAST_ROADSIDE_LAMPS,PLAZA_ROADSIDE_LAMPS,modelObstacles} from '../dist/architecture-spec.mjs';
import {planIslandPlantings} from '../dist/planting-sites.mjs';import {START,isBlocked} from '../dist/vehicle.mjs';import {COAST_SEAT} from '../dist/seat-motion.mjs';import {STAR_POSITIONS} from '../dist/star-hunt.mjs';import {findWalkRoute} from '../dist/walk-trail.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
const requests=JSON.parse(readFileSync(new URL('./fixtures/planting-requests.json',import.meta.url))).requests;
function fixture(t){
 const scene=new T.Scene(),cache=new Map(),material=c=>{if(!cache.has(c))cache.set(c,new T.MeshBasicMaterial());return cache.get(c)},paving=material(C.road);
 const terrain=addTerrain({scene,material,C});const main=addMainRoads(scene,paving);addConnections(scene,paving);const pads=['garden','coast'].map(key=>addRestArea(scene,key,paving));
 const previous=globalThis.document;globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,key)=>o[key]||(()=>{})})})};const mats=architectureMaterials(null,{});
 for(const [key,p]of Object.entries(ARCHITECTURE)){const m=createLandmark(key,mats);m.group.position.set(p.x,0,p.z);scene.add(m.group);}globalThis.document=previous;scene.updateMatrixWorld(true);
 const hard=[];scene.traverse(m=>{if(m.isMesh&&(m.material===paving||m.material===mats.floor||['garden-side-rest-area','seaside-bench-rest-pad','lighthouse-entrance-path'].includes(m.name)))hard.push(m)});
 const obstacles=Object.keys(ARCHITECTURE).flatMap(modelObstacles);obstacles.push({x:-1.7,z:.8,r:1.85},{x:7,z:12,w:7.6,d:4.4});
 for(const [x,z,a]of[[2.3,4.4,Math.PI/2],[-5.3,3.25,-.15],[.9,-.1,-Math.PI/2],[18.2,2.8,Math.PI/2],[-16.2,.9,1.5],[-3.9,-13.1,-.4],[2.6,13.8,.4]])obstacles.push({x,z,w:Math.abs(Math.cos(a))*1.7+Math.abs(Math.sin(a))*.77,d:Math.abs(Math.sin(a))*1.7+Math.abs(Math.cos(a))*.77});
 for(const [x,z]of[...PLAZA_ROADSIDE_LAMPS,...COAST_ROADSIDE_LAMPS,[-15.3,3],[3.5,-11.8],[15,7],[-12,12],[-9,-13],[10,-12]])obstacles.push({x,z,r:.075});
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),height=(meshes,x,z)=>{ray.set(new T.Vector3(x,1,z),down);ray.far=4;return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
 t.after(()=>releaseSceneResources([scene]));return{scene,main,pads,terrain,hard,obstacles,material,height};
}

test('disc clearance agrees with independent closest-point tests on the actual paved triangles',t=>{
 const f=fixture(t),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),point=new T.Vector3(),nearest=new T.Vector3(),triangle=new T.Triangle();
 for(const mesh of [f.main[0],...f.pads]){
  const p=mesh.geometry.attributes.position,index=mesh.geometry.index.array,q=createTriangleHeightQuery({positions:p.array,indices:index});mesh.geometry.computeBoundingBox();const box=mesh.geometry.boundingBox,span=box.getSize(new T.Vector3());
  for(let ix=0;ix<16;ix++)for(let iz=0;iz<13;iz++)for(const radius of [.04,.18,.5]){
   const x=box.min.x-.6+(ix+.23)*(span.x+1.2)/16,z=box.min.z-.6+(iz+.37)*(span.z+1.2)/13;point.set(x,0,z);let distance=Infinity;
   for(let j=0;j<index.length;j+=3){a.set(p.getX(index[j]),0,p.getZ(index[j]));b.set(p.getX(index[j+1]),0,p.getZ(index[j+1]));c.set(p.getX(index[j+2]),0,p.getZ(index[j+2]));triangle.set(a,b,c);triangle.closestPointToPoint(point,nearest);distance=Math.min(distance,nearest.distanceTo(point));}
   assert.equal(q.contains(x,z,radius),distance<=radius,'disc clearance at '+x+','+z);
  }
 }
});

test('the garden passage has no raised decorative curb stones',t=>{
 const scene=new T.Scene(),matrix=new T.Matrix4(),bounds=new T.Box3();
 t.after(()=>releaseSceneResources([scene]));
 addSampleDistrict(scene);
 const entrance=APPROACHES.find(approach=>approach.key==='garden');
 const curbs=scene.getObjectByName('sample-district-curbs');
 curbs.geometry.computeBoundingBox();
 assert.equal(curbs.count,192,'the cottage and gallery retain their existing curb segments');
 for(let i=0;i<curbs.count;i++){
  curbs.getMatrixAt(i,matrix);
  bounds.copy(curbs.geometry.boundingBox).applyMatrix4(matrix);
  const clear=bounds.max.x<entrance.x-entrance.w/2||bounds.min.x>entrance.x+entrance.w/2
   ||bounds.max.z<entrance.z-entrance.d/2||bounds.min.z>entrance.z+entrance.d/2;
  assert.ok(clear,'a curb still protrudes into the garden approach');
 }
});

test('flowers and groundcover keep a rich layout while all roots and flower heads clear visible paving and foundations',t=>{
 const f=fixture(t);addFlowerMeadows({...f,C});addSampleDistrict(f.scene,{obstacles:f.obstacles});f.scene.updateMatrixWorld(true);const stems=f.scene.getObjectByName('meadow-stems'),cover=f.scene.getObjectByName('district-groundcover'),m=new T.Matrix4(),point=new T.Vector3();
 assert.ok(stems.count>=80);assert.ok(cover.count>=600);
 for(let i=0;i<stems.count;i++){stems.getMatrixAt(i,m);point.set(0,-.5,0).applyMatrix4(m);assert.equal(f.height(f.hard,point.x,point.z),null);const ground=f.height([f.terrain],point.x,point.z);assert.ok(Math.abs(point.y-ground+.006)<1e-5,'flower stem must start in its visible soil');}
 for(let i=0;i<cover.count;i++){cover.getMatrixAt(i,m);point.set(0,0,0).applyMatrix4(m);assert.equal(f.height(f.hard,point.x,point.z),null);}
 let petals=0;f.scene.traverse(mesh=>{if(!mesh.name.startsWith('meadow-petals-'))return;const p=mesh.geometry.attributes.position;for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,m);for(let j=0;j<p.count;j++){point.fromBufferAttribute(p,j).applyMatrix4(m);assert.equal(f.height(f.hard,point.x,point.z),null,'an overhanging flower head entered the hardscape');petals++;}}});assert.ok(petals>1000);
});

test('all original tree and shrub requests remain near their sites without blocking island objectives',t=>{
 const f=fixture(t),before=JSON.stringify({requests,obstacles:f.obstacles}),planned=planIslandPlantings(requests,f.obstacles);assert.equal(planned.length,requests.length);assert.equal(JSON.stringify({requests,obstacles:f.obstacles}),before);
 for(const [i,p]of planned.entries()){assert.ok(Math.hypot(p.x-requests[i].x,p.z-requests[i].z)<= (p.shrub?1.5:3)+1e-7);assert.equal(f.height(f.hard,p.x,p.z),null);if(!p.shrub)f.obstacles.push({x:p.x,z:p.z,r:.12*p.scale});}
 const goals=[...STAR_POSITIONS,{x:COAST_SEAT.approachX,z:COAST_SEAT.z},...Object.values(ARCHITECTURE).map(p=>p.entry)];
 for(const target of goals){assert.equal(isBlocked(target.x,target.z,f.obstacles),false,'vegetation blocked an objective');assert.ok(findWalkRoute(START,target,f.obstacles).length>1,'the original spawn must retain a route to every objective');}
});

test('grass blade bases and a tree on the old height-error slope follow the rendered terrain',t=>{
 const f=fixture(t);addNaturalDetails({...f,C,obstacles:f.obstacles,grassMaterial:f.material(0x537649)});f.scene.updateMatrixWorld(true);const grass=f.scene.getObjectByName('meadow-grass-blades'),p=grass.geometry.attributes.position,m=new T.Matrix4(),point=new T.Vector3();grass.geometry.computeBoundingBox();let samples=0;
 assert.ok(grass.count>400);
 for(let i=0;i<grass.count;i++){grass.getMatrixAt(i,m);for(let j=0;j<p.count;j++)if(p.getY(j)<grass.geometry.boundingBox.min.y+1e-7){point.fromBufferAttribute(p,j).applyMatrix4(m);const ground=f.height([f.terrain],point.x,point.z);assert.notEqual(ground,null);assert.ok(point.y-ground<.002&&point.y-ground>-.035,'a grass base floated or buried too deeply');assert.equal(f.height(f.hard,point.x,point.z),null);samples++;}}
 assert.ok(samples>800);
 const tree=createNaturalTree({scene:f.scene,x:-4.026125907897949,z:4.507151126861572,scale:1,color:0x557265,bark:f.material(1),leafMaterial:f.material(2)});tree.updateMatrixWorld(true);const trunk=tree.children[0];trunk.getMatrixAt(0,m);point.set(0,-.5,0).applyMatrix4(m).applyMatrix4(trunk.matrixWorld);const ground=f.height([f.terrain],point.x,point.z);assert.ok(Math.abs(point.y-ground+.12)<1e-6,'tree anchoring used the old analytic hill instead of the visible terrain');
});

