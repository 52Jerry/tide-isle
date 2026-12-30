const clamp=value=>Math.max(0,Math.min(1,value));
const MIN_REPOSITION_LIFT=.012;
const SOFT_LANDING_LEVEL=.42;
const FULL_STEP_SPEED=.35;

export function createFootfallDetector(){
 const planted=[true,true],lift=[0,0];
 function reset(){planted.fill(true);lift.fill(0);}
 function update(feet,speed,onLand){
  const pace=Math.abs(speed);
  for(let i=0;i<planted.length;i++){
   const foot=feet?.[i],grounded=foot?.planted??true;
   if(!grounded)lift[i]=Math.max(lift[i],foot.lift??0);
   else{
    // A pivot or the final settling step can land after the body has stopped.
    const repositioned=lift[i]>=MIN_REPOSITION_LIFT;
    if(!planted[i]&&foot&&(pace>.12||repositioned)){
     const level=repositioned?SOFT_LANDING_LEVEL+(1-SOFT_LANDING_LEVEL)*clamp(pace/FULL_STEP_SPEED):1;
     onLand(foot,level);
    }
    lift[i]=0;
   }
   planted[i]=grounded;
  }
 }
 return {reset,update};
}

function sampleBuffer(context,seconds,seed,sample){
 const buffer=context.createBuffer(1,Math.ceil(seconds*context.sampleRate),context.sampleRate);
 const data=buffer.getChannelData(0);
 let slow=0,fast=0;
 for(let i=0;i<data.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const noise=seed/2147483648-1;
  slow+=.025*(noise-slow);
  fast+=.24*(noise-fast);
  data[i]=sample(i/context.sampleRate,noise,slow,fast);
 }
 return buffer;
}

function createGraph(context){
 const output=context.createGain(),shore=context.createGain(),filter=context.createBiquadFilter();
 output.gain.value=0;shore.gain.value=.022;
 output.connect(context.destination);
 filter.type='lowpass';filter.frequency.value=850;
 filter.connect(shore);shore.connect(output);
 const surf=context.createBufferSource(),period=7.2;
 surf.buffer=sampleBuffer(context,period,4303,(t,noise,slow,fast)=>{
  const swell=.56+.27*Math.sin(t/period*Math.PI*2)+.09*Math.sin(t/period*Math.PI*4+.8);
  return (noise*.19+slow*1.6+fast*.27)*swell*clamp(t/.018)*clamp((period-t)/.018);
 });
 surf.loop=true;surf.connect(filter);surf.start();
 const step={
  stone:sampleBuffer(context,.115,113,(t,noise,slow,fast)=>
   (.14*Math.sin(t*2*Math.PI*138)+.49*fast+.11*noise)*clamp(t/.003)*Math.exp(-t/.024)),
  grass:sampleBuffer(context,.19,271,(t,noise,slow,fast)=>
   (.48*(fast-slow)+.21*noise+.13*slow)*clamp(t/.006)*Math.exp(-t/.047)),
 };
 return {context,output,shore,step};
}

export function createIslandAudio({createContext=()=>new AudioContext()}={}){
 let graph=null,enabled=false,quiet=true,revision=0,shoreVolume=.022,variation=0;
 function updateOutput(){
  if(graph)graph.output.gain.setTargetAtTime(enabled&&!quiet ? .53 : 0,graph.context.currentTime,.035);
 }
 function canPlay(){return !!graph&&enabled&&!quiet&&graph.context.state==='running';}
 async function setEnabled(value){
  const intent=++revision;
  if(!value){enabled=false;updateOutput();return true;}
  try{
   if(!graph){
    const context=createContext();
    try{graph=createGraph(context);}
    catch(error){void context.close().catch(()=>{});throw error;}
   }
   await graph.context.resume();
   if(intent!==revision)return true;
   enabled=graph.context.state==='running';
   updateOutput();
   return enabled;
  }catch{
   if(intent===revision){enabled=false;updateOutput();}
   return false;
  }
 }
 function setQuiet(value){
  if(value===quiet)return;
  quiet=value;updateOutput();
 }
 function setShoreDistance(distance){
  if(!canPlay())return;
  const volume=.022+.29*clamp(1-(distance-3)/19)**2;
  if(Math.abs(shoreVolume-volume)<.002)return;
  shoreVolume=volume;
  graph.shore.gain.setTargetAtTime(volume,graph.context.currentTime,.32);
 }
 function footstep(surface,speed,strength=1){
  if(!canPlay())return;
  const {context,output,step}=graph;
  const source=context.createBufferSource(),level=context.createGain();
  source.buffer=step[surface]??step.grass;
  source.playbackRate.value=[.96,1.06,.91,1.02][variation++%4];
  level.gain.value=(.46+.18*clamp(Math.abs(speed)/3.2))*clamp(strength);
  source.connect(level);level.connect(output);
  source.onended=()=>{source.disconnect();level.disconnect();};
  source.start();
 }
 function collect(){
  if(!canPlay())return;
  const {context,output}=graph;
  for(const [offset,frequency,volume]of [[0,587.33,.043],[.08,739.99,.031]]){
   const start=context.currentTime+offset,tone=context.createOscillator(),level=context.createGain();
   tone.frequency.value=frequency;
   level.gain.value=0;
   level.gain.setValueAtTime(0,start);
   level.gain.linearRampToValueAtTime(volume,start+.012);
   level.gain.exponentialRampToValueAtTime(.0001,start+.24);
   tone.connect(level);level.connect(output);
   tone.onended=()=>{tone.disconnect();level.disconnect();};
   tone.start(start);tone.stop(start+.25);
  }
 }
 return {setEnabled,setQuiet,canPlay,setShoreDistance,footstep,collect};
}
