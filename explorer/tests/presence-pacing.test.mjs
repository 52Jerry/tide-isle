import test from 'node:test';
import assert from 'node:assert/strict';
import {createPresenceClient} from '../dist/presence-client.mjs';

function fixture(t){
 let time=0,status=200,hold=null,finish,lease=null;const calls=[],changes=[];
 const packet=()=>({sessionKey:'local-test',capacity:4,serverTime:time,ownLease:lease?{id:lease,sequence:0,generation:1,active:true,resumeAvailable:true}:null,players:[],spawn:{x:-4.2,z:7.05,heading:0}});
 const client=createPresenceClient({hallId:'7fbc0d1c-6879-40fd-82fc-ac73dbd1af29',sessionKey:'local-test',now:()=>time,getPoint:()=>({x:-4.2,z:7.05,heading:0,seatBlend:0}),onChange:s=>changes.push(s.status),fetch:async(url,options)=>{
  const body=options.body?JSON.parse(options.body):null,action=body?.action??'read';calls.push({action,time});
  if(action==='enter')lease=body.leaseId;
  if(action==='update'&&hold){await hold;hold=null;}
  return action==='update'&&status!==200?Response.json({error:status===429?'pace':'unavailable'},{status}):Response.json(packet());
 }});t.after(()=>client.dispose());
 return{client,calls,changes,time(value){time=value;},status(value){status=value;},hold(){hold=new Promise(resolve=>finish=resolve);},finish(){finish();},updates:()=>calls.filter(c=>c.action==='update')};
}

test('timer and explicit ticks cannot send a second update in the server cooldown window',async t=>{
 const b=fixture(t);await b.client.connect();b.time(500);await b.client.tick();b.time(501);await b.client.tick();b.time(699);await b.client.tick();
 assert.equal(b.updates().length,1);b.time(750);await b.client.tick();assert.equal(b.updates().length,2);
});

test('cooldown starts after a delayed response, so network bunching does not trigger the limiter',async t=>{
 const b=fixture(t);await b.client.connect();b.time(500);b.hold();const pending=b.client.tick();b.time(950);await b.client.tick();assert.equal(b.updates().length,1);b.finish();await pending;
 b.time(1000);await b.client.tick();assert.equal(b.updates().length,1);b.time(1200);await b.client.tick();assert.equal(b.updates().length,2);
});

test('a repeated visible resume keeps a healthy connection and does not briefly erase peers',async t=>{
 const b=fixture(t);await b.client.connect();b.time(500);await b.client.tick();const changes=b.changes.length;b.time(510);b.client.resume();b.client.resume();await Promise.resolve();
 assert.equal(b.client.snapshot().status,'connected');assert.equal(b.changes.length,changes);assert.equal(b.updates().length,1);
});

test('hidden then visible resumes without racing the most recent accepted update',async t=>{
 const b=fixture(t);await b.client.connect();b.time(500);await b.client.tick();b.time(510);b.client.pause();b.client.resume();await Promise.resolve();assert.equal(b.updates().length,1);
 b.time(1000);await b.client.tick();assert.equal(b.client.snapshot().status,'connected');assert.equal(b.calls.filter(c=>c.action==='enter').length,1);
});

test('a limiter response delays recovery and only a successful heartbeat restores the connection',async t=>{
 const b=fixture(t);await b.client.connect();b.status(429);b.time(500);await b.client.tick();b.status(200);b.time(751);await b.client.tick();assert.equal(b.updates().length,1);
 b.time(1000);await b.client.tick();assert.equal(b.updates().length,2);assert.equal(b.client.snapshot().status,'connected');
 b.status(503);b.time(1500);await b.client.tick();assert.equal(b.client.snapshot().status,'offline');b.status(200);b.time(1501);await b.client.tick();assert.equal(b.client.snapshot().status,'offline');b.time(2000);await b.client.tick();assert.equal(b.client.snapshot().status,'connected');
});
