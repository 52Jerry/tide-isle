const NAME='blue-isle-scene-work-v1',PAGE=globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`;
let sequence=0;
const open=()=>typeof window!=='undefined'&&typeof BroadcastChannel==='function'?new BroadcastChannel(NAME):null;
const validId=value=>typeof value==='string'&&value.length>0&&value.length<=100;

// A short lease only describes visible preparation work, never visitor data.
export function observeSceneWork({signal,onChange=()=>{},createChannel=open,page=PAGE,now=()=>performance.now(),leaseMs=3500}={}){
 let channel=null,disposed=false,lastBusy=false;const leases=new Map();
 try{if(!signal?.aborted)channel=createChannel()}catch{}
 function pending(){
  if(disposed)return 0;
  const time=now();for(const [key,until]of leases)if(until<=time)leases.delete(key);
  const busy=leases.size>0;if(busy!==lastBusy){lastBusy=busy;onChange(busy)}return leases.size;
 }
 function message(event){
  const d=event.data;if(disposed||!d||d.v!==1||!validId(d.page)||!validId(d.job)||d.page===page||typeof d.active!=='boolean')return;
  pending();const key=d.page+'/'+d.job;
  if(!d.active)leases.delete(key);else if(leases.has(key)||leases.size<16)leases.set(key,now()+leaseMs);
  pending();
 }
 function dispose(){if(disposed)return;disposed=true;channel?.removeEventListener('message',message);channel?.close();leases.clear();signal?.removeEventListener('abort',dispose)}
 channel?.addEventListener('message',message);signal?.addEventListener('abort',dispose,{once:true});
 if(signal?.aborted)dispose();
 return{pending,dispose,diagnostics:()=>({supported:!!channel,foreignPreparations:pending()})};
}

export function announceScenePreparation({signal,createChannel=open,page=PAGE,visible=()=>globalThis.document?.visibilityState!=='hidden',repeat=(fn,ms)=>setInterval(fn,ms),cancel=id=>clearInterval(id),visibilityTarget=globalThis.document}={}){
 let channel=null,timer=null,closed=false;const job=String(++sequence);
 try{if(!signal?.aborted)channel=createChannel()}catch{}
 if(!channel)return()=>{};
 function post(active){if(closed)return;try{channel.postMessage({v:1,page,job,active})}catch{}}
 const pulse=()=>post(visible());
 function finish(){if(closed)return;if(timer!==null)cancel(timer);post(false);closed=true;visibilityTarget?.removeEventListener('visibilitychange',pulse);signal?.removeEventListener('abort',finish);channel.close()}
 pulse();timer=repeat(pulse,1000);visibilityTarget?.addEventListener('visibilitychange',pulse);signal?.addEventListener('abort',finish,{once:true});
 if(signal?.aborted)finish();return finish;
}
