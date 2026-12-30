import assert from 'node:assert/strict';
import test from 'node:test';
import {Scene,Vector3} from '../dist/vendor/three.module.js';
import {addDistantCoast} from '../dist/distant-coast.js';
import {SEA_LEVEL} from '../dist/shore-profile.mjs';

test('the three distant shorelines close under the sea with no split normals or degenerate faces',()=>{
 const scene=new Scene();
 addDistantCoast(scene);
 assert.equal(scene.children.length,3);
 assert.equal(new Set(scene.children.map(island=>island.material)).size,1);
 const first=new Vector3(),second=new Vector3(),third=new Vector3();
 for(const island of scene.children){
  const {index,attributes:{position,normal,color}}=island.geometry;
  assert.ok(index.count<=64*18*6);
  assert.equal(position.count,normal.count);
  assert.equal(position.count,color.count);
  assert.equal(position.count,new Set(Array.from({length:position.count},(_,i)=>
   [position.getX(i),position.getZ(i)].join(','))).size);
  let peak=-Infinity;
  for(let i=0;i<position.count;i++){
   assert.ok(normal.getY(i)>0);
   peak=Math.max(peak,position.getY(i));
   if(i>=position.count-64)assert.ok(position.getY(i)<SEA_LEVEL-.5);
  }
  assert.ok(peak>SEA_LEVEL+8);
  for(let i=0;i<index.count;i+=3){
   first.fromBufferAttribute(position,index.getX(i));
   second.fromBufferAttribute(position,index.getX(i+1)).sub(first);
   third.fromBufferAttribute(position,index.getX(i+2)).sub(first);
   assert.ok(second.cross(third).y>0);
  }
 }
});
