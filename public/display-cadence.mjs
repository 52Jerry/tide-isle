// Visible windows that are not being operated still simulate and synchronize.
// Limit only their GPU submissions; the focused window keeps its normal cadence.
export function createDisplayCadence({backgroundFps=12}={}){
 if(!Number.isFinite(backgroundFps)||backgroundFps<1||backgroundFps>30)throw new RangeError('Invalid background frame rate');
 const interval=1000/backgroundFps;let last=null,background=false,skipped=0,submitted=0;
 return{shouldRender(time,{focused=true,interactive=false,force=false}={}){
  const next=!focused&&!interactive;if(next!==background){background=next;last=null;}
  if(!background||force||!Number.isFinite(time)||last===null||time<last||time-last>=interval-.01)return true;
  skipped++;return false;
 },submitted(time){submitted++;last=Number.isFinite(time)?time:null;},isLimited:()=>background,diagnostics:()=>({mode:background?'background':'foreground',backgroundFps,skipped,submitted}),reset(){last=null;}};
}
