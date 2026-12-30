import test from 'node:test';import assert from 'node:assert/strict';import {createSceneQuality} from '../dist/scene-quality.js';
function setup(initial,{coarse=false,prepareMode,onTransition}={}){globalThis.devicePixelRatio=2;globalThis.innerWidth=1280;globalThis.innerHeight=800;globalThis.matchMedia=()=>({matches:coarse});let pixelRatio=1;const changes=[],canvas={dataset:{}},renderer={shadowMap:{},setPixelRatio:v=>pixelRatio=v,getPixelRatio:()=>pixelRatio,setSize:()=>{}},sun={shadow:{mapSize:{x:1536,set(x){this.x=x}},map:null}},scene={children:[],traverse:()=>{}};return{canvas,changes,control:createSceneQuality({initial,canvas,renderer,sun,scene,prepareMode,onTransition,onChange:mode=>changes.push(mode)})};}

test('export measurements include active full intervals while pauses and preference resets remain separate',()=>{const {control}=setup('lite');for(let i=0;i<4000;i++)control.update({x:0,z:0},1/60);for(let i=0;i<50;i++)control.update({x:0,z:0},5,true);const d=control.diagnostics();assert.equal(d.measurements.session.frames,d.activeFrames);assert.equal(d.measurements.session.frames,4000);assert.equal(d.measurements.closedIntervals,1);assert.equal(d.measurements.session.longFrames100ms,0);assert.ok(Math.abs(d.measurements.session.activeSeconds-d.activeSeconds)<.01);control.set('standard');assert.equal(control.diagnostics().measurements.session.frames,0);control.update({x:0,z:0},.2);assert.equal(control.diagnostics().measurements.session.longFrames100ms,1);control.dispose();});
test('automatic quality handles sustained pressure within two seconds of active sampling',()=>{const {canvas,control,changes}=setup('auto');for(let i=0;i<30;i++)control.update({x:0,z:0},.04);assert.equal(canvas.dataset.quality,'standard');for(let i=0;i<20;i++)control.update({x:0,z:0},.04);assert.equal(canvas.dataset.quality,'lite');assert.equal(canvas.dataset.qualityPreference,'auto');assert.deepEqual(changes,['standard','lite']);const d=control.diagnostics();assert.equal(d.adaptation.reason,'frame-budget');assert.ok(d.adaptation.changedAtSeconds<=2);assert.ok(d.adaptation.sampleFrames>=30);assert.equal(d.adaptation.missedBudgetFraction,1);});
test('manual standard quality is preserved even on slow frames',()=>{const {canvas,control}=setup('standard');for(let i=0;i<300;i++)control.update({x:0,z:0},.04);assert.equal(canvas.dataset.quality,'standard');});

test('auto follows the 45 FPS budget without downgrading for one isolated hitch',()=>{
 const {control,canvas}=setup('auto');for(let i=0;i<220;i++)control.update({x:0,z:0},1/60);control.update({x:0,z:0},.6);for(let i=0;i<200;i++)control.update({x:0,z:0},1/60);assert.equal(canvas.dataset.quality,'standard');
 for(let i=0;i<280;i++)control.update({x:0,z:0},.025);assert.equal(canvas.dataset.quality,'lite');
});
test('diagnostics retain active long frames and exclude paused or invalid intervals',()=>{
 const {control}=setup('standard');control.update({x:0,z:0},.8);control.update({x:0,z:0},.06);control.update({x:0,z:0},9,true);for(const dt of [NaN,Infinity,-1,0])control.update({x:0,z:0},dt);
 const d=control.diagnostics();assert.equal(d.activeFrames,2);assert.equal(d.activeSeconds,.86);assert.equal(d.longFrames50ms,2);assert.equal(d.longFrames100ms,1);assert.equal(d.maxFrameMs,800);
});

test('one long call cannot fill a decision window but eight consecutive severe frames trigger recovery',()=>{
 const {control}=setup('auto');for(let i=0;i<40;i++)control.update({x:0,z:0},1/60);control.update({x:0,z:0},.8);assert.equal(control.get(),'standard');assert.equal(control.diagnostics().longFrames100ms,1);for(let i=0;i<120;i++)control.update({x:0,z:0},1/60);assert.equal(control.get(),'standard');
 for(let i=0;i<7;i++)control.update({x:0,z:0},.08);assert.equal(control.get(),'standard');control.update({x:0,z:0},.08);assert.equal(control.get(),'lite');assert.equal(control.diagnostics().adaptation.sampleKind,'severe-streak');
});

test('a menu pause and invalid first interval discard a partially collected slow window',()=>{
 for(const interruption of ['pause','first-frame']){
  const {control}=setup('auto');for(let i=0;i<40;i++)control.update({x:0,z:0},.04);assert.equal(control.get(),'standard');
  control.update({x:0,z:0},interruption==='pause'?20:0,interruption==='pause');
  for(let i=0;i<20;i++)control.update({x:0,z:0},.04);assert.equal(control.get(),'standard');
  for(let i=0;i<200;i++)control.update({x:0,z:0},1/60);assert.equal(control.get(),'standard');
 }
});

test('a minority of hitches keeps detail while sustained missed frames step down without oscillation',()=>{
 const {control,changes}=setup('auto');for(let i=0;i<400;i++)control.update({x:0,z:0},i%10===0?.15:1/60);assert.equal(control.get(),'standard');
 for(let i=0;i<240;i++)control.update({x:0,z:0},i%2?.028:1/60);assert.equal(control.get(),'lite');
 for(let i=0;i<1000;i++)control.update({x:0,z:0},1/120);assert.deepEqual(changes,['standard','lite']);
});

test('the exact 45 FPS boundary keeps standard and manual choices reset previous adaptation',()=>{
 const {control,changes}=setup('auto');for(let i=0;i<400;i++)control.update({x:0,z:0},1/45);assert.equal(control.get(),'standard');
 for(let i=0;i<120;i++)control.update({x:0,z:0},.04);assert.equal(control.get(),'lite');control.set('standard');assert.equal(control.diagnostics().adaptation.reason,'manual');assert.equal(control.diagnostics().activeFrames,0);for(let i=0;i<200;i++)control.update({x:0,z:0},.04);assert.equal(control.get(),'standard');assert.deepEqual(changes,['standard','lite','standard']);
});

test('coarse-device auto and every explicit preference notify the effective detail setting',()=>{
 const {control,changes,canvas}=setup('auto',{coarse:true});assert.equal(control.get(),'lite');assert.equal(control.diagnostics().adaptation.reason,'device');assert.deepEqual(changes,['lite']);
 control.set('standard');control.set('auto');assert.deepEqual(changes,['lite','standard','lite']);assert.equal(canvas.dataset.qualityPreference,'auto');assert.equal(control.diagnostics().adaptation.changedAtSeconds,null);
});

test('startup contention applies only to automatic quality and keeps the stored preference',()=>{
 const {control,canvas}=setup('auto');control.set('auto',{startupContended:true});assert.equal(control.get(),'lite');assert.equal(control.diagnostics().requested,'auto');assert.equal(canvas.dataset.qualityPreference,'auto');assert.equal(control.diagnostics().adaptation.reason,'startup-contention');
 for(let i=0;i<200;i++)control.update({x:0,z:0},1/120);assert.equal(control.get(),'lite');
 control.set('standard',{startupContended:true});assert.equal(control.get(),'standard');assert.equal(control.diagnostics().adaptation.reason,'manual');control.set('auto');assert.equal(control.get(),'standard');assert.equal(control.diagnostics().adaptation.reason,'sampling');control.dispose();
 const coarse=setup('auto',{coarse:true});coarse.control.set('auto',{startupContended:true});assert.equal(coarse.control.get(),'lite');assert.equal(coarse.control.diagnostics().adaptation.reason,'device');coarse.control.dispose();
});

test('a tight startup budget selects lite for auto while honoring an explicit preset',()=>{
 const {control,canvas}=setup('auto');
 control.set('auto',{startupConstrained:true});
 assert.equal(canvas.dataset.quality,'lite');
 assert.equal(canvas.dataset.qualityPreference,'auto');
 assert.equal(control.diagnostics().adaptation.reason,'startup-budget');
 control.set('standard',{startupConstrained:true});
 assert.equal(canvas.dataset.quality,'standard');
 assert.equal(control.diagnostics().adaptation.reason,'manual');
 control.set('auto');
 assert.equal(canvas.dataset.quality,'standard');
 control.dispose();
});

test('switching shadows invalidates every current material once without replacing it',()=>{
 const material=()=>({version:0,set needsUpdate(value){if(value)this.version++}}),shared=material(),other=material(),later=material(),objects=[{material:shared},{material:[shared,other]}];
 Object.assign(globalThis,{devicePixelRatio:1,innerWidth:1280,innerHeight:800,matchMedia:()=>({matches:false})});const renderer={shadowMap:{enabled:true},setPixelRatio(){},getPixelRatio:()=>1,setSize(){}},sun={shadow:{mapSize:{x:1536,set(x){this.x=x}}}},scene={children:[],traverse:visit=>objects.forEach(visit)},control=createSceneQuality({renderer,sun,scene,canvas:{dataset:{}},initial:'standard'});
 assert.equal(shared.version,0);control.set('lite');assert.equal(shared.version,1);assert.equal(other.version,1);control.set('lite');assert.equal(shared.version,1);objects.push({material:later});control.set('standard');assert.equal(shared.version,2);assert.equal(other.version,2);assert.equal(later.version,1);assert.equal(objects[0].material,shared);
});

test('automatic pressure starts one preparation and commits detail only after it completes',async()=>{
 let finish,calls=0;const {control,changes}=setup('auto',{prepareMode:()=>{calls++;return new Promise(r=>finish=r);}});
 for(let i=0;i<200;i++)control.update({x:0,z:0},.04);assert.equal(calls,1);assert.equal(control.get(),'standard');assert.equal(control.diagnostics().transition.phase,'queued');assert.deepEqual(changes,['standard']);finish();await new Promise(r=>setTimeout(r,0));assert.equal(control.get(),'lite');assert.deepEqual(changes,['standard','lite']);assert.equal(control.diagnostics().requested,'auto');control.dispose();
});

test('failed automatic preparation does not repeatedly queue itself during continued slow frames',async()=>{
 let calls=0;const {control}=setup('auto',{prepareMode:()=>{calls++;return Promise.reject(Error('failed'));}});for(let i=0;i<100;i++)control.update({x:0,z:0},.04);await new Promise(r=>setTimeout(r,0));for(let i=0;i<500;i++)control.update({x:0,z:0},.04);assert.equal(calls,1);assert.equal(control.get(),'standard');assert.equal(control.diagnostics().transition.phase,'failed');control.dispose();
});
