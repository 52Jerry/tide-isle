import test from 'node:test';import assert from 'node:assert/strict';
import {observeVisitorStorage} from '../dist/visitor-sync.mjs';
import {KEYS,VISITOR_CHANGE} from '../dist/visitor-data.mjs';
const send=(target,type,values)=>target.dispatchEvent(Object.assign(new Event(type),values));

test('only shared visitor changes replace the current visitor view,including a full clear',()=>{
 const target=new EventTarget(),storage={},sessionStorage={};let changes=0;
 const stop=observeVisitorStorage(()=>changes++,{target,storage});
 send(target,'storage',{storageArea:sessionStorage,key:KEYS.records});
 send(target,'storage',{storageArea:storage,key:'blue-isle-content-draft-v1'});
 send(target,'pageshow',{persisted:false});assert.equal(changes,0);
 for(const key of Object.values(KEYS))send(target,'storage',{storageArea:storage,key});
 send(target,'storage',{storageArea:storage,key:null});assert.equal(changes,Object.keys(KEYS).length+1);
 send(target,'pageshow',{persisted:true});assert.equal(changes,Object.keys(KEYS).length+2);
 stop();send(target,'storage',{storageArea:storage,key:KEYS.journey});send(target,'pageshow',{persisted:true});assert.equal(changes,Object.keys(KEYS).length+2);
});

test('local commits and resume refresh the view, and channels close/reopen across page lifecycle',()=>{
 const oldWindow=globalThis.window,oldChannel=globalThis.BroadcastChannel,channels=[];globalThis.window={};
 globalThis.BroadcastChannel=class{constructor(){channels.push(this);this.closed=false;}close(){this.closed=true;}};
 try{const target=new EventTarget(),changes=[];const stop=observeVisitorStorage(value=>changes.push(value.reason),{target,storage:{}});assert.equal(channels.length,1);const old=channels[0];old.onmessage({data:{v:99}});assert.equal(changes.length,0);old.onmessage({data:{v:1}});send(target,VISITOR_CHANGE,{});send(target,'focus',{});assert.deepEqual(changes,['channel','commit','resume']);send(target,'pagehide',{});assert.equal(old.closed,true);old.onmessage({data:{v:1}});assert.equal(changes.length,3);send(target,'pageshow',{persisted:true});assert.equal(channels.length,2);assert.equal(changes.at(-1),'pageshow');stop();assert.equal(channels[1].closed,true);send(target,'pageshow',{persisted:true});assert.equal(channels.length,2);}finally{if(oldWindow===undefined)delete globalThis.window;else globalThis.window=oldWindow;globalThis.BroadcastChannel=oldChannel;}
});

test('unavailable local storage does not treat an unrelated storage notification as a reset',()=>{
 const target=new EventTarget();let changes=0;observeVisitorStorage(()=>changes++,{target,storage:null});
 send(target,'storage',{storageArea:null,key:null});assert.equal(changes,0);
 send(target,'pageshow',{persisted:true});assert.equal(changes,1);
});
