import test from 'node:test';import assert from 'node:assert/strict';import {createPresenceClient} from '../dist/presence-client.mjs';
const hallId='7fbc0d1c-6879-40fd-82fc-ac73dbd1af29',id='5eb23048-ed0f-47b6-bb99-724d1ac753d3';
function backend(){let lease=null,generation=0,seq=0,clock=0;const calls=[],spawns=[],timers=new Map();let point={x:-4.2,z:7.05,heading:0,seatBlend:0};
 function packet(){return{sessionKey:'same-user',capacity:4,serverTime:++clock,ownLease:lease?{id:lease,generation,sequence:seq,active:true,resumeAvailable:true}:null,players:[{id,nickname:'我',instance:generation||1,x:point.x,z:point.z,heading:point.heading,seatBlend:point.seatBlend,updatedAt:clock,expiresAt:clock+12000,mine:true}]};}
 async function fetch(url,options){const body=options.body?JSON.parse(options.body):null;calls.push({url,options,body});if(body?.action==='enter'){lease=body.leaseId;generation++;seq=0;return Response.json({...packet(),spawn:{x:point.x,z:point.z,heading:point.heading}});}if(body?.action==='update'){seq=body.sequence;point={x:body.x,z:body.z,heading:body.heading,seatBlend:body.seatBlend};}if(body?.action==='leave')lease=null;return Response.json(packet());}
 let localClock=0;const config={now:()=>localClock+=500,hallId,sessionKey:'same-user',getPoint:()=>point,onSpawn:p=>spawns.push(p),fetch,repeat:fn=>{timers.set(1,fn);return 1},cancel:id=>timers.delete(id)};
 return{config,calls,spawns,timers,packet,fetch,move(p){point={...point,...p}}};}
test('connection claims a server generation and uses the authoritative spawn',async()=>{const b=backend(),c=createPresenceClient(b.config);assert.equal(await c.connect(),true);assert.equal(b.spawns.length,1);assert.equal(c.snapshot().status,'connected');assert.equal(b.calls[1].body.generation,0);c.dispose();});
test('updates use increasing sequences and trusted session identity',async()=>{const b=backend(),c=createPresenceClient(b.config);await c.connect();b.move({x:-3});await c.tick();await c.tick();const writes=b.calls.filter(v=>v.body?.action==='update');assert.deepEqual(writes.map(v=>v.body.sequence),[1,2]);assert.ok(writes.every(v=>v.body.sessionKey==='same-user'));c.dispose();});
test('pickup position comes from the acknowledged player in the current lease generation',async t=>{
 const b=backend();
 let clock=0,mismatched=false;
 const c=createPresenceClient({...b.config,now:()=>clock,fetch:async(url,options)=>{
  const response=await b.fetch(url,options);
  if(JSON.parse(options.body??'null')?.action!=='update')return response;
  const value=await response.json();
  clock+=100;
  value.serverTime+=20;
  if(mismatched)value.players[0].instance+=1;
  return Response.json(value);
 }});
 t.after(()=>c.dispose());
 assert.equal(await c.connect(),true);
 const lease=b.packet().ownLease.id;
 assert.deepEqual(c.pickupPosition(),{leaseId:lease,x:-4.2,z:7.05,seatBlend:0,age:0});
 b.move({x:-3.4});
 clock=500;
 assert.equal(c.pickupPosition().x,-4.2,'sample must not read unacknowledged local movement');
 await c.tick();
 assert.deepEqual(c.pickupPosition(),{leaseId:lease,x:-3.4,z:7.05,seatBlend:0,age:120});
 clock=1000;
 mismatched=true;
 await c.tick();
 assert.equal(c.pickupPosition(),null,'positions from a replaced connection are not acknowledged');
});
test('an ambiguous network failure clears public players and can recover on the next ordered update',async()=>{const b=backend();let broken=false;const c=createPresenceClient({...b.config,fetch:(...args)=>broken?Promise.reject(new TypeError('network')):b.fetch(...args)});await c.connect();broken=true;await c.tick();assert.equal(c.snapshot().status,'offline');assert.deepEqual(c.snapshot().players,[]);broken=false;await c.tick();assert.equal(c.snapshot().status,'connected');c.dispose();});
test('changed identity refuses connection without claiming a lease or moving the character',async()=>{const b=backend(),c=createPresenceClient({...b.config,fetch:async()=>Response.json({...b.packet(),sessionKey:'other-user'})});assert.equal(await c.connect(),false);assert.equal(c.snapshot().status,'account_changed');assert.equal(b.spawns.length,0);c.dispose();});
test('removed and superseded sessions stop updating until explicit reconnection',async()=>{for(const error of ['locked','superseded']){const b=backend();let denied=false;const c=createPresenceClient({...b.config,fetch:(...args)=>denied?Promise.resolve(Response.json({error,message:'已结束'},{status:409})):b.fetch(...args)});await c.connect();denied=true;await c.tick();assert.equal(c.snapshot().status,error);assert.deepEqual(c.snapshot().players,[]);const before=b.calls.length;await c.tick();assert.equal(b.calls.length,before);c.dispose();}});
test('an HTML 401 clears online players and stops heartbeats',async()=>{
 const b=backend();
 let denied=false,calls=0;
 const client=createPresenceClient({...b.config,fetch:async(...args)=>{
  calls++;
  return denied?new Response('<h1>Unauthorized</h1>',{status:401,headers:{'Content-Type':'text/html'}}):b.fetch(...args);
 }});
 try{
  assert.equal(await client.connect(),true);
  denied=true;
  await client.tick();
  const state=client.snapshot();
  assert.equal(state.status,'signed-out');
  assert.deepEqual(state.players,[]);
  assert.match(state.message,/登录/);
  const before=calls;
  await client.tick();
  assert.equal(calls,before);
 }finally{client.dispose();}
});
test('a short timeout reconnects automatically with a fresh lease and recovers a lost confirmation',async()=>{
 const b=backend();let expired=false,dropResume=false;
 const c=createPresenceClient({...b.config,fetch:async(url,opts)=>{
  const body=opts.body?JSON.parse(opts.body):null;
  if(body?.action==='update'&&expired){expired=false;return Response.json({error:'expired'},{status:409});}
  const response=await b.fetch(url,opts);
  if(body?.resumeLeaseId&&dropResume)throw new TypeError('confirmation lost');
  return response;
 }});
 await c.connect();
 const old=b.calls.find(call=>call.body?.action==='enter').body.leaseId;
 b.move({x:-3.4,heading:1.2});
 expired=dropResume=true;
 await c.tick();
 assert.equal(c.snapshot().status,'offline');
 const renewed=b.calls.filter(call=>call.body?.action==='enter');
 assert.equal(renewed.length,2);
 assert.equal(renewed[1].body.resumeLeaseId,old);
 assert.notEqual(renewed[1].body.leaseId,old);
 await c.tick();
 assert.equal(c.snapshot().status,'connected');
 assert.deepEqual(b.spawns.at(-1),{x:-3.4,z:7.05,heading:1.2});
 assert.equal(b.calls.filter(call=>call.body?.action==='enter').length,2);
 c.dispose();
});
test('an automatic recovery cannot take back a tab that acquired the current lease',async()=>{
 const b=backend();let expired=false,claims=0;
 const c=createPresenceClient({...b.config,fetch:async(url,opts)=>{
  const body=opts.body?JSON.parse(opts.body):null;
  if(body?.action==='enter')claims++;
  if(body?.action==='update'&&expired){
   await b.fetch(url,{...opts,body:JSON.stringify({action:'enter',leaseId:crypto.randomUUID()})});
   return Response.json({error:'expired'},{status:409});
  }
  return b.fetch(url,opts);
 }});
 await c.connect();expired=true;await c.tick();
 assert.equal(c.snapshot().status,'superseded');
 assert.equal(claims,1);
 c.dispose();
});
test('an interrupted initial claim recovers without issuing a second lease when ownership is unchanged',async()=>{
 for(const failure of ['before-commit','after-commit']){
  const b=backend(),claims=[];
  const client=createPresenceClient({...b.config,fetch:async(url,options)=>{
   const body=options.body?JSON.parse(options.body):null;
   if(body?.action==='enter'){
    claims.push(body.leaseId);
    if(claims.length===1){
     if(failure==='after-commit')await b.fetch(url,options);
     throw new TypeError('connection interrupted');
    }
   }
   return b.fetch(url,options);
  }});
  try{
   assert.equal(await client.connect(),false);
   await client.tick();
   assert.equal(client.snapshot().status,'connected');
   assert.equal(claims.length,failure==='before-commit'?2:1);
   assert.equal(new Set(claims).size,1);
   assert.equal(b.packet().ownLease.generation,1);
  }finally{client.dispose();}
 }
});
test('an interrupted initial claim cannot take back a later tab on a heartbeat or visibility return',async()=>{
 for(const recover of ['heartbeat','visibility','known conflict']){
  const b=backend();let claims=0;
  const client=createPresenceClient({...b.config,fetch:async(url,options)=>{
   const body=options.body?JSON.parse(options.body):null;
   if(body?.action!=='enter')return b.fetch(url,options);
   if(++claims===1){
    if(recover==='known conflict'){
     await b.fetch(url,options);
     await b.fetch(url,{...options,body:JSON.stringify({action:'enter',leaseId:crypto.randomUUID()})});
     return Response.json({error:'superseded'},{status:409});
    }
    await b.fetch(url,options);
    throw new TypeError('confirmation lost');
   }
   return b.fetch(url,options);
  }});
  const later=recover==='known conflict'?null:createPresenceClient(b.config);
  try{
   assert.equal(await client.connect(),false);
   if(later)assert.equal(await later.connect(),true);
   const owner=b.packet().ownLease;
   if(recover==='heartbeat')await client.tick();
   else{
    client.pause();
    client.resume();
    await new Promise(resolve=>setImmediate(resolve));
   }
   assert.equal(client.snapshot().status,'superseded');
   assert.deepEqual(b.packet().ownLease,owner);
   assert.equal(claims,1);
   assert.equal(await client.connect(),true);
   assert.equal(b.packet().ownLease.generation,owner.generation+1);
  }finally{client.dispose();later?.dispose();}
 }
});
test('full island does not create fictional online participants',async()=>{const b=backend(),c=createPresenceClient({...b.config,fetch:async(url,options)=>options.method==='POST'?Response.json({error:'capacity',message:'已满'},{status:409}):Response.json(b.packet())});assert.equal(await c.connect(),false);assert.equal(c.snapshot().status,'full');assert.deepEqual(c.snapshot().players,[]);assert.equal(b.spawns.length,0);c.dispose();});
test('pause cancels a pending response so it cannot repopulate peers after hidden state',async()=>{const b=backend();let finish,hold=false;const c=createPresenceClient({...b.config,fetch:(...args)=>hold?new Promise(resolve=>finish=resolve):b.fetch(...args)});await c.connect();hold=true;const pending=c.tick();c.pause();finish(Response.json(b.packet()));await pending;assert.equal(c.snapshot().status,'paused');assert.deepEqual(c.snapshot().players,[]);hold=false;c.dispose();});
test('start is idempotent and disposal clears timers and sends a scoped keepalive leave',async()=>{const b=backend(),c=createPresenceClient(b.config);c.start();c.start();assert.equal(b.timers.size,1);await c.connect();c.dispose();assert.equal(b.timers.size,0);assert.equal(b.calls.at(-1).body.action,'leave');assert.equal(b.calls.at(-1).options.keepalive,true);const before=b.calls.length;await c.tick();assert.equal(b.calls.length,before);assert.equal(c.snapshot().status,'disposed');});

test('the first heartbeat waits beyond the claim interval instead of hitting the server limiter',async()=>{const b=backend();let time=0;const c=createPresenceClient({...b.config,now:()=>time});await c.connect();await c.tick();assert.equal(b.calls.filter(x=>x.body?.action==='update').length,0);time=500;await c.tick();assert.equal(b.calls.filter(x=>x.body?.action==='update').length,1);c.dispose();});

test('explicit exit waits for a scoped leave and stops further heartbeats',async()=>{const b=backend(),c=createPresenceClient(b.config);await c.connect();await c.exit();assert.equal(b.calls.at(-1).body.action,'leave');assert.equal(c.snapshot().status,'paused');const before=b.calls.length;await c.tick();assert.equal(b.calls.length,before);c.dispose();});
