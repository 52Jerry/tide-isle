// Bounded, in-memory evidence for exported reports. This does not choose quality.
export function createFrameMeasurements({intervalSeconds=60,intervalLimit=20}={}){
 if(!Number.isFinite(intervalSeconds)||intervalSeconds<=0||!Number.isInteger(intervalLimit)||intervalLimit<1||intervalLimit>120)throw new RangeError('Invalid frame measurement window');
 const bucket=()=>({histogram:new Float64Array(1002),frames:0,seconds:0,maximumMs:0,over45:0,over30:0,long50:0,long100:0,profiles:0});
 let total,current,intervals,closedIntervals;
 function reset(){total=bucket();current=bucket();intervals=[];closedIntervals=0;}
 function add(row,dt,profile){const ms=dt*1000;row.histogram[Math.min(1001,Math.ceil(ms))]++;row.frames++;row.seconds+=dt;row.maximumMs=Math.max(row.maximumMs,ms);if(dt>1/45)row.over45++;if(dt>1/30)row.over30++;if(ms>50)row.long50++;if(ms>100)row.long100++;row.profiles|=profile==='standard'?1:profile==='lite'?2:4;}
 const rounded=(value,places=3)=>Number(value.toFixed(places));
 function summary(row){
  let lower=null,upper=null;
  if(row.frames){const rank=Math.ceil(row.frames*.95);let seen=0;for(let i=1;i<row.histogram.length;i++){seen+=row.histogram[i];if(seen>=rank){lower=i-1;upper=i===1001?row.maximumMs:i;break;}}}
  return{frames:row.frames,activeSeconds:rounded(row.seconds),meanFrameMs:row.frames?rounded(row.seconds*1000/row.frames):null,p95LowerExclusiveMs:lower,p95UpperInclusiveMs:upper,maxFrameMs:rounded(row.maximumMs),over45BudgetFrames:row.over45,over30BudgetFrames:row.over30,over45BudgetFraction:row.frames?rounded(row.over45/row.frames,6):null,over30BudgetFraction:row.frames?rounded(row.over30/row.frames,6):null,longFrames50ms:row.long50,longFrames100ms:row.long100,profiles:[...(row.profiles&1?['standard']:[]),...(row.profiles&2?['lite']:[]),...(row.profiles&4?['other']:[])]};
 }
 function record(dt,profile){
  if(!Number.isFinite(dt)||dt<=0||!Number.isFinite(dt*1000))return;
  add(total,dt,profile);add(current,dt,profile);
  // The crossing frame stays whole, including stalls. Never invent split frames.
  if(current.seconds>=intervalSeconds){intervals.push({number:++closedIntervals,...summary(current)});if(intervals.length>intervalLimit)intervals.shift();current=bucket();}
 }
 reset();
 return{record,reset,diagnostics:()=>({schemaVersion:1,source:'submitted display-frame intervals',p95Method:'1 ms histogram bounds, with full observed maximum above 1000 ms',nominalIntervalSeconds:intervalSeconds,retainedIntervalLimit:intervalLimit,closedIntervals,omittedIntervals:Math.max(0,closedIntervals-intervals.length),session:summary(total),intervals:intervals.map(row=>({...row,profiles:[...row.profiles]})),current:current.frames?summary(current):null})};
}
