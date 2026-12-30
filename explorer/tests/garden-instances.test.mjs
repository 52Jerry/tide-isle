import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {architectureMaterials,createLandmark} from '../dist/landmark-models.js';
import {roundedBox} from '../dist/soft-geometry.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {labelOcclusionBoxes} from '../dist/label-occlusion.js';
import {PAVING_TOP} from '../dist/paving-network.js';

function fixture(){
 const captions=[],previous=globalThis.document;
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(text){captions.push(text)}})})};
 const mats=architectureMaterials(null,{}),model=createLandmark('garden',mats),reference=new THREE.Group(),rows=[];
 const add=(name,geometry,material,positions,scale=[1,1,1])=>{const group=new THREE.Group();group.name=name;for(const p of positions){const mesh=new THREE.Mesh(geometry,mats[material]);mesh.position.set(...p);mesh.scale.set(...scale);group.add(mesh)}reference.add(group);rows.push({name,geometry,material,positions,scale,reference:group});};
 const corners=[-.95,.95].flatMap(z=>[-1.65,1.65].map(x=>[x,2.095,z]));
 add('garden-columns',new THREE.CylinderGeometry(.095,.105,3.51,32),'trim',corners);
 add('garden-column-feet',new THREE.CylinderGeometry(.15,.17,.17,32),'floor',corners.map(([x,,z])=>[x,.42,z]));
 add('garden-arches',new THREE.TorusGeometry(1.65,.095,8,64,Math.PI),'trim',[-.95,.95].map(z=>[0,3.85,z]));
 add('garden-long-beams',roundedBox(.10,.11,3.86,.025,3),'timber',[-1.45,1.45].map(x=>[x,4.62,0]));
 add('garden-cross-beams',roundedBox(3.75,.08,.11,.025,3),'timber',Array.from({length:7},(_,i)=>[0,4.705,-1.8+i*.6]));
 add('garden-planters',roundedBox(.7,.53,2.6,.10,3),'blue',[-2.25,2.25].map(x=>[x,.60,0]));
 add('garden-soil',roundedBox(.58,.02,2.43,.07,3),'soil',[-2.25,2.25].map(x=>[x,.88,0]));
 add('garden-sign-hangers',new THREE.CylinderGeometry(.025,.025,.34,12),'metal',[-.63,.63].map(x=>[x,4.53,1.812]));
 return{mats,model,reference,rows,captions,close(){globalThis.document=previous;releaseSceneResources([model.group,reference]);}};
}

test('garden structure retains its instanced parts, materials, vertices and bounds under a transformed parent',()=>{
 const f=fixture(),matrix=new THREE.Matrix4(),actual=new THREE.Vector3(),expected=new THREE.Vector3();try{
  for(const root of[f.model.group,f.reference]){root.position.set(5.7,.4,4.5);root.rotation.y=.47;root.scale.setScalar(1.2);root.updateMatrixWorld(true)}
  let physical=3;for(const row of f.rows){const mesh=f.model.group.getObjectByName(row.name);assert.ok(mesh.isInstancedMesh);assert.equal(mesh.count,row.positions.length);physical+=mesh.count;assert.equal(mesh.material,f.mats[row.material]);assert.equal(mesh.castShadow,true);assert.equal(mesh.receiveShadow,true);assert.ok(mesh.boundingBox&&mesh.boundingSphere);assert.equal(mesh.userData.labelOccluder,row.material==='blue');
   for(const attribute of['position','normal','uv'])assert.deepEqual(mesh.geometry.attributes[attribute].array,row.geometry.attributes[attribute].array);assert.deepEqual(mesh.geometry.index.array,row.geometry.index.array);
   const positions=mesh.geometry.attributes.position;for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,matrix);matrix.premultiply(mesh.matrixWorld);for(let vertex=0;vertex<positions.count;vertex++){actual.fromBufferAttribute(positions,vertex).applyMatrix4(matrix);expected.fromBufferAttribute(positions,vertex).applyMatrix4(row.reference.children[i].matrixWorld);assert.ok(actual.distanceTo(expected)<1e-6,row.name);}}
   const a=new THREE.Box3().setFromObject(mesh),b=new THREE.Box3().setFromObject(row.reference);for(const axis of ['x','y','z']){assert.ok(a.min[axis]<=b.min[axis]+1e-6,row.name+' minimum');assert.ok(a.max[axis]>=b.max[axis]-1e-6,row.name+' maximum');}
  }
  assert.equal(physical,28);assert.equal(f.model.group.children.length,14);
 }finally{f.close()}
});

test('all garden slats and the entrance sign are mounted above the clear passage',()=>{
 const f=fixture();
 try{
  const root=f.model.group;
  root.updateMatrixWorld(true);
  const instances=name=>{
   const mesh=root.getObjectByName(name),matrix=new THREE.Matrix4();
   return Array.from({length:mesh.count},(_,index)=>{
    mesh.getMatrixAt(index,matrix);
    matrix.premultiply(mesh.matrixWorld);
    return mesh.geometry.boundingBox.clone().applyMatrix4(matrix);
   });
  };
  const rails=instances('garden-long-beams'),slats=instances('garden-cross-beams');
  for(const [index,slat] of slats.entries()){
   for(const rail of rails)assert.ok(rail.intersectsBox(slat)&&rail.max.y-slat.min.y>.001,`slat ${index+1} must rest on both rails`);
  }
  const board=new THREE.Box3().setFromObject(root.getObjectByName('garden-sign-board'));
  const face=new THREE.Box3().setFromObject(root.getObjectByName('garden-entrance-sign'));
  for(const hanger of instances('garden-sign-hangers')){
   assert.ok(hanger.intersectsBox(slats.at(-1)),'hanger must be fixed into the front slat');
   assert.ok(hanger.intersectsBox(board),'entrance board must touch its hanger');
  }
  assert.ok(face.min.z>board.max.z&&face.min.z-board.max.z<.005);
  assert.ok(f.captions.includes('灵感花园'));
  const clearHeight=PAVING_TOP+root.userData.clearHeight;
  assert.ok(board.min.y>clearHeight,'the entrance board intrudes into the declared head clearance');
  for(const x of [-1.2,0,1.2]){
   const entry=new THREE.Raycaster(new THREE.Vector3(x,clearHeight,4),new THREE.Vector3(0,0,-1),0,8);
   assert.equal(entry.intersectObject(root,true).length,0,'the path must remain clear below the roof and sign');
  }
 }finally{f.close()}
});

test('garden blooms grow from visible stems and foliage stays outside the central passage',()=>{
 const f=fixture();
 try{
  const root=f.model.group,matrix=new THREE.Matrix4(),point=new THREE.Vector3(),color=new THREE.Color();
  const stems=root.getObjectByName('garden-plant-stems'),leaves=root.getObjectByName('garden-plant-leaves'),flowers=root.getObjectByName('garden-plant-blossoms');
  const tips=[],tints=new Set(),heights=[];
  let triangles=0;
  for(const batch of [stems,leaves,flowers]){
   assert.ok(batch.isInstancedMesh&&batch.boundingBox&&batch.boundingSphere);
   triangles+=batch.count*batch.geometry.index.count/3;
   const positions=batch.geometry.attributes.position;
   for(let i=0;i<batch.count;i++){
    batch.getMatrixAt(i,matrix);
    for(let j=0;j<positions.count;j++){
     point.fromBufferAttribute(positions,j).applyMatrix4(matrix);
     assert.ok(Math.abs(point.x)>=1.30,'a plant entered the clear central passage');
    }
    if(batch===stems)tips.push(new THREE.Vector3(0,.5,0).applyMatrix4(matrix));
   }
  }
  for(let i=0;i<flowers.count;i++){
   flowers.getMatrixAt(i,matrix);
   point.setFromMatrixPosition(matrix);
   heights.push(point.y);
   assert.ok(tips.some(tip=>tip.distanceTo(point)<.005),'flower does not touch the tip of a stem');
   flowers.getColorAt(i,color);
   tints.add(color.getHex());
  }
  assert.ok(flowers.count>=64&&tints.size>=3);
  assert.ok(Math.max(...heights)-Math.min(...heights)>.17);
  assert.ok(triangles<14000,'fine foliage must fit within a modest geometry budget');
  root.updateMatrixWorld(true);
  const entrance=new THREE.Raycaster(new THREE.Vector3(0,1.7,4),new THREE.Vector3(0,0,-1),0,8);
  assert.equal(entrance.intersectObject(root,true).length,0);
  assert.equal(root.userData.place,'garden');
  assert.equal(root.userData.doorWidth,3.1);
 }finally{f.close()}
});

test('batched planter label bounds keep the gap between the planters open',()=>{
 const f=fixture();try{const boxes=labelOcclusionBoxes(f.model.group);assert.equal(boxes.length,2);const ray=new THREE.Ray(new THREE.Vector3(0,.6,4),new THREE.Vector3(0,0,-1)),point=new THREE.Vector3();assert.ok(boxes.every(box=>!ray.intersectBox(box,point)));assert.ok(boxes.some(box=>new THREE.Ray(new THREE.Vector3(2.25,.6,4),new THREE.Vector3(0,0,-1)).intersectBox(box,point)));
  f.model.group.position.set(5.7,.3,4.5);f.model.group.rotation.y=.35;const shifted=labelOcclusionBoxes(f.model.group),batch=f.model.group.getObjectByName('garden-planters'),matrix=new THREE.Matrix4();batch.getMatrixAt(0,matrix);matrix.premultiply(batch.matrixWorld);const expected=batch.geometry.boundingBox.clone().applyMatrix4(matrix);assert.ok(shifted[0].min.distanceTo(expected.min)<1e-6);assert.ok(shifted[0].max.distanceTo(expected.max)<1e-6);
 }finally{f.close()}
});
