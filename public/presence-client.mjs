import {readHallResponse} from './hall-response.mjs';

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const canReconnectPresence=status=>['offline','full','expired','superseded'].includes(status);
function validate(value){
 if(!Number.isFinite(value?.serverTime)||!Array.isArray(value.players)||value.players.length>4||value.capacity!==4)throw new Error('同岛记录无法读取');
 const ids=new Set();for(const p of value.players){if(!UUID.test(p.id)||ids.has(p.id)||typeof p.nickname!=='string'||[p.x,p.z,p.heading,p.seatBlend,p.updatedAt,p.expiresAt].some(n=>!Number.isFinite(n))||p.seatBlend<0||p.seatBlend>1||Math.abs(p.x)>25.8||Math.abs(p.z)>19.9)throw new Error('同岛角色记录无法读取');ids.add(p.id);}
 return value;
}
export function createPresenceClient({hallId,sessionKey,getPoint,onSpawn=()=>{},onChange=()=>{},onAccessInterrupted=()=>{},fetch:fetcher=globalThis.fetch,now=()=>performance.now(),repeat=setInterval,cancel=clearInterval,timeoutMs=3000}){
 const endpoint='/api/halls/'+hallId+'/presence';let leaseId=null,unconfirmed=null,sequence=0,timer=null,pending=false,controller=null,epoch=0,disposed=false,paused=false,nextSend=0;
 let state={status:'idle',players:[],message:'',serverTime:0},confirmedPosition=null;
 function emit(value){if(disposed)return;state={...state,...value};onChange({...state,players:structuredClone(state.players)});}
 async function rpc(body){const sentAt=now(),abort=new AbortController();controller=abort;const timeout=setTimeout(()=>abort.abort(),timeoutMs);try{const response=await fetcher(endpoint,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',signal:abort.signal,...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionKey,...body})}:{})});return{response,value:await readHallResponse(response),sentAt};}finally{clearTimeout(timeout);if(controller===abort)controller=null;}}
 function denyAccess(status,message){
  emit({status,players:[],message});
  onAccessInterrupted({status,message});
 }
 function failure(response,value){
  const code=value?.error,message=value?.message??'同岛连接已经结束。';
  if(response.status===401||['locked','removed','account_changed'].includes(code)){
   denyAccess(response.status===401?'signed-out':code,message);return true;
  }
  if(!['superseded','expired','capacity'].includes(code))return false;
  emit({status:code==='capacity'?'full':code,players:[],message});return true;
 }
 function accept(value,id,sentAt){
  validate(value);
  if(value.sessionKey!==sessionKey){denyAccess('account_changed','登录账号已改变，请重新打开大厅。');return false;}
  const own=value.ownLease,mine=value.players.find(player=>player.mine);
  confirmedPosition=own?.active&&own.id===id&&Number.isSafeInteger(own.generation)&&mine?.instance===own.generation
   ? {leaseId:id,x:mine.x,z:mine.z,seatBlend:mine.seatBlend,age:Math.max(0,value.serverTime-mine.updatedAt),sentAt}
   : null;
  emit({status:'connected',players:value.players,serverTime:value.serverTime,message:''});
  return true;
 }
 function pickupPosition(){
  if(state.status!=='connected'||!confirmedPosition)return null;
  const {sentAt,age,...position}=confirmedPosition;
  return {...position,age:age+Math.max(0,now()-sentAt)};
 }
 function joined(value,spawn,id,sentAt){
  if(!spawn||![spawn.x,spawn.z,spawn.heading].every(Number.isFinite)||value.ownLease?.id!==id)throw Error();
  if(!accept(value,id,sentAt))return false;
  leaseId=id;unconfirmed=null;sequence=value.ownLease.sequence;nextSend=now()+250;
  onSpawn({x:spawn.x,z:spawn.z,heading:spawn.heading});
  return true;
 }
 async function connect({resumeOnly=false}={}){
  if(disposed||pending||paused)return false;pending=true;const ticket=++epoch;emit({status:'connecting',players:[],message:''});
  try{const read=await rpc();if(disposed||ticket!==epoch)return false;if(!read.response.ok){if(!failure(read.response,read.value))throw Error();return false;}validate(read.value);if(read.value.sessionKey!==sessionKey){denyAccess('account_changed','登录账号已改变，请重新打开大厅。');return false;}
   const own=read.value.ownLease,generation=own?.generation??0;
   const submitted=unconfirmed!==null&&own?.id===unconfirmed.id;
   // A request can reach the server even if its confirmation never arrives.
   if(submitted&&own.active)return joined(read.value,read.value.players.find(player=>player.mine),unconfirmed.id,read.sentAt);
   const previous=submitted?unconfirmed.id:leaseId;
   const sameLease=previous!==null&&own?.id===previous;
   // Retrying an unconfirmed claim is safe only against the generation it originally observed.
   const retryClaim=unconfirmed!==null&&!submitted&&unconfirmed.generation===generation&&unconfirmed.previousId===(own?.id??null);
   const retryInitialClaim=retryClaim&&leaseId===null;
   if(resumeOnly&&!sameLease&&!retryInitialClaim){
    emit({status:'superseded',players:[],message:'同岛连接已经改变，可以手动重新连接。'});
    return false;
   }
   const canResume=sameLease&&own.resumeAvailable===true;
   if(resumeOnly&&!canResume&&!retryInitialClaim){
    emit({status:'expired',players:[],message:'上次散步已结束，可以重新连接。'});
    return false;
   }
   const nextLease=retryClaim?unconfirmed.id:crypto.randomUUID();
   unconfirmed={id:nextLease,generation,previousId:own?.id??null};
   const result=await rpc({action:'enter',leaseId:nextLease,generation,
    ...(canResume?{resumeLeaseId:previous}:{})});if(disposed||ticket!==epoch)return false;
   if(!result.response.ok){if(!failure(result.response,result.value))throw Error();if(state.status!=='superseded')unconfirmed=null;return false;}
   return joined(result.value,result.value.spawn,nextLease,result.sentAt);
  }catch{if(!disposed&&ticket===epoch)emit({status:'offline',players:[],message:'同岛连接暂时中断，可以重新连接。'});return false;}finally{if(ticket===epoch)pending=false;}
 }
 async function tick(){
  if(disposed||paused||pending||now()<nextSend||!['connected','offline'].includes(state.status))return;
  if(unconfirmed){await connect({resumeOnly:true});return;}
  if(!leaseId)return;
  const point=getPoint();if(!point)return;pending=true;const ticket=epoch;nextSend=now()+250;
  let reconnect=false;
  try{const result=await rpc({action:'update',leaseId,sequence:++sequence,...point});if(disposed||ticket!==epoch)return;
   if(result.response.ok)accept(result.value,leaseId,result.sentAt);else if(result.response.status===429)nextSend=now()+500;else if(!failure(result.response,result.value))throw Error();
   else reconnect=state.status==='expired';
  }catch{if(!disposed&&ticket===epoch)emit({status:'offline',players:[],message:'暂时看不到伙伴的新位置，连接恢复后会继续同步。'});}finally{if(ticket===epoch){nextSend=Math.max(nextSend,now()+250);pending=false;}}
  if(reconnect&&ticket===epoch)await connect({resumeOnly:true});
 }
 const knownLeases=()=>[...new Set([leaseId,unconfirmed?.id].filter(Boolean))];
 function leave(id){const payload=JSON.stringify({action:'leave',sessionKey,leaseId:id});try{if(globalThis.navigator?.sendBeacon?.(endpoint,new Blob([payload],{type:'application/json'})))return;}catch{}void fetcher(endpoint,{method:'POST',credentials:'same-origin',keepalive:true,headers:{'Content-Type':'application/json'},body:payload}).catch(()=>{});}
 return{connect,tick,pickupPosition,async exit(){if(disposed)return;controller?.abort();++epoch;pending=false;paused=true;const claimed=knownLeases();leaseId=unconfirmed=null;confirmedPosition=null;for(const id of claimed){try{await rpc({action:'leave',leaseId:id});}catch{}}emit({status:'paused',players:[],message:'这次散步已结束。'});},snapshot:()=>({...state,players:structuredClone(state.players)}),start(){if(timer===null&&!disposed)timer=repeat(()=>{void tick();},500);},
  pause(){if(disposed)return;paused=true;controller?.abort();++epoch;pending=false;emit({status:'paused',players:[],message:'回来后继续和伙伴散步。'});},
  resume(){if(disposed||(!paused&&leaseId))return;paused=false;if(leaseId){emit({status:'offline',players:[],message:'正在恢复同岛连接。'});void tick();}else void connect({resumeOnly:unconfirmed!==null});},
  stop(message='同岛访问已经结束。'){if(disposed)return;controller?.abort();++epoch;pending=false;knownLeases().forEach(leave);leaseId=unconfirmed=null;emit({status:'locked',players:[],message});},
  dispose(){if(disposed)return;knownLeases().forEach(leave);controller?.abort();++epoch;if(timer!==null)cancel(timer);timer=null;disposed=true;state={status:'disposed',players:[],message:'',serverTime:0};}};
}
