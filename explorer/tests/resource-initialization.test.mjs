import test from 'node:test';import assert from 'node:assert/strict';
import {initializeResources} from '../dist/resource-initialization.mjs';
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return{promise,resolve,reject}};
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function resource(){return{disposed:0,dispose(){this.disposed++}};}
test('a failed sibling releases both completed and late resources exactly once',async()=>{
 const a=resource(),b=resource(),late=deferred(),failure=deferred(),error=new Error('environment failed');
 const pending=initializeResources([()=>a,()=>late.promise,()=>failure.promise]);await tick();failure.reject(error);await assert.rejects(pending,e=>e===error);assert.equal(a.disposed,1);assert.equal(b.disposed,0);late.resolve(b);await tick();assert.equal(b.disposed,1);
});
test('abort settles before a decoder returns and still owns its eventual value',async()=>{
 const controller=new AbortController(),late=deferred(),a=resource(),b=resource(),reason=new Error('deadline');
 const pending=initializeResources([()=>a,()=>late.promise],{signal:controller.signal});await tick();controller.abort(reason);await assert.rejects(pending,e=>e===reason);assert.equal(a.disposed,1);late.resolve(b);await tick();assert.equal(b.disposed,1);
});
test('successful initialization transfers ownership in factory order and removes abort cleanup',async()=>{
 const controller=new AbortController(),late=deferred(),a=resource(),b=resource(),pending=initializeResources([()=>late.promise,()=>b],{signal:controller.signal});await tick();late.resolve(a);assert.deepEqual(await pending,[a,b]);controller.abort();assert.equal(a.disposed,0);assert.equal(b.disposed,0);
});
test('stale generations and synchronous factory errors retain no adopted sibling',async()=>{
 let current=true;const late=deferred(),a=resource(),pending=initializeResources([()=>late.promise],{isCurrent:()=>current});await tick();current=false;late.resolve(a);await assert.rejects(pending,{name:'AbortError'});assert.equal(a.disposed,1);
 const b=resource(),error=new Error('synchronous setup');await assert.rejects(initializeResources([()=>b,()=>{throw error}]),e=>e===error);assert.equal(b.disposed,1);
});
test('a throwing disposer cannot strand a sibling or replace the initiating error',async()=>{
 const failure=deferred(),shared=resource(),other=resource(),error=new Error('setup');shared.dispose=()=>{shared.disposed++;throw Error('cleanup')};const pending=initializeResources([()=>shared,()=>shared,()=>other,()=>failure.promise]);await tick();failure.reject(error);await assert.rejects(pending,e=>e===error);assert.equal(shared.disposed,1);assert.equal(other.disposed,1);
});
test('an already cancelled scope does not start factories',async()=>{
 const controller=new AbortController();controller.abort();let called=0;await assert.rejects(initializeResources([()=>called++],{signal:controller.signal}),{name:'AbortError'});assert.equal(called,0);assert.deepEqual(await initializeResources([]),[]);
});
