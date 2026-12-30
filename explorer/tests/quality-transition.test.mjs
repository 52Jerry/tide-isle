import test from 'node:test';import assert from 'node:assert/strict';
import {createQualityTransition} from '../dist/quality-transition.mjs';
import {createQualityPreparation} from '../dist/quality-preparation.js';
const tick=()=>new Promise(r=>setTimeout(r,0));
const deferred=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no});return{promise,resolve,reject};};

test('cold quality keeps the old mode until preparation completes; warmed changes commit synchronously',async()=>{
 let mode='standard',ready=false;const gate=deferred(),states=[];const t=createQualityTransition({prepare:()=>ready?undefined:gate.promise,apply:value=>mode=value,onState:s=>states.push(s.phase)});
 const pending=t.request('lite');assert.equal(mode,'standard');assert.equal(t.pending(),true);assert.equal(t.diagnostics().phase,'queued');gate.resolve();assert.equal(await pending,true);assert.equal(mode,'lite');ready=true;assert.equal(t.request('standard'),true);assert.equal(mode,'standard');assert.deepEqual(states,['queued','ready','ready']);
});

test('a superseded slow quality request cannot commit, report failure or remove the new request',async()=>{
 const gates=[deferred(),deferred()],signals=[],states=[];let calls=0,mode='standard';const t=createQualityTransition({prepare:(value,{signal,onPreparing})=>{signals.push(signal);onPreparing();return gates[calls++].promise;},apply:v=>mode=v,onState:s=>states.push({...s})});
 const first=t.request('lite'),second=t.request('standard');assert.equal(signals[0].aborted,true);gates[0].reject(Error('old failed'));assert.equal(await first,false);assert.equal(t.pending(),true);assert.equal(mode,'standard');gates[1].resolve();assert.equal(await second,true);assert.equal(t.pending(),false);assert.equal(states.some(s=>s.phase==='failed'),false);assert.equal(t.diagnostics().target,'standard');
});

test('failed preparation preserves the old mode and a new explicit choice may retry',async()=>{
 let mode='standard',calls=0;const t=createQualityTransition({prepare:()=>++calls===1?Promise.reject(new DOMException('timeout','TimeoutError')):undefined,apply:v=>mode=v});assert.equal(await t.request('lite'),false);assert.equal(mode,'standard');assert.equal(t.failed(),true);assert.equal(t.diagnostics().error,'timeout');assert.equal(t.request('lite'),true);assert.equal(mode,'lite');assert.equal(t.failed(),false);
});

test('disposal cancels pending quality work without late UI state or commits',async()=>{
 const gate=deferred(),states=[];let signal,commits=0;const t=createQualityTransition({prepare:(_v,o)=>{signal=o.signal;return gate.promise;},apply:()=>commits++,onState:s=>states.push(s.phase)});const pending=t.request('lite');t.dispose();assert.equal(signal.aborted,true);gate.resolve();assert.equal(await pending,false);assert.equal(t.pending(),false);assert.equal(t.request('standard'),false);assert.equal(commits,0);assert.deepEqual(states,['queued']);assert.equal(t.diagnostics().phase,'disposed');
});

test('renderer profile work serializes cancellation, caches only completed profiles and retains full results',async()=>{
 const gates=[deferred(),deferred()],calls=[],busy=[];let inside=0,maximum=0;
 const q=createQualityPreparation({renderer:{},scene:{},getCamera:()=>({}),onPreparing:v=>busy.push(v),prepareShaders:async o=>{const i=calls.length;calls.push(o);inside++;maximum=Math.max(maximum,inside);o.onPreparing(true);try{await gates[i].promise;if(o.signal.aborted)throw o.signal.reason;return{programs:47,reflectedPrograms:47};}finally{o.onPreparing(false);inside--;}}});
 q.markPrepared('standard');assert.equal(q.prepare('standard'),undefined);const one=new AbortController(),first=q.prepare('lite',{signal:one.signal}),rejected=assert.rejects(first,{name:'AbortError'});await tick();one.abort();const second=q.prepare('lite');await tick();assert.equal(calls.length,1);gates[0].resolve();await rejected;await tick();assert.equal(calls.length,2);assert.equal(calls[1].shadowEnabled,false);gates[1].resolve();await second;assert.equal(maximum,1);assert.equal(q.prepare('lite'),undefined);assert.deepEqual(q.diagnostics().preparedProfiles,['standard','lite']);assert.equal(q.diagnostics().lastPreparation.reflectedPrograms,47);assert.deepEqual(busy,[true,false,true,false]);q.dispose();assert.throws(()=>q.prepare('standard'),{name:'AbortError'});
});

test('profile requests have a real bounded wait and elapsed-time checks reject late completion',async()=>{
 for(const kind of ['timer','late-return']){
  let clock=0;const q=createQualityPreparation({renderer:{},scene:{},getCamera:()=>({}),timeout:15,now:()=>clock,prepareShaders:async o=>{if(kind==='timer')return new Promise((_yes,no)=>o.signal.addEventListener('abort',()=>no(o.signal.reason),{once:true}));clock=16;return{programs:1};}});
  await assert.rejects(q.prepare('lite'),{name:'TimeoutError'});assert.deepEqual(q.diagnostics().preparedProfiles,[]);q.dispose();
 }
});

test('world disposal propagates to queued profile work and does not cache cancelled results',async()=>{
 const owner=new AbortController(),gate=deferred();let signal;const q=createQualityPreparation({renderer:{},scene:{},signal:owner.signal,getCamera:()=>({}),prepareShaders:async o=>{signal=o.signal;await gate.promise;return{programs:1};}});const pending=q.prepare('lite'),rejected=assert.rejects(pending,{name:'AbortError'});await tick();owner.abort();assert.equal(signal.aborted,true);gate.resolve();await rejected;assert.deepEqual(q.diagnostics().preparedProfiles,[]);q.dispose();
});
