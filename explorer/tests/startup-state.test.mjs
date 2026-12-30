import test from 'node:test';import assert from 'node:assert/strict';
import {snapshotStartupScene} from '../src/startup-state.mjs';
const state=()=>({phase:'loading',history:[{attempt:1,elapsedMs:100,steps:[{step:'module',durationMs:100}]},{attempt:2,elapsedMs:1200,steps:[{step:'module',durationMs:1000},{step:'transfer',durationMs:200}]}]});
test('a report extends a stalled current stage without changing completed stages or previous attempts',()=>{
 const input=state(),copy=snapshotStartupScene(input,2000,9000);assert.equal(copy.history[1].elapsedMs,8200);assert.equal(copy.history[1].steps[1].durationMs,7200);assert.equal(copy.history[1].steps[0].durationMs,1000);assert.deepEqual(copy.history[0],input.history[0]);assert.deepEqual(input,state());copy.history[0].elapsedMs=999;assert.equal(input.history[0].elapsedMs,100);assert.deepEqual(snapshotStartupScene(input,2000,1999),input);
});
test('ready and unavailable reports retain their completed durations and missing scene is null',()=>{
 for(const phase of ['ready','unavailable','suspended']){const input={...state(),phase};assert.deepEqual(snapshotStartupScene(input,2000,30000),input);}assert.equal(snapshotStartupScene(null,0,10000),null);
});
