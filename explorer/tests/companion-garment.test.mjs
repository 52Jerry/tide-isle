import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../dist/vendor/three.module.js';import {skirtSurfacePoint,skirtFrontDepth,apronDepth} from '../dist/companion-garment.mjs';import {createCompanion} from '../dist/companion-model.js';import {releaseSceneResources} from '../dist/scene-resources.js';
import {createVehicle,stepVehicle} from '../dist/vehicle.mjs';
import {seatedGarmentPoint} from '../dist/companion-cloth.js';
test('front projection follows the actual pleats at the same x and height, including asymmetric folds',()=>{for(let t=.1;t<.95;t+=.07)for(let a=-.95;a<=.95;a+=.07){const p=skirtSurfacePoint(a,t);assert.ok(Math.abs(skirtFrontDepth(p.x,p.y)-p.z)<1e-8);assert.ok(apronDepth(p.x,p.y)-p.z>.017);}});
test('actual apron vertices sit a small consistent distance in front of the rendered skirt triangles',t=>{const m=createCompanion();t.after(()=>releaseSceneResources([m.group]));m.group.updateMatrixWorld(true);const apron=m.group.getObjectByName('whale-maid-apron'),skirt=m.group.getObjectByName('companion-skirt'),p=apron.geometry.attributes.position,ray=new T.Raycaster(),v=new T.Vector3(),gaps=[];for(let i=31;i<p.count;i+=37){v.fromBufferAttribute(p,i).applyMatrix4(apron.matrixWorld);ray.set(new T.Vector3(v.x,v.y,v.z+1),new T.Vector3(0,0,-1));const hit=ray.intersectObject(skirt)[0];assert.ok(hit);gaps.push(v.z-hit.point.z);}assert.ok(gaps.length>45);assert.ok(Math.min(...gaps)>.014);assert.ok(Math.max(...gaps)<.030);});
test('the whole whale embroidery stays above the folded apron rather than only its centre',t=>{const m=createCompanion();t.after(()=>releaseSceneResources([m.group]));m.group.updateMatrixWorld(true);const emblem=m.group.getObjectByName('apron-whale-emblem'),v=new T.Vector3(),gaps=[];emblem.traverse(mesh=>{if(!mesh.isMesh)return;const p=mesh.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);gaps.push(v.z-apronDepth(v.x,v.y));}});assert.ok(gaps.length>1000);assert.ok(Math.min(...gaps)>.002);assert.ok(Math.max(...gaps)<.030);});
test('apron, hem and embroidery retain shared seated morphs through sitting and standing',t=>{const m=createCompanion();t.after(()=>releaseSceneResources([m.group]));const cloth=m.group.getObjectByName('companion-lower-body'),meshes=[];cloth.traverse(mesh=>{if(mesh.isMesh&&!mesh.isInstancedMesh&&mesh.geometry.morphAttributes.position)meshes.push(mesh);});for(const blend of[0,.25,.5,.75,1,.75,.5,.25,0]){m.update(1/60,0,blend,false,{x:0,z:0,heading:0,speed:0,pose:blend?'sit':'idle',seatBlend:blend});for(const mesh of meshes){assert.equal(mesh.morphTargetInfluences[0],blend);for(const a of[mesh.geometry.attributes.position,...mesh.geometry.morphAttributes.position,...mesh.geometry.morphAttributes.normal])assert.ok(a.array.every(Number.isFinite));}}assert.ok(meshes.some(mesh=>mesh.name==='whale-maid-apron'));});

test('fabric relief follows the skirt folds and the layered apron trim sits with the panel',t=>{
 const model=createCompanion(),root=model.group;
 t.after(()=>releaseSceneResources([root]));
 const skirt=root.getObjectByName('companion-skirt'),apron=root.getObjectByName('whale-maid-apron');
 const ruffle=root.getObjectByName('apron-ruffle'),rows=36,cols=128,tone=skirt.geometry.attributes.color;
 assert.equal(skirt.material.vertexColors,true);
 assert.equal(apron.material.vertexColors,true);
 const hem=Array.from({length:cols+1},(_,i)=>tone.getX(rows*(cols+1)+i));
 const waist=Array.from({length:cols+1},(_,i)=>tone.getX(i));
 assert.ok(Math.max(...hem)-Math.min(...hem)>.12);
 assert.ok(Math.max(...waist)-Math.min(...waist)<.03);
 assert.ok(Math.abs(hem[0]-hem.at(-1))<1e-6,'cloth color should not cut across the seam');
 const p=ruffle.geometry.attributes.position,depth=[];
 for(let i=0;i<p.count;i+=3)depth.push(p.getZ(i)-apronDepth(p.getX(i),p.getY(i)));
 assert.ok(Math.min(...depth)>.004&&Math.max(...depth)<.032,'ruffle needs a shallow relief over apron cloth');
 for(const blend of [0,.5,1,0]){
  model.update(1/60,0,0,false,{x:0,z:0,heading:0,speed:0,seatBlend:blend,pose:blend?'sit':'idle'});
  assert.equal(apron.morphTargetInfluences[0],blend);
  assert.equal(ruffle.morphTargetInfluences[0],blend);
 }
 const upper=root.getObjectByName('shoe-leather-upper'),strap=root.getObjectByName('shoe-instep-strap');
 strap.geometry.computeBoundingBox();
 assert.equal(upper.material,strap.material);
 assert.ok(upper.material.roughness<apron.material.roughness);
 assert.ok(strap.geometry.boundingBox.max.z-strap.geometry.boundingBox.min.z>.03,'a shoe strap has a flattened width');
});

test('a shoe has a solid sock inset and the strap visibly crosses the instep',t=>{
 const model=createCompanion();
 t.after(()=>releaseSceneResources([model.group]));
 const layers=['shoe-leather-upper','shoe-sock-inset','shoe-instep-strap'].map(name=>{
  const part=model.group.getObjectByName(name),mesh=new T.Mesh(part.geometry,part.material);
  mesh.name=name;mesh.updateMatrixWorld(true);return mesh;
 });
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 function layerAt(x,z){
  ray.set(new T.Vector3(x,.5,z),down);
  return ray.intersectObjects(layers)[0]?.object.name;
 }
 assert.equal(layerAt(0,.04),'shoe-sock-inset');
 for(const x of [-.054,.054])assert.equal(layerAt(x,.04),'shoe-leather-upper');
 for(const x of [-.05,-.025,0,.025,.05])assert.equal(layerAt(x,.087),'shoe-instep-strap');
 const p=new T.Vector3();
 for(const layer of layers){
  const position=layer.geometry.attributes.position;
  for(let i=0;i<position.count;i++)assert.ok(p.fromBufferAttribute(position,i).toArray().every(Number.isFinite));
 }
});

test('the skirt, apron and trim drape together while the waistband stays pinned',t=>{
 let reduced=false;
 const model=createCompanion({getReducedMotion:()=>reduced});
 t.after(()=>releaseSceneResources([model.group]));
 const skirt=model.group.getObjectByName('companion-skirt');
 const apron=model.group.getObjectByName('whale-maid-apron');
 const ruffle=model.group.getObjectByName('apron-ruffle');
 const tail=model.group.getObjectByName('companion-whale-tail');
 const last=skirt.geometry.attributes.position.count-1,vertex=new T.Vector3();
 const waist=skirt.getVertexPosition(0,new T.Vector3());
 const hem=skirt.getVertexPosition(last,new T.Vector3());
 const previous=hem.clone(),car=createVehicle(),dt=1/60;
 const ray=new T.Raycaster(),front=new T.Vector3(),point=new T.Vector3();
 let reach=0;
 for(let frame=0;frame<85;frame++){
  const {x,z}=car;
  stepVehicle(car,{forward:true,left:frame>=35},dt);
  model.update(dt,Math.hypot(car.x-x,car.z-z),frame*dt,false,car);
  assert.ok(skirt.getVertexPosition(0,vertex).distanceTo(waist)<1e-7);
  skirt.getVertexPosition(last,vertex);
  reach=Math.max(reach,vertex.distanceTo(hem));
  assert.ok(vertex.distanceTo(previous)<.009,'cloth should move continuously between frames');
  previous.copy(vertex);
  assert.deepEqual(apron.morphTargetInfluences,skirt.morphTargetInfluences);
  assert.deepEqual(ruffle.morphTargetInfluences,skirt.morphTargetInfluences);
 }
 assert.ok(reach>.03&&reach<.08);
 assert.ok(tail.children.every(mesh=>mesh.morphTargetInfluences===undefined));
 model.group.updateMatrixWorld(true);
 for(let i=31;i<apron.geometry.attributes.position.count;i+=37){
  apron.getVertexPosition(i,point).applyMatrix4(apron.matrixWorld);
  ray.set(front.copy(point).add(new T.Vector3(0,0,1)),new T.Vector3(0,0,-1));
  const hit=ray.intersectObject(skirt)[0];
  assert.ok(hit&&point.z-hit.point.z>.011,'the moving apron should stay above the skirt');
 }
 const held=skirt.morphTargetInfluences.slice();
 model.update(dt,0,2,true,car);
 assert.deepEqual(skirt.morphTargetInfluences,held);
 reduced=true;
 model.update(dt,0,2,true,car);
 assert.deepEqual(skirt.morphTargetInfluences,[0,0,0]);
 reduced=false;
 model.update(dt,0,2,false,{...car,speed:0,pose:'sit',seatBlend:1});
 assert.deepEqual(skirt.morphTargetInfluences,[1,0,0]);
 model.resetMotion();
 assert.deepEqual(skirt.morphTargetInfluences,[0,0,0]);
});

test('the seated hem rolls down in front without lowering the sides on the bench',()=>{
 const front=skirtSurfacePoint(0,1),side=skirtSurfacePoint(Math.PI/2,1);
 const shift=point=>seatedGarmentPoint(point.x,point.y,point.z).y-point.y;
 assert.ok(shift(side)-shift(front)>.052);
 const lap=skirtSurfacePoint(0,.55);
 assert.ok(shift(lap)>.034,'the fabric immediately above the knees remains supported');
});

test('relaxed seated palms and fingers follow the actual apron without crossing it',t=>{
 const model=createCompanion({reducedMotion:true}),hands=[];
 t.after(()=>releaseSceneResources([model.group]));
 model.group.traverse(node=>{if(node.name==='companion-hand')hands.push(node);});
 assert.equal(hands.length,2);
 const shapes=hands.map(hand=>hand.getObjectByName('companion-hand-shapes'));
 const pose=seatBlend=>{
  model.update(1/60,0,0,false,{x:0,z:0,heading:0,speed:0,pose:seatBlend?'sit':'idle',seatBlend});
  model.group.updateMatrixWorld(true);
 };
 pose(0);
 const rest=shapes.map(shape=>shape.instanceMatrix.array.slice());
 pose(1);
 const cloth=['whale-maid-apron','companion-skirt'].map(name=>model.group.getObjectByName(name));
 const matrix=new T.Matrix4(),point=new T.Vector3(),origin=new T.Vector3(),direction=new T.Vector3(0,0,-1),ray=new T.Raycaster();
 hands.forEach((hand,index)=>{
  const shape=shapes[index],positions=shape.geometry.attributes.position;
  assert.notDeepEqual(shape.instanceMatrix.array,rest[index],'each hand opens slightly when seated');
  let minimum=Infinity,palm=Infinity,fingers=Infinity,samples=0;
  for(let part=0;part<shape.count;part++){
   shape.getMatrixAt(part,matrix);
   matrix.premultiply(shape.matrixWorld);
   for(let i=0;i<positions.count;i+=11){
    point.fromBufferAttribute(positions,i).applyMatrix4(matrix);
    ray.set(origin.set(point.x,point.y,1.8),direction);
    const hit=ray.intersectObjects(cloth,false)[0];
    if(!hit)continue;
    const clearance=point.z-hit.point.z;
    minimum=Math.min(minimum,clearance);
    if(part===0)palm=Math.min(palm,clearance);
    else if(part<5)fingers=Math.min(fingers,clearance);
    samples++;
   }
  }
  assert.ok(samples>70&&minimum>.002,'the posed hand surface stays in front of the garment');
  assert.ok(palm<.033&&fingers<.018,'the palm and fingers settle close to the seated folds');
 });
 pose(.5);
 pose(0);
 shapes.forEach((shape,index)=>assert.deepEqual(shape.instanceMatrix.array,rest[index]));
});
