import test from 'node:test';
import assert from 'node:assert/strict';
import {createFrameMeasurements} from '../dist/frame-measurements.mjs';

test('histogram bounds enclose the independent exact percentile and count both frame budgets',()=>{
 const m=createFrameMeasurements(),values=[];let seed=42;
 for(let i=0;i<800;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const dt=(8+seed%8000/1000)/1000;values.push(dt);m.record(dt,'lite');}
 for(const dt of [.0223,.0334,.08,1.42]){values.push(dt);m.record(dt,'standard');}
 const exact=values.map(dt=>dt*1000).sort((a,b)=>a-b)[Math.ceil(values.length*.95)-1],d=m.diagnostics().session;
 assert.equal(d.frames,values.length);assert.ok(d.p95LowerExclusiveMs<exact&&exact<=d.p95UpperInclusiveMs);assert.equal(d.over45BudgetFrames,values.filter(v=>v>1/45).length);assert.equal(d.over30BudgetFrames,values.filter(v=>v>1/30).length);assert.equal(d.longFrames100ms,1);assert.deepEqual(d.profiles,['standard','lite']);
});
test('bounded minute retention preserves all-session totals and never splits a long frame',()=>{
 const m=createFrameMeasurements({intervalSeconds:1,intervalLimit:2});for(let i=0;i<25;i++)m.record(.2,'lite');
 let d=m.diagnostics();assert.equal(d.closedIntervals,5);assert.equal(d.omittedIntervals,3);assert.deepEqual(d.intervals.map(r=>r.number),[4,5]);assert.equal(d.session.frames,25);assert.equal(d.session.activeSeconds,5);assert.equal(d.current,null);
 m.record(4.5,'lite');d=m.diagnostics();assert.equal(d.intervals.at(-1).frames,1);assert.equal(d.intervals.at(-1).activeSeconds,4.5);assert.equal(d.intervals.at(-1).maxFrameMs,4500);assert.equal(d.intervals.at(-1).p95LowerExclusiveMs,1000);assert.equal(d.intervals.at(-1).p95UpperInclusiveMs,4500);assert.equal(d.session.frames,26);assert.equal(d.session.activeSeconds,9.5);
});
test('reset, invalid inputs and returned-object mutation cannot corrupt subsequent reports',()=>{
 const m=createFrameMeasurements({intervalSeconds:1});for(const v of [NaN,Infinity,-1,0,Number.MAX_VALUE])m.record(v,'lite');assert.equal(m.diagnostics().session.frames,0);
 m.record(1,'standard');const d=m.diagnostics();d.intervals[0].frames=900;d.intervals[0].profiles.push('corrupt');assert.equal(m.diagnostics().intervals[0].frames,1);assert.deepEqual(m.diagnostics().intervals[0].profiles,['standard']);m.reset();assert.equal(m.diagnostics().closedIntervals,0);assert.equal(m.diagnostics().session.frames,0);assert.equal(m.diagnostics().current,null);
});
test('two real-length windows account for the same total as an independent input stream',()=>{
 const m=createFrameMeasurements(),values=[];for(let i=0;i<8000;i++){const dt=i%417===0?.14:1/60;values.push(dt);m.record(dt,i<2000?'standard':'lite');}
 const d=m.diagnostics(),rows=[...d.intervals,...(d.current?[d.current]:[])];assert.equal(d.closedIntervals,2);assert.equal(rows.reduce((n,r)=>n+r.frames,0),values.length);assert.equal(d.session.over45BudgetFrames,values.filter(v=>v>1/45).length);assert.equal(d.session.longFrames100ms,values.filter(v=>v>.1).length);assert.ok(Math.abs(d.session.activeSeconds-values.reduce((n,x)=>n+x,0))<.001);assert.ok(d.intervals.every(r=>r.activeSeconds>=60));
});
