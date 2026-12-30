// One immutable PNG job. The owner terminates this worker on completion or cancellation.
self.onmessage=async({data})=>{
 let surface;
 try{
  const {width,height,buffer}=data;
  if(!Number.isInteger(width)||!Number.isInteger(height)||width<=0||height<=0||buffer.byteLength!==width*height*4)throw new Error('Invalid capture dimensions');
  surface=new OffscreenCanvas(width,height);const context=surface.getContext('2d');if(!context)throw new Error('Capture encoding is unavailable');
  context.putImageData(new ImageData(new Uint8ClampedArray(buffer),width,height),0,0);
  const blob=await surface.convertToBlob({type:'image/png'});self.postMessage({blob});
 }catch(error){self.postMessage({error:error.message||'Capture encoding failed'});}
 finally{if(surface){surface.width=1;surface.height=1;}}
};
