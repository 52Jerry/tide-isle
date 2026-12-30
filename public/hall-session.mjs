import {normalizeHallTheme} from './hall-appearance.mjs';
import {readHallResponse} from './hall-response.mjs';

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function hallFromSearch(search){const values=new URLSearchParams(search);if(!values.has('hall'))return null;const list=values.getAll('hall');if(list.length!==1||!UUID.test(list[0]))throw new Error('大厅地址不完整，请从个人大厅重新进入。');return list[0];}
function clean(value,id){
 if(value?.hall?.id!==id||!['owner','member'].includes(value.role)||!Array.isArray(value.lanterns)||value.lanterns.length>3||!/^\d{4}-\d{2}-\d{2}$/.test(value.day)||typeof value.sessionKey!=='string')throw new Error('大厅记录暂时无法读取。');
 const used=new Set(),lanterns=value.lanterns.map(l=>{if(!Number.isInteger(l.slot)||l.slot<0||l.slot>2||used.has(l.slot)||typeof l.nickname!=='string')throw new Error('海风灯记录暂时无法读取。');used.add(l.slot);return{slot:l.slot,nickname:[...l.nickname].slice(0,20).join(''),mine:Boolean(l.mine)};});
 return{hall:{id,title:String(value.hall.title).slice(0,80),hostName:String(value.hall.hostName).slice(0,40),theme:normalizeHallTheme(value.hall.theme)},nickname:String(value.nickname).slice(0,40),role:value.role,day:value.day,lanterns,events:(value.events??[]).slice(0,3).map(e=>({nickname:String(e.nickname??'伙伴').slice(0,40),createdAt:e.createdAt})),sessionKey:value.sessionKey};
}
export function createHallSession({hallId,fetch:fetcher=globalThis.fetch,onChange=()=>{},repeat=setInterval,cancel=clearInterval,isVisible=()=>true,timeoutMs=12000}){
 if(!UUID.test(hallId))throw new Error('Invalid hall');
 let state={status:'loading',data:null,busy:false,message:''},sequence=0,inFlight=null,timer=null,disposed=false,identity=null,operation=null;
 const endpoint='/api/halls/'+hallId;
 const snapshot=()=>structuredClone(state);
 function emit(next){if(disposed)return;state={...state,...next};onChange(snapshot());}
 async function call(body){const abort=new AbortController(),deadline=setTimeout(()=>abort.abort(),timeoutMs);inFlight=abort;try{const response=await fetcher(endpoint,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',signal:abort.signal,...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,sessionKey:identity})}:{})});return{response,value:await readHallResponse(response)};}finally{clearTimeout(deadline);if(inFlight===abort)inFlight=null;}}
 function receive(value){const data=clean(value,hallId);if(identity&&identity!==data.sessionKey){emit({status:'account-changed',data:null,message:'登录账号已经改变，请重新打开大厅。'});return false;}identity=data.sessionKey;emit({status:'ready',data,message:''});return true;}
 function denied(response,value){if(response.status===401||['locked','removed','not_found','account_changed'].includes(value?.error)){emit({status:response.status===401?'signed-out':value.error==='account_changed'?'account-changed':'locked',data:null,message:value?.message??'这次大厅访问已经结束。'});return true;}return false;}
 async function refresh(){
  if(disposed||state.busy||inFlight||state.status==='account-changed')return snapshot();const ticket=++sequence;
  try{const {response,value}=await call();if(disposed||ticket!==sequence)return snapshot();if(!response.ok){if(!denied(response,value))throw new Error(value?.message??'大厅暂时无法连接。');}else receive(value);
   }catch{if(!disposed&&ticket===sequence)emit({status:'offline',message:'大厅暂时无法连接，显示的是上次的记录。恢复连接后再点灯。'});}return snapshot();
 }
 async function mutate(body){
  if(disposed||state.status!=='ready'||state.busy)return false;
  inFlight?.abort();const ticket=++sequence;emit({busy:true,message:''});let success=false,needsRefresh=false;
  try{const {response,value}=await call(body);if(disposed||ticket!==sequence)return false;if(!response.ok){if(!denied(response,value)){emit({message:value?.message??'操作尚未确认，请刷新大厅记录。'});needsRefresh=true;}}else success=receive(value);
  }catch{if(!disposed&&ticket===sequence)emit({status:'offline',message:'网络暂时中断，操作结果尚未确认。请刷新大厅记录后再试。'});}
  finally{if(!disposed&&ticket===sequence)emit({busy:false});}
  if(needsRefresh)await refresh();return success;
 }
 async function recheckAccess({status,message}){
  if(disposed)return snapshot();
  ++sequence;inFlight?.abort();inFlight=null;
  emit({status:status==='signed-out'?'signed-out':'locked',data:null,busy:false,message});
  return refresh();
 }
 return{snapshot,refresh,recheckAccess,observe(listener){onChange=listener;listener(snapshot());},light:slot=>Number.isInteger(slot)&&slot>=0&&slot<3?mutate({action:'light',slot}):Promise.resolve(false),
  async wave(){operation??=crypto.randomUUID();const result=await mutate({action:'wave',operationId:operation});if(result)operation=null;return result;},
  start(){if(timer===null&&!disposed)timer=repeat(()=>{if(isVisible())void refresh();},5000);},
  dispose(){if(disposed)return;disposed=true;++sequence;inFlight?.abort();if(timer!==null)cancel(timer);timer=null;state={status:'disposed',data:null,busy:false,message:''};}};
}
