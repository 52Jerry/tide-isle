// Changes affect only automatic lite rendering. Manual quality stays fixed.
// A trial which does not improve observed frame pacing is reverted, avoiding
// a softer picture when the limiting work does not respond to pixel reduction.
export function createResolutionBudget({onChange=()=>{}}={}){
 let scale=1,minimum=1,targetFps=45,enabled=false,reason='fixed',trial=null,blocked=false,warmup=0,seconds=0,frames=[],history=[];
 const resetSample=()=>{warmup=0;seconds=0;frames=[];};
 function change(value,why,metrics){scale=value;reason=why;history.push({scale,reason:why,...metrics});if(history.length>6)history.shift();onChange(scale);resetSample();}
 function configure({automatic=false,lite=false,coarse=false,width=1280,height=800,pixelRatio=1}={}){
  const oldScale=scale;enabled=automatic&&lite;targetFps=coarse?30:45;minimum=Math.min(1,Math.max(.8,320/Math.max(1,Math.min(width,height)*pixelRatio)));scale=1;reason=enabled?'sampling':'fixed';trial=null;blocked=false;history=[];resetSample();if(oldScale!==scale)onChange(scale);
 }
 function resize({width,height,pixelRatio=1,coarse}){minimum=Math.min(1,Math.max(.8,320/Math.max(1,Math.min(width,height)*pixelRatio)));if(coarse!==undefined)targetFps=coarse?30:45;trial=null;blocked=false;resetSample();if(scale<minimum)change(minimum,'minimum-size');}
 function update(dt,paused=false){
  if(paused||!Number.isFinite(dt)||dt<=0){resetSample();return;}
  if(!enabled||blocked)return;
  // One long task must not fill a decision window. Raw frame diagnostics are
  // recorded separately by scene-quality before this bounded sampling.
  const bounded=Math.min(dt,.1);if(warmup<.5){warmup+=bounded;return;}
  seconds+=bounded;frames.push(dt);if(seconds<2||frames.length<30)return;
  const sorted=[...frames].sort((a,b)=>a-b),mean=frames.reduce((a,b)=>a+b,0)/frames.length,p95=sorted[Math.floor(sorted.length*.95)],missed=frames.filter(value=>value>1/targetFps).length/frames.length;
  const metrics={frames:frames.length,meanMs:Math.round(mean*10000)/10,p95Ms:Math.round(p95*10000)/10,missedBudgetFraction:Math.round(missed*1000)/1000};
  if(trial){
   const improved=mean<trial.mean*.95||p95<trial.p95*.95||missed<trial.missed-.05;
   if(!improved){const restore=trial.previous;trial=null;blocked=true;change(restore,'no-response',metrics);return;}
   trial=null;reason='frame-budget';
  }
  if(missed>=.15&&scale>minimum+.001){const previous=scale;trial={mean,p95,missed,previous};change(Math.max(minimum,Math.round((scale-.1)*1000)/1000),'trial',metrics);}
  else{reason=missed>=.15?'minimum-size':'stable';resetSample();}
 }
 return{configure,resize,update,diagnostics:()=>({enabled,scale:Math.round(scale*1000)/1000,minimumScale:Math.round(minimum*1000)/1000,targetFps,reason,trial:!!trial,blocked,history:history.map(item=>({...item}))})};
}
