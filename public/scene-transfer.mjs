// Fetch early, then hand the single request to exactly one scene owner.
export async function fetchSceneBytes(url,{signal,timeout=7000}={}){
 if(signal?.aborted)throw signal.reason||new DOMException('Aborted','AbortError');
 const started=performance.now(),controller=new AbortController(),abort=()=>controller.abort(signal?.reason),timer=setTimeout(()=>controller.abort(new Error('Asset timeout')),timeout);
 signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted)abort();
 try{const response=await fetch(url,{signal:controller.signal});if(!response.ok)throw new Error(`Asset HTTP ${response.status}`);const bytes=await response.arrayBuffer();if(controller.signal.aborted)throw controller.signal.reason;if(performance.now()-started>=timeout)throw new Error('Asset timeout');return bytes;}
 finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}

export function createScenePreload(url,{timeout=7000}={}){
 const controller=new AbortController(),started=performance.now();let available=true,claimed=false;
 const state={phase:'loading',startedMs:Math.round(started),finishedMs:null,durationMs:null,bytes:0};
 const finish=phase=>{state.phase=phase;state.finishedMs=Math.round(performance.now());state.durationMs=Math.round(performance.now()-started);};
 let pending=fetchSceneBytes(url,{signal:controller.signal,timeout}).then(bytes=>{if(controller.signal.aborted)throw controller.signal.reason;state.bytes=bytes.byteLength;finish('ready');return bytes;}).catch(error=>{if(state.phase!=='cancelled')finish(controller.signal.aborted?'cancelled':'failed');throw error;});
 // The controller can fail before a scene is constructed and claims the promise.
 pending.catch(()=>{});
 function diagnostics(){return{...state,claimed};}
 return{diagnostics,available:()=>available,
  cancel(){if(claimed||!available)return;available=false;pending=null;finish('cancelled');controller.abort(new DOMException('Preload cancelled','AbortError'));},
  take(signal){
   if(!available)return null;available=false;claimed=true;const request=pending;pending=null;
   const abort=()=>controller.abort(signal?.reason);signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted)abort();
   const promise=request.then(bytes=>{if(controller.signal.aborted)throw controller.signal.reason;return bytes;}).finally(()=>signal?.removeEventListener('abort',abort));
   return{promise,diagnostics};
  }
 };
}
