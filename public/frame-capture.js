// A short renderer operation may temporarily prevent another draw. Keep its last
// visible frame separately so a photo still uses the existing capture deadline.
export function retainRenderedFrame(canvas){
 const image=canvas.ownerDocument.createElement('canvas');let released=false;
 const release=()=>{if(released)return;released=true;image.width=1;image.height=1;};
 try{image.width=canvas.width;image.height=canvas.height;const context=image.getContext('2d',{willReadFrequently:true});if(!context)throw new Error('Capture canvas is unavailable');context.drawImage(canvas,0,0);}catch(error){release();throw error;}
 return{capture:options=>released?Promise.reject(new Error('Retained frame was released')):captureRenderedFrame(image,options),release};
}

// Freeze pixels in the render task; encode independently from the live WebGL canvas.
export function captureRenderedFrame(canvas,{signal,workerTimeout=3000}={}){
 const abortError=()=>signal?.reason||new DOMException('Capture cancelled','AbortError');
 if(signal?.aborted)return Promise.reject(abortError());
 let snapshot,context;
 const releaseImage=()=>{if(snapshot){snapshot.width=1;snapshot.height=1;}};
 try{snapshot=canvas.ownerDocument.createElement('canvas');snapshot.width=canvas.width;snapshot.height=canvas.height;context=snapshot.getContext('2d',{willReadFrequently:true});if(!context)throw new Error('Capture canvas is unavailable');context.drawImage(canvas,0,0);}catch(error){releaseImage();return Promise.reject(error);}
 return new Promise((resolve,reject)=>{
  let worker=null,timer=null,finished=false;
  function stopWorker(){clearTimeout(timer);if(worker){worker.onmessage=null;worker.onerror=null;worker.terminate();worker=null;}}
  function settle(error,blob){if(finished)return;finished=true;stopWorker();signal?.removeEventListener('abort',cancel);releaseImage();error?reject(error):resolve(blob);}
  function cancel(){settle(abortError());}
  function fallback(){
   if(finished)return;stopWorker();
   try{if(signal?.aborted){cancel();return;}const data=snapshot.toDataURL('image/png'),base64=data.slice(data.indexOf(',')+1),bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));if(!bytes.length)throw new Error('Capture encoding failed');settle(null,new Blob([bytes],{type:'image/png'}));}catch(error){settle(error);}
  }
  signal?.addEventListener('abort',cancel,{once:true});if(signal?.aborted){cancel();return;}
  if(typeof globalThis.Worker!=='function'){fallback();return;}
  try{
   const image=context.getImageData(0,0,snapshot.width,snapshot.height);
   worker=new Worker(new URL('./frame-encoder.worker.js?v=assets-v4312',canvas.ownerDocument.baseURI));
   worker.onmessage=event=>{if(event.data?.blob instanceof Blob)settle(null,event.data.blob);else if(event.data?.error)fallback();};
   worker.onerror=event=>{event.preventDefault?.();fallback();};
   timer=setTimeout(fallback,workerTimeout);worker.postMessage({width:snapshot.width,height:snapshot.height,buffer:image.data.buffer},[image.data.buffer]);
  }catch{fallback();}
 });
}
