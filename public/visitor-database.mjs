export const VISITOR_DATABASE='blue-isle-visitor-store-v1';
function storageError(error){if(error?.name==='QuotaExceededError')return new Error('本机存储空间不足，进度暂留本页；可以先备份存档。');if(['SecurityError','NotAllowedError'].includes(error?.name))return new Error('当前浏览器不允许使用本机存档，请检查网站存储设置。');return error;}
// Read/merge/write occur in one native transaction over the canonical record.
// localStorage is only used to read old saves and send optional notifications.
export function visitorTransaction(change,{database=globalThis.indexedDB,timeoutMs=4000,readOnly=false,workspace}={}){
 return new Promise((resolve,reject)=>{
  if(!database){reject(new Error('当前浏览器无法使用本机存档，进度暂留在本页。请允许网站存储后重试。'));return;}
  let db,tx,settled=false,result,failure;
  const finish=error=>{if(settled)return;settled=true;clearTimeout(timer);db?.close();if(error)reject(storageError(error));else resolve(result);};
  const timer=setTimeout(()=>{failure=new Error('本机存档正忙，请稍后重试。');if(tx){try{tx.abort();finish(failure);}catch{/* Await the actual completion of an already committed transaction. */}}else finish(failure);},timeoutMs);
  let opening;try{opening=database.open(workspace?.databaseName??VISITOR_DATABASE,1);}catch(error){finish(error);return;}
  opening.onupgradeneeded=()=>{if(settled){opening.transaction.abort();return;}opening.result.createObjectStore('visitor');};
  opening.onerror=()=>finish(opening.error||new Error('无法打开本机存档。'));
  opening.onsuccess=()=>{
   db=opening.result;if(settled){db.close();return;}db.onversionchange=()=>db.close();
   try{
    tx=db.transaction('visitor',readOnly?'readonly':'readwrite');tx.oncomplete=()=>finish();
    tx.onabort=()=>finish(failure||tx.error||new Error('本机存档没有保存，请重试。'));
    const recordKey=workspace?.recordKey??'snapshot',request=tx.objectStore('visitor').get(recordKey);
    request.onsuccess=()=>{if(settled)return;try{result=change(request.result);if(result?.then)throw new Error('Visitor transaction changes must be synchronous.');if(!readOnly)tx.objectStore('visitor').put(result,recordKey);}catch(error){failure=error;tx.abort();}};
   }catch(error){finish(error);}
  };
 });
}
