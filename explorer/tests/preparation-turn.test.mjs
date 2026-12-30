import test from 'node:test';import assert from 'node:assert/strict';
import {withPreparationTurn,PREPARATION_TURN} from '../dist/preparation-turn.mjs';
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function manager(){
 const pending=[];let held=false;
 function pump(){if(held)return;const row=pending.shift();if(!row)return;row.signal.removeEventListener('abort',row.abort);if(row.signal.aborted){row.reject(row.signal.reason);pump();return;}held=true;Promise.resolve().then(()=>row.callback({name:PREPARATION_TURN,mode:'exclusive'})).then(row.resolve,row.reject).finally(()=>{held=false;pump();});}
 return{pending,request(name,options,callback){assert.equal(name,PREPARATION_TURN);assert.equal(options.mode,'exclusive');if(options.ifAvailable){assert.equal(options.signal,undefined,'Web Locks forbids ifAvailable with signal');if(held||pending.length)return Promise.resolve().then(()=>callback(null));}return new Promise((resolve,reject)=>{const row={signal:options.signal||new AbortController().signal,callback,resolve,reject,abort(){const index=pending.indexOf(row);if(index>=0)pending.splice(index,1);reject(row.signal.reason);}};if(row.signal.aborted){reject(row.signal.reason);return;}row.signal.addEventListener('abort',row.abort,{once:true});pending.push(row);pump();});}};
}
test('parallel or absent lock APIs preserve the existing path without requesting a turn',async()=>{
 let calls=0;const work=x=>{calls++;return x.mode;};assert.equal(await withPreparationTurn(work,{serialize:false,locks:{request(){throw Error('unexpected lock')}}}),'parallel');assert.equal(await withPreparationTurn(work,{locks:null}),'unavailable');assert.equal(calls,2);
});
test('two preparations hold exclusive turns until their asynchronous work settles',async()=>{
 const locks=manager(),order=[];let release,clock=0;const one=withPreparationTurn(async x=>{order.push('one');assert.equal(x.mode,'exclusive');await new Promise(r=>release=r);order.push('one done');return 1;},{locks,now:()=>clock});await delay(0);clock=23;
 const two=withPreparationTurn(x=>{order.push('two');assert.equal(x.waitMs,17);return 2;},{locks,now:()=>clock});await delay(0);assert.deepEqual(order,['one']);clock=40;release();assert.deepEqual(await Promise.all([one,two]),[1,2]);assert.deepEqual(order,['one','one done','two']);
});
test('a cancelled queued preparation never starts and cannot obstruct the following page',async()=>{
 const locks=manager();let release,calls=0;const owner=withPreparationTurn(()=>new Promise(r=>release=r),{locks});await delay(0);const abort=new AbortController(),cancelled=withPreparationTurn(()=>calls++,{locks,signal:abort.signal}),rejected=assert.rejects(cancelled,{name:'AbortError'});abort.abort();await rejected;const next=withPreparationTurn(()=>++calls,{locks});release();await owner;assert.equal(await next,1);assert.equal(calls,1);
});
test('queued renderer disposal cancels even without a parent AbortSignal',async()=>{
 const locks=manager();let release,disposed=false,calls=0;const owner=withPreparationTurn(()=>new Promise(r=>release=r),{locks});await delay(0);const pending=withPreparationTurn(()=>calls++,{locks,isDisposed:()=>disposed});const rejected=assert.rejects(pending,{name:'AbortError'});disposed=true;await rejected;assert.equal(calls,0);release();await owner;
});
test('cancellation arriving at a grant checkpoint prevents native work',async()=>{
 const controller=new AbortController();let calls=0;const locks={request:async(_name,_options,callback)=>{controller.abort();return callback({});}};await assert.rejects(withPreparationTurn(()=>calls++,{locks,signal:controller.signal}),{name:'AbortError'});assert.equal(calls,0);
});
test('optional-API denial falls back once, while shader errors after grant never replay',async()=>{
 let calls=0;assert.equal(await withPreparationTurn(()=>++calls,{locks:{request:()=>Promise.reject(new DOMException('blocked','SecurityError'))}}),1);
 const locks=manager();await assert.rejects(withPreparationTurn(()=>{calls++;throw new DOMException('shader','SecurityError');},{locks}),{name:'SecurityError'});assert.equal(calls,2);assert.equal(await withPreparationTurn(()=>++calls,{locks}),3);
});
test('already cancelled or disposed work allocates no turn and rejected work releases its owner',async()=>{
 const abort=new AbortController();abort.abort();let requested=0;const locks={request(){requested++;}};await assert.rejects(withPreparationTurn(()=>{}, {signal:abort.signal,locks}),{name:'AbortError'});await assert.rejects(withPreparationTurn(()=>{}, {isDisposed:()=>true,locks}),{name:'AbortError'});assert.equal(requested,0);
 const queue=manager();await assert.rejects(withPreparationTurn(()=>Promise.reject(Error('link failed')),{locks:queue}),/link failed/);assert.equal(await withPreparationTurn(()=>17,{locks:queue}),17);
});

test('native immediate grants remain exclusive while queued work reports real contention',async()=>{
 const locks=manager(),seen=[];let release;
 const owner=withPreparationTurn(async state=>{seen.push(state.contended);await new Promise(r=>release=r);return 'owner';},{locks,probeContention:true});await delay(0);
 const queued=withPreparationTurn(state=>{seen.push(state.contended);return 'queued';},{locks,probeContention:true});await delay(0);assert.deepEqual(seen,[false]);release();assert.deepEqual(await Promise.all([owner,queued]),['owner','queued']);assert.deepEqual(seen,[false,true]);
 assert.equal(await withPreparationTurn(state=>state.contended,{locks,probeContention:true}),false);
});

test('cancellation between a failed probe and queue allocation cannot start work',async()=>{
 const controller=new AbortController();let requests=0,calls=0;const locks={request(_name,options,callback){requests++;assert.equal(options.ifAvailable,true);controller.abort();return callback(null);}};
 await assert.rejects(withPreparationTurn(()=>calls++,{locks,probeContention:true,signal:controller.signal}),{name:'AbortError'});assert.equal(calls,0);assert.equal(requests,1);
});

test('a denied probe falls back once and a granted task is never replayed',async()=>{
 let calls=0,requests=0;assert.equal(await withPreparationTurn(state=>{calls++;assert.equal(state.mode,'denied');return 7;},{probeContention:true,locks:{request(){requests++;throw new DOMException('denied','SecurityError');}}}),7);assert.equal(requests,1);
 await assert.rejects(withPreparationTurn(()=>{calls++;throw new DOMException('shader failed','SecurityError');},{locks:manager(),probeContention:true}),{name:'SecurityError'});assert.equal(calls,2);
});

test('an immediate probe delivered after cancellation releases without invoking shader work',async()=>{
 const controller=new AbortController();let grant,calls=0;const locks={request(_name,options,callback){assert.equal(options.signal,undefined);return new Promise(resolve=>grant=()=>resolve(callback({})));}};
 const task=withPreparationTurn(()=>calls++,{locks,probeContention:true,signal:controller.signal}),rejected=assert.rejects(task,{name:'AbortError'});controller.abort();grant();await rejected;assert.equal(calls,0);
});
