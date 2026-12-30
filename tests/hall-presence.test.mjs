import test from 'node:test';import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFile,readdir} from 'node:fs/promises';
import {handleHallPresence} from '../lib/hall-presence-api.mjs';import {handleHalls} from '../lib/hall-api.mjs';
const sql=(await Promise.all((await readdir(new URL('../drizzle/',import.meta.url))).filter(n=>n.endsWith('.sql')).sort().map(n=>readFile(new URL('../drizzle/'+n,import.meta.url),'utf8')))).join('\n');
async function fixture(t){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');sqlite.exec(sql);t.after(()=>sqlite.close());
 const database={prepare(query){return{bind(...args){return{async first(){return sqlite.prepare(query).get(...args)??null},async all(){return{results:sqlite.prepare(query).all(...args)}},run(){return sqlite.prepare(query).run(...args)}}}}},async batch(statements){sqlite.exec('BEGIN');try{const r=statements.map(s=>s.run());sqlite.exec('COMMIT');return r}catch(e){sqlite.exec('ROLLBACK');throw e}}};
 const actors=Object.fromEntries(['a','b','c','d','e','z'].map(userId=>[userId,{userId,email:userId+'@private.test',fullName:'PRIVATE_REAL_NAME'}])),keys={},clock={now:Date.UTC(2026,10,17,12)};let hall;
 async function halls(actor,body,id=null){const request=new Request('https://presence.test/api/halls'+(id?'/'+id:''),{method:body?'POST':'GET',headers:body?{Origin:'https://presence.test','Content-Type':'application/json'}:{},...(body?{body:JSON.stringify({sessionKey:keys[actor],...body})}:{})});const response=await handleHalls(request,{database,identity:actors[actor],now:()=>clock.now},id);const data=await response.json();if(data.sessionKey)keys[actor]=data.sessionKey;return{status:response.status,data};}
 for(const actor of Object.keys(actors))await halls(actor);
 hall=(await halls('a',{title:'海风客厅',hostName:'岛主',description:'',theme:'ocean'})).data.hall.id;
 const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');await halls('a',{action:'invite',token,operationId:crypto.randomUUID()},hall);for(const actor of ['b','c','d','e'])await halls(actor,{action:'join',token,nickname:'伙伴'+actor},hall);
 async function call(actor,body,id=hall,headers={}){const response=await handleHallPresence(new Request('https://presence.test/api/halls/'+id+'/presence',{method:body?'POST':'GET',headers:{...(body?{Origin:'https://presence.test','Content-Type':'application/json'}:{}),...headers},...(body?{body:JSON.stringify({sessionKey:keys[actor],...body})}:{})}),{database,identity:actors[actor],now:()=>clock.now},id);return{status:response.status,data:await response.json()};}
 async function enter(actor,leaseId=crypto.randomUUID(),generation=0){return call(actor,{action:'enter',leaseId,generation});}
 async function step(actor,leaseId,sequence=1,fields={}){return call(actor,{action:'update',leaseId,sequence,x:-4,z:7,heading:0,seatBlend:0,...fields});}
 return{sqlite,database,actors,keys,clock,hall,halls,call,enter,step};
}
test('presence reads require hall membership and never create an online role',async t=>{const f=await fixture(t);assert.equal((await f.call(null)).status,401);assert.equal((await f.call('z')).status,403);assert.deepEqual((await f.call('a')).data.players,[]);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_presence').get().n,0);});
test('four concurrent entrants get separate spawn slots and a fifth is refused',async t=>{const f=await fixture(t);const results=await Promise.all(['a','b','c','d','e'].map(a=>f.enter(a)));assert.equal(results.filter(r=>r.status===200).length,4);assert.equal(results.filter(r=>r.data.error==='capacity').length,1);assert.equal(new Set(results.filter(r=>r.status===200).map(r=>JSON.stringify(r.data.spawn))).size,4);assert.equal((await f.call('a')).data.players.length,4);});
test('public presence contains chosen aliases without real names, account IDs, private leases or archives',async t=>{const f=await fixture(t);await f.enter('a');const view=await f.call('b');assert.equal(view.data.players[0].nickname,'岛主');assert.ok(!JSON.stringify(view.data.players).includes('PRIVATE'));assert.ok(!JSON.stringify(view.data.players).includes('lease'));assert.ok(!JSON.stringify(view.data.players).includes('@private'));assert.ok(!JSON.stringify(view.data.players).includes('archive'));});
test('repeated enter for the same lease does not move the player or increment its generation',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);f.clock.now+=500;await f.step('a',lease);const result=await f.enter('a',lease);assert.equal(result.data.ownLease.generation,1);assert.equal(result.data.spawn.x,-4);});
test('a new tab takes over at the last confirmed pose while stale updates and leaves cannot affect it',async t=>{
 const f=await fixture(t),old=crypto.randomUUID(),current=crypto.randomUUID();
 await f.enter('a',old);f.clock.now+=500;
 const updated=await f.step('a',old,1,{x:-3.2,z:7.2,heading:.65});
 assert.equal(updated.status,200);
 const {x,z,heading}=updated.data.players.find(p=>p.mine);
 const replaced=await f.enter('a',current,1);
 assert.equal(replaced.status,200);
 assert.deepEqual(replaced.data.spawn,{x,z,heading});
 assert.equal(replaced.data.ownLease.generation,2);
 assert.equal(replaced.data.ownLease.sequence,0);
 assert.equal(replaced.data.players.length,1);
 f.clock.now+=500;
 assert.equal((await f.step('a',old)).data.error,'superseded');
 await f.call('a',{action:'leave',leaseId:old});
 assert.equal((await f.step('a',current)).status,200);
 assert.equal((await f.enter('a',old,0)).data.error,'superseded');
});
test('opening a fresh tab after short expiry starts at a new placement',async t=>{
 const f=await fixture(t),old=crypto.randomUUID();
 const first=await f.enter('a',old);
 f.clock.now+=500;
 assert.equal((await f.step('a',old,1,{x:-3.2})).status,200);
 f.clock.now+=12001;
 assert.equal((await f.call('a')).data.ownLease.resumeAvailable,true);
 const entered=await f.enter('a',crypto.randomUUID(),1);
 assert.deepEqual(entered.data.spawn,first.data.spawn);
});
test('only one competing claim can replace a known generation',async t=>{const f=await fixture(t);await f.enter('a');const results=await Promise.all([f.enter('a',crypto.randomUUID(),1),f.enter('a',crypto.randomUUID(),1)]);assert.equal(results.filter(r=>r.status===200).length,1);assert.equal(results.filter(r=>r.status===409).length,1);assert.equal(f.sqlite.prepare('SELECT generation FROM hall_presence').get().generation,2);});
test('positions are ordered and an old sequence cannot rewind a newer snapshot',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);f.clock.now+=500;await f.step('a',lease,2,{x:-3.5});f.clock.now+=500;assert.equal((await f.step('a',lease,1,{x:-4})).data.error,'order');assert.equal((await f.call('b')).data.players[0].x,-3.5);});
test('out-of-world, nonfinite and invalid sitting coordinates are rejected without changing state',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);f.clock.now+=500;for(const fields of [{x:100},{x:null},{heading:Infinity},{seatBlend:2},{seatBlend:1}])assert.equal((await f.step('a',lease,1,fields)).status,400);assert.equal((await f.call('a')).data.ownLease.sequence,0);});
test('large position jumps are rejected while the existing reset-to-start action remains valid',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);f.clock.now+=500;assert.equal((await f.step('a',lease,1,{x:20,z:0})).status,400);assert.equal((await f.step('a',lease,1,{x:-4.2,z:7.05})).status,200);});
test('rapid updates are rate limited and a later update works',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);assert.equal((await f.step('a',lease)).status,429);f.clock.now+=500;assert.equal((await f.step('a',lease)).status,200);});
test('expired players disappear without treating membership as being online; their slots can be reused',async t=>{const f=await fixture(t);for(const a of ['a','b','c','d'])await f.enter(a);f.clock.now+=12001;assert.deepEqual((await f.call('e')).data.players,[]);assert.equal((await f.enter('e')).status,200);assert.equal((await f.call('e')).data.players.length,1);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_presence WHERE slot IS NOT NULL').get().n,1);});
test('an expired lease cannot silently renew itself through a stale update',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);f.clock.now+=12001;assert.equal((await f.step('a',lease)).data.error,'expired');});
test('the original tab can reacquire an expired slot at its last confirmed position',async t=>{
 const f=await fixture(t),old=crypto.randomUUID(),current=crypto.randomUUID();
 await f.enter('a',old);f.clock.now+=500;
 const update=await f.step('a',old,1,{x:-3.2,z:7.2,heading:.65});
 assert.equal(update.status,200);
 const {x,z,heading}=update.data.players.find(p=>p.mine),point={x,z,heading};
 f.clock.now+=12001;
 assert.equal((await f.enter('b')).status,200);
 const read=(await f.call('a')).data;
 assert.equal(read.ownLease.active,false);
 assert.equal(read.ownLease.resumeAvailable,true);
 assert.equal(read.players.some(p=>p.mine),false);
 const resumed=await f.call('a',{action:'enter',leaseId:current,generation:1,resumeLeaseId:old});
 assert.deepEqual(resumed.data.spawn,point);
 assert.equal(resumed.data.ownLease.generation,2);
 assert.equal(resumed.data.ownLease.sequence,0);
 f.clock.now+=500;
 assert.equal((await f.step('a',old,2)).data.error,'superseded');
 assert.equal((await f.step('a',current,1,point)).status,200);
 const named=(await f.call('b')).data.players.find(p=>p.nickname==='岛主');
 assert.deepEqual({x:named.x,z:named.z,heading:named.heading},point);
});
test('an explicit leave or a long absence requires a fresh placement',async t=>{
 const f=await fixture(t);
 for(const [actor,leave] of [['a',true],['b',false]]){
  const old=crypto.randomUUID();
  await f.enter(actor,old);f.clock.now+=500;
  assert.equal((await f.step(actor,old,1,{x:-2.8})).status,200);
  if(leave)await f.call(actor,{action:'leave',leaseId:old});
  else f.clock.now+=72001;
  assert.equal((await f.call(actor)).data.ownLease.resumeAvailable,false);
  assert.equal((await f.call(actor,{action:'enter',leaseId:crypto.randomUUID(),resumeLeaseId:old,generation:1})).data.error,'expired');
  const clean=await f.enter(actor,crypto.randomUUID(),1);
  assert.equal(clean.status,200);
  assert.notEqual(clean.data.spawn.x,-2.8);
 }
});
test('active handoff and same-page recovery from a seat resume beside the bench',async t=>{
 for(const expired of [false,true]){
  const f=await fixture(t),lease=crypto.randomUUID();
  await f.enter('a',lease);f.clock.now+=8000;
  assert.equal((await f.step('a',lease,1,{x:18.32,z:2.8,heading:Math.PI/2,seatBlend:1})).status,200);
  if(expired)f.clock.now+=12001;
  const resumed=await f.call('a',{action:'enter',leaseId:crypto.randomUUID(),generation:1,...(expired?{resumeLeaseId:lease}:{})});
  assert.deepEqual(resumed.data.spawn,{x:19.7,z:2.8,heading:Math.PI/2});
  assert.equal(resumed.data.players.find(p=>p.mine).seatBlend,0);
 }
});
test('explicit leave immediately hides the player and clears coordinates without deleting the generation',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);assert.equal((await f.call('a',{action:'leave',leaseId:lease})).status,200);assert.deepEqual((await f.call('b')).data.players,[]);const row=f.sqlite.prepare('SELECT * FROM hall_presence').get();assert.equal(row.x,0);assert.equal(row.z,0);assert.equal(row.generation,1);});
test('owner removal immediately filters remote presence and stops the removed client from writing',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('b',lease);const member=(await f.halls('a',null,f.hall)).data.members.find(m=>m.nickname==='伙伴b');await f.halls('a',{action:'remove_member',memberId:member.id},f.hall);assert.deepEqual((await f.call('a')).data.players,[]);assert.equal(f.sqlite.prepare('SELECT expires_at FROM hall_presence').get().expires_at,0);f.clock.now+=500;assert.equal((await f.step('b',lease)).status,403);assert.equal((await f.call('b',{action:'leave',leaseId:lease})).status,200);});
test('foreign account cleanup cannot expire another account lease',async t=>{const f=await fixture(t),lease=crypto.randomUUID();await f.enter('a',lease);await f.call('b',{action:'leave',leaseId:lease});assert.equal((await f.call('a')).data.players.length,1);});
test('cross-origin and changed-account requests are blocked before claims',async t=>{const f=await fixture(t),body={action:'enter',leaseId:crypto.randomUUID(),generation:0};assert.equal((await f.call('a',body,f.hall,{Origin:'https://other.test'})).status,403);assert.equal((await f.call('a',{...body,sessionKey:f.keys.b})).data.error,'account_changed');assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_presence').get().n,0);});
test('authorized hall greetings are exposed as short-lived wave timestamps without trusting client clocks',async t=>{const f=await fixture(t);await f.enter('a');await f.halls('a',{action:'wave',operationId:crypto.randomUUID()},f.hall);assert.equal((await f.call('b')).data.players[0].waveAt,f.clock.now);f.clock.now+=3300;assert.equal((await f.call('b')).data.players[0].waveAt,null);});


test('authorized lobby cards show active island counts and only the chosen nicknames',async t=>{
 const f=await fixture(t);
 assert.deepEqual((await f.halls('a',null,f.hall)).data.island,{capacity:4,players:[]});
 assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_presence').get().n,0);
 await f.enter('a');
 await f.enter('b');
 const resident=(await f.halls('b',null,f.hall)).data;
 assert.deepEqual(resident.island,{capacity:4,players:[{nickname:'岛主',mine:false},{nickname:'伙伴b',mine:true}]});
 assert.equal((await f.halls('a')).data.hall.islandCount,2);
 assert.equal((await f.halls('c')).data.joined.find(h=>h.id===f.hall).islandCount,2);
 for(const [actor,status] of [['z',403],[null,401]]){
  const locked=await f.halls(actor,null,f.hall);
  assert.equal(locked.status,status);
  assert.equal(locked.data.island,undefined);
 }
 assert.deepEqual((await f.halls('z')).data.joined,[]);
});

test('the lobby excludes leases that expire, leave or lose their invitation or friendship access',async t=>{
 const f=await fixture(t),lead=crypto.randomUUID();
 await f.enter('a',lead);await f.enter('b');await f.enter('c');
 const detail=async()=> (await f.halls('a',null,f.hall)).data;
 const names=async()=> (await detail()).island.players.map(player=>player.nickname);
 assert.deepEqual(await names(),['岛主','伙伴b','伙伴c']);
 // A revoked friendship may leave an unexpired presence row before cleanup.
 f.sqlite.prepare("UPDATE hall_members SET source='friend' WHERE hall_id=? AND user_id='c'").run(f.hall);
 assert.equal((await f.halls('c',null,f.hall)).status,403);
 assert.deepEqual((await f.halls('c')).data.joined,[]);
 const visitor=(await detail()).members.find(row=>row.nickname==='伙伴b');
 await f.halls('a',{action:'remove_member',memberId:visitor.id},f.hall);
 assert.deepEqual(await names(),['岛主']);
 await f.call('a',{action:'leave',leaseId:lead});
 assert.deepEqual(await names(),[]);
 await f.enter('a',crypto.randomUUID(),1);
 assert.equal((await f.halls('a')).data.hall.islandCount,1);
 f.clock.now+=12001;
 assert.deepEqual(await names(),[]);
 assert.equal((await f.halls('a')).data.hall.islandCount,0);
});
