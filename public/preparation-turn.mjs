export const PREPARATION_TURN='blue-isle-shader-preparation-v1';
const availableLocks=()=>{try{return typeof window!=='undefined'?globalThis.navigator?.locks:null;}catch{return null;}};
const abortError=()=>new DOMException('Shader preparation cancelled','AbortError');

// Serial native link queries can monopolize the graphics driver. Coordinate only
// that startup work; visitor transactions and an already running scene use no lock.
export async function withPreparationTurn(work,{signal,isDisposed=()=>false,serialize=true,probeContention=false,locks=availableLocks(),now=()=>performance.now()}={}){
 const began=now();let contended=false;
 function check(){if(signal?.aborted)throw signal.reason||abortError();if(isDisposed())throw abortError();}
 async function run(mode){check();return work({mode,contended,waitMs:Math.max(0,Math.round((now()-began)*10)/10)});}
 check();
 if(!serialize)return run('parallel');
 if(typeof locks?.request!=='function')return run('unavailable');
 const controller=new AbortController();let entered=false,timer=null;
 function cancel(){try{check();}catch(error){controller.abort(error);}}
 const stopMonitoring=()=>{if(timer!==null){clearInterval(timer);timer=null;}};
 signal?.addEventListener('abort',cancel,{once:true});cancel();
 // Production callers always pass a signal, while isDisposed also protects
 // callers whose renderer is torn down without explicitly aborting the signal.
 if(!controller.signal.aborted)timer=setInterval(cancel,25);
 try{
  // An immediate native grant distinguishes actual contention from an arbitrary
  // elapsed-time threshold. Hold that same grant through preparation if free.
  if(probeContention){
   let acquired=false;
   // The Web Locks API forbids combining ifAvailable with an AbortSignal. This
   // probe never queues; the grant checkpoint still rejects disposed work.
   const result=await locks.request(PREPARATION_TURN,{mode:'exclusive',ifAvailable:true},async lock=>{
    if(!lock)return;acquired=true;entered=true;stopMonitoring();cancel();if(controller.signal.aborted)throw controller.signal.reason;
    return run('exclusive');
   });
   if(acquired)return result;
   contended=true;cancel();if(controller.signal.aborted)throw controller.signal.reason;
  }
  return await locks.request(PREPARATION_TURN,{mode:'exclusive',signal:controller.signal},async()=>{
   entered=true;stopMonitoring();cancel();if(controller.signal.aborted)throw controller.signal.reason;
   return run('exclusive');
  });
 }catch(error){
  // A denied optional API must not remove the existing loading path. Never retry
  // work that actually started: shader errors and cancellation are authoritative.
  if(!entered&&!controller.signal.aborted&&['SecurityError','NotSupportedError'].includes(error?.name)){
   stopMonitoring();return run('denied');
  }
  throw error;
 }finally{stopMonitoring();signal?.removeEventListener('abort',cancel);}
}
