import test from 'node:test';
import assert from 'node:assert/strict';
import {createGrassFootContact} from '../dist/grass-foot-contact.js';

const foot=(x,z,planted=true)=>({x,z,yaw:.4,planted});
const stamps=contact=>contact.uniforms.grassFootprints.value;
const bounds=contact=>contact.uniforms.grassFootBounds.value;

test('each grounded foot anchors one footprint and recent releases keep their original positions',()=>{
 const contact=createGrassFootContact();
 const [left,right]=stamps(contact);
 for(let i=0;i<30;i++)contact.update(1/60,[foot(4,2),foot(4.4,2.1,false)]);
 assert.ok(left.z>.99);
 assert.equal(right.z,0);
 assert.deepEqual([left.x,left.y,left.w],[4,2,.4]);
 const pressed=left.z;
 contact.update(1/60,[foot(4.003,2.004),foot(4.4,2.1)]);
 assert.deepEqual([left.x,left.y],[4,2]);
 assert.ok(right.z>0);
 contact.update(1/60,[foot(4.8,2.3,false),foot(4.4,2.1)]);
 assert.equal(left.z,0);
 const recent=stamps(contact)[2];
 assert.deepEqual([recent.x,recent.y],[4,2]);
 assert.ok(recent.z>=pressed);
 for(let i=0;i<90;i++)contact.update(1/60,[null,foot(4.4,2.1)]);
 assert.equal(recent.z,0);
 assert.ok(right.z>.99);
 assert.ok(bounds(contact).x>4&&bounds(contact).z>4.4);
});

test('contact bend and recovery are consistent across frame rates, and pause or reduced motion behave predictably',()=>{
 const results=[];
 for(const hz of [30,60,120]){
  const contact=createGrassFootContact();
  for(let i=0;i<hz/2;i++)contact.update(1/hz,[foot(-3,7),foot(2,NaN)]);
  const strength=stamps(contact)[0].z;
  for(let i=0;i<hz/2;i++)contact.update(1/hz,[]);
  const active=stamps(contact).map(stamp=>stamp.toArray());
  contact.update(1,[foot(20,20)],true);
  assert.deepEqual(stamps(contact).map(stamp=>stamp.toArray()),active);
  results.push([strength,stamps(contact)[2].z]);
  contact.update(0,[foot(0,0)],true,true);
  assert.ok(stamps(contact).every(stamp=>stamp.z===0));
  assert.ok(bounds(contact).x>bounds(contact).z&&bounds(contact).y>bounds(contact).w);
 }
 for(const [strength,recovery] of results){
  assert.ok(Math.abs(strength-results[0][0])<.000001);
  // The release can occur up to one frame after the foot lifts.
  assert.ok(Math.abs(recovery-results[0][1])<.015);
 }
});
