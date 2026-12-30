import * as THREE from './vendor/three.module.js';

// PMREM can throw before returning its output target. Observe targets through
// the renderer's public API during this synchronous operation so they stay owned.
export function createEnvironmentMap(renderer,texture,{Generator=THREE.PMREMGenerator}={}){
 const original=renderer.setRenderTarget,target=renderer.getRenderTarget(),face=renderer.getActiveCubeFace(),level=renderer.getActiveMipmapLevel(),xr=renderer.xr.enabled,targets=new Set(),listeners=new Map();let generator,result,error;
 renderer.setRenderTarget=function(value,...args){
  if(value&&value!==target&&!listeners.has(value)){const disposed=()=>targets.delete(value);listeners.set(value,disposed);targets.add(value);value.addEventListener('dispose',disposed);}
  return original.call(this,value,...args);
 };
 try{generator=new Generator(renderer);result=generator.fromEquirectangular(texture);}catch(cause){error=cause;}
 finally{
  renderer.setRenderTarget=original;
  const clean=action=>{try{action();}catch(cause){error??=cause;}};
  clean(()=>generator?.dispose());
  if(error){for(const value of targets)clean(()=>value.dispose());clean(()=>original.call(renderer,target,face,level));renderer.xr.enabled=xr;}
  for(const [value,listener]of listeners)value.removeEventListener('dispose',listener);targets.clear();listeners.clear();
 }
 if(error)throw error;return result;
}
