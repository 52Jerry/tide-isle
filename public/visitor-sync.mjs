import {getStorage,KEYS,VISITOR_CHANGE} from './visitor-data.mjs?v=assets-v4312';
import {visitorChannel} from './visitor-workspace.mjs?v=assets-v4312';

// Native storage notifications belong to other documents. Refresh the current
// stored snapshot after restore/clear, rather than merging a stale UI cache.
export function observeVisitorStorage(onChange,{storage=getStorage(),target=globalThis.window}={}){
 const keys=new Set(storage?.noticeKey?[storage.noticeKey]:Object.values(KEYS)),backing=storage?.backingStorage??storage;let channel,disposed=false;
 const closeChannel=()=>{channel?.close();channel=null;};
 function openChannel(){if(disposed||channel||!globalThis.window)return;try{const current=new BroadcastChannel(visitorChannel(storage));channel=current;current.onmessage=event=>{if(channel===current&&!disposed&&event.data?.v===1)onChange({key:KEYS.snapshot,reason:'channel'});};}catch{}}
 openChannel();
 const changed=event=>{
  if(event.type==='pageshow')openChannel();
  if(event.type==='storage'&&storage&&event.storageArea===backing&&(event.key===null||keys.has(event.key)))onChange({key:event.key,reason:'storage'});
  else if(event.type==='pageshow'&&event.persisted)onChange({key:null,reason:'pageshow'});
  else if(event.type===VISITOR_CHANGE)onChange({key:KEYS.snapshot,reason:'commit'});
  else if(event.type==='focus'||event.type==='visibilitychange'&&globalThis.document?.visibilityState==='visible')onChange({key:null,reason:'resume'});
 };
 target.addEventListener('storage',changed);target.addEventListener('pageshow',changed);target.addEventListener(VISITOR_CHANGE,changed);target.addEventListener('focus',changed);target.addEventListener('pagehide',closeChannel);globalThis.document?.addEventListener('visibilitychange',changed);
 return()=>{disposed=true;closeChannel();target.removeEventListener('storage',changed);target.removeEventListener('pageshow',changed);target.removeEventListener(VISITOR_CHANGE,changed);target.removeEventListener('focus',changed);target.removeEventListener('pagehide',closeChannel);globalThis.document?.removeEventListener('visibilitychange',changed)};
}
