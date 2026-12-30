import {createQualityTransition} from './quality-transition.mjs?v=assets-v4312';
import {createResolutionBudget} from './resolution-budget.mjs?v=assets-v4312';
import {createFrameMeasurements} from './frame-measurements.mjs?v=assets-v4312';
export function createSceneQuality({renderer,scene,sun,canvas,initial='auto',onChange=()=>{},prepareMode=()=>{},onTransition=()=>{}}){
 const trees=scene.children.filter(o=>o.name==='branching-tree'),details=[];let requested='auto',mode='standard',ticks=0,warmup=0,elapsed=0,count=0,slow=0,severe=0,frames=0,seconds=0,long50=0,long100=0,maximum=0;const recent=[];
 let basePixelRatio=1,lastWidth=innerWidth,lastHeight=innerHeight,lastDpr=devicePixelRatio,background=false,foregroundMode=null;
 const resolution=createResolutionBudget({onChange:scale=>{renderer.setPixelRatio(basePixelRatio*scale);renderer.setSize(innerWidth,innerHeight);canvas.dataset.pixelRatio=String(renderer.getPixelRatio());canvas.dataset.renderScale=String(scale);}});
 const measurements=createFrameMeasurements();
 let adaptation={reason:'manual',sampleFrames:0,sampleSeconds:0,missedBudgetFraction:0,changedAtSeconds:null};
 function resetSample(){warmup=0;elapsed=0;count=0;slow=0;severe=0;}
 scene.traverse(o=>{if(o.isInstancedMesh&&['meadow-grass-blades','scattered-fallen-leaves','district-groundcover','district-flower-petals'].includes(o.name))details.push({mesh:o,count:o.count});});
 function apply(value){mode=value;const lite=mode==='lite';basePixelRatio=Math.min(devicePixelRatio,lite?1:1.5);resolution.configure({automatic:requested==='auto',lite,coarse:matchMedia('(pointer:coarse), (max-width:700px)').matches,width:innerWidth,height:innerHeight,pixelRatio:basePixelRatio});renderer.setPixelRatio(basePixelRatio);renderer.setSize(innerWidth,innerHeight);const shadowsChanged=renderer.shadowMap.enabled!==!lite;renderer.shadowMap.enabled=!lite;if(shadowsChanged){const updated=new Set();scene.traverse(object=>{for(const mat of Array.isArray(object.material)?object.material:object.material?[object.material]:[]){if(!updated.has(mat)){updated.add(mat);mat.needsUpdate=true;}}});}const size=lite?768:1536;if(sun.shadow.mapSize.x!==size){sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(size,size);}sun.shadow.needsUpdate=true;details.forEach(({mesh,count})=>mesh.count=lite?Math.max(1,Math.floor(count*.32)):count);canvas.dataset.quality=mode;canvas.dataset.qualityPreference=requested;canvas.dataset.pixelRatio=String(renderer.getPixelRatio());canvas.dataset.shadows=String(renderer.shadowMap.enabled);canvas.dataset.renderScale='1';ticks=0;onChange(mode);}
 let initializing=true;const transition=createQualityTransition({prepare:(value,options)=>initializing?undefined:prepareMode(value,options),apply,onState:state=>{canvas.dataset.qualityTransition=state.phase;canvas.dataset.qualityTarget=state.target||'';if(!initializing)onTransition(state);}});
 function set(value,{startupContended=false,startupConstrained=false}={}){
  requested=['auto','lite','standard'].includes(value)?value:'auto';
  resetSample();frames=0;seconds=0;long50=0;long100=0;maximum=0;recent.length=0;measurements.reset();
  const automatic=requested==='auto',coarse=matchMedia('(pointer:coarse), (max-width:700px)').matches;
  let automaticReason='sampling';
  if(coarse)automaticReason='device';
  else if(startupContended)automaticReason='startup-contention';
  else if(startupConstrained)automaticReason='startup-budget';
  adaptation={reason:automatic?(background?'background':automaticReason):'manual',sampleFrames:0,sampleSeconds:0,missedBudgetFraction:0,changedAtSeconds:null};
  const target=automatic?(automaticReason==='sampling'?'standard':'lite'):requested;
  foregroundMode=background&&automatic?target:null;
  return transition.request(background&&automatic?'lite':target);
 }
 function setBackground(value){
  value=!!value;if(value===background)return;background=value;
  if(requested!=='auto')return;
  resetSample();
  if(background){foregroundMode=transition.pending()?transition.diagnostics().target:mode;return transition.request('lite');}
  const target=foregroundMode||mode;foregroundMode=null;return transition.request(target);
 }
 function update(player,dt=0,paused=false){
  if(innerWidth!==lastWidth||innerHeight!==lastHeight||devicePixelRatio!==lastDpr){lastWidth=innerWidth;lastHeight=innerHeight;lastDpr=devicePixelRatio;basePixelRatio=Math.min(devicePixelRatio,mode==='lite'?1:1.5);resolution.resize({width:innerWidth,height:innerHeight,pixelRatio:basePixelRatio,coarse:matchMedia('(pointer:coarse), (max-width:700px)').matches});renderer.setPixelRatio(basePixelRatio*resolution.diagnostics().scale);canvas.dataset.pixelRatio=String(renderer.getPixelRatio());}
  resolution.update(dt,paused);
  if(paused||!Number.isFinite(dt)||dt<=0){resetSample();}
  else{
   recent.push(dt);if(recent.length>120)recent.shift();frames++;seconds+=dt;maximum=Math.max(maximum,dt);if(dt>.05)long50++;if(dt>.1)long100++;measurements.record(dt,mode);
   if(requested==='auto'&&mode==='standard'&&!transition.pending()&&!transition.failed()){
    // A single long native task must not fill either the grace period or a
    // representative sample. Keep its full duration in the report above.
    const sampleDt=Math.min(dt,.1);
    if(warmup<.5)warmup+=sampleDt;
    else{
     elapsed+=sampleDt;count++;if(dt>1/45)slow++;severe=dt>.05?severe+1:0;
     // Eight consecutive sub-20 FPS intervals are sustained severe pressure;
     // they need not wait for thirty frames on an already struggling device.
     if(severe>=8||elapsed>=1.25&&count>=30){
      const fraction=slow/count;adaptation={reason:'sampling',sampleKind:severe>=8?'severe-streak':'representative',sampleFrames:count,sampleSeconds:Math.round(elapsed*100)/100,missedBudgetFraction:Math.round(fraction*1000)/1000,changedAtSeconds:null};
      if(severe>=8||fraction>=.3){adaptation.reason='frame-budget';adaptation.changedAtSeconds=Math.round(seconds*100)/100;transition.request('lite');}
      elapsed=0;count=0;slow=0;
     }
    }
   }
  }
  if(ticks++%12)return;
  trees.forEach(tree=>{
   const leaves=tree.children.find(child=>child.name==='individual-foliage');
   if(!leaves)return;
   const distance=Math.hypot(tree.position.x-player.x,tree.position.z-player.z),lite=mode==='lite';
   leaves.count=lite?(distance<14?320:distance<25?180:96):520;
   const limbs=tree.children.find(child=>child.name==='tree-limbs');
   if(limbs)limbs.count=lite&&distance>=25?limbs.userData.primaryCount:limbs.userData.fullCount;
   const blooms=tree.children.find(child=>child.name==='tree-blossoms');
   if(blooms)blooms.count=lite?(distance<14?20:distance<25?12:6):blooms.userData.fullCount;
  });
 }
 set(initial);initializing=false;return{set,setBackground,update,dispose:()=>transition.dispose(),get:()=>mode,diagnostics(){const sorted=[...recent].sort((a,b)=>a-b);return{requested,effective:mode,background,foregroundMode,transition:transition.diagnostics(),framesSampled:sorted.length,activeFrames:frames,activeSeconds:Math.round(seconds*100)/100,longFrames50ms:long50,longFrames100ms:long100,maxFrameMs:Math.round(maximum*10000)/10,frameMedianMs:sorted.length?Math.round(sorted[Math.floor(sorted.length*.5)]*10000)/10:null,frameP95Ms:sorted.length?Math.round(sorted[Math.floor(sorted.length*.95)]*10000)/10:null,adaptation:{...adaptation},resolution:resolution.diagnostics(),measurements:measurements.diagnostics()};}};
}
