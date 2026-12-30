import * as THREE from './vendor/three.module.js';
import {SCENE_PACK_URL,SCENE_PACK_FILES,parseScenePack} from './scene-pack.mjs?v=assets-v4312';
import {fetchSceneBytes} from './scene-transfer.mjs';

export function createAssetLoader({signal,onProgress=()=>{},timeout=7000,total=23}={}){
 let complete=0,failed=0,packRequests=0,bundle=null,prefetch=null,prefetchSnapshot=null;
 // Yield between starts and keep native image decoding to two active jobs.
 const decodeQueue=[],activeJobs=new Set();let activeDecodes=0,decodeTimer=null,listeningForDecodeAbort=false;
 const abortError=()=>signal?.reason||new DOMException('Aborted','AbortError');
 function stopDecodeListening(){signal?.removeEventListener('abort',cancelQueuedDecodes);listeningForDecodeAbort=false;}
 function cancelQueuedDecodes(){clearTimeout(decodeTimer);decodeTimer=null;decodeQueue.splice(0).forEach(job=>job.reject(abortError()));activeJobs.forEach(job=>job.reject(abortError()));stopDecodeListening();}
 function scheduleDecode(){if(decodeTimer===null&&decodeQueue.length)decodeTimer=setTimeout(drainDecodes,0);}
 function drainDecodes(){
  decodeTimer=null;if(signal?.aborted){cancelQueuedDecodes();return;}
  while(activeDecodes<2&&decodeQueue.length){const job=decodeQueue.shift();activeDecodes++;activeJobs.add(job);Promise.resolve().then(()=>{if(signal?.aborted)throw abortError();return job.run();}).then(job.resolve,job.reject).finally(()=>{activeJobs.delete(job);activeDecodes--;if(!activeDecodes&&!decodeQueue.length)stopDecodeListening();scheduleDecode();});}
 }
 function queueImage(run){
  if(signal?.aborted)return Promise.reject(abortError());
  if(!listeningForDecodeAbort){signal?.addEventListener('abort',cancelQueuedDecodes,{once:true});listeningForDecodeAbort=true;}
  return new Promise((resolve,reject)=>{decodeQueue.push({run,resolve,reject});scheduleDecode();});
 }
 const release=()=>{bundle=null;prefetchSnapshot=prefetch?.()??prefetchSnapshot;prefetch=null;signal?.removeEventListener('abort',release);};
 const fetchAsset=url=>fetchSceneBytes(url,{signal,timeout});
 function preparePack(){if(signal?.aborted)return Promise.reject(signal.reason||new DOMException('Aborted','AbortError'));if(!bundle){signal?.addEventListener('abort',release,{once:true});packRequests++;const early=globalThis.BlueIsleSceneTransfer?.take(signal);prefetch=early?.diagnostics??null;bundle=(early?.promise??fetchAsset(SCENE_PACK_URL)).then(parseScenePack);}return bundle;}
 async function readAsset(url){if(!SCENE_PACK_FILES.includes(url))return fetchAsset(url);return(await preparePack()).read(url);}
 async function task(url,decode){try{return await decode(await readAsset(url));}catch(error){failed++;throw error;}finally{complete++;if(!signal?.aborted)onProgress({complete,total,failed});}}
 return {release,diagnostics:()=>({transport:'scene-pack-v1',packRequests,complete,total,failed,prefetch:prefetch?.()??prefetchSnapshot}),get aborted(){return !!signal?.aborted},
  // Finish the network handover before potentially blocking graphics initialization.
  prepare(){return preparePack().then(()=>true,()=>false);},
  texture(url){return task(url,data=>queueImage(async()=>{
   const blob=new Blob([data],{type:String(url).split(/[?#]/)[0].endsWith('.webp')?'image/webp':''});let image,texture;
   if(typeof createImageBitmap==='function'){image=await createImageBitmap(blob,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});texture=new THREE.Texture(image);texture.flipY=false;texture.addEventListener('dispose',()=>image.close());}
   else{const objectURL=URL.createObjectURL(blob);try{image=new Image();image.src=objectURL;await image.decode();texture=new THREE.Texture(image);}finally{URL.revokeObjectURL(objectURL);}}
   if(signal?.aborted){texture.dispose();throw signal.reason||new DOMException('Aborted','AbortError');}texture.needsUpdate=true;return texture;
  }));},
  bytes(url){return task(url,data=>data);}
 };
}
