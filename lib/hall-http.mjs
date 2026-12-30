export class HallError extends Error {
  constructor(status,code,message){super(message);this.status=status;this.code=code;}
}
export const hallJson=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store',Vary:'Cookie','X-Content-Type-Options':'nosniff'}});
export async function hallRejected(request,body,status){
 if(request.body&&!request.body.locked){const reader=request.body.getReader(),timer=setTimeout(()=>{void reader.cancel().catch(()=>{})},1000);try{let size=0;for(;;){const c=await reader.read();if(c.done)break;size+=c.value.byteLength;if(size>16384){await reader.cancel();break;}}}catch{}finally{clearTimeout(timer);reader.releaseLock();}}
 return hallJson(body,status);
}
export async function hallBody(request){
 if(request.headers.get('Origin')!==new URL(request.url).origin||request.headers.get('Sec-Fetch-Site')==='cross-site')throw new HallError(403,'origin','请从小岛页面操作。');
 if(request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()!=='application/json')throw new HallError(415,'content_type','请重新提交这次操作。');
 if(!request.body||Number(request.headers.get('Content-Length'))>16384)throw new HallError(413,'size','这次提交的内容太长。');
 const reader=request.body.getReader(),chunks=[];let size=0;
 try{for(;;){const c=await reader.read();if(c.done)break;size+=c.value.byteLength;if(size>16384){await reader.cancel();throw new HallError(413,'size','这次提交的内容太长。');}chunks.push(c.value);}}finally{reader.releaseLock();}
 const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
 let value;try{value=JSON.parse(new TextDecoder().decode(bytes));}catch{throw new HallError(400,'json','这次操作暂时无法读取。');}
 if(!value||typeof value!=='object'||Array.isArray(value))throw new HallError(400,'json','请重新提交这次操作。');return value;
}
export const hallText=(value,max,optional=false)=>{if(typeof value!=='string'||[...value.trim()].length>max||!optional&&!value.trim())throw new HallError(400,'fields','请检查大厅名称、称呼和简介的长度。');return value.trim();};
export const HALL_INVITE_TOKEN=/^[A-Za-z0-9_-]{43}$/;
export const HALL_UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export async function hallHash(value){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
