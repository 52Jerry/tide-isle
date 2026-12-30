// Keep detached data only; never retain a disposed scene or a reader closure.
const fields=['release','assets','preparation','qualityPreparation','cooperation','player','reducedMotion','quality','render','memory','viewport','camera','cameraState'];
const reasons=new Set(['context-lost','render-failed','timeout','load-failed']);
export function createFailureDiagnostics({now=()=>new Date().toISOString(),maxBytes=65536}={}){
 let encoded=null;
 function capture(read,{reason,generation}={}){
  try{
   const data=read();if(!data||typeof data!=='object'||!data.quality||!data.release||!reasons.has(reason))return false;
   const state={};for(const key of fields)if(Object.hasOwn(data,key))state[key]=data[key];
   const next=JSON.stringify({schemaVersion:1,source:'last accepted scene',lifecycle:'after-release',reason,generation:Number.isSafeInteger(generation)?generation:null,generationMeaning:'session transition after invalidation',capturedAt:now(),state});
   if(new TextEncoder().encode(next).byteLength>maxBytes)return false;
   encoded=next;return true;
  }catch{return false;}
 }
 return{capture,has:()=>encoded!==null,snapshot:()=>encoded?JSON.parse(encoded):null};
}
