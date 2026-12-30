import test from 'node:test';import assert from 'node:assert/strict';
import {observeMotionPreference} from '../dist/motion-preference.mjs';
import {createSeatMotion,COAST_SEAT} from '../dist/seat-motion.mjs';
import {createGait} from '../dist/companion-gait.js';
import * as THREE from '../dist/vendor/three.module.js';
import {createCameraRig} from '../dist/camera-rig.js';
import {createCompanion} from '../dist/companion-model.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
function media(initial=false){const target=new EventTarget();target.matches=initial;target.change=value=>{target.matches=value;target.dispatchEvent(new Event('change'));};return target;}

test('live preference freezes decorative time at its current phase and resumes without catching up',()=>{
 const query=media(),changes=[],motion=observeMotionPreference({match:()=>query,onChange:v=>changes.push(v)});assert.equal(motion.reduced(),false);assert.equal(motion.advance(.25),.25);query.change(true);assert.equal(motion.reduced(),true);assert.equal(motion.advance(50),.25);query.change(true);query.change(false);assert.equal(motion.advance(.25),.5);assert.equal(motion.advance(50,true),.5);for(const value of [0,-1,NaN,Infinity])assert.equal(motion.advance(value),.5);assert.deepEqual(changes,[true,false]);motion.dispose();assert.equal(motion.advance(1),.5);query.change(true);assert.equal(motion.reduced(),false);
});
test('an initial reduced preference, an aborted owner and unavailable media queries remain safe',()=>{
 const query=media(true),motion=observeMotionPreference({match:()=>query});assert.equal(motion.reduced(),true);assert.equal(motion.advance(1),0);query.change(false);assert.equal(motion.advance(.1),.1);motion.dispose();
 const controller=new AbortController();controller.abort();let queries=0;const stopped=observeMotionPreference({signal:controller.signal,match:()=>{queries++;return query;}});assert.equal(queries,0);assert.equal(stopped.advance(1),0);
 for(const match of [()=>null,()=>{throw Error('unavailable')}]){const fallback=observeMotionPreference({match});assert.equal(fallback.reduced(),false);assert.equal(fallback.advance(.1),.1);fallback.dispose();}
});
test('owner cancellation removes modern and legacy listeners and late events cannot revive scenes',()=>{
 for(const legacy of [false,true]){let listener=null,removed=0;const query={matches:false};if(legacy){query.addListener=fn=>listener=fn;query.removeListener=fn=>{assert.equal(fn,listener);removed++;};}else{query.addEventListener=(_name,fn)=>listener=fn;query.removeEventListener=(_name,fn)=>{assert.equal(fn,listener);removed++;};}const controller=new AbortController(),changes=[],motion=observeMotionPreference({signal:controller.signal,match:()=>query,onChange:v=>changes.push(v)});controller.abort();query.matches=true;listener();motion.dispose();assert.deepEqual(changes,[]);assert.equal(removed,1);assert.equal(motion.reduced(),false);}
});
test('updated preference changes new seat actions while an in-progress functional transition can finish',()=>{
 let reduced=false;const seat=createSeatMotion({getReducedMotion:()=>reduced}),start={x:COAST_SEAT.approachX,z:COAST_SEAT.z,heading:COAST_SEAT.heading};seat.start(start,[]);seat.step(.1);reduced=true;assert.equal(seat.get().seated,false);for(let i=0;i<1000&&!seat.get().seated;i++)seat.step(.05);assert.equal(seat.get().seated,true);assert.equal(seat.stand().phase,'idle');assert.equal(seat.start(start,[]).phase,'seated');reduced=false;assert.equal(seat.stand().phase,'rise');
});
test('live gait preference suppresses decorative bob without stopping functional walking',()=>{
 let reduced=false;const gait=createGait({getReducedMotion:()=>reduced});let normal;for(let i=0;i<10;i++)normal=gait.step(.03,.02,{speed:1});assert.notEqual(normal.bob,0);reduced=true;const quiet=gait.step(.03,.02,{speed:1});assert.equal(quiet.bob,0);assert.ok(quiet.phase>normal.phase);assert.ok(quiet.blend>0);reduced=false;assert.notEqual(gait.step(.03,.02,{speed:1}).bob,0);
});

test('a live camera preference removes follow easing and restores it without replacing the rig',()=>{
 let reduced=false;const player={x:0,z:0,heading:0},rig=createCameraRig({camera:new THREE.OrthographicCamera(-1,1,1,-1,.1,600),initial:player,getReducedMotion:()=>reduced});rig.resize(1280,800);rig.setMode('third');rig.update(0,player,true);
 const next={...player,x:10};rig.update(.016,next);assert.ok(rig.getCamera().position.x>0&&rig.getCamera().position.x<10);reduced=true;rig.update(.016,next);assert.ok(Math.abs(rig.getCamera().position.x-10)<1e-9);reduced=false;rig.update(.016,{...next,x:20});assert.ok(rig.getCamera().position.x>10&&rig.getCamera().position.x<20);
});

test('switching during a blink restores an open static expression even while a dialog pauses the scene',()=>{
 let reduced=false;const model=createCompanion({getReducedMotion:()=>reduced}),position={x:0,z:0,heading:0};
 try{model.update(.05,0,2.865,false,position);assert.equal(model.group.userData.expression,'blink');reduced=true;model.update(0,0,2.865,true,position);assert.equal(model.group.userData.expression,'smile');model.update(.1,0,3,false,position);assert.equal(model.group.userData.expression,'smile');reduced=false;model.update(.05,0,2.865,false,position);assert.equal(model.group.userData.expression,'blink');}finally{releaseSceneResources([model.group]);}
});
