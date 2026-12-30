// Scene-local preference and decorative clock. Functional input/game timers
// keep their own time; this clock pauses without resetting the visible phase.
export function observeMotionPreference({signal,match=query=>globalThis.matchMedia?.(query),onChange=()=>{}}={}){
 let query=null,reduced=false,time=0,disposed=false,modern=false;
 function changed(){if(disposed||signal?.aborted)return;const next=!!query.matches;if(next===reduced)return;reduced=next;onChange(reduced);}
 function dispose(){if(disposed)return;disposed=true;if(modern)query?.removeEventListener?.('change',changed);else query?.removeListener?.(changed);signal?.removeEventListener('abort',dispose);}
 if(!signal?.aborted){
  try{query=match('(prefers-reduced-motion: reduce)');}catch{}
  reduced=!!query?.matches;
  if(query?.addEventListener){modern=true;query.addEventListener('change',changed);}else query?.addListener?.(changed);
  signal?.addEventListener('abort',dispose,{once:true});
 }else dispose();
 return{reduced:()=>reduced,advance(dt,paused=false){if(!disposed&&!paused&&!reduced&&Number.isFinite(dt)&&dt>0)time+=dt;return time;},dispose};
}
