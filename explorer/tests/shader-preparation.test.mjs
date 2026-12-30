import test from 'node:test';import assert from 'node:assert/strict';
import {prepareSceneShaders} from '../dist/shader-preparation.js';
import {PREPARATION_TURN} from '../dist/preparation-turn.mjs';
function fixture({parallel=true,ready=true,linked=true,shadow=true}={}){
 const state={ready,linked,disposed:false,reads:0,compiles:[]},a={},b={},extension={COMPLETION_STATUS_KHR:7};
 const gl={LINK_STATUS:8,isContextLost:()=>false,flush(){},getExtension:()=>parallel?extension:null,getProgramParameter(program,type){if(state.disposed)throw Error('Disposed native program was queried');state.reads++;return type===7?state.ready:state.linked}};
 const renderer={shadowMap:{enabled:shadow},info:{programs:[]},getContext:()=>gl,compile(){state.compiles.push(this.shadowMap.enabled);this.info.programs=[{program:a},{program:b},{program:a}]}};
 return{renderer,state,options:{renderer,scene:{traverse:visitor=>visitor({isMesh:true})},camera:{}}};
}
test('preparation covers shadow variants and restores the original quality before waiting',async()=>{
 const f=fixture(),result=await prepareSceneShaders({...f.options,includeUnshadowed:true});assert.deepEqual(f.state.compiles,[true,false]);assert.equal(f.renderer.shadowMap.enabled,true);assert.equal(result.programs,2);assert.equal(result.parallelCompilation,true);assert.ok(result.durationMs>=0);
 const lite=fixture({parallel:false,shadow:false});assert.equal((await prepareSceneShaders({...lite.options,includeUnshadowed:true})).parallelCompilation,false);assert.deepEqual(lite.state.compiles,[false]);
});
test('aborting a pending preparation stops native polling before disposed programs can be read',async()=>{
 const f=fixture({ready:false}),controller=new AbortController(),pending=prepareSceneShaders({...f.options,signal:controller.signal});await new Promise(r=>setTimeout(r,15));controller.abort();f.state.disposed=true;await assert.rejects(pending,{name:'AbortError'});const reads=f.state.reads;await new Promise(r=>setTimeout(r,25));assert.equal(f.state.reads,reads);
});
test('context disposal without an abort signal also stops pending native polling',async()=>{
 const f=fixture({ready:false}),pending=prepareSceneShaders({...f.options,isDisposed:()=>f.state.disposed});f.state.disposed=true;await assert.rejects(pending,{name:'AbortError'});assert.equal(f.state.reads,0);
});
test('shader link errors and compile errors reject while preserving quality state',async()=>{
 const f=fixture({linked:false});await assert.rejects(prepareSceneShaders({...f.options,includeUnshadowed:true}),/linked/);assert.equal(f.renderer.shadowMap.enabled,true);
 let count=0;f.renderer.compile=()=>{if(++count===2)throw Error('compile error')};await assert.rejects(prepareSceneShaders({...f.options,includeUnshadowed:true}),/compile error/);assert.equal(f.renderer.shadowMap.enabled,true);
});
test('cancelling during a compile slice prevents later objects and polling from touching the renderer',async()=>{
 const f=fixture(),controller=new AbortController();let calls=0;f.options.scene.traverse=visitor=>{visitor({isMesh:true});visitor({isMesh:true})};f.renderer.compile=()=>{calls++;controller.abort();f.state.disposed=true};await assert.rejects(prepareSceneShaders({...f.options,signal:controller.signal,includeUnshadowed:true}),{name:'AbortError'});assert.equal(calls,1);assert.equal(f.state.reads,0);assert.equal(f.renderer.shadowMap.enabled,true);
});

test('without parallel compilation, each new program is checked before the next object is compiled',async()=>{
 const f=fixture({parallel:false}),order=[];f.options.scene.traverse=visit=>{visit({isMesh:true});visit({isMesh:true})};
 f.renderer.compile=function(){order.push('compile');this.info.programs.push({program:{}})};
 const gl=f.renderer.getContext();gl.getProgramParameter=()=>{order.push('link');return true};
 const result=await prepareSceneShaders({...f.options,includeUnshadowed:true});
 assert.equal(result.programs,4);assert.deepEqual(order,['compile','link','compile','link','compile','link','compile','link']);
});

test('fallback cancellation between native link checks stops later reads and compilation',async()=>{
 const f=fixture({parallel:false}),controller=new AbortController(),gl=f.renderer.getContext();let reads=0;
 gl.flush=()=>{assert.equal(f.state.disposed,false,'flush after disposal')};
 gl.getProgramParameter=()=>{if(f.state.disposed)throw Error('disposed read');reads++;setTimeout(()=>{controller.abort();f.state.disposed=true},0);return true};
 await assert.rejects(prepareSceneShaders({...f.options,signal:controller.signal,includeUnshadowed:true}),{name:'AbortError'});
 await new Promise(resolve=>setTimeout(resolve,20));assert.equal(reads,1);assert.deepEqual(f.state.compiles,[true]);assert.equal(f.renderer.shadowMap.enabled,true);
 const broken=fixture({parallel:false,linked:false});await assert.rejects(prepareSceneShaders(broken.options),/linked/);
});

test('linked program reflection is warmed once for both native compilation paths',async()=>{
 for(const parallel of [true,false]){
  const f=fixture({parallel}),calls=[];const items=[0,1].map(id=>({program:{},getUniforms(){assert.equal(f.state.linked,true);assert.equal(f.state.disposed,false);calls.push('uniform:'+id);},getAttributes(){calls.push('attribute:'+id);}}));
  f.renderer.compile=function(){this.info.programs=[...items,items[0]];};const result=await prepareSceneShaders({...f.options,includeUnshadowed:true});assert.deepEqual(calls,['uniform:0','attribute:0','uniform:1','attribute:1']);assert.equal(result.reflectedPrograms,2);assert.ok(result.reflectionMs>=0);
 }
});

test('reflection errors or cancellation prevent later native attribute and program access',async()=>{
 const f=fixture(),controller=new AbortController();let attributes=0,next=0;f.renderer.compile=function(){this.info.programs=[{program:{},getUniforms(){controller.abort();f.state.disposed=true;},getAttributes(){attributes++;}},{program:{},getUniforms(){next++;}}];};await assert.rejects(prepareSceneShaders({...f.options,signal:controller.signal}),{name:'AbortError'});assert.equal(attributes,0);assert.equal(next,0);
 const failed=fixture({parallel:false});failed.renderer.compile=function(){this.info.programs=[{program:{},getUniforms(){throw Error('reflection failed');}}];};await assert.rejects(prepareSceneShaders({...failed.options,includeUnshadowed:true}),/reflection failed/);assert.equal(failed.renderer.shadowMap.enabled,true);
});

test('cancellation inside a native readiness or link query prevents the next program and timer',async()=>{
 for(const parallel of [true,false]){const f=fixture({parallel}),controller=new AbortController();let calls=0;f.renderer.getContext().getProgramParameter=()=>{assert.equal(f.state.disposed,false);calls++;controller.abort();f.state.disposed=true;return true;};await assert.rejects(prepareSceneShaders({...f.options,signal:controller.signal}),{name:'AbortError'});assert.equal(calls,1);await new Promise(resolve=>setTimeout(resolve,20));assert.equal(calls,1);}
});

test('the preparation announcement stays live until settlement and closes on abort or shader failure',async()=>{
 const oldWindow=globalThis.window,oldChannel=globalThis.BroadcastChannel,channels=[];
 class Channel{constructor(){this.messages=[];this.closed=0;channels.push(this)}postMessage(data){this.messages.push(data.active)}close(){this.closed++}}
 globalThis.window={};globalThis.BroadcastChannel=Channel;
 try{
  const f=fixture({ready:false}),controller=new AbortController(),pending=prepareSceneShaders({...f.options,signal:controller.signal});await new Promise(r=>setTimeout(r,20));assert.deepEqual(channels[0].messages,[true]);assert.equal(channels[0].closed,0);controller.abort();await assert.rejects(pending,{name:'AbortError'});assert.deepEqual(channels[0].messages,[true,false]);assert.equal(channels[0].closed,1);
  const broken=fixture({linked:false});await assert.rejects(prepareSceneShaders(broken.options),/linked/);assert.deepEqual(channels[1].messages,[true,false]);assert.equal(channels[1].closed,1);
 }finally{if(oldWindow===undefined)delete globalThis.window;else globalThis.window=oldWindow;globalThis.BroadcastChannel=oldChannel}
});

test('native turn acquisition guards compile work while parallel backends bypass it',async()=>{
 const oldWindow=globalThis.window,descriptor=Object.getOwnPropertyDescriptor(globalThis,'navigator');let grant,requested=0;
 const locks={request(name,{signal},callback){requested++;assert.equal(name,PREPARATION_TURN);return new Promise((resolve,reject)=>{signal.addEventListener('abort',()=>reject(signal.reason),{once:true});grant=()=>resolve(callback({}));});}};
 globalThis.window={};Object.defineProperty(globalThis,'navigator',{configurable:true,value:{locks}});
 try{
  const parallel=fixture();assert.equal((await prepareSceneShaders(parallel.options)).coordination.mode,'parallel');assert.equal(requested,0);
  const f=fixture({parallel:false}),pending=prepareSceneShaders(f.options);await new Promise(r=>setTimeout(r,10));assert.equal(f.state.compiles.length,0);grant();const result=await pending;assert.equal(result.coordination.mode,'exclusive');assert.ok(result.coordination.waitMs>=8);assert.ok(result.durationMs>=result.workMs);assert.equal(f.state.compiles.length,1);
  const cancelled=fixture({parallel:false}),controller=new AbortController(),task=prepareSceneShaders({...cancelled.options,signal:controller.signal}),rejected=assert.rejects(task,{name:'AbortError'});controller.abort();cancelled.state.disposed=true;await rejected;assert.equal(cancelled.state.compiles.length,0);assert.equal(cancelled.state.reads,0);
 }finally{if(oldWindow===undefined)delete globalThis.window;else globalThis.window=oldWindow;if(descriptor)Object.defineProperty(globalThis,'navigator',descriptor);else delete globalThis.navigator;}
});

test('an explicitly prepared profile is restored before completion, error and later rendering',async()=>{
 for(const linked of [true,false]){
  const f=fixture({linked}),events=[],compile=f.options.renderer.compile;
  f.options.renderer.compile=function(...args){assert.equal(this.shadowMap.enabled,false);return compile.apply(this,args);};
  const task=prepareSceneShaders({...f.options,shadowEnabled:false,onPreparing:v=>events.push(v)});
  if(linked)await task;else await assert.rejects(task,/linked/);
  assert.equal(f.options.renderer.shadowMap.enabled,true);assert.deepEqual(events,[true,false]);
 }
});

test('startup resamples the current profile after a queued turn and before shadow variants are chosen',async()=>{
 const f=fixture(),events=[];await prepareSceneShaders({...f.options,includeUnshadowed:()=>false,onPreparing:active=>{events.push(active);if(active)f.options.renderer.shadowMap.enabled=false;}});assert.equal(f.options.renderer.shadowMap.enabled,false);assert.deepEqual(events,[true,false]);
});

test('off-profile warming invalidates shared material bindings before the original frame resumes',async()=>{
 for(const kind of ['explicit','both']){
  const f=fixture(),objects=[];f.options.scene.traverse(object=>objects.push(object));f.options.scene.traverse=visit=>objects.forEach(visit);let version=0;const material={set needsUpdate(value){if(value)version++;}};for(const object of objects)object.material=[material,material];
  await prepareSceneShaders({...f.options,...(kind==='explicit'?{shadowEnabled:false}:{includeUnshadowed:true})});assert.equal(f.options.renderer.shadowMap.enabled,true);assert.equal(version,1);
 }
});

test('a deferred automatic policy is read after the granted-turn callback updates the preference',async()=>{
 const f=fixture();let automatic=false;await prepareSceneShaders({...f.options,includeUnshadowed:()=>automatic,onPreparing:active=>{if(active)automatic=true;}});assert.deepEqual(f.state.compiles,[true,false]);assert.equal(f.renderer.shadowMap.enabled,true);
});
