import {readJourney,writeJourneyActions,applyJourneyActions} from './visitor-data.mjs?v=assets-v4312';
// Optimistic actions remain visible after a failed save. Rebase them on newer
// commits, but discard them when an explicit archive restore changes generation.
export function createJourneySession({storage,onChange=()=>{},onError=()=>{},save=writeJourneyActions}){
 let base=readJourney(storage),pending=[],running=null,lastError=null,sequence=0;
 const view=()=>({...base,state:applyJourneyActions(base.state,pending.map(p=>p.action)),message:lastError?.message||base.message,readOnly:base.readOnly,unsaved:pending.length>0});
 const draw=()=>onChange(view());
 function sync(next){
  if(!next.readOnly&&!base.readOnly&&next.revision<base.revision&&next.generation===base.generation)return;
  if(next.generation!==base.generation){pending=[];lastError=null;}
  base=next;draw();
 }
 function flush(){
  if(running)return running;
  if(!pending.length)return Promise.resolve(view());
  if(base.readOnly)return Promise.reject(new Error(base.message));
  const batch=[...pending],generation=base.generation,started=sequence;
  running=save(storage,batch.map(p=>p.action),{expectedGeneration:generation}).then(()=>{
   pending=pending.filter(p=>!batch.includes(p));lastError=null;sync(readJourney(storage));return view();
  }).catch(error=>{
   lastError=error;
   if(error.code==='VISITOR_REPLACED')sync(readJourney(storage));else draw();
   onError(error);throw error;
  }).finally(()=>{running=null;if(pending.length&&sequence>started)flush().catch(()=>{});});
  return running;
 }
 async function settle(){do{await flush();}while(pending.length);return view();}
 return{snapshot:view,sync,flush:settle,async prepareBackup(){try{await settle();}catch(error){if(base.readOnly)throw error;}return{actions:pending.map(p=>structuredClone(p.action)),expectedGeneration:base.generation,unsaved:pending.length>0};},dispatch(action){pending.push({action:structuredClone(action)});sequence++;draw();flush().catch(()=>{});return view();}};
}
