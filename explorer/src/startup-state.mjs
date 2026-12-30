// Progress events are sparse; a report must still include time spent waiting.
export function snapshotStartupScene(state,capturedAt,now){
 if(!state)return null;const copy=JSON.parse(JSON.stringify(state));
 if(copy.phase==='loading'){
  const row=copy.history.at(-1),delta=Math.max(0,Math.round(now-capturedAt));
  if(row){row.elapsedMs+=delta;const step=row.steps.at(-1);if(step)step.durationMs+=delta;}
 }
 return copy;
}
