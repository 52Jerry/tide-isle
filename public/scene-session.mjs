// Own one scene, including loads that resolve after cancellation or a deadline.
export function createSceneSession({load,onState=()=>{},onError=()=>{},onDiagnostics=()=>{},timeout=20000,renderTimeout=0,now=()=>performance.now()}){
 let generation=0,phase='idle',resource=null,controller=null,timer=null,pending=null,settle=null,closed=false;
 let attempts=0,current=null,lastFailure=null;const history=[];
 const steps=new Set(['module','transfer','context','assets','building','shaders','first-frame']);
 const reasons=new Set(['load-failed','timeout','context-lost','render-failed']);
 const elapsed=row=>Math.max(0,Math.round((row.ended??now())-row.started));
 function diagnostics(){return{phase,attempts,timeoutMs:timeout,renderTimeoutMs:renderTimeout,lastFailure:lastFailure?{...lastFailure}:null,history:history.map(row=>({attempt:row.attempt,phase:row.phase,reason:row.reason,elapsedMs:elapsed(row),assets:{...row.assets},steps:row.steps.map((s,i)=>({step:s.step,startMs:Math.max(0,Math.round(s.started-row.started)),durationMs:Math.max(0,Math.round((row.steps[i+1]?.started??row.ended??now())-s.started))}))}))};}
 function publish(){onDiagnostics(diagnostics());}
 function mark(step,counts){
  if(!current||phase!=='loading')return;
  if(steps.has(step)&&current.steps.at(-1)?.step!==step&&current.steps.length<8)current.steps.push({step,started:now()});
  if(counts)for(const key of ['complete','total','failed'])if(Number.isInteger(counts[key])&&counts[key]>=0&&counts[key]<=1000)current.assets[key]=counts[key];
  publish();
 }
 const disposed=new WeakSet();
 function dispose(value){if(!value||disposed.has(value))return;disposed.add(value);try{value.dispose?.();}catch(error){onError(error);}}
 function invalidate(){generation++;clearTimeout(timer);timer=null;if(current){current.ended??=now();if(current.phase==='loading')current.phase='cancelled';}const abort=controller;controller=null;abort?.abort();dispose(resource);resource=null;settle?.(null);settle=null;pending=null;}
 function state(next,reason){phase=next;if(current){current.phase=next;current.reason=reason??null;if(next!=='loading')current.ended??=now();}publish();onState({phase,reason,resource,generation});}
 function fail(reason='load-failed',error){if(closed)return;reason=reasons.has(reason)?reason:'load-failed';if(current)lastFailure={attempt:current.attempt,step:phase==='ready'?'running':current.steps.at(-1)?.step??'module',reason,elapsedMs:Math.max(0,Math.round(now()-current.started))};invalidate();state('unavailable',reason);if(error)onError(error);}
 function ensure(){
  if(closed)return Promise.resolve(null);
  if(resource)return Promise.resolve(resource);
  if(pending)return pending;
  const token=++generation,started=now(),baseDeadline=started+timeout;
  let deadline=baseDeadline,renderStarted=false;
  controller=new AbortController();const signal=controller.signal;
  current={attempt:++attempts,started,phase:'loading',reason:null,assets:{complete:0,total:0,failed:0},steps:[{step:'module',started}]};history.push(current);if(history.length>4)history.shift();
  pending=new Promise(resolve=>settle=resolve);const result=pending;
  const alive=()=>!closed&&token===generation&&!signal.aborted;
  const remainingMs=()=>Math.max(0,baseDeadline-now());
  // Native work may delay timeout tasks. Check elapsed time at cooperative
  // checkpoints and before accepting a completed scene, even if the timer is late.
  const currentAt=time=>{if(!alive())return false;if(phase==='loading'&&time>=deadline){fail('timeout');return false;}return true;};
  const isCurrent=()=>currentAt(now());
  function scheduleDeadline(){
   clearTimeout(timer);
   timer=setTimeout(()=>{if(isCurrent()&&phase==='loading')scheduleDeadline();},Math.max(0,Math.ceil(deadline-now())));
  }
  function progress(step,counts){
   const time=now();
   if(!currentAt(time)||phase!=='loading')return;
   // A built scene gets one bounded window for shaders and its first draw.
   // Keep the original budget available for choosing the initial quality.
   if(step==='shaders'&&renderTimeout>0&&!renderStarted&&current.steps.at(-1)?.step==='building'){
    renderStarted=true;
    const renderDeadline=time+renderTimeout;
    if(renderDeadline>deadline){deadline=renderDeadline;scheduleDeadline();}
   }
   mark(step,counts);
  }
  scheduleDeadline();
  state('loading');
  Promise.resolve().then(()=>isCurrent()?load({signal,generation:token,isCurrent,remainingMs,mark:progress,fail:(reason,error)=>{if(isCurrent())fail(reason,error);}}):null).then(value=>{
   if(!isCurrent()){dispose(value);return;}
   if(!value){fail('load-failed');return;}
   clearTimeout(timer);timer=null;resource=value;const resolve=settle;settle=null;pending=null;state('ready');resolve?.(value);
  }).catch(error=>{if(isCurrent())fail('load-failed',error);});
  return result;
 }
 return{ensure,fail,diagnostics,retry(){if(closed)return Promise.resolve(null);invalidate();return ensure();},suspend(){if(closed)return;invalidate();state('suspended');},dispose(){if(closed)return;invalidate();closed=true;state('disposed');},get:()=>resource,status:()=>phase};
}
