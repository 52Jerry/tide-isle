import test from 'node:test';
import assert from 'node:assert/strict';
import {createGpuFrameQueue} from '../dist/gpu-frame-queue.mjs';
function fixture(){let id=0;const statuses=new Map(),calls=[],deleted=[];const gl={SYNC_GPU_COMMANDS_COMPLETE:37143,TIMEOUT_EXPIRED:37147,ALREADY_SIGNALED:37146,CONDITION_SATISFIED:37148,WAIT_FAILED:37149,fenceSync(condition,flags){calls.push(['fence',condition,flags]);const sync={id:++id};statuses.set(sync,gl.TIMEOUT_EXPIRED);return sync;},clientWaitSync(sync,flags,timeout){calls.push(['wait',flags,timeout]);return statuses.get(sync);},deleteSync(sync){deleted.push(sync);statuses.delete(sync);},flush(){calls.push(['flush']);},isContextLost:()=>false};return{gl,statuses,calls,deleted};}
test('unfinished GPU work stays bounded while simulation and input can keep advancing',()=>{
 const f=fixture(),q=createGpuFrameQueue(f.gl);let simulated=0,draws=0;
 for(let i=0;i<120;i++){simulated++;q.render(()=>draws++);}
 assert.equal(simulated,120);assert.equal(draws,2);assert.equal(f.statuses.size,2);assert.equal(q.diagnostics().skipped,118);
 assert.ok(f.calls.filter(c=>c[0]==='wait').every(c=>c[1]===0&&c[2]===0),'all checks use zero timeout');
 assert.ok(f.calls.filter(c=>c[0]==='fence').every(c=>c[1]===f.gl.SYNC_GPU_COMMANDS_COMPLETE&&c[2]===0));q.dispose();assert.equal(f.statuses.size,0);
});
test('completed work releases its own sync and admits the next frame without waiting for later work',()=>{
 const f=fixture(),q=createGpuFrameQueue(f.gl);let draws=0;q.render(()=>draws++);q.render(()=>draws++);const first=[...f.statuses.keys()][0];f.statuses.set(first,f.gl.CONDITION_SATISFIED);
 assert.ok(q.render(()=>draws++));assert.equal(draws,3);assert.deepEqual(f.deleted,[first]);assert.equal(q.diagnostics().completed,1);assert.equal(q.diagnostics().pending,2);q.dispose();
});
test('a fast GPU can present every callback with at most one pending fence',()=>{
 const f=fixture(),q=createGpuFrameQueue(f.gl);let draws=0;
 for(let i=0;i<120;i++){for(const sync of f.statuses.keys())f.statuses.set(sync,f.gl.ALREADY_SIGNALED);assert.ok(q.render(()=>draws++));}
 assert.equal(draws,120);assert.equal(q.diagnostics().skipped,0);assert.equal(q.diagnostics().peakPending,1);q.dispose();assert.equal(f.deleted.length,120);
});
test('unsupported or failed sync APIs keep the existing drawing path and release owned fences',()=>{
 for(const failure of['unsupported','wait-failed','wait-error','fence-unavailable','submit-error']){
  const f=fixture();if(failure==='unsupported')delete f.gl.clientWaitSync;
  const q=createGpuFrameQueue(f.gl);q.render(()=>{});
  if(failure==='wait-failed')for(const sync of f.statuses.keys())f.statuses.set(sync,f.gl.WAIT_FAILED);
  if(failure==='wait-error')f.gl.clientWaitSync=()=>{throw Error('denied')};
  if(failure==='fence-unavailable')f.gl.fenceSync=()=>null;
  if(failure==='submit-error')f.gl.fenceSync=()=>{throw Error('lost')};
  let draws=0;for(let i=0;i<10;i++)assert.ok(q.render(()=>draws++));assert.equal(draws,10);assert.equal(q.diagnostics().reason,failure);assert.equal(f.statuses.size,0);q.dispose();
 }
});
test('context loss and repeated disposal release sync objects once and never draw after disposal',()=>{
 const f=fixture(),q=createGpuFrameQueue(f.gl);q.render(()=>{});q.render(()=>{});f.gl.isContextLost=()=>true;q.render(()=>{});assert.equal(q.diagnostics().reason,'context-lost');assert.equal(f.deleted.length,2);q.dispose();q.dispose();assert.equal(f.deleted.length,2);assert.equal(q.render(()=>assert.fail('disposed draw')),false);
});
test('a draw failure propagates without recording or allocating a submitted frame',()=>{
 const f=fixture(),q=createGpuFrameQueue(f.gl),error=Error('draw failed');assert.throws(()=>q.render(()=>{throw error}),e=>e===error);assert.equal(q.diagnostics().submitted,0);assert.equal(f.statuses.size,0);q.dispose();
});
test('queue limits reject invalid values and accept a bounded custom capacity',()=>{
 for(const maxPending of[0,-1,NaN,Infinity,1.5,5])assert.throws(()=>createGpuFrameQueue({}, {maxPending}),RangeError);
 const f=fixture(),q=createGpuFrameQueue(f.gl,{maxPending:1});assert.ok(q.render(()=>{}));assert.equal(q.render(()=>{}),false);q.dispose();
});
test('quality timing measures submitted frames rather than skipped callbacks and excludes idle periods',()=>{
 const f=fixture(),q=createGpuFrameQueue(f.gl,{maxPending:1}),intervals=[];
 const draw=dt=>intervals.push(dt);q.render(draw,{time:0});
 for(const time of[16,32,48])assert.equal(q.render(draw,{time}),false);
 for(const sync of f.statuses.keys())f.statuses.set(sync,f.gl.ALREADY_SIGNALED);
 q.render(draw,{time:64});assert.deepEqual(intervals,[0,.064]);
 q.resetTiming();for(const sync of f.statuses.keys())f.statuses.set(sync,f.gl.ALREADY_SIGNALED);
 q.render(draw,{time:10000});assert.deepEqual(intervals,[0,.064,0]);
 for(const sync of f.statuses.keys())f.statuses.set(sync,f.gl.ALREADY_SIGNALED);
 q.render(draw,{time:10016,paused:true});
 for(const sync of f.statuses.keys())f.statuses.set(sync,f.gl.ALREADY_SIGNALED);
 q.render(draw,{time:20000});assert.deepEqual(intervals,[0,.064,0,0,0]);q.dispose();
});
