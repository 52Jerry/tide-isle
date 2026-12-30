import test from 'node:test';import assert from 'node:assert/strict';
import {captureRenderedFrame,retainRenderedFrame} from '../dist/frame-capture.js';
function fixture({workers=true}={}){
 const previous=globalThis.Worker,state={copied:null,posted:null,stages:[],workers:[],fallbacks:0},source={width:2,height:1,generation:1};
 source.ownerDocument={baseURI:'https://capture.example/subdir/index.html',createElement:()=>{const stage={width:0,height:0,getContext(){return{drawImage:canvas=>{state.copied=canvas.generation;stage.generation=canvas.generation;},getImageData:()=>({data:new Uint8ClampedArray(8).fill(state.copied)})}},toDataURL(){state.fallbacks++;return'data:image/png;base64,cG5n'}};stage.ownerDocument=source.ownerDocument;state.stages.push(stage);return stage}};
 globalThis.Worker=workers?class{constructor(url){this.url=String(url);this.terminated=0;state.workers.push(this)}postMessage(payload,transfer){state.posted={payload,transfer}}terminate(){this.terminated++}}:undefined;
 return{source,state,close(){globalThis.Worker=previous}};
}

test('capture freezes the requested pixels and transfers them to a separate encoder',async()=>{
 const f=fixture();try{const pending=captureRenderedFrame(f.source),worker=f.state.workers[0];f.source.generation=2;assert.equal(f.state.copied,1);assert.equal(new Uint8Array(f.state.posted.payload.buffer)[0],1);assert.equal(f.state.posted.transfer[0],f.state.posted.payload.buffer);assert.ok(worker.url.includes('/subdir/frame-encoder.worker.js?'));const blob=new Blob(['encoded frame'],{type:'image/png'});worker.onmessage({data:{blob}});assert.equal(await pending,blob);assert.equal(worker.terminated,1);assert.equal(f.state.stages[0].width,1);assert.equal(f.state.stages[0].height,1);assert.equal(f.source.width,2);}finally{f.close()}
});

test('a browser without workers can export the frozen snapshot and reports empty encoding',async()=>{
 const f=fixture({workers:false});try{assert.equal((await captureRenderedFrame(f.source)).type,'image/png');assert.equal(f.state.fallbacks,1);f.source.ownerDocument.createElement=()=>({getContext:()=>({drawImage(){}}),toDataURL:()=> 'data:,'});await assert.rejects(captureRenderedFrame(f.source),/encoding failed/);}finally{f.close()}
});

test('abort terminates encoding and clears the backing image before a late message arrives',async()=>{
 const f=fixture(),controller=new AbortController();try{const pending=captureRenderedFrame(f.source,{signal:controller.signal}),worker=f.state.workers[0],late=worker.onmessage;controller.abort();await assert.rejects(pending,{name:'AbortError'});assert.equal(worker.terminated,1);assert.equal(worker.onmessage,null);assert.equal(f.state.stages[0].width,1);late({data:{blob:new Blob(['late'])}});assert.equal(f.state.fallbacks,0);assert.equal(worker.terminated,1);}finally{f.close()}
});

test('worker errors, unsupported encoding and a hung encoder fall back without leaving workers alive',async()=>{
 for(const mode of ['error','unsupported','timeout','constructor']){const f=fixture();try{if(mode==='constructor')globalThis.Worker=class{constructor(){throw Error('Worker blocked')}};const pending=captureRenderedFrame(f.source,{workerTimeout:5}),worker=f.state.workers[0];if(mode==='error')worker.onerror({preventDefault(){}});if(mode==='unsupported')worker.onmessage({data:{error:'No OffscreenCanvas'}});assert.ok((await pending).size);assert.equal(f.state.fallbacks,1);if(worker)assert.equal(worker.terminated,1);assert.equal(f.state.stages[0].height,1);}finally{f.close()}}
});

test('already aborted captures do not read the renderer and copy failures release temporary pixels',async()=>{
 const f=fixture(),controller=new AbortController();controller.abort();try{await assert.rejects(captureRenderedFrame(f.source,{signal:controller.signal}),{name:'AbortError'});assert.equal(f.state.stages.length,0);let stage;f.source.ownerDocument.createElement=()=>stage={getContext:()=>({drawImage(){throw new DOMException('Tainted canvas','SecurityError')}})};await assert.rejects(captureRenderedFrame(f.source),{name:'SecurityError'});assert.equal(stage.width,1);assert.equal(stage.height,1);assert.equal(f.state.workers.length,0);}finally{f.close()}
});

test('a retained visible frame can be photographed after the live canvas changes',async()=>{
 const f=fixture();try{const retained=retainRenderedFrame(f.source);f.source.generation=8;const pending=retained.capture(),worker=f.state.workers[0];assert.equal(new Uint8Array(f.state.posted.payload.buffer)[0],1);retained.release();assert.equal(f.state.stages[0].width,1);const blob=new Blob(['original frame'],{type:'image/png'});worker.onmessage({data:{blob}});assert.equal(await pending,blob);assert.equal(f.state.stages[1].width,1);assert.equal(f.source.width,2);await assert.rejects(retained.capture(),/released/);retained.release();}finally{f.close()}
});

test('a retained frame clears partial pixels when copying fails and owns no worker',()=>{
 const f=fixture();try{let stage;f.source.ownerDocument.createElement=()=>stage={getContext:()=>({drawImage(){throw new Error('copy failed')}})};assert.throws(()=>retainRenderedFrame(f.source),/copy failed/);assert.equal(stage.width,1);assert.equal(stage.height,1);assert.equal(f.state.workers.length,0);}finally{f.close()}
});
