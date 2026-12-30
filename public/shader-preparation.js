import {announceScenePreparation} from './scene-work.mjs?v=assets-v4312';
import {withPreparationTurn} from './preparation-turn.mjs?v=assets-v4312';
function invalidateMaterialPrograms(scene){
 const updated=new Set();scene.traverse(object=>{for(const material of Array.isArray(object.material)?object.material:object.material?[object.material]:[]){if(!updated.has(material)){updated.add(material);material.needsUpdate=true;}}});
}
// r180 exposes native program handles through renderer.info.programs. Poll the
// WebGL extension directly so an aborted scene can stop before renderer disposal.
export async function prepareSceneShaders(options){
 const began=performance.now(),{renderer,signal,isDisposed=()=>false}=options;
 if(signal?.aborted||isDisposed())throw signal?.reason||new DOMException('Shader preparation cancelled','AbortError');
 const gl=renderer.getContext();if(gl.isContextLost())throw new DOMException('Shader preparation cancelled','AbortError');
 const parallel=gl.getExtension('KHR_parallel_shader_compile');
 return withPreparationTurn(async coordination=>{
  const explicitProfile=typeof options.shadowEnabled==='boolean';let original;
  try{
   options.onPreparing?.(true,coordination);original=renderer.shadowMap.enabled;
   if(explicitProfile)renderer.shadowMap.enabled=options.shadowEnabled;
   const includeUnshadowed=typeof options.includeUnshadowed==='function'?options.includeUnshadowed():options.includeUnshadowed;
   const result=await prepareOwnedSceneShaders({...options,includeUnshadowed});
   return{...result,workMs:result.durationMs,durationMs:Math.round((performance.now()-began)*10)/10,coordination};
  }finally{try{if(explicitProfile&&original!==undefined){renderer.shadowMap.enabled=original;if(options.shadowEnabled!==original)invalidateMaterialPrograms(options.scene);}}finally{options.onPreparing?.(false);}}
 },{signal,isDisposed,serialize:!parallel,probeContention:options.probeContention===true});
}
async function prepareOwnedSceneShaders({renderer,scene,camera,signal,isDisposed=()=>false,includeUnshadowed=false}){
 const releaseWork=announceScenePreparation({signal});
 try{
 const start=performance.now(),gl=renderer.getContext(),original=renderer.shadowMap.enabled;
 const cancelled=()=>signal?.aborted||isDisposed()||gl.isContextLost();
 const abortError=()=>signal?.reason||new DOMException('Shader preparation cancelled','AbortError');
 if(cancelled())throw abortError();
 const extension=gl.getExtension('KHR_parallel_shader_compile'),validated=new Set(),reflected=new Set();let reflectionMs=0,compileBatches=0,preparedObjects=0;
 function reflectProgram(item){
  if(!item.program||reflected.has(item.program))return;
  if(cancelled())throw abortError();const began=performance.now();
  // r180 defers uniform/attribute discovery and shader diagnostics until first
  // use. Warm those caches while the loading UI still owns this work.
  item.getUniforms?.();if(cancelled())throw abortError();
  item.getAttributes?.();if(cancelled())throw abortError();
  reflectionMs+=performance.now()-began;reflected.add(item.program);
 }
 // Without KHR, an unbounded queue can block shaderSource for several seconds.
 // Drain newly linked programs between objects and yield between native waits.
 async function validateNewPrograms(){
  for(const item of renderer.info.programs||[]){
   const program=item.program;if(!program||validated.has(program))continue;
   if(cancelled())throw abortError();
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('A scene shader could not be linked.');
   validated.add(program);
   reflectProgram(item);
   await new Promise(resolve=>setTimeout(resolve,0));
  }
 }
 const objects=[];scene.traverse(object=>{if(object.isMesh||object.isPoints||object.isLine||object.isSprite)objects.push(object)});
 async function compileProfile(){
  let sliceStart=performance.now();
  const batchSize=extension?32:1;
  for(let index=0;index<objects.length;index+=batchSize){
   if(cancelled())throw abortError();
   // The pinned r180 compiler traverses targetScene for lights on each call.
   // A flat view batches only preparation; objects keep their real parents and
   // the original scene supplies every light, fog and environment setting.
   // Non-KHR drivers retain single-object draining to bound native link work.
   const batch=objects.slice(index,index+batchSize);
   const view=extension?{traverseVisible(){},traverse(visit){for(const object of batch){if(cancelled())return;visit(object);if(cancelled())return;}}}:batch[0];
   renderer.compile(view,camera,scene);compileBatches++;preparedObjects+=batch.length;
   if(cancelled())throw abortError();
   if(!extension)await validateNewPrograms();
   if(cancelled())throw abortError();
   if(performance.now()-sliceStart>=8){gl.flush();await new Promise(resolve=>setTimeout(resolve,0));sliceStart=performance.now();}
  }
 }
 let changedProfile=false;
 try{
  await compileProfile();
  if(includeUnshadowed&&original){if(cancelled())throw abortError();changedProfile=true;renderer.shadowMap.enabled=false;await compileProfile();}
 }finally{renderer.shadowMap.enabled=original;if(changedProfile)invalidateMaterialPrograms(scene);}
 if(cancelled())throw abortError();
 gl.flush();
 const programItems=renderer.info.programs||[],programs=[...new Set(programItems.map(item=>item.program).filter(Boolean))];
 async function reflectPrograms(){
  let sliceStart=performance.now();
  for(const item of programItems){
   if(cancelled())throw abortError();reflectProgram(item);
   if(performance.now()-sliceStart>=8){await new Promise(resolve=>setTimeout(resolve,0));sliceStart=performance.now();}
  }
 }
 return await new Promise((resolve,reject)=>{
  let timer=null,finished=false;
  function settle(error){if(finished)return;finished=true;clearTimeout(timer);signal?.removeEventListener('abort',abort);if(error)reject(error);else resolve({durationMs:Math.round((performance.now()-start)*10)/10,programs:programs.length,parallelCompilation:!!extension,reflectedPrograms:reflected.size,reflectionMs:Math.round(reflectionMs*10)/10,compileBatches,preparedObjects});}
  function abort(){settle(abortError());}
  async function poll(){
   if(finished)return;
   if(cancelled()){abort();return;}
   try{
    if(extension&&programs.some(program=>{if(cancelled())throw abortError();const complete=gl.getProgramParameter(program,extension.COMPLETION_STATUS_KHR);if(cancelled())throw abortError();return!complete;})){timer=setTimeout(poll,10);return;}
    for(const program of programs){if(cancelled())throw abortError();if(!validated.has(program)&&!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('A scene shader could not be linked.');if(cancelled())throw abortError();}
    await reflectPrograms();if(cancelled()){abort();return;}
    settle();
   }catch(error){settle(error);}
  }
  signal?.addEventListener('abort',abort,{once:true});
  // Give the loading interface a paint opportunity on backends without KHR.
  timer=setTimeout(poll,0);
 });
 }finally{releaseWork()}
}
