// Until every factory succeeds, this scope owns completed and late resources.
export function initializeResources(factories,{signal,isCurrent=()=>true}={}){
 return new Promise((resolve,reject)=>{
  let settled=false;const values=new Array(factories.length),owned=new Set(),released=new WeakSet();let remaining=factories.length;
  const abortError=()=>signal?.reason||new DOMException('Resource initialization cancelled','AbortError');
  function release(value){if(!value||released.has(value))return;released.add(value);try{value.dispose?.();}catch{/* Continue releasing siblings; keep the initiating failure. */}}
  function stop(error){if(settled)return;settled=true;signal?.removeEventListener('abort',abort);owned.forEach(release);owned.clear();reject(error);}
  function abort(){stop(abortError());}
  const current=()=>!signal?.aborted&&isCurrent();
  function accept(value,index){
   if(settled){release(value);return;}
   owned.add(value);
   if(!current()){stop(abortError());return;}
   values[index]=value;
   if(--remaining===0){settled=true;signal?.removeEventListener('abort',abort);owned.clear();resolve(values);}
  }
  if(!current()){stop(abortError());return;}
  signal?.addEventListener('abort',abort,{once:true});
  if(!remaining){settled=true;signal?.removeEventListener('abort',abort);resolve([]);return;}
  factories.forEach((factory,index)=>Promise.resolve().then(()=>{if(settled||!current())throw abortError();return factory();}).then(value=>accept(value,index),stop).catch(stop));
 });
}
