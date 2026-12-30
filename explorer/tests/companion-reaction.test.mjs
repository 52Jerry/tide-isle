import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../dist/vendor/three.module.js';import {createCompanionReaction,REACTION_DURATIONS} from '../dist/companion-reaction.mjs';import {sampleExpression} from '../dist/companion-expression.js';import {createCompanion} from '../dist/companion-model.js';import {releaseSceneResources} from '../dist/scene-resources.js';
const still={settled:true},numeric=e=>[...e.eyes,...Object.entries(e).filter(([k,v])=>k!=='eyes'&&typeof v==='number').map(([,v])=>v)];
test('moving requests wait for actual settling; a modal holds the queued reaction without consuming its time',()=>{const c=createCompanionReaction();assert.equal(c.request('greeting'),true);for(let i=0;i<90;i++)assert.equal(c.step(1/60,{moving:true}).phase,'pending');assert.equal(c.step(10,{paused:true,...still}).phase,'pending');assert.equal(c.step(1/60,{moving:false,settled:false}).phase,'pending');assert.equal(c.step(1/60,still).phase,'playing');assert.ok(c.snapshot().age<.02);});
test('only one reaction can be queued or played, and unknown kinds cannot create an endless response',()=>{const c=createCompanionReaction();for(const k of ['unknown','toString','constructor',null])assert.equal(c.request(k),false);c.request('greeting');assert.equal(c.request('greeting'),false);c.step(.1,still);const before=c.snapshot();assert.equal(c.request('greeting'),false);assert.deepEqual(c.snapshot(),before);});
test('response enters and exits at zero strength and has a short repeat cooldown',()=>{const c=createCompanionReaction();c.request('collected');assert.equal(c.step(0,still).amount,0);let maximum=0,state;for(let i=0;i<140;i++){state=c.step(1/60,still);maximum=Math.max(maximum,state.amount);}assert.ok(maximum>.99);assert.equal(state.phase,'idle');assert.equal(state.amount,0);assert.equal(c.request('greeting'),false);for(let i=0;i<60;i++)c.step(1/60,still);assert.equal(c.request('greeting'),true);});
test('starting to walk fades a response instead of holding a raised arm through locomotion',()=>{const c=createCompanionReaction();c.request('greeting');for(let i=0;i<30;i++)c.step(1/60,still);const first=c.snapshot().amount,next=c.step(1/60,{moving:true});assert.ok(next.amount>0&&next.amount<first);let result;for(let i=0;i<40;i++)result=c.step(1/60,{moving:true});assert.equal(result.phase,'idle');assert.equal(result.amount,0);});
test('pause freezes the exact pose; reduced motion and reset clear active and pending reactions',()=>{const c=createCompanionReaction();c.request('greeting');for(let i=0;i<30;i++)c.step(1/60,still);const held=c.snapshot();assert.deepEqual(c.step(10,{paused:true}),held);assert.equal(c.step(0,{paused:true,reduced:true}).phase,'idle');c.request('collected');c.reset();assert.equal(c.snapshot().phase,'idle');});
test('sitting can receive a still response but posture transitions wait',()=>{const c=createCompanionReaction();c.request('greeting');assert.equal(c.step(.1,{seated:.5,transitioning:true}).phase,'pending');assert.equal(c.step(.1,{seated:1}).phase,'playing');});

test('a confirmed collection can follow an active greeting without restarting it or filling an unbounded queue',()=>{const c=createCompanionReaction();c.request('greeting');for(let i=0;i<30;i++)c.step(1/60,still);const age=c.snapshot().age;assert.equal(c.request('collected'),true);assert.equal(c.snapshot().age,age);assert.equal(c.request('collected'),false);assert.equal(c.request('greeting'),false);let played=false;for(let i=0;i<250;i++){const s=c.step(1/60,still);played||=s.phase==='playing'&&s.kind==='collected';}assert.ok(played);});
test('every facial channel returns to the same base pose at both reaction boundaries',()=>{for(const[kind,duration]of Object.entries(REACTION_DURATIONS)){const base=numeric(sampleExpression(1,null,false));for(const age of [0,duration,duration+1,-1,NaN]){const actual=numeric(sampleExpression(1,age,false,{kind}));for(let i=0;i<base.length;i++)assert.ok(Math.abs(actual[i]-base[i])<1e-12);}const before=numeric(sampleExpression(1,duration-.0001,false,{kind}));for(let i=0;i<base.length;i++)assert.ok(Math.abs(before[i]-base[i])<1e-6);}});
test('base and reaction poses stay finite, expressive and bounded with blink timings retained',()=>{for(const kind of ['greeting','collected'])for(let age=0;age<3.3;age+=.017){const e=sampleExpression(age,age,false,{kind});assert.ok(numeric(e).every(Number.isFinite));assert.ok(e.eyes.every(v=>v>=0&&v<=1.05));assert.ok(e.mouthOpen>.05&&e.mouthOpen<.8);assert.ok(Math.abs(e.tilt)<.04);}assert.equal(sampleExpression(2.865).name,'blink');assert.equal(sampleExpression(2.865,1,true).name,'smile');assert.ok(sampleExpression(1,.8,false,{kind:'collected'}).happy>sampleExpression(1).happy);});
test('a natural blink opens more slowly and a deliberate wink stays visible through it',()=>{
 const first=2.75,last=2.98;
 assert.ok(sampleExpression(first+.05).eyes[0]<sampleExpression(last-.05).eyes[0]);
 for(const time of [2.825,6.37,6.69,10.53]){
  const ordinary=sampleExpression(time),greeting=sampleExpression(time,2);
  assert.ok(ordinary.eyes.every(value=>value<.08));
  assert.equal(greeting.name,'wink');
  assert.ok(greeting.eyes[0]>.95&&greeting.eyes[1]<.105);
  const interrupted=sampleExpression(time,2,false,{strength:0});
  assert.deepEqual(interrupted,ordinary);
 }
});

test('idle eyes hold a point between quick refocuses and lower their gaze while walking',()=>{
 const gaze=(time,moving=0)=>{
  const {gazeX,gazeY}=sampleExpression(time,null,false,{moving});
  return [gazeX,gazeY];
 };
 assert.deepEqual(gaze(1.8),gaze(2.4));
 assert.notDeepEqual(gaze(1.8),gaze(5));
 assert.ok(gaze(1.71)[0]<gaze(1.64)[0]&&gaze(1.71)[0]>gaze(1.8)[0]);
 assert.deepEqual(gaze(11.99),gaze(12));
 assert.equal(gaze(5,1)[0],0);
 assert.ok(gaze(5,1)[1]>gaze(5)[1]);
});

test('the rendered eyes anticipate either pivot, then return without residual motion',t=>{
 const original=globalThis.document;
 const canvasContext=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(object,key)=>object[key]??(()=>{})});
 let reduced=false,model;
 try {
  globalThis.document={createElement:()=>({getContext:()=>canvasContext})};
  model=createCompanion({getReducedMotion:()=>reduced});
 } finally {
  if(original===undefined)delete globalThis.document;
  else globalThis.document=original;
 }
 t.after(()=>releaseSceneResources([model.group]));
 const head=model.group.getObjectByName('companion-head');
 const eye=model.group.getObjectByName('companion-eye').children[0].material.map.offset;
 const pose={x:0,z:0,heading:0,speed:0};
 const tick=()=>model.update(1/60,0,0,false,pose);
 tick();
 for(const direction of [-1,1]){
  for(let i=0;i<6;i++){pose.heading+=direction*.035;tick();}
  assert.ok(eye.x*direction<-.041);
  assert.ok(head.rotation.y*direction>0);
  assert.ok(Math.abs(eye.x)/.056>Math.abs(head.rotation.y)/.1+.12,
   'the iris reached more of its turn than the head');
  for(let i=0;i<36;i++)tick();
  assert.ok(Math.abs(eye.x)<.0001&&Math.abs(head.rotation.y)<.001);
 }
 reduced=true;pose.heading+=.07;tick();
 assert.equal(eye.x,0);
 assert.equal(head.rotation.y,0);
});

test('the rendered lid covers a fixed iris and mouth details ease into view',t=>{
 const model=createCompanion();t.after(()=>releaseSceneResources([model.group]));
 const pose={x:0,z:0,heading:0,speed:0};
 const eye=model.group.getObjectByName('companion-eye');
 const patch=eye.children[0],{position,uv}=patch.geometry.attributes;
 const oldY=position.getY(820),oldV=uv.getY(820);
 model.update(.05,0,2.92,false,pose);
 assert.ok(patch.visible);
 assert.ok(Math.abs(position.getY(820)-oldY)>.001);
 assert.ok(Math.abs((uv.getY(820)-oldV)*.26-(position.getY(820)-oldY))<1e-6);
 model.update(.05,0,2.83,false,pose);
 assert.equal(patch.visible,false);
 assert.equal(eye.children.at(-1).visible,true);
 model.update(.05,0,3,false,pose);
 assert.equal(patch.visible,true);
 assert.equal(eye.children.at(-1).visible,false);

 assert.equal(model.pet(),true);
 const tooth=model.group.getObjectByName('companion-tooth');
 const widths=[];
 for(let i=0;i<90;i++){
  model.update(1/120,0,1,false,pose);
  if(!tooth.visible)continue;
  tooth.geometry.computeBoundingBox();
  widths.push(tooth.geometry.boundingBox.max.x-tooth.geometry.boundingBox.min.x);
 }
 assert.ok(widths.length>1);
 assert.ok(widths[0]<Math.max(...widths)*.3,'teeth should enter as a small part of the smile');
});
test('actual smile corners rise and an actual greeting leaves supporting ankle contacts in place',t=>{const model=createCompanion();t.after(()=>releaseSceneResources([model.group]));const pose={x:0,z:0,heading:0,speed:0};model.group.position.y=.22;model.update(1/60,0,1,false,pose);model.group.updateMatrixWorld(true);const mouth=model.group.getObjectByName('companion-smile').geometry.attributes.position;let left=-Infinity,right=-Infinity,middle=Infinity;for(let i=0;i<mouth.count;i++){const x=mouth.getX(i),y=mouth.getY(i);if(x<-.075)left=Math.max(left,y);if(x>.075)right=Math.max(right,y);if(Math.abs(x)<.003)middle=Math.min(middle,y);}assert.ok(left>middle+.01&&right>middle+.01);const bones=[];model.group.traverse(o=>{if(o.name==='companion-ankle')bones.push(o);});const before=bones.map(o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld));model.pet();let waved=false;for(let i=0;i<240;i++){model.update(1/60,0,1+i/60,false,pose);model.group.updateMatrixWorld(true);waved||=model.group.userData.motion==='wave';bones.forEach((o,j)=>assert.ok(new T.Vector3().setFromMatrixPosition(o.matrixWorld).distanceTo(before[j])<1e-5));}assert.ok(waved);assert.equal(model.getReaction().phase,'idle');});

test('a queued greeting follows the current target when it starts, and a pause freezes its direction',()=>{
 const greeting=createCompanionReaction();
 let bearing=-.7,samples=0;
 assert.equal(greeting.request('greeting',()=>{samples++;return bearing;}),true);
 assert.equal(greeting.step(.1,{moving:true}).phase,'pending');
 assert.equal(samples,0);
 bearing=.9;
 const upToDate=greeting.step(.1,still);
 assert.ok(upToDate.yaw>.89);
 assert.equal(upToDate.pitch,0);
 const current=greeting.snapshot();
 bearing=-.8;
 assert.deepEqual(greeting.step(.1,{paused:true,...still}),current);
 assert.ok(greeting.step(.1,still).yaw<-.79);
 greeting.reset();
 const calls=samples;
 greeting.step(.1,still);
 assert.equal(samples,calls);
});

test('the textured eyes lead the head and shoulders while the greeting keeps its feet planted',t=>{
 const original=globalThis.document;
 const canvasContext=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(object,key)=>object[key]??(()=>{})});
 let reduced=false,model;
 try{
  globalThis.document={createElement:()=>({getContext:()=>canvasContext})};
  model=createCompanion({getReducedMotion:()=>reduced});
 }finally{
  if(original===undefined)delete globalThis.document;
  else globalThis.document=original;
 }
 t.after(()=>releaseSceneResources([model.group]));
 const head=model.group.getObjectByName('companion-head');
 const shoulder=model.group.getObjectByName('companion-upper-body');
 const eye=model.group.getObjectByName('companion-eye').children[0].material.map.offset;
 const bones=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')bones.push(node);});
 const pose={x:0,z:0,heading:0,speed:0};
 const tick=()=>{model.update(1/60,0,1,false,pose);model.group.updateMatrixWorld(true);};
 tick();tick();
 const base={eye:eye.x,head:head.rotation.y,shoulder:shoulder.rotation.y};
 const before=bones.map(node=>new T.Vector3().setFromMatrixPosition(node.matrixWorld));
 let bearing=Math.PI/2;
 model.pet(()=>bearing);
 for(let i=0;i<8;i++)tick();
 const eyeProgress=(base.eye-eye.x)/.064,headProgress=(head.rotation.y-base.head)/.55;
 assert.ok(eyeProgress>headProgress+.07&&headProgress>.08);
 assert.ok((shoulder.rotation.y-base.shoulder)/.23<headProgress);
 for(let i=0;i<40;i++)tick();
 assert.ok(head.rotation.y-base.head>.48&&eye.x<base.eye-.05);
 bearing=-Math.PI/2;
 for(let i=0;i<46;i++)tick();
 assert.ok(head.rotation.y-base.head<-.48&&eye.x>base.eye+.05);
 bones.forEach((node,i)=>assert.ok(new T.Vector3().setFromMatrixPosition(node.matrixWorld).distanceTo(before[i])<1e-5));
 reduced=true;
 model.update(0,0,1,true,pose);
 assert.equal(eye.x,0);
 assert.equal(head.rotation.y,0);
 assert.equal(shoulder.rotation.y,0);
 assert.equal(model.getReaction().phase,'idle');
});

test('the greeting follows an elevated and lowered target through head pitch and the iris',t=>{
 const original=globalThis.document;
 const context=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(object,key)=>object[key]??(()=>{})});
 let reduced=false,model;
 try{
  globalThis.document={createElement:()=>({getContext:()=>context})};
  model=createCompanion({getReducedMotion:()=>reduced});
 }finally{
  if(original===undefined)delete globalThis.document;
  else globalThis.document=original;
 }
 t.after(()=>releaseSceneResources([model.group]));
 const head=model.group.getObjectByName('companion-head');
 const eye=model.group.getObjectByName('companion-eye').children[0].material.map.offset;
 const feet=[];
 model.group.traverse(node=>{if(node.name==='companion-ankle')feet.push(node);});
 const pose={x:0,z:0,heading:0,speed:0};
 const tick=()=>model.update(1/60,0,0,false,pose);
 tick();
 const eyeStart=model.getEyePosition(new T.Vector3());
 const feetStart=feet.map(node=>node.getWorldPosition(new T.Vector3()));
 let aim={yaw:0,pitch:.19};
 assert.equal(model.pet(()=>aim),true);
 for(let i=0;i<38;i++)tick();
 assert.equal(model.getReaction().pitch,.19);
 assert.ok(head.rotation.x<-.12&&eye.y<-.035);
 assert.ok(model.getEyePosition(new T.Vector3()).y>eyeStart.y+.04);
 aim={yaw:0,pitch:-.19};
 for(let i=0;i<38;i++)tick();
 assert.equal(model.getReaction().pitch,-.19);
 assert.ok(head.rotation.x>.12&&eye.y>.035);
 assert.ok(model.getEyePosition(new T.Vector3()).y<eyeStart.y-.04);
 feet.forEach((node,i)=>assert.ok(node.getWorldPosition(new T.Vector3()).distanceTo(feetStart[i])<1e-5));
 reduced=true;
 model.update(0,0,0,true,pose);
 assert.equal(head.rotation.x,0);
 assert.equal(eye.y,0);
 assert.equal(model.getReaction().pitch,0);
});
