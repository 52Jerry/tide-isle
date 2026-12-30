// Reuse success; retry failed or abandoned imports with a fresh URL.
export function createRetryableModule(importer){
 let current=null,attempt=0;
 return({signal}={})=>{
  if(signal?.aborted)return Promise.reject(signal.reason||new DOMException('Module load aborted','AbortError'));
  if(current)return current.promise;
  const entry={settled:false,promise:null};current=entry;
  const abort=()=>{if(!entry.settled&&current===entry)current=null;},cleanup=()=>signal?.removeEventListener('abort',abort);
  signal?.addEventListener('abort',abort,{once:true});
  entry.promise=Promise.resolve().then(()=>{
   if(signal?.aborted)throw signal.reason||new DOMException('Module load aborted','AbortError');
   return importer(++attempt);
  }).then(module=>{entry.settled=true;cleanup();return module;},error=>{entry.settled=true;cleanup();if(current===entry)current=null;throw error;});
  return entry.promise;
 };
}
