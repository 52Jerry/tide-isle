import {prepareSceneShaders} from './shader-preparation.js?v=assets-v4312';

// Serialize changes on this renderer even on KHR backends. The shader preparer
// additionally coordinates non-KHR work across documents through the native lock.
export function createQualityPreparation({renderer,scene,getCamera,signal,isDisposed=()=>false,onPreparing=()=>{},timeout=20000,now=()=>performance.now(),prepareShaders=prepareSceneShaders}){
 const prepared=new Set(),controllers=new Set();let tail=Promise.resolve(),closed=false,last=null;
 const cancelled=()=>new DOMException('Quality preparation cancelled','AbortError');
 function prepare(mode,{signal:requestSignal,onPreparing:started=()=>{}}={}){
  if(closed||isDisposed()||signal?.aborted||requestSignal?.aborted)throw signal?.reason||requestSignal?.reason||cancelled();
  if(prepared.has(mode))return;
  const began=now(),controller=new AbortController(),parents=[...new Set([signal,requestSignal].filter(Boolean))];controllers.add(controller);
  const expired=()=>new DOMException('Quality preparation timed out','TimeoutError');
  const forward=()=>{const parent=parents.find(s=>s.aborted);if(parent)controller.abort(parent.reason||cancelled());};
  for(const parent of parents)parent.addEventListener('abort',forward,{once:true});forward();
  const timer=setTimeout(()=>controller.abort(expired()),timeout);
  function check(){if(!controller.signal.aborted){if(closed||isDisposed())controller.abort(cancelled());else if(now()-began>=timeout)controller.abort(expired());}return controller.signal.aborted;}
  const job=tail.catch(()=>{}).then(async()=>{
   if(check())throw controller.signal.reason;
   const result=await prepareShaders({renderer,scene,camera:getCamera(),signal:controller.signal,isDisposed:check,shadowEnabled:mode==='standard',onPreparing:active=>{onPreparing(active);if(active)started();}});
   if(check())throw controller.signal.reason;
   prepared.add(mode);last={mode,...result};return result;
  }).finally(()=>{clearTimeout(timer);controllers.delete(controller);for(const parent of parents)parent.removeEventListener('abort',forward);});
  tail=job.catch(()=>{});return job;
 }
 return{prepare,markPrepared:mode=>{if(!closed&&!signal?.aborted&&!isDisposed())prepared.add(mode);},diagnostics:()=>({preparedProfiles:[...prepared],lastPreparation:last}),dispose(){if(closed)return;closed=true;for(const controller of controllers)controller.abort(cancelled());}};
}
