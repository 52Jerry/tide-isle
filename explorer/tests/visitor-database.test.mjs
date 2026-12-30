import test from 'node:test';import assert from 'node:assert/strict';
import {visitorTransaction} from '../dist/visitor-database.mjs';
function platform({openLater=false}={}){
 const get={},opening={},put=[];let closed=0,aborted=0;
 const tx={objectStore:()=>({get:()=>get,put:(...args)=>put.push(args)}),abort(){aborted++;}};
 const db={transaction:()=>tx,close(){closed++;},createObjectStore(){throw Error('No late schema changes');}};
 const database={open(){if(!openLater)queueMicrotask(()=>{opening.result=db;opening.onsuccess();});return opening;}};
 return{database,opening,tx,get,put,db,counts:()=>({closed,aborted})};
}
test('waiting transaction cancellation settles even when native abort events are deferred, and never invokes a late change',async()=>{
 const p=platform();let called=false;await assert.rejects(visitorTransaction(()=>{called=true;return{};},{database:p.database,timeoutMs:10}),/正忙/);assert.deepEqual(p.counts(),{closed:1,aborted:1});p.get.result={revision:1};p.get.onsuccess();p.tx.onabort();assert.equal(called,false);assert.equal(p.put.length,0);
});
test('a timed-out open closes a late connection and cannot start a transaction',async()=>{
 const p=platform({openLater:true});await assert.rejects(visitorTransaction(()=>{throw Error('must not run')},{database:p.database,timeoutMs:10}),/正忙/);p.opening.result=p.db;p.opening.onsuccess();assert.equal(p.counts().closed,1);assert.equal(p.put.length,0);
});
test('a successful put followed by transaction abort is reported as failure, never acknowledged as committed',async()=>{
 const p=platform();const saving=visitorTransaction(value=>({...value,revision:2}),{database:p.database});await new Promise(r=>setImmediate(r));p.get.result={revision:1};p.get.onsuccess();assert.equal(p.put.length,1);p.tx.error=new DOMException('quota','QuotaExceededError');p.tx.onabort();await assert.rejects(saving,/存储空间不足/);assert.equal(p.counts().closed,1);
});
