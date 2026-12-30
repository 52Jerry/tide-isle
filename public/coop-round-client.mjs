import {ROUND_GOAL,ROUND_PERSON_LIMIT,ROUND_SHELLS} from './coop-round-rules.mjs';
import {readHallResponse} from './hall-response.mjs';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function validate(value){
 if(!Number.isFinite(value?.serverTime)||typeof value.owner!=='boolean'||!Array.isArray(value.history)||value.history.length>5)throw Error();
 const r=value.round;if(!r)return value;
 if(!UUID.test(r.id)||!['lobby','active','complete','timeout','cancelled'].includes(r.status)||!Number.isSafeInteger(r.revision)||!Number.isFinite(r.deadline)||r.status==='active'&&(!Number.isFinite(r.startsAt)||r.deadline<=r.startsAt)||!Array.isArray(r.members)||r.members.length>33||!Array.isArray(r.pickups)||r.pickups.length>ROUND_GOAL)throw Error();
 const ids=new Set(),slots=new Set();for(const m of r.members){if(!UUID.test(m.id)||ids.has(m.id)||typeof m.nickname!=='string'||m.nickname.length>80||!Number.isInteger(m.count)||m.count<0||m.count>ROUND_PERSON_LIMIT)throw Error();ids.add(m.id);}
 for(const p of r.pickups){if(!Number.isInteger(p.slot)||!ROUND_SHELLS[p.slot]||slots.has(p.slot)||!ids.has(p.id))throw Error();slots.add(p.slot);}return value;
}
export function createRoundClient({hallId,sessionKey,onChange=()=>{},fetch:fetcher=globalThis.fetch,now=()=>performance.now(),repeat=setInterval,cancel=clearInterval,canPoll=()=>true,timeoutMs=4000}){
 let state={status:'loading',round:null,history:[],owner:false,busy:false,message:''},serverTime=0,receivedAt=now(),timer=null,pending=false,controller=null,disposed=false,epoch=0,createAttempt=null;const waiters=[];
 const time=()=>serverTime+Math.max(0,now()-receivedAt),snapshot=()=>({...structuredClone(state),clock:time()});
 const emit=patch=>{if(!disposed){state={...state,...patch};onChange(snapshot());}};
 function denied(response,value){if(response.status===401||['locked','not_found','account_changed'].includes(value.error)){emit({status:response.status===401?'signed-out':value.error,round:null,history:[],message:value.message});return true;}return false;}
 async function request(body,canDispatch){
  if(disposed||['locked','account_changed','signed-out'].includes(state.status))return false;
  if(pending){if(!body||state.busy||waiters.length)return false;await new Promise(resolve=>waiters.push(resolve));return request(body,canDispatch);}
  if(canDispatch&&!canDispatch())return false;
  if(body?.action==='create'){
   createAttempt??={operationId:crypto.randomUUID(),beforeRoundId:state.round?.id??null};
   body={...body,operationId:createAttempt.operationId};
  }
  pending=true;const ticket=epoch;emit({busy:Boolean(body),message:''});
  controller=new AbortController();const abort=controller,deadline=setTimeout(()=>abort.abort(),timeoutMs);let success=false,refresh=false;
  try{
   const response=await fetcher('/api/halls/'+hallId+'/round',{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',signal:abort.signal,...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionKey,...body})}:{})}),value=await readHallResponse(response);
   if(disposed||ticket!==epoch)return false;
   if(!response.ok){if(!denied(response,value)){emit({message:value.message||'操作尚未确认，请刷新接力记录。'});refresh=Boolean(body);}return false;}
   validate(value);if(value.sessionKey!==sessionKey){emit({status:'account_changed',round:null,history:[],message:'账号已改变，请重新打开大厅。'});return false;}
   // Never rewind a round when a delayed transport returns an older revision.
   if(state.round&&value.round&&state.round.id===value.round.id&&value.round.revision<state.round.revision)return false;
   // A later read can confirm a new round after the create response was lost.
   if(createAttempt&&(body?.action==='create'||(value.round&&value.round.id!==createAttempt.beforeRoundId)))createAttempt=null;
   serverTime=value.serverTime;receivedAt=now();emit({status:'ready',round:value.round,history:value.history,owner:value.owner,message:''});success=true;
  }catch{if(!disposed&&ticket===epoch)emit({status:'offline',message:body?'结果尚未确认，请恢复连接后刷新；不会提前计分。':'接力记录暂时中断，等待恢复连接。'});}
  finally{clearTimeout(deadline);if(ticket===epoch){pending=false;controller=null;emit({busy:false});waiters.splice(0).forEach(resolve=>resolve());if(refresh){const message=state.message;await request();if(state.status==='ready')emit({message});}}}
  return success;
 }
 return{snapshot,time,refresh:()=>request(),create:()=>request({action:'create'}),
  ready:ready=>request({action:'ready',roundId:state.round?.id,ready}),start:()=>request({action:'start',roundId:state.round?.id}),cancel:()=>request({action:'cancel',roundId:state.round?.id}),collect:(slot,canDispatch)=>request({action:'collect',roundId:state.round?.id,slot},canDispatch),
  startPolling(){if(timer===null&&!disposed)timer=repeat(()=>{if(canPoll())void request();},1000);},
  lock(message){controller?.abort();++epoch;pending=false;emit({status:'locked',round:null,history:[],busy:false,message});waiters.splice(0).forEach(resolve=>resolve());},
  dispose(){if(disposed)return;disposed=true;++epoch;controller?.abort();waiters.splice(0).forEach(resolve=>resolve());if(timer!==null)cancel(timer);state={status:'disposed',round:null,history:[],owner:false,busy:false,message:''};},
 };
}
