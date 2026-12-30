import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import * as T from '../dist/vendor/three.module.js';
import {addMainRoads,mainPavingHeight,applyWorldPavingUVs,PAVING_TOP} from '../dist/paving-network.js';
import {addConnections,walkSurfaceHeight} from '../dist/island-circulation.js';import {terrainHeight} from '../dist/natural-world.js';
import {addPavingEdges} from '../dist/paving-edges.js';
import {addRestArea} from '../dist/rest-surfaces.js';
import {createCompanion} from '../dist/companion-model.js';import {releaseSceneResources} from '../dist/scene-resources.js';
const baseline=JSON.parse(readFileSync(new URL('./fixtures/main-paving-layout.json',import.meta.url)));
function fixture(t){const scene=new T.Scene(),material=new T.MeshBasicMaterial(),meshes=addMainRoads(scene,material);scene.updateMatrixWorld(true);t.after(()=>releaseSceneResources([scene]));return{scene,material,meshes};}

test('main paving preserves the published horizontal vertex buffers and triangle counts',t=>{
 const {meshes}=fixture(t);assert.equal(meshes.length,baseline.layouts.length);
 meshes.forEach((mesh,j)=>{const p=mesh.geometry.attributes.position,xz=new Float32Array(p.count*2),expected=baseline.layouts[j];for(let i=0;i<p.count;i++)xz.set([p.getX(i),p.getZ(i)],i*2);
  assert.equal(mesh.name,'main-paving-'+expected.id);assert.equal(p.count,expected.vertices);assert.equal(mesh.geometry.index.count/3,expected.triangles);assert.equal(createHash('sha256').update(Buffer.from(xz.buffer)).digest('hex'),expected.xzSha256);
 });
});

test('stone sides fill the exposed garden paving gap and keep walking support fixed',t=>{
 const scene=new T.Scene(),material=new T.MeshStandardMaterial();
 const connections=addConnections(scene,material);
 const roads=[...addMainRoads(scene,material),...connections,addRestArea(scene,'garden',material),addRestArea(scene,'coast',material)];
 t.after(()=>releaseSceneResources([scene]));
 const topBefore=connections[2].geometry.attributes.position.array.slice();
 const checks=[[5.7,7.4],[6.73,7.35],[6.78,7.35]].map(([x,z])=>[x,z,walkSurfaceHeight(x,z)]);
 for(const road of roads)if(road.name.endsWith('-east')||road.name.endsWith('-west')||road.name.endsWith('-north')||road.name.endsWith('-south'))road.userData.pavingThickness=.035;
 const sides=addPavingEdges(scene,roads,material,terrainHeight,walkSurfaceHeight);
 assert.ok(sides);
 assert.equal(sides.name,'paving-stone-sides');
 assert.ok(!roads.includes(sides));
 assert.notEqual(sides.material,material);
 assert.deepEqual(connections[2].geometry.attributes.position.array,topBefore);
 const origin=new T.Vector3(6.9,.31,7.35),direction=new T.Vector3(-1,0,0),ray=new T.Raycaster(origin,direction,0,.23);
 assert.equal(ray.intersectObjects(roads).length,0,'the garden paving has no original face at this height');
 const hit=ray.intersectObject(sides)[0];
 assert.ok(hit&&Math.abs(hit.point.x-6.75)<.02,'the exposed garden pavement reaches the ground');
 const {position,uv}=sides.geometry.attributes;
 for(let i=0;i<position.count;i+=4){
  assert.equal(position.getX(i),position.getX(i+1));
  assert.equal(position.getZ(i),position.getZ(i+1));
  assert.ok(position.getY(i)>position.getY(i+1));
  assert.ok(uv.getY(i)>uv.getY(i+1),'vertical texture coordinates must vary with elevation');
 }
 for(const [x,z,height] of checks){
  ray.set(new T.Vector3(x,10,z),new T.Vector3(0,-1,0));
  ray.far=20;
  assert.equal(ray.intersectObject(sides).length,0);
  assert.equal(walkSurfaceHeight(x,z),height);
 }
});

test('the stone perimeter skips road joins and starts beneath existing box sides',t=>{
 const scene=new T.Scene(),material=new T.MeshStandardMaterial(),height=()=>.28;
 const box=new T.Mesh(new T.BoxGeometry(4,.035,1),material);
 box.position.y=.34-.035/2;box.userData.pavingThickness=.035;
 const crossing=new T.Mesh(new T.PlaneGeometry(1,4),material);
 crossing.rotation.x=-Math.PI/2;crossing.position.y=.34;
 scene.add(box,crossing);
 t.after(()=>releaseSceneResources([scene]));
 const walk=(x,z)=>Math.abs(x)<=2&&Math.abs(z)<=.5||Math.abs(x)<=.5&&Math.abs(z)<=2?.34:.28;
 const sides=addPavingEdges(scene,[box,crossing],material,height,walk);
 scene.updateMatrixWorld(true);
 const towardBox=new T.Vector3(0,0,-1),ray=new T.Raycaster(new T.Vector3(1.15,.29,.61),towardBox,0,.24);
 assert.equal(ray.intersectObject(sides).length,1,'extend the bottom of the box to the garden soil');
 ray.set(new T.Vector3(1.15,.32,.61),towardBox);
 assert.equal(ray.intersectObject(sides).length,0,'do not overlap the existing box face');
 ray.set(new T.Vector3(.1,.29,.61),towardBox);
 assert.equal(ray.intersectObject(sides).length,0,'a crossing slab must have no wall underneath the join');
 const duplicates=addPavingEdges(scene,[box,crossing,crossing],material,height,walk);
 assert.equal(duplicates.geometry.index.count,sides.geometry.index.count,'do not draw coincident edges twice');
});

test('ring and cross-road walking height matches their visible top rather than a separate offset',t=>{
 const {meshes}=fixture(t),ray=new T.Raycaster();
 for(const [x,z]of[[11.2,0],[-11.2,0],[22,0],[-22,0],[0,-12],[0,12]]){
  ray.set(new T.Vector3(x,10,z),new T.Vector3(0,-1,0));const hit=ray.intersectObjects(meshes)[0];assert.ok(hit);
  assert.ok(Math.abs(mainPavingHeight(x,z)-hit.point.y)<1e-6);assert.ok(Math.abs(hit.point.y-PAVING_TOP)<1e-6,'the renderer still uses an old road height');
  assert.ok(Math.abs(walkSurfaceHeight(x,z)-hit.point.y)<1e-6,'the character would float above or sink into this road');
 }
});

test('a point outside the actual ring polygon cannot create invisible paved walking support',t=>{
 const {meshes}=fixture(t),angle=99.5*Math.PI*2/160,r=(1+Math.cos(Math.PI/160))/2,x=12.4*r*Math.cos(angle),z=-8.15*r*Math.sin(angle),ray=new T.Raycaster(new T.Vector3(x,10,z),new T.Vector3(0,-1,0));
 assert.equal(ray.intersectObjects(meshes).length,0);assert.equal(mainPavingHeight(x,z),null);
 assert.ok(Math.abs(walkSurfaceHeight(x,z)-terrainHeight(x,z))<1e-6,'ellipse math created a road where no triangle is drawn');
});

test('actual shoe soles stand close to the visible ring and cross-road surfaces',t=>{
 const {meshes}=fixture(t),ray=new T.Raycaster(),point=new T.Vector3();
 for(const x of [11.2,22]){
  const model=createCompanion({groundHeight:walkSurfaceHeight});t.after(()=>releaseSceneResources([model.group]));model.group.position.set(x,walkSurfaceHeight(x,0)-.06,0);model.update(1/60,0,0,false,{x,z:0,heading:0,speed:0});model.group.updateMatrixWorld(true);
  let minimum=Infinity,count=0;model.group.traverse(node=>{if(node.name!=='shoe-outsole')return;const p=node.geometry.attributes.position;node.geometry.computeBoundingBox();const low=node.geometry.boundingBox.min.y;
   for(let i=0;i<p.count;i++)if(p.getY(i)<low+1e-7){point.fromBufferAttribute(p,i).applyMatrix4(node.matrixWorld);ray.set(new T.Vector3(point.x,10,point.z),new T.Vector3(0,-1,0));const hit=ray.intersectObjects(meshes)[0];assert.ok(hit);minimum=Math.min(minimum,point.y-hit.point.y);count++;}
  });
  assert.ok(count>20);assert.ok(minimum>.001&&minimum<.005,`visible shoe clearance was ${minimum}, not its small sole bevel clearance`);
 }
});

test('paving tiles keep one world XZ phase across translated and rotated shapes',t=>{
 const {scene,material}=fixture(t),group=new T.Group(),plane=new T.Mesh(new T.PlaneGeometry(2,3),material);plane.rotation.x=-Math.PI/2;group.position.set(4.3,.2,-2.7);group.rotation.y=.37;group.add(plane);scene.add(group);
 applyWorldPavingUVs(scene,material);const point=new T.Vector3();scene.traverse(mesh=>{if(!mesh.isMesh||mesh.material!==material)return;const p=mesh.geometry.attributes.position,uv=mesh.geometry.attributes.uv;
  for(let i=0;i<p.count;i++){point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);assert.ok(Math.abs(uv.getX(i)-point.x/2)<1e-6);assert.ok(Math.abs(uv.getY(i)-point.z/2)<1e-6);}
 });
});
