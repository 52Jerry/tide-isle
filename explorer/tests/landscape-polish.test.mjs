import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../dist/vendor/three.module.js';
import {landscapeWeight,landscapeEdgeWear,pavingEdgeDistance,LANDSCAPE_GLSL} from '../dist/landscape-polish.mjs';
import {createNaturalTree} from '../dist/natural-world.js';import {releaseSceneResources} from '../dist/scene-resources.js';
function trees(t){const scene=new T.Scene(),bark=new T.MeshStandardMaterial(),leafMaterial=new T.MeshStandardMaterial(),common={x:-6,z:9.4,scale:.75,color:0x54785b,bark,leafMaterial,blossom:true,scene};const old=createNaturalTree({...common,polish:0}),newTree=createNaturalTree({...common,polish:1});t.after(()=>releaseSceneResources([scene]));return{old,newTree};}
test('the western region includes start and windmill with a soft boundary, while eastern sites stay unchanged',()=>{
 for(const[x,z]of[[-12,3],[-4.2,7.05],[-19,1.5]])assert.equal(landscapeWeight(x,z),1);for(const[x,z]of[[5.7,4.5],[20,-2.5],[0,-15]])assert.equal(landscapeWeight(x,z),0);let previous=1;for(let i=0;i<=100;i++){const value=landscapeWeight(-12+13*i/100,3);assert.ok(value>=0&&value<=previous+1e-12);previous=value;}assert.equal(previous,0);
});
test('soil contact is narrow and follows the existing ellipse and west-road edges',()=>{
 assert.ok(landscapeEdgeWear(-12.4,0)>.95);assert.ok(pavingEdgeDistance(-17,1.2)<1e-6);assert.ok(landscapeEdgeWear(-17,1.2)>.95);assert.ok(landscapeEdgeWear(-17,1.6)<.001);assert.equal(landscapeEdgeWear(12.4,0),0);assert.ok(landscapeEdgeWear(-12,3)<.001);assert.match(LANDSCAPE_GLSL,/vec2\(-12\.0,3\.0\)/);
});
test('tree refinement retains branch placements, leaf centres, blossom positions and instance counts',t=>{
 const{old,newTree}=trees(t);assert.equal(newTree.children.length,old.children.length);for(const n of ['individual-foliage','tree-blossoms']){const a=old.getObjectByName(n),b=newTree.getObjectByName(n),ma=new T.Matrix4(),mb=new T.Matrix4();assert.equal(a.count,b.count);assert.equal(a.geometry,b.geometry);for(let i=0;i<a.count;i++){a.getMatrixAt(i,ma);b.getMatrixAt(i,mb);for(const k of [12,13,14])assert.equal(ma.elements[k],mb.elements[k]);}}assert.deepEqual(old.children[0].instanceMatrix.array,newTree.children[0].instanceMatrix.array);assert.deepEqual(old.position,newTree.position);assert.deepEqual(old.scale,newTree.scale);
});
test('each twig joins its main limb and the shortened foliage list still covers every fork',t=>{
 const {newTree}=trees(t),limbs=newTree.getObjectByName('tree-limbs'),leaves=newTree.getObjectByName('individual-foliage');
 assert.equal(limbs.count,25);
 const matrix=new T.Matrix4(),start=new T.Vector3(),end=new T.Vector3(),leaf=new T.Vector3();
 const branch=new T.Line3(),fork=new T.Line3(),closest=new T.Vector3();
 const points=(index,line)=>{
  limbs.getMatrixAt(index,matrix);
  start.set(0,-.5,0).applyMatrix4(matrix);
  end.set(0,.5,0).applyMatrix4(matrix);
  line.set(start,end);
 };
 for(let sprig=0;sprig<16;sprig++){
  points(1+Math.floor(sprig/2),branch);
  points(9+sprig,fork);
  assert.ok(branch.closestPointToPoint(fork.start,true,closest).distanceTo(fork.start)<1e-6);
  for(let i=sprig;i<96;i+=16){
   leaves.getMatrixAt(i,matrix);leaf.setFromMatrixPosition(matrix);
   assert.ok(fork.closestPointToPoint(leaf,true,closest).distanceTo(leaf)<.311);
  }
 }
});
test('leaf normals have a light-seeking bias and broad tilt range, avoiding a uniformly stacked crown',t=>{
 const{newTree}=trees(t),leaves=newTree.getObjectByName('individual-foliage'),m=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),normal=new T.Vector3();let up=0;
 let minimum=1,maximum=-1;for(let i=0;i<leaves.count;i++){leaves.getMatrixAt(i,m);assert.ok(m.elements.every(Number.isFinite));m.decompose(p,q,s);normal.set(0,0,1).applyQuaternion(q);if(normal.y>0)up++;minimum=Math.min(minimum,normal.y);maximum=Math.max(maximum,normal.y);const c=new T.Color();leaves.getColorAt(i,c);assert.ok([c.r,c.g,c.b].every(v=>Number.isFinite(v)&&v>.4&&v<=1));}assert.ok(up/leaves.count>.65&&up/leaves.count<.95);assert.ok(minimum<-.15&&maximum>.85);
});
test('same coordinates and refinement amount reproduce the same crown exactly',t=>{
 const{newTree}=trees(t),scene=new T.Scene(),bark=new T.MeshStandardMaterial(),leafMaterial=new T.MeshStandardMaterial(),again=createNaturalTree({x:-6,z:9.4,scale:.75,color:0x54785b,bark,leafMaterial,scene,polish:1});t.after(()=>releaseSceneResources([scene]));const a=newTree.getObjectByName('individual-foliage'),b=again.getObjectByName('individual-foliage');assert.deepEqual(a.instanceMatrix.array,b.instanceMatrix.array);assert.deepEqual(a.instanceColor.array,b.instanceColor.array);
});
