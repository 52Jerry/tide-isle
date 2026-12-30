// A selection may prepare asynchronously. Only its current, live request commits.
export function createQualityTransition({prepare=()=>{},apply,onState=()=>{}}){
 let generation=0,active=null,closed=false,state={phase:'idle',target:null,error:null};
 const publish=(phase,target,error=null)=>{state={phase,target,error};onState({...state});};
 function request(target){
  if(closed)return false;
  const token=++generation,old=active;active=null;old?.controller.abort();
  const controller=new AbortController(),row={controller,promise:null};active=row;
  const current=()=>!closed&&generation===token&&!controller.signal.aborted;
  function fail(error){if(!current())return false;active=null;publish('failed',target,error?.name==='TimeoutError'?'timeout':'preparation-failed');return false;}
  function commit(){if(!current())return false;try{apply(target);}catch(error){return fail(error);}active=null;publish('ready',target);return true;}
  let result,started=false;
  try{result=prepare(target,{signal:controller.signal,onPreparing:()=>{started=true;if(current())publish('preparing',target);}});}catch(error){return fail(error);}
  if(!result||typeof result.then!=='function')return commit();
  if(!started)publish('queued',target);
  row.promise=Promise.resolve(result).then(commit,fail);return row.promise;
 }
 return{request,pending:()=>!!active,failed:()=>state.phase==='failed',diagnostics:()=>({...state}),dispose(){if(closed)return;closed=true;generation++;active?.controller.abort();active=null;state={phase:'disposed',target:null,error:null};}};
}
