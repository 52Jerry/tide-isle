import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../dist/vendor/three.module.js';import {createCompanion} from '../dist/companion-model.js';import {releaseSceneResources} from '../dist/scene-resources.js';
function fixture(t){const model=createCompanion(),hands=[];t.after(()=>releaseSceneResources([model.group]));model.group.traverse(o=>{if(o.name==='companion-hand-shapes')hands.push(o);});const pose={x:0,z:0,heading:0,speed:0},tick=time=>model.update(1/60,0,time,false,pose);tick(0);return{model,hands,tick,rest:hands.map(h=>h.instanceMatrix.array.slice())};}
test('a real greeting opens the raised hand with the existing six shapes, and restores the exact fist pose',t=>{const f=fixture(t);f.model.pet();for(let i=1;i<=60;i++)f.tick(i/60);assert.equal(f.hands[1].count,6);assert.equal(f.hands[0].geometry,f.hands[1].geometry);assert.deepEqual(f.hands[0].instanceMatrix.array,f.rest[0]);const m=new T.Matrix4();f.hands[1].getMatrixAt(1,m);assert.ok(m.elements[13]<-.07);assert.ok(f.hands[1].boundingBox.min.y<-.13);for(let i=61;i<250;i++)f.tick(i/60);assert.deepEqual(f.hands[1].instanceMatrix.array,f.rest[1]);});
test('reset closes an open hand immediately without waiting for another animation update',t=>{const f=fixture(t);f.model.pet();for(let i=1;i<45;i++)f.tick(i/60);assert.notDeepEqual(f.hands[1].instanceMatrix.array,f.rest[1]);f.model.resetMotion();assert.deepEqual(f.hands[1].instanceMatrix.array,f.rest[1]);assert.equal(f.model.getReaction().phase,'idle');});
test('greeting arm returns to the mixer pose, including when its cached idle track is unchanged',t=>{const f=fixture(t),arm=f.hands[1].parent.parent.parent,forearm=f.hands[1].parent.parent,rest=[arm.rotation.x,arm.rotation.z,forearm.rotation.x];f.model.pet();for(let i=1;i<=60;i++)f.tick(i/60);assert.ok(Math.abs(arm.rotation.z-rest[1])>1);for(let i=61;i<250;i++)f.tick(i/60);[arm.rotation.x,arm.rotation.z,forearm.rotation.x].forEach((value,i)=>assert.ok(Math.abs(value-rest[i])<1e-8));});

test('the eyes have time to turn before the wrist waves with the arm held up',t=>{
 const f=fixture(t),hand=f.hands[1].parent,arm=hand.parent.parent;
 const shoulderAtRest=arm.rotation.z,head=f.model.group.getObjectByName('companion-head');
 const headAtRest=head.rotation.y;
 f.model.pet(Math.PI/2);
 for(let i=1;i<=8;i++)f.tick(i/60);
 assert.ok(head.rotation.y>headAtRest+.04);
 assert.equal(arm.rotation.z,shoulderAtRest);
 assert.equal(hand.rotation.z,0);
 const shoulders=[],wrists=[];
 for(let i=9;i<=126;i++){
  f.tick(i/60);
  if(i>=45){shoulders.push(arm.rotation.z);wrists.push(hand.rotation.z);}
 }
 assert.ok(Math.min(...shoulders)>1.7);
 assert.ok(Math.max(...shoulders)-Math.min(...shoulders)<.01);
 assert.ok(Math.min(...wrists)<-.22&&Math.max(...wrists)>.22);
 const swings=wrists.filter(value=>Math.abs(value)>.06).map(Math.sign);
 assert.ok(swings.filter((sign,i)=>i>0&&sign!==swings[i-1]).length>=3);
 for(let i=127;i<=160;i++)f.tick(i/60);
 assert.ok(arm.rotation.z>shoulderAtRest&&arm.rotation.z<1.75);
 assert.equal(hand.rotation.z,0);
 for(let i=161;i<=240;i++)f.tick(i/60);
 assert.equal(arm.rotation.z,shoulderAtRest);
 assert.deepEqual(f.hands[1].instanceMatrix.array,f.rest[1]);
});
test('enabling reduced motion during a paused wave closes the hand and restores the arm immediately',t=>{let reduced=false;const model=createCompanion({getReducedMotion:()=>reduced});t.after(()=>releaseSceneResources([model.group]));const pose={x:0,z:0,heading:0,speed:0};model.update(1/60,0,0,false,pose);const hand=[];model.group.traverse(o=>{if(o.name==='companion-hand-shapes')hand.push(o);});const arm=hand[1].parent.parent.parent,rest=arm.rotation.z;model.pet();for(let i=1;i<=60;i++)model.update(1/60,0,i/60,false,pose);assert.ok(Math.abs(arm.rotation.z-rest)>1);reduced=true;model.update(0,0,1,true,pose);assert.ok(Math.abs(arm.rotation.z-rest)<1e-8);assert.equal(model.getReaction().phase,'idle');assert.equal(model.group.userData.motion,'idle');});

