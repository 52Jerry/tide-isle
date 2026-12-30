import test from 'node:test';import assert from 'node:assert/strict';
import {createRetryableModule} from '../dist/retryable-module.mjs';
import {createSceneSession} from '../dist/scene-session.mjs';
test('concurrent rebuilds share one import and reuse its successful module',async()=>{
 let calls=0;const module={start:()=>{}},load=createRetryableModule(()=>{calls++;return module}),a=load(),b=load();assert.equal(a,b);assert.equal(await a,module);assert.equal(await load(),module);assert.equal(calls,1);
});
test('a failed import gets a new attempt while subsequent successful rebuilds reuse it',async()=>{
 const attempts=[],load=createRetryableModule(attempt=>{attempts.push(attempt);if(attempt===1)throw Error('network');return {ready:true}});await assert.rejects(load(),/network/);assert.deepEqual(await load(),{ready:true});await load();assert.deepEqual(attempts,[1,2]);
});
test('a late shared import cannot construct an invalidated scene generation',async()=>{
 let resolve,imports=0,constructed=0,disposed=0;const load=createRetryableModule(()=>{imports++;return new Promise(r=>resolve=r)}),session=createSceneSession({load:async({isCurrent})=>{await load();if(!isCurrent())return null;constructed++;return{dispose:()=>disposed++}}});
 const old=session.ensure();await Promise.resolve();await Promise.resolve();const current=session.retry();await Promise.resolve();resolve({});assert.equal(await old,null);assert.ok(await current);assert.equal(imports,1);assert.equal(constructed,1);session.dispose();assert.equal(disposed,1);
});
test('an abandoned hanging import allows a fresh attempt, and its late error cannot erase that attempt',async()=>{
 let rejectOld,resolveNew;const a=new AbortController(),attempts=[],load=createRetryableModule(attempt=>{attempts.push(attempt);return new Promise((resolve,reject)=>{if(attempt===1)rejectOld=reject;else resolveNew=resolve})});
 const old=load({signal:a.signal});await Promise.resolve();a.abort();const current=load();await Promise.resolve();rejectOld(Error('old request failed late'));await assert.rejects(old,/failed late/);assert.equal(load(),current);resolveNew({ready:true});assert.deepEqual(await current,{ready:true});assert.deepEqual(attempts,[1,2]);
});
test('aborting the scene after module success keeps the successful module cached',async()=>{
 const a=new AbortController();let calls=0;const load=createRetryableModule(()=>{calls++;return {ready:true}});await load({signal:a.signal});a.abort();assert.deepEqual(await load(),{ready:true});assert.equal(calls,1);
});
test('an already-aborted caller does not import or replace a valid cached module',async()=>{
 let calls=0;const load=createRetryableModule(()=>++calls),a=new AbortController();a.abort();await assert.rejects(load({signal:a.signal}),{name:'AbortError'});assert.equal(calls,0);assert.equal(await load(),1);await assert.rejects(load({signal:a.signal}),{name:'AbortError'});assert.equal(await load(),1);assert.equal(calls,1);
});
