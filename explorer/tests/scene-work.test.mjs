import test from 'node:test';import assert from 'node:assert/strict';
import {observeSceneWork,announceScenePreparation} from '../dist/scene-work.mjs';
function bus(){const channels=new Set(),sent=[];return{channels,sent,open(){const c=new EventTarget();c.postMessage=data=>{if(!channels.has(c))throw Error('closed');sent.push(structuredClone(data));for(const other of channels)if(other!==c)other.dispatchEvent(Object.assign(new Event('message'),{data:structuredClone(data)}))};c.close=()=>channels.delete(c);channels.add(c);return c}}}
function clock(){let time=0,next=0;const timers=new Map();return{now:()=>time,advance:ms=>time+=ms,timers,repeat:fn=>{timers.set(++next,fn);return next},cancel:id=>timers.delete(id),pulse(){for(const fn of timers.values())fn()}}}

test('only foreign,well-formed preparation messages affect a scene',()=>{
 const b=bus(),c=clock(),changes=[],watch=observeSceneWork({createChannel:()=>b.open(),page:'a',now:c.now,onChange:busy=>changes.push(busy)}),sender=b.open();
 for(const data of[null,{}, {v:2,page:'b',job:'1',active:true},{v:1,page:'a',job:'1',active:true},{v:1,page:'b',job:'1',active:'yes'}])sender.postMessage(data);
 assert.equal(watch.pending(),0);sender.postMessage({v:1,page:'b',job:'1',active:true});assert.equal(watch.pending(),1);sender.postMessage({v:1,page:'b',job:'1',active:true});assert.deepEqual(changes,[true]);sender.postMessage({v:1,page:'b',job:'1',active:false});assert.equal(watch.pending(),0);assert.deepEqual(changes,[true,false]);watch.dispose();sender.close();assert.equal(b.channels.size,0);
});

test('heartbeats keep work alive and completion closes its timer and channel once',()=>{
 const b=bus(),c=clock(),watch=observeSceneWork({createChannel:()=>b.open(),page:'a',now:c.now});const finish=announceScenePreparation({createChannel:()=>b.open(),page:'b',repeat:c.repeat,cancel:c.cancel,visibilityTarget:null});
 assert.equal(watch.pending(),1);c.advance(3000);c.pulse();c.advance(3000);assert.equal(watch.pending(),1);finish();finish();assert.equal(watch.pending(),0);assert.equal(c.timers.size,0);assert.equal(b.channels.size,1);watch.dispose();
});

test('a vanished sender cannot leave an idle scene suspended after its lease expires',()=>{
 const b=bus(),c=clock(),changes=[],watch=observeSceneWork({createChannel:()=>b.open(),page:'a',now:c.now,onChange:busy=>changes.push(busy)}),sender=b.open();sender.postMessage({v:1,page:'b',job:'1',active:true});sender.close();c.advance(3500);assert.equal(watch.pending(),0);assert.deepEqual(changes,[true,false]);watch.dispose();
});

test('several jobs,visibility changes and abort release only their own preparation',()=>{
 const b=bus(),c=clock(),visibility=new EventTarget(),abort=new AbortController();let visible=true;const watch=observeSceneWork({createChannel:()=>b.open(),page:'a',now:c.now});
 const one=announceScenePreparation({createChannel:()=>b.open(),page:'b',repeat:c.repeat,cancel:c.cancel,visible:()=>visible,visibilityTarget:visibility,signal:abort.signal});const two=announceScenePreparation({createChannel:()=>b.open(),page:'c',repeat:c.repeat,cancel:c.cancel,visibilityTarget:null});assert.equal(watch.pending(),2);
 visible=false;visibility.dispatchEvent(new Event('visibilitychange'));assert.equal(watch.pending(),1);visible=true;visibility.dispatchEvent(new Event('visibilitychange'));assert.equal(watch.pending(),2);abort.abort();assert.equal(watch.pending(),1);one();two();assert.equal(watch.pending(),0);assert.equal(c.timers.size,0);watch.dispose();assert.equal(b.channels.size,0);
});

test('unsupported channels and already aborted preparation allocate no timer',()=>{
 const c=clock(),abort=new AbortController();abort.abort();let opened=0;const factory=()=>{opened++;throw Error('unavailable')};
 const watch=observeSceneWork({createChannel:factory});assert.equal(watch.pending(),0);assert.equal(watch.diagnostics().supported,false);watch.dispose();announceScenePreparation({createChannel:factory,repeat:c.repeat,cancel:c.cancel})();announceScenePreparation({createChannel:factory,signal:abort.signal,repeat:c.repeat,cancel:c.cancel})();assert.equal(c.timers.size,0);assert.equal(opened,2);
});

test('an aborted observer detaches and cannot react to later messages',()=>{
 const b=bus(),abort=new AbortController();let changes=0;const watch=observeSceneWork({createChannel:()=>b.open(),page:'a',signal:abort.signal,onChange:()=>changes++}),sender=b.open();abort.abort();sender.postMessage({v:1,page:'b',job:'1',active:true});assert.equal(watch.pending(),0);assert.equal(changes,0);assert.equal(b.channels.size,1);sender.close();
});

test('outstanding peer bookkeeping is bounded and expired entries free capacity',()=>{
 const b=bus(),c=clock(),watch=observeSceneWork({createChannel:()=>b.open(),page:'a',now:c.now}),sender=b.open();for(let i=0;i<100;i++)sender.postMessage({v:1,page:'b',job:String(i),active:true});assert.equal(watch.pending(),16);c.advance(3500);assert.equal(watch.pending(),0);sender.postMessage({v:1,page:'b',job:'new',active:true});assert.equal(watch.pending(),1);watch.dispose();sender.close();
});
