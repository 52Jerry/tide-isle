// Bound outstanding display work without blocking the main thread. Simulation,
// network updates and input continue even when the GPU has not finished a frame.
export function createGpuFrameQueue(gl,{maxPending=2}={}){
 if(!Number.isInteger(maxPending)||maxPending<1||maxPending>4)throw new RangeError('Invalid GPU frame queue limit');
 const pending=[];let closed=false,enabled=['fenceSync','clientWaitSync','deleteSync'].every(key=>typeof gl?.[key]==='function'),reason=enabled?null:'unsupported',submitted=0,skipped=0,completed=0,peakPending=0,lastSubmitted=null;
 function release(){for(const sync of pending.splice(0))try{gl.deleteSync(sync)}catch{}}
 function disable(value){enabled=false;reason=value;release();}
 function poll(){
  if(!enabled)return;
  try{
   if(gl.isContextLost?.()){disable('context-lost');return;}
   while(pending.length){
    const state=gl.clientWaitSync(pending[0],0,0);
    if(state===gl.TIMEOUT_EXPIRED)return;
    if(state!==gl.ALREADY_SIGNALED&&state!==gl.CONDITION_SATISFIED){disable('wait-failed');return;}
    gl.deleteSync(pending.shift());completed++;
   }
  }catch{disable('wait-error');}
 }
 return{
  render(draw,{time,paused=false}={}){
   if(closed)return false;
   poll();
   if(enabled&&pending.length>=maxPending){skipped++;return false;}
   const validTime=Number.isFinite(time),dt=!paused&&validTime&&lastSubmitted!==null?Math.max(0,(time-lastSubmitted)/1000):0;
   draw(dt);submitted++;lastSubmitted=!paused&&validTime?time:null;
   if(enabled)try{
    const sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    if(!sync)disable('fence-unavailable');
    else{pending.push(sync);peakPending=Math.max(peakPending,pending.length);}
   }catch{disable('submit-error');}
   return true;
  },
  diagnostics:()=>({enabled,reason,limit:maxPending,pending:pending.length,peakPending,submitted,skipped,completed,disposed:closed}),
  resetTiming(){lastSubmitted=null;},
  dispose(){if(closed)return;closed=true;lastSubmitted=null;release();}
 };
}
