import test from 'node:test';import assert from 'node:assert/strict';
import {createScenePreload,fetchSceneBytes} from '../dist/scene-transfer.mjs';
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function mockFetch(t,fn){const original=globalThis.fetch;globalThis.fetch=fn;t.after(()=>globalThis.fetch=original);}

test('preload starts before its consumer and hands a ready response to one owner without refetching',async t=>{
 let requests=0;mockFetch(t,async()=>{requests++;return new Response(new Uint8Array([1,2,3]));});const preload=createScenePreload('/pack');assert.equal(requests,1);await flush();assert.equal(preload.diagnostics().phase,'ready');const scene=new AbortController(),claim=preload.take(scene.signal);assert.equal(preload.take(scene.signal),null);preload.cancel();assert.deepEqual([...new Uint8Array(await claim.promise)],[1,2,3]);assert.equal(requests,1);assert.equal(preload.available(),false);const snapshot=claim.diagnostics();assert.equal(snapshot.bytes,3);snapshot.bytes=999;assert.equal(claim.diagnostics().bytes,3);
});

test('handover while downloading transfers cancellation to the scene, not the entry',async t=>{
 let resolve,networkSignal;mockFetch(t,(_url,{signal})=>{networkSignal=signal;return new Promise(done=>resolve=done);});const preload=createScenePreload('/pack'),scene=new AbortController(),claim=preload.take(scene.signal);preload.cancel();assert.equal(networkSignal.aborted,false);scene.abort();assert.equal(networkSignal.aborted,true);resolve(new Response(new Uint8Array([1])));await assert.rejects(claim.promise);assert.equal(claim.diagnostics().phase,'cancelled');assert.equal(preload.take(),null);
});

test('entry cancellation before claim discards ready or late data and cannot be claimed afterward',async t=>{
 let resolve,networkSignal;mockFetch(t,(_url,{signal})=>{networkSignal=signal;return new Promise(done=>resolve=done);});const preload=createScenePreload('/pack');preload.cancel();assert.equal(networkSignal.aborted,true);assert.equal(preload.take(),null);resolve(new Response(new Uint8Array([1,2])));await flush();assert.equal(preload.diagnostics().phase,'cancelled');assert.equal(preload.diagnostics().bytes,0);
 globalThis.fetch=async()=>new Response(new Uint8Array([1,2]));const ready=createScenePreload('/pack');await flush();ready.cancel();assert.equal(ready.take(),null);assert.equal(ready.diagnostics().phase,'cancelled');
});

test('the network deadline starts at prefetch, never restarts at handover, and permits a fresh retry',async t=>{
 let requests=0;mockFetch(t,(_url,{signal})=>{requests++;return new Promise((_resolve,reject)=>signal.addEventListener('abort',()=>reject(signal.reason),{once:true}));});const preload=createScenePreload('/pack',{timeout:12});await new Promise(resolve=>setTimeout(resolve,25));const claim=preload.take();await assert.rejects(claim.promise,/timeout/);assert.equal(claim.diagnostics().phase,'failed');assert.equal(requests,1);assert.equal(preload.take(),null);
 globalThis.fetch=async()=>{requests++;return new Response(new Uint8Array([3]));};const retry=createScenePreload('/pack'),next=retry.take();assert.equal((await next.promise).byteLength,1);assert.equal(requests,2);assert.equal(next.diagnostics().phase,'ready');
});

test('HTTP errors remain failures when claimed later and are not silently retried',async t=>{
 let requests=0;mockFetch(t,async()=>{requests++;return new Response('Unavailable',{status:503});});const preload=createScenePreload('/pack');await flush();const claim=preload.take();await assert.rejects(claim.promise,/503/);assert.equal(preload.take(),null);assert.equal(requests,1);assert.equal(claim.diagnostics().phase,'failed');
});

test('late native response cannot evade elapsed-time checks before handover',async t=>{
 mockFetch(t,async()=>{const until=performance.now()+30;while(performance.now()<until){}return new Response(new Uint8Array([1]));});const preload=createScenePreload('/pack',{timeout:10});await assert.rejects(preload.take().promise,/timeout/);assert.equal(preload.diagnostics().phase,'failed');
 const cancelled=new AbortController();cancelled.abort();await assert.rejects(fetchSceneBytes('/pack',{signal:cancelled.signal}));
});
