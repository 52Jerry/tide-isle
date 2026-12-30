import test from 'node:test';import assert from 'node:assert/strict';import {fixture} from './round-fixture.mjs';
import {handleHallRound} from '../lib/hall-round-api.mjs';
import {createRoundClient} from '../explorer/dist/coop-round-client.mjs';
test('round reads require identity and hall access, and do not create a round',async t=>{const f=await fixture(t);assert.equal((await f.call(null)).status,401);assert.equal((await f.call('z')).status,403);assert.equal((await f.call('a')).data.round,null);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_rounds').get().n,0);});
test('only owner creates; retry and competing creation preserve a single open round',async t=>{const f=await fixture(t),operationId=crypto.randomUUID();assert.equal((await f.call('b',{action:'create',operationId})).status,403);const [a,b]=await Promise.all([f.call('a',{action:'create',operationId}),f.create()]);assert.equal([a,b].filter(r=>r.status===200).length,1);assert.equal((await f.call('a',{action:'create',operationId})).data.round.id,a.data.round.id);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_rounds').get().n,1);});
test('a committed create recovered by polling allows a fresh round after cancellation or completion',async t=>{
 for(const finish of ['cancelled','complete'])await t.test(finish,async t=>{
  const f=await fixture(t),operations=[];
  const client=createRoundClient({hallId:f.hall,sessionKey:f.keys.a,now:()=>f.clock.now,fetch:async(_url,options)=>{
   const body=options.body?JSON.parse(options.body):null;
   const {data,status}=await f.call('a',body);
   if(body?.action==='create'){
    operations.push(body.operationId);
    if(operations.length===1){
     assert.equal(status,200);
     throw new TypeError('Create response lost after the server committed');
    }
   }
   return Response.json(data,{status});
  }});
  t.after(()=>client.dispose());
  await f.enter('a');
  await f.enter('b');
  assert.equal(await client.refresh(),true);
  assert.equal(await client.create(),false);
  assert.equal(client.snapshot().status,'offline');
  assert.equal(await client.refresh(),true);
  const recovered=client.snapshot().round;
  assert.equal(recovered.status,'lobby');
  if(finish==='cancelled')assert.equal(await client.cancel(),true);
  else{
   assert.equal(await client.ready(true),true);
   assert.equal((await f.ready('b',recovered.id)).status,200);
   assert.equal(await client.start(),true);
   f.clock.now+=3000;
   for(const [actor,slots] of [['a',[0,1,2]],['b',[3,4,5]]]){
    for(const slot of slots){
     f.position(actor,slot);
     assert.equal((await f.call(actor,{action:'collect',roundId:recovered.id,slot})).status,200);
    }
   }
   assert.equal(await client.refresh(),true);
  }
  assert.equal(client.snapshot().round.status,finish);
  assert.equal(await client.create(),true);
  const next=client.snapshot().round;
  assert.equal(next.status,'lobby');
  assert.notEqual(next.id,recovered.id);
  assert.notEqual(operations[0],operations[1]);
  assert.equal(await client.cancel(),true);
  assert.equal(await client.create(),true);
  assert.equal(client.snapshot().round.status,'lobby');
  assert.notEqual(client.snapshot().round.id,next.id);
  assert.equal(new Set(operations).size,3);
 });
});
test('a round created by another owner browser retires an uncommitted create attempt',async t=>{
 const f=await fixture(t),operations=[];
 function browser(loseFirstCreate=false){
  const client=createRoundClient({hallId:f.hall,sessionKey:f.keys.a,now:()=>f.clock.now,fetch:async(_url,options)=>{
   const body=options.body?JSON.parse(options.body):null;
   if(loseFirstCreate&&body?.action==='create'){
    operations.push(body.operationId);
    if(operations.length===1)throw new TypeError('The request never reached the server');
   }
   const {data,status}=await f.call('a',body);
   return Response.json(data,{status});
  }});
  t.after(()=>client.dispose());
  return client;
 }
 const first=browser(true),second=browser();
 assert.equal(await first.refresh(),true);
 assert.equal(await first.create(),false);
 assert.equal((await f.call('a')).data.round,null);
 assert.equal(await second.create(),true);
 const otherRound=second.snapshot().round.id;
 assert.equal(await second.cancel(),true);
 assert.equal(await first.refresh(),true);
 assert.equal(first.snapshot().round.id,otherRound);
 assert.equal(await first.create(),true);
 assert.equal(first.snapshot().round.status,'lobby');
 assert.notEqual(first.snapshot().round.id,otherRound);
 assert.notEqual(operations[0],operations[1]);
});
test('only online participants can prepare and owner plus another ready online role are required',async t=>{const f=await fixture(t),r=(await f.create()).data.round.id;assert.equal((await f.ready('a',r)).status,409);await f.enter('a');await f.ready('a',r);assert.equal((await f.call('a',{action:'start',roundId:r})).data.error,'need_partners');await f.enter('b');await f.ready('b',r);assert.equal((await f.call('b',{action:'start',roundId:r})).status,403);assert.equal((await f.call('a',{action:'start',roundId:r})).data.round.members.filter(m=>m.playing).length,2);});
test('an expired presence or withdrawn readiness cannot count toward starting',async t=>{const f=await fixture(t),r=(await f.create()).data.round.id;for(const a of ['a','b']){await f.enter(a);await f.ready(a,r);}await f.call('b',{action:'ready',roundId:r,ready:false});assert.equal((await f.call('a',{action:'start',roundId:r})).status,409);await f.ready('b',r);f.clock.now+=2600;assert.equal((await f.call('a',{action:'start',roundId:r})).status,409);});
test('countdown uses server time; early and late collections are refused',async t=>{const f=await fixture(t),{r,result}=await f.start();assert.equal(result.data.round.deadline-result.data.round.startsAt,90000);f.clock.now-=1;f.position('a',0);assert.equal((await f.call('a',{action:'collect',roundId:r,slot:0})).status,409);f.clock.now+=1;f.position('a',0);assert.equal((await f.call('a',{action:'collect',roundId:r,slot:0})).status,200);f.clock.now=result.data.round.deadline;assert.equal((await f.call('b',{action:'collect',roundId:r,slot:3})).status,409);assert.equal((await f.call('a')).data.round.status,'timeout');});
test('late entrants may watch but cannot join a frozen roster',async t=>{const f=await fixture(t),{r}=await f.start();await f.enter('c');f.position('c',1);assert.equal((await f.ready('c',r)).status,409);assert.equal((await f.call('c',{action:'collect',roundId:r,slot:1})).status,409);assert.equal((await f.call('c')).data.round.members.filter(m=>m.playing).length,2);});
test('collection trusts a fresh stored position, never a submitted coordinate',async t=>{const f=await fixture(t),{r}=await f.start();f.position('a',0,{x:20,z:0});assert.equal((await f.call('a',{action:'collect',roundId:r,slot:0,x:-3.8,z:7.2})).status,409);f.position('a',0,{updatedAt:f.clock.now-2501});assert.equal((await f.call('a',{action:'collect',roundId:r,slot:0})).status,409);f.position('a',0,{seatBlend:1});assert.equal((await f.call('a',{action:'collect',roundId:r,slot:0})).status,409);f.position('a',0);assert.equal((await f.call('a',{action:'collect',roundId:r,slot:0})).status,200);});
test('competing collectors cannot claim one shell twice; same actor retry is idempotent',async t=>{const f=await fixture(t),{r}=await f.start();f.position('b',0);const responses=await Promise.all(['a','b'].map(a=>f.call(a,{action:'collect',roundId:r,slot:0})));assert.equal(responses.filter(r=>r.status===200).length,1);const winner=responses[0].status===200?'a':'b';await f.call(winner,{action:'collect',roundId:r,slot:0});assert.equal((await f.call(winner)).data.round.pickups.length,1);});
test('four-per-person limit enforces cooperation, and six shells save result with contributions',async t=>{const f=await fixture(t),{r}=await f.start();for(let slot=0;slot<4;slot++){f.position('a',slot);assert.equal((await f.call('a',{action:'collect',roundId:r,slot})).status,200);}f.position('a',4);assert.equal((await f.call('a',{action:'collect',roundId:r,slot:4})).status,409);for(const slot of [4,5]){f.position('b',slot);await f.call('b',{action:'collect',roundId:r,slot});}const data=(await f.call('a')).data;assert.equal(data.round.status,'complete');assert.deepEqual(data.round.members.map(m=>m.count),[4,2]);assert.equal(data.history[0].count,6);assert.equal((await f.call('b',{action:'collect',roundId:r,slot:5})).status,200);});
test('a final pickup during a snapshot cannot mix in-progress and completed scores',async t=>{
 const f=await fixture(t),{r}=await f.start();
 for(const [actor,slots] of [['a',[0,1,2]],['b',[3,4]]]){
  for(const slot of slots){
   f.position(actor,slot);
   assert.equal((await f.call(actor,{action:'collect',roundId:r,slot})).status,200);
  }
 }
 f.position('b',5);
 let settled=false;
 async function settleAfterRead(rows){
  if(settled||!rows.some(row=>row?.id===r&&row.status==='active'))return;
  settled=true;
  const response=await f.call('b',{action:'collect',roundId:r,slot:5});
  assert.equal(response.status,200);
  assert.equal(response.data.round.status,'complete');
 }
 const database={
  prepare(query){
   const prepared=f.database.prepare(query);
   return{bind(...args){
    const statement=prepared.bind(...args);
    return{...statement,async first(){
     const row=await statement.first();
     await settleAfterRead([row]);
     return row;
    }};
   }};
  },
  async batch(statements){
   const results=await f.database.batch(statements);
   await settleAfterRead(results.flatMap(result=>result.results??[]));
   return results;
  },
 };
 const response=await handleHallRound(new Request('https://round.test/api/halls/'+f.hall+'/round'),
  {database,identity:f.actors.a,now:()=>f.clock.now},f.hall);
 assert.equal(response.status,200);
 assert.equal(settled,true);
 const snapshot=await response.json();
 assert.equal(snapshot.round.status,'active');
 assert.equal(snapshot.round.pickups.length,5);
 assert.deepEqual(snapshot.round.members.map(member=>member.count),[3,2]);
 assert.deepEqual(snapshot.history,[]);
 const result=(await f.call('a')).data;
 assert.equal(result.round.status,'complete');
 assert.equal(result.history[0].count,6);
 assert.deepEqual(result.history[0].contributors.map(member=>member.count),[3,3]);
});
test('owner cancellation is final; repeat creates a clean roster and old round actions cannot affect it',async t=>{const f=await fixture(t),{r}=await f.start();assert.equal((await f.call('b',{action:'cancel',roundId:r})).status,403);await f.call('a',{action:'cancel',roundId:r});const next=(await f.create()).data;assert.notEqual(next.round.id,r);assert.deepEqual(next.round.members,[]);assert.equal(next.history[0].status,'cancelled');assert.equal((await f.call('a',{action:'collect',roundId:r,slot:0})).data.error,'round_changed');});
test('recent results keep each chosen name and contribution after the next round starts',async t=>{
 const f=await fixture(t),{r}=await f.start();
 for(const [actor,slots] of [['a',[0,1,2]],['b',[3,4,5]]]){
  for(const slot of slots){
   f.position(actor,slot);
   assert.equal((await f.call(actor,{action:'collect',roundId:r,slot})).status,200);
  }
 }
 const original=(await f.call('a')).data.round;
 const next=(await f.create()).data.round;
 assert.notEqual(next.id,r);
 const history=(await f.call('b')).data.history;
 const previous=history.find(entry=>entry.id===r);
 assert.equal(previous.startsAt,original.startsAt);
 assert.equal(previous.endedAt,original.endedAt);
 assert.equal(previous.count,6);
 assert.deepEqual(previous.contributors,[
  {nickname:'岛主',mine:false,count:3},{nickname:'伙伴b',mine:true,count:3}
 ]);
 assert.equal((await f.call('z')).status,403);
});
test('five-minute abandoned lobby expires and a new lobby is possible',async t=>{const f=await fixture(t),r=(await f.create()).data.round.id;f.clock.now+=300000;assert.equal((await f.call('a')).data.round.status,'cancelled');assert.notEqual((await f.create()).data.round.id,r);});
test('removed members lose round read/write access immediately, including existing ready participants',async t=>{const f=await fixture(t),{r}=await f.start();const member=(await f.halls('a',null,f.hall)).data.members.find(m=>m.nickname==='伙伴b');await f.halls('a',{action:'remove_member',memberId:member.id},f.hall);assert.equal((await f.call('b')).status,403);assert.equal((await f.call('b',{action:'collect',roundId:r,slot:3})).status,403);assert.equal((await f.call('a')).data.round.members.find(m=>m.nickname==='伙伴b').online,false);});
test('a roster participant can reconnect under the same account and continue',async t=>{const f=await fixture(t),{r}=await f.start();f.clock.now+=13000;assert.equal((await f.call('b',{action:'collect',roundId:r,slot:3})).status,409);await f.enter('b');f.position('b',3);assert.equal((await f.call('b',{action:'collect',roundId:r,slot:3})).status,200);});
test('round output uses only chosen names and public IDs and does not change personal archives',async t=>{const f=await fixture(t);const before=f.sqlite.prepare('SELECT * FROM visitor_archives').all();await f.start();const data=(await f.call('b')).data,text=JSON.stringify(data);assert.ok(!text.includes('PRIVATE'));assert.ok(!text.includes('@private'));assert.ok(!text.includes('lease'));assert.ok(!text.includes('user_id'));assert.deepEqual(f.sqlite.prepare('SELECT * FROM visitor_archives').all(),before);assert.equal(data.round.members[0].nickname,'岛主');});
test('cross-origin and identity-changed mutations do not create rounds',async t=>{const f=await fixture(t),body={action:'create',operationId:crypto.randomUUID()};assert.equal((await f.call('a',body,f.hall,{Origin:'https://evil.test'})).status,403);assert.equal((await f.call('a',{...body,sessionKey:f.keys.b})).data.error,'account_changed');assert.equal((await f.call('a')).data.round,null);});
