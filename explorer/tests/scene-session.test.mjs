import test from 'node:test';import assert from 'node:assert/strict';
import {createSceneSession} from '../dist/scene-session.mjs';
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return{promise,resolve,reject}};
const flush=()=>new Promise(resolve=>setImmediate(resolve));
test('simultaneous requests share one load and suspension disposes its scene once',async()=>{
 let loads=0,disposals=0;const scene={dispose(){disposals++}},session=createSceneSession({load:async()=>{loads++;return scene}});
 const [a,b]=await Promise.all([session.ensure(),session.ensure()]);assert.equal(a,scene);assert.equal(b,scene);assert.equal(loads,1);session.suspend();session.suspend();session.dispose();assert.equal(disposals,1);assert.equal(await session.ensure(),null);
});
test('cancelled imports cannot construct a scene and a late old result cannot replace a new one',async()=>{
 const old=deferred(),next={dispose(){}},states=[];let calls=0,disposed=0;
 const session=createSceneSession({load:()=>++calls===1?old.promise:next,onState:s=>states.push(s.phase)});
 const a=session.ensure();await flush();session.suspend();assert.equal(await a,null);await session.ensure();old.resolve({dispose(){disposed++}});await flush();assert.equal(session.get(),next);assert.equal(disposed,1);assert.equal(states.at(-1),'ready');session.dispose();
 const s=createSceneSession({load:()=>{throw Error('must not load')}});const p=s.ensure();s.suspend();assert.equal(await p,null);await flush();assert.equal(s.status(),'suspended');s.dispose();
});
test('a hung load reaches its deadline, aborts requests, settles callers and permits retry',async()=>{
 let signal,attempt=0;const old=deferred(),session=createSceneSession({timeout:15,load:ctx=>{signal=ctx.signal;return++attempt===1?old.promise:{dispose(){}}}});
 assert.equal(await session.ensure(),null);assert.equal(signal.aborted,true);assert.equal(session.status(),'unavailable');assert.ok(await session.retry());assert.equal(session.status(),'ready');old.reject(Error('late failure'));await flush();assert.equal(session.status(),'ready');session.dispose();
});
test('a failed live scene is disposed; stale failure callbacks cannot destroy its replacement',async()=>{
 const callbacks=[];let disposals=0;const session=createSceneSession({load:ctx=>{callbacks.push(ctx.fail);return{dispose(){disposals++}}}});
 await session.ensure();callbacks[0]('context-lost');assert.equal(disposals,1);assert.equal(session.status(),'unavailable');await session.retry();callbacks[0]('context-lost');assert.equal(session.status(),'ready');session.dispose();assert.equal(disposals,2);
});
test('rejected startup does not poison the next attempt or leave callers pending',async()=>{
 let calls=0;const errors=[],session=createSceneSession({load:async()=>{if(++calls===1)throw Error('module failed');return{dispose(){}}},onError:e=>errors.push(e.message)});
 assert.equal(await session.ensure(),null);assert.deepEqual(errors,['module failed']);assert.ok(await session.retry());session.dispose();
});

test('a load finishing after the deadline cannot become ready before its delayed timer fires',async()=>{
 let disposals=0;const session=createSceneSession({timeout:10,load:()=>{const until=performance.now()+35;while(performance.now()<until){}return{dispose(){disposals++}}}});
 assert.equal(await session.ensure(),null);assert.equal(session.status(),'unavailable');assert.equal(disposals,1);session.dispose();
});

test('a preparation checkpoint enforces elapsed time even when the timeout task has not run',async()=>{
 let attempt=0,disposals=0,checkpoint,aborted;const reasons=[];
 const session=createSceneSession({timeout:10,onState:s=>reasons.push(s.reason),load:ctx=>{if(++attempt===1){const until=performance.now()+35;while(performance.now()<until){}checkpoint=ctx.isCurrent();aborted=ctx.signal.aborted;}return{dispose(){disposals++}}}});
 assert.equal(await session.ensure(),null);await flush();assert.equal(checkpoint,false);assert.equal(aborted,true);assert.ok(reasons.includes('timeout'));assert.equal(disposals,1);assert.ok(await session.retry());session.dispose();assert.equal(disposals,2);
});

test('a built scene can finish drawing after the loading deadline with the original quality budget intact',async()=>{
 let clock=0;
 const scene={dispose(){}};
 const session=createSceneSession({timeout:100,renderTimeout:60,now:()=>clock,load:({mark,isCurrent,remainingMs})=>{
  clock=40;mark('building');
  clock=80;mark('shaders');assert.equal(remainingMs(),20);
  clock=120;mark('first-frame');assert.equal(isCurrent(),true);
  clock=139;return scene;
 }});
 assert.equal(await session.ensure(),scene);
 assert.equal(session.diagnostics().history[0].elapsedMs,139);
 session.dispose();
});

test('the extra time runs once and cancels a stalled first draw even without progress callbacks',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 let clock=0,context;
 const session=createSceneSession({timeout:100,renderTimeout:60,now:()=>clock,load:ctx=>{
  context=ctx;
  return new Promise(()=>{});
 }});
 t.after(()=>session.dispose());
 const pending=session.ensure();
 await Promise.resolve();
 clock=40;t.mock.timers.tick(40);context.mark('building');
 clock=80;t.mock.timers.tick(40);context.mark('shaders');
 clock=100;t.mock.timers.tick(20);assert.equal(session.status(),'loading');
 clock=110;t.mock.timers.tick(10);context.mark('first-frame');context.mark('shaders');
 clock=130;t.mock.timers.tick(20);context.mark('first-frame');
 clock=140;t.mock.timers.tick(10);
 assert.equal(await pending,null);
 assert.equal(context.signal.aborted,true);
 assert.deepEqual(session.diagnostics().lastFailure,{attempt:1,step:'first-frame',reason:'timeout',elapsedMs:140});
});

test('a scene that reaches shaders at the original deadline cannot extend it',async()=>{
 let clock=0;
 const session=createSceneSession({timeout:100,renderTimeout:60,now:()=>clock,load:({mark,isCurrent})=>{
  clock=40;mark('building');
  clock=100;mark('shaders');
  assert.equal(isCurrent(),false);
  return null;
 }});
 assert.equal(await session.ensure(),null);
 assert.deepEqual(session.diagnostics().lastFailure,{attempt:1,step:'building',reason:'timeout',elapsedMs:100});
 session.dispose();
});

test('startup diagnostics measure ordered stages and export detached primitives only',async()=>{
 let clock=100;const published=[];const session=createSceneSession({now:()=>clock,onDiagnostics:s=>published.push(s),load:async({mark})=>{
  clock=120;mark('context');clock=150;mark('assets',{complete:0,total:23,failed:0});clock=190;mark('assets',{complete:23,total:23,failed:1,privateContent:'secret'});clock=200;mark('building');clock=250;mark('shaders');clock=300;mark('first-frame');clock=320;return{canvas:{privateContent:'secret'},dispose(){}};
 }});await session.ensure();const data=session.diagnostics(),row=data.history[0];assert.equal(row.elapsedMs,220);assert.deepEqual(row.steps.map(s=>s.step),['module','context','assets','building','shaders','first-frame']);assert.deepEqual(row.steps.map(s=>s.durationMs),[20,30,50,50,50,20]);assert.equal(row.steps.reduce((n,s)=>n+s.durationMs,0),row.elapsedMs);assert.deepEqual(row.assets,{complete:23,total:23,failed:1});assert.ok(!JSON.stringify(data).includes('secret'));row.steps[0].durationMs=999;published.at(-1).history[0].assets.complete=999;assert.equal(session.diagnostics().history[0].steps[0].durationMs,20);assert.equal(session.diagnostics().history[0].assets.complete,23);clock=1000;assert.equal(session.diagnostics().history[0].elapsedMs,220);session.dispose();
});

test('deadline reports the stalled stage, retains failure after retry and ignores stale progress',async()=>{
 let clock=0,old,attempt=0;const pending=deferred();const session=createSceneSession({now:()=>clock,load:ctx=>{if(++attempt===1){old=ctx;clock=5;ctx.mark('context');clock=10;ctx.mark('assets',{total:23,complete:1,failed:0});return pending.promise;}clock+=5;ctx.mark('context');return{dispose(){}};}});
 const first=session.ensure();await flush();clock=20001;assert.equal(old.isCurrent(),false);assert.equal(await first,null);const failure=session.diagnostics().lastFailure;assert.deepEqual(failure,{attempt:1,step:'assets',reason:'timeout',elapsedMs:20001});await session.retry();const ready=session.diagnostics();assert.equal(ready.phase,'ready');assert.equal(ready.attempts,2);assert.deepEqual(ready.lastFailure,failure);old.mark('shaders',{complete:999});old.fail('context-lost');assert.deepEqual(session.diagnostics(),ready);pending.resolve({dispose(){}});await flush();assert.deepEqual(session.diagnostics(),ready);session.dispose();
});

test('repeated retries bound diagnostic history and do not record arbitrary labels or errors',async()=>{
 let clock=0;const session=createSceneSession({now:()=>clock,load:({mark,fail})=>{clock++;mark('https://secret.example/token',{complete:-1,total:1001,failed:NaN});fail('private failure message',Error('secret stack'));return null;}});
 await session.ensure();for(let i=0;i<8;i++)await session.retry();const data=session.diagnostics();assert.equal(data.attempts,9);assert.equal(data.history.length,4);assert.deepEqual(data.history.map(h=>h.attempt),[6,7,8,9]);assert.ok(!JSON.stringify(data).includes('secret'));assert.equal(data.lastFailure.reason,'load-failed');assert.ok(data.history.every(h=>h.steps.length===1&&h.assets.total===0));session.dispose();
});

test('runtime failure identifies a live scene without inflating completed startup timings',async()=>{
 let clock=0,context;const session=createSceneSession({now:()=>clock,load:ctx=>{context=ctx;clock=50;ctx.mark('first-frame');clock=60;return{dispose(){}};}});await session.ensure();clock=30000;context.fail('context-lost');const data=session.diagnostics();assert.equal(data.history[0].elapsedMs,60);assert.deepEqual(data.lastFailure,{attempt:1,step:'running',reason:'context-lost',elapsedMs:30000});session.dispose();
});
