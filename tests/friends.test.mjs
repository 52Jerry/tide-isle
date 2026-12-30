import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile,readdir} from 'node:fs/promises';
import {handleFriends} from '../lib/friends-api.mjs';
import {handleHalls} from '../lib/hall-api.mjs';
import {handleHallPresence} from '../lib/hall-presence-api.mjs';
import {createHallSession} from '../explorer/dist/hall-session.mjs';
const sql=(await Promise.all((await readdir(new URL('../drizzle/',import.meta.url))).filter(n=>n.endsWith('.sql')).sort().map(n=>readFile(new URL('../drizzle/'+n,import.meta.url),'utf8')))).join('\n');
function fixture(t){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');sqlite.exec(sql);t.after(()=>sqlite.close());
 const database={prepare(query){return{bind(...args){return{async first(){return sqlite.prepare(query).get(...args)??null},async all(){return{results:sqlite.prepare(query).all(...args)}},run(){return sqlite.prepare(query).run(...args)}}}}},async batch(statements){sqlite.exec('BEGIN');try{const r=statements.map(s=>s.run());sqlite.exec('COMMIT');return r}catch(e){sqlite.exec('ROLLBACK');throw e}}};
 const clock={now:Date.UTC(2026,10,17,12)},actors=Object.fromEntries(['a','b','c','d'].map(id=>[id,{userId:id,email:id+'@private.test',fullName:'Private real '+id}])),halls={};
 async function call(actor,body=null,context=null,headers={}){
  const identity=actors[actor]??null;let sessionKey;if(identity){const r=await handleFriends(new Request('https://hall.test/api/friends'),{database,identity});sessionKey=(await r.json()).sessionKey;}
  const request=new Request('https://hall.test/api/friends'+(context?'?hall='+context:''),{method:body?'POST':'GET',headers:{...(body?{Origin:'https://hall.test','Content-Type':'application/json'}:{}),...headers},...(body?{body:JSON.stringify({sessionKey,...body})}:{})});
  const r=await handleFriends(request,{database,identity,now:()=>clock.now});return{status:r.status,data:await r.json(),headers:r.headers};
 }
 async function hall(actor,id=null,body=null,invite=null,method=body?'POST':'GET'){
  const url=new URL('https://hall.test/api/halls'+(id?'/'+id:''));
  if(invite)url.searchParams.set('invite',invite);
  const request=new Request(url,{
   method,
   headers:body?{Origin:'https://hall.test','Content-Type':'application/json'}:{},
   ...(body?{body:JSON.stringify({sessionKey:(await call(actor)).data.sessionKey,...body})}:{})
  });
  const response=await handleHalls(request,{database,identity:actors[actor],now:()=>clock.now},id);
  return{status:response.status,data:await response.json()};
 }
 async function setup(){for(const actor of ['a','b','c'])halls[actor]=(await hall(actor,null,{title:actor+'的客厅',hostName:'称呼'+actor,description:'',theme:'ocean'})).data.hall.id;}
 function membership(visitor,owner,source='invite'){sqlite.prepare('INSERT OR IGNORE INTO account_profiles VALUES (?,?,?,?)').run(visitor,crypto.randomUUID(),'Private '+visitor,clock.now);sqlite.prepare('INSERT INTO hall_members (hall_id,user_id,nickname,status,joined_at,source) VALUES (?,?,?,?,?,?)').run(halls[owner],visitor,'受邀'+visitor,'active',clock.now,source);}
 async function request(a='a',b='b',context=halls.b){return call(a,{action:'request',hallId:halls[b],contextHallId:context});}
 async function relation(actor='a'){return(await call(actor)).data.relations[0];}
 async function act(actor,action,edge){return call(actor,{action,id:edge.id,revision:edge.revision});}
 async function befriend(){membership('a','b');assert.equal((await request()).status,200);const edge=await relation('b');assert.equal((await act('b','accept',edge)).status,200);return relation();}
 return{sqlite,database,clock,actors,halls,setup,membership,call,hall,request,relation,act,befriend};
}
test('friend reads are private and do not create profiles or halls',async t=>{const f=fixture(t);assert.equal((await f.call(null)).status,401);const r=await f.call('a');assert.deepEqual(r.data.relations,[]);assert.equal(r.data.ownHallId,null);assert.match(r.headers.get('cache-control'),/no-store/);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM account_profiles').get().n,0);});
test('friend discovery requires hall access and exposes chosen aliases only',async t=>{const f=fixture(t);await f.setup();assert.equal((await f.call('a',null,f.halls.b)).status,403);f.membership('a','b');const r=await f.call('a',null,f.halls.b);assert.equal(r.data.peers[0].nickname,'称呼b');assert.ok(!JSON.stringify(r.data).includes('Private'));assert.ok(!JSON.stringify(r.data).includes('@private'));});
test('requests require a personal hall and a peer from the current permitted room',async t=>{const f=fixture(t);await f.setup();assert.equal((await f.request()).status,403);f.membership('a','b');assert.equal((await f.request('a','c')).status,403);assert.equal((await f.request('a','a')).status,403);f.membership('d','b');assert.equal((await f.request('d')).data.error,'create_hall');});
test('two existing members can meet and request friendship in a shared hall',async t=>{const f=fixture(t);await f.setup();f.membership('a','c');f.membership('b','c');assert.equal((await f.request('a','b',f.halls.c)).status,200);assert.equal((await f.relation('b')).nickname,'称呼a');});
test('duplicate and crossing requests preserve one pending relationship without auto-accepting',async t=>{const f=fixture(t);await f.setup();f.membership('a','b');await f.request();await f.request();const edge=await f.relation();assert.equal(edge.revision,1);assert.equal((await f.request('b','a')).data.error,'incoming');assert.equal(f.sqlite.prepare('SELECT count(*) n FROM friendships').get().n,1);assert.equal((await f.relation()).status,'pending');});
test('only receiver accepts or declines, sender cancels, and strangers cannot act',async t=>{const f=fixture(t);await f.setup();f.membership('a','b');await f.request();const edge=await f.relation();assert.equal((await f.act('a','accept',edge)).status,403);assert.equal((await f.act('a','decline',edge)).status,403);assert.equal((await f.act('b','cancel',edge)).status,403);assert.equal((await f.act('c','accept',edge)).status,404);assert.equal((await f.act('b','accept',edge)).status,200);assert.equal((await f.relation()).status,'accepted');assert.equal((await f.act('b','decline',edge)).status,409);});
test('decline and cancellation hide pending entries and enforce a one-day retry interval',async t=>{const f=fixture(t);await f.setup();f.membership('a','b');await f.request();await f.act('b','decline',await f.relation());assert.equal((await f.call('a')).data.relations.length,0);assert.equal((await f.request()).status,429);f.clock.now+=86400001;await f.request();const edge=await f.relation();assert.equal(edge.revision,3);await f.act('a','cancel',edge);assert.equal((await f.call('b')).data.relations.length,0);assert.equal((await f.request()).status,429);});
test('a locked hall suggests an explicit visit only to its confirmed friend',async t=>{
 const f=fixture(t);await f.setup();
 f.membership('a','b');
 assert.equal((await f.request()).status,200);
 const id=f.halls.a;
 const pending=await f.hall('b',id);
 assert.equal(pending.status,403);
 assert.equal(pending.data.friendVisitAvailable,undefined);
 assert.equal((await f.relation('b')).visitPaused,0);
 assert.equal((await f.act('b','accept',await f.relation('b'))).status,200);
 assert.equal((await f.relation('a')).status,'accepted');
 assert.equal((await f.relation('b')).status,'accepted');
 assert.equal((await f.relation('b')).visitPaused,0);
 for(let i=0;i<2;i++){
  const entry=await f.hall('b',id);
  assert.equal(entry.status,403);
  assert.equal(entry.data.error,'locked');
  assert.equal(entry.data.friendVisitAvailable,true);
  for(const key of ['hall','members','invites','events','lanterns','nickname','island']){
   assert.equal(entry.data[key],undefined,key);
  }
 }
 assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_members WHERE hall_id=? AND user_id=?').get(id,'b').n,0);
 assert.equal((await f.hall('c',id)).data.friendVisitAvailable,undefined);
 const guest=await f.hall(null,id);
 assert.equal(guest.status,401);
 assert.equal(guest.data.friendVisitAvailable,undefined);
 assert.equal((await f.call('b',{action:'visit',hallId:id})).data.visitUrl,'/hall/'+id);
 const member=(await f.hall('a',id)).data.members[0];
 assert.equal((await f.hall('a',id,{action:'remove_member',memberId:member.id})).status,200);
 const removed=await f.hall('b',id);
 assert.equal(removed.status,403);
 assert.equal(removed.data.error,'removed');
 assert.equal(removed.data.friendVisitAvailable,undefined);
 const paused=await f.relation('b');
 assert.equal(paused.status,'accepted');
 assert.equal(paused.visitPaused,1);
 assert.equal((await f.relation('a')).visitPaused,0);
 assert.deepEqual((await f.call('c')).data.relations,[]);
});
test('explicit mutual visits use chosen hall aliases and permit greeting and lights',async t=>{const f=fixture(t);await f.setup();await f.befriend();const visit=await f.call('b',{action:'visit',hallId:f.halls.a});assert.equal(visit.data.visitUrl,'/hall/'+f.halls.a);assert.equal((await f.hall('b',f.halls.a)).data.nickname,'称呼b');assert.equal((await f.hall('b',f.halls.a,{action:'wave',operationId:crypto.randomUUID()})).status,200);assert.equal((await f.hall('b',f.halls.a,{action:'light',slot:0})).status,200);});
test('a friend can independently leave and explicitly revisit without changing the relationship',async t=>{
 const f=fixture(t);await f.setup();await f.befriend();
 const id=f.halls.a,visit={action:'visit',hallId:id};
 await f.call('b',visit);
 const old=(await f.hall('b',id)).data.joinedAt,leave={action:'leave_hall',joinedAt:old};
 assert.equal((await f.hall('b',id,leave)).data.left,true);
 assert.equal((await f.hall('b',id)).status,403);
 assert.equal((await f.call('b',null,id)).status,403);
 assert.equal((await f.hall('b')).data.joined.length,0);
 assert.equal((await f.relation('b')).status,'accepted');
 assert.equal((await f.relation('b')).visitPaused,0);
 assert.equal((await f.call('b',visit)).data.visitUrl,'/hall/'+id);
 assert.ok((await f.hall('b',id)).data.joinedAt>old);
 assert.equal((await f.hall('b',id,leave)).data.error,'member_version');
 assert.equal((await f.hall('b',id)).status,200);
});
test('friend visits refresh the chosen hall nickname while an active invitation retains its own nickname',async t=>{
 const f=fixture(t);
 await f.setup();
 const id=f.halls.b;
 const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
 assert.equal((await f.hall('b',id,{action:'invite',token,operationId:crypto.randomUUID()})).status,200);
 const invited=await f.hall('a',id,{action:'join',token,nickname:'邀请称呼'});
 assert.equal(invited.data.nickname,'邀请称呼');
 assert.equal((await f.request('a','b',id)).status,200);
 assert.equal((await f.act('b','accept',await f.relation('b'))).status,200);

 const visit={action:'visit',hallId:id};
 assert.equal((await f.call('a',visit)).status,200);
 const original=(await f.hall('a',id)).data;
 assert.equal(original.membershipSource,'invite');
 assert.equal(original.nickname,'邀请称呼');
 assert.equal(original.joinedAt,invited.data.joinedAt);
 assert.equal((await f.hall('a',id,{action:'leave_hall',joinedAt:original.joinedAt})).data.left,true);
 assert.equal((await f.call('a',visit)).status,200);
 const reentered=(await f.hall('a',id)).data;
 assert.equal(reentered.membershipSource,'friend');
 assert.equal(reentered.nickname,'称呼a');
 assert.ok(reentered.joinedAt>original.joinedAt);

 const {title,description,theme,revision}=(await f.hall('a',f.halls.a)).data.hall;
 const update=await f.hall('a',null,{title,description,theme,revision,hostName:'新大厅称呼'},null,'PUT');
 assert.equal(update.status,200);
 for(let seat=1;seat<32;seat++)f.membership('existing-'+seat,'b');
 assert.equal((await f.call('a',visit)).status,200);
 const revisited=(await f.hall('a',id)).data;
 assert.equal(revisited.nickname,'新大厅称呼');
 assert.equal(revisited.joinedAt,reentered.joinedAt);
 const host=(await f.hall('b',id)).data;
 assert.equal(host.memberCount,32);
 assert.ok(host.members.some(member=>member.nickname==='新大厅称呼'));
});
test('ending friendship ends friendship-only visits immediately but keeps separate invitation access',async t=>{const f=fixture(t);await f.setup();await f.befriend();await f.call('b',{action:'visit',hallId:f.halls.a});await f.act('a','remove',await f.relation());assert.equal((await f.hall('b',f.halls.a)).status,403);assert.equal((await f.hall('b',f.halls.a,{action:'light',slot:0})).status,403);assert.equal((await f.hall('a',f.halls.b)).status,200);assert.equal((await f.call('b',{action:'visit',hallId:f.halls.a})).status,403);});
test('a former friend’s lit lantern does not lock the current hall session', async t => {
 const f = fixture(t);
 await f.setup();
 const { a } = f.halls;
 const edge = await f.befriend();
 assert.equal((await f.call('b', { action: 'visit', hallId: a })).status, 200);
 f.membership('c', 'a');
 const lit = await f.hall('b', a, { action: 'light', slot: 0 });
 assert.equal(lit.status, 200);
 assert.deepEqual(lit.data.lanterns, [{ slot: 0, nickname: '称呼b', mine: 1 }]);
 assert.equal((await f.act('a', 'remove', edge)).status, 200);
 assert.equal((await f.hall('b', a)).status, 403);
 assert.ok(!(await f.hall('a', a)).data.members.some(member => member.nickname === '称呼b'));

 const open = actor => {
  const session = createHallSession({
   hallId: a,
   async fetch(_url, options) {
    const body = options.body ? JSON.parse(options.body) : null;
    const { data, status } = await f.hall(actor, a, body);
    return Response.json(data, { status });
   },
  });
  t.after(() => session.dispose());
  return session;
 };
 const host = open('a');
 const invited = open('c');
 for (const session of [host, invited]) {
  const snapshot = await session.refresh();
  assert.equal(snapshot.status, 'ready');
  assert.deepEqual(snapshot.data.lanterns, [{ slot: 0, nickname: '伙伴', mine: false }]);
 }
 assert.equal(await invited.light(1), true);
 assert.deepEqual((await host.refresh()).data.lanterns, [
  { slot: 0, nickname: '伙伴', mine: false },
  { slot: 1, nickname: '受邀c', mine: false },
 ]);
 f.clock.now += 86400000;
 assert.deepEqual((await host.refresh()).data.lanterns, []);
});
test('ending friendship clears only island sessions whose visits ended',async t=>{
 const f=fixture(t);await f.setup();
 const {a,b}=f.halls;
 const makeInvite=async(owner,id)=>{
  const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
  assert.equal((await f.hall(owner,id,{action:'invite',token,operationId:crypto.randomUUID()})).status,200);
  return token;
 };
 const presence=async(actor,id,body)=>{
  const response=await handleHallPresence(new Request('https://hall.test/api/halls/'+id+'/presence',{
   method:body?'POST':'GET',
   headers:body?{Origin:'https://hall.test','Content-Type':'application/json'}:{},
   ...(body?{body:JSON.stringify({sessionKey:(await f.call(actor)).data.sessionKey,...body})}:{}),
  }),{database:f.database,identity:f.actors[actor],now:()=>f.clock.now},id);
  return{status:response.status,data:await response.json()};
 };
 const inviteB=await makeInvite('b',b);
 assert.equal((await f.hall('a',b,{action:'join',token:inviteB,nickname:'单独受邀的伙伴'})).status,200);
 assert.equal((await f.request()).status,200);
 assert.equal((await f.act('b','accept',await f.relation('b'))).status,200);
 assert.equal((await f.call('b',{action:'visit',hallId:a})).status,200);
 const inviteA=await makeInvite('a',a);
 const friendLease=crypto.randomUUID(),invitedLease=crypto.randomUUID();
 const friendEntered=await presence('b',a,{action:'enter',leaseId:friendLease,generation:0});
 const inviteEntered=await presence('a',b,{action:'enter',leaseId:invitedLease,generation:0});
 assert.equal(friendEntered.status,200);
 assert.equal(inviteEntered.status,200);
 f.clock.now+=500;
 const moved={action:'update',leaseId:friendLease,sequence:1,x:-3.5,z:7.2,heading:.7,seatBlend:0};
 assert.equal((await presence('b',a,moved)).status,200);
 assert.equal((await f.act('a','remove',await f.relation('a'))).status,200);
 assert.equal((await presence('b',a)).status,403);
 assert.deepEqual((await presence('a',a)).data.players,[]);
 const stillInvited=await presence('a',b);
 assert.equal(stillInvited.status,200);
 assert.deepEqual(stillInvited.data.ownLease,inviteEntered.data.ownLease);
 assert.equal(stillInvited.data.players.length,1);

 assert.equal((await f.hall('b',a,{action:'join',token:inviteA,nickname:'凭邀请来访'})).status,200);
 assert.deepEqual((await presence('a',a)).data.players,[]);
 const rejoined=await presence('b',a);
 assert.equal(rejoined.data.ownLease.active,false);
 assert.equal(rejoined.data.ownLease.resumeAvailable,false);
 f.clock.now+=500;
 assert.equal((await presence('b',a,{...moved,sequence:2})).data.error,'expired');
 const fresh=await presence('b',a,{action:'enter',leaseId:crypto.randomUUID(),generation:rejoined.data.ownLease.generation});
 assert.equal(fresh.status,200);
 assert.deepEqual(fresh.data.spawn,friendEntered.data.spawn);
 assert.equal(fresh.data.ownLease.generation,rejoined.data.ownLease.generation+1);
});
test('an admitted friend can accept an independent invitation in a full hall without taking another seat',async t=>{
 const f=fixture(t);
 await f.setup();
 await f.befriend();
 const id=f.halls.a;
 assert.equal((await f.call('b',{action:'visit',hallId:id})).status,200);
 for(let seat=1;seat<32;seat++)f.membership('seat-'+seat,'a');
 const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
 assert.equal((await f.hall('a',id,{action:'invite',token,operationId:crypto.randomUUID()})).status,200);
 const redemptionCount=()=>f.sqlite.prepare('SELECT count(*) AS n FROM hall_redemptions').get().n;
 const preview=await f.hall('b',id,null,token);
 assert.equal(preview.status,200);
 assert.equal(preview.data.invitation,'ready');
 assert.equal(preview.data.membershipSource,'friend');
 assert.equal(preview.data.memberCount,32);
 assert.equal((await f.hall('c',id,null,token)).data.invitation,'full');
 assert.equal(redemptionCount(),0);
 const accept={action:'join',token};
 const accepted=await f.hall('b',id,accept);
 assert.equal(accepted.status,200);
 assert.equal(accepted.data.membershipSource,'invite');
 assert.equal(accepted.data.nickname,preview.data.nickname);
 assert.ok(accepted.data.joinedAt>preview.data.joinedAt);
 assert.equal(accepted.data.memberCount,32);
 assert.equal((await f.hall('b',id,accept)).data.joinedAt,accepted.data.joinedAt);
 assert.equal((await f.hall('b',id,{action:'leave_hall',joinedAt:preview.data.joinedAt})).data.error,'member_version');
 assert.equal(redemptionCount(),1);
 assert.equal((await f.act('a','remove',await f.relation('a'))).status,200);
 assert.equal((await f.hall('b',id)).status,200);
 const owner=await f.hall('a',id);
 const member=owner.data.members.find(item=>item.nickname===accepted.data.nickname);
 assert.equal((await f.hall('a',id,{action:'remove_member',memberId:member.id})).status,200);
 assert.equal((await f.hall('b',id,accept)).data.error,'removed');
 assert.equal(redemptionCount(),1);
});
test('a revoked invitation does not change an admitted friend’s membership',async t=>{
 const f=fixture(t);
 await f.setup();
 await f.befriend();
 const id=f.halls.a;
 assert.equal((await f.call('b',{action:'visit',hallId:id})).status,200);
 const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
 const invitation=await f.hall('a',id,{action:'invite',token,operationId:crypto.randomUUID()});
 assert.equal(invitation.status,200);
 assert.equal((await f.hall('a',id,{action:'revoke',inviteId:invitation.data.inviteId})).status,200);
 const preview=await f.hall('b',id,null,token);
 assert.equal(preview.status,200);
 assert.equal(preview.data.invitation,'expired');
 assert.equal((await f.hall('b',id,{action:'join',token})).status,403);
 assert.equal((await f.hall('b',id)).data.membershipSource,'friend');
 assert.equal(f.sqlite.prepare('SELECT count(*) AS n FROM hall_redemptions').get().n,0);
});
test('owner removal survives ending and renewing the friendship; explicit owner restoration grants access',async t=>{
 const f=fixture(t);await f.setup();await f.befriend();
 const id=f.halls.a,visit={action:'visit',hallId:id};
 await f.call('b',visit);
 const member=(await f.hall('a',id)).data.members[0];
 await f.hall('a',id,{action:'remove_member',memberId:member.id});
 assert.equal((await f.call('b',visit)).data.error,'removed');
 assert.equal((await f.relation('b')).visitPaused,1);
 await f.act('a','remove',await f.relation());
 assert.equal(await f.relation('b'),undefined);
 f.clock.now+=86400001;
 await f.request();
 assert.equal((await f.relation('b')).visitPaused,0);
 await f.act('b','accept',await f.relation());
 assert.equal((await f.call('b',visit)).data.error,'removed');
 assert.equal((await f.relation('b')).visitPaused,1);
 await f.hall('a',id,{action:'restore_member',memberId:member.id});
 assert.equal((await f.hall('b',id)).status,200);
 assert.equal((await f.relation('b')).visitPaused,0);
 assert.equal((await f.call('b',visit)).data.visitUrl,'/hall/'+id);
});
test('restoring a paused visit preserves its friendship or invitation access',async t=>{
 const f=fixture(t);await f.setup();
 const {a,b}=f.halls;
 const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
 assert.equal((await f.hall('b',b,{action:'invite',token,operationId:crypto.randomUUID()})).status,200);
 assert.equal((await f.hall('a',b,{action:'join',token,nickname:'单独受邀时的称呼'})).status,200);
 assert.equal((await f.request()).status,200);
 assert.equal((await f.act('b','accept',await f.relation('b'))).status,200);
 assert.equal((await f.call('b',{action:'visit',hallId:a})).status,200);

 for(const [owner,guest,id,source] of [['a','b',a,'friend'],['b','a',b,'invite']]){
  const before=await f.hall(guest,id);
  assert.equal(before.data.membershipSource,source);
  const memberId=(await f.hall(owner,id)).data.members[0].id;
  assert.equal((await f.hall(owner,id,{action:'remove_member',memberId})).status,200);
  assert.equal((await f.hall(guest,id)).data.error,'removed');
  assert.equal((await f.hall(owner,id,{action:'restore_member',memberId})).status,200);
  const restored=await f.hall(guest,id);
  assert.equal(restored.status,200);
  assert.equal(restored.data.nickname,before.data.nickname);
  assert.equal(restored.data.membershipSource,source);
  assert.ok(restored.data.joinedAt>before.data.joinedAt);
 }

 assert.equal((await f.act('a','remove',await f.relation('a'))).status,200);
 const formerFriend=await f.hall('b',a);
 assert.equal(formerFriend.status,403);
 assert.equal(formerFriend.data.error,'locked');
 const invitedGuest=await f.hall('a',b);
 assert.equal(invitedGuest.status,200);
 assert.equal(invitedGuest.data.membershipSource,'invite');
 assert.equal(invitedGuest.data.nickname,'单独受邀时的称呼');
});
test('lifting a former friend\'s pause leaves room access to a new invitation',async t=>{
 const f=fixture(t);await f.setup();await f.befriend();
 const id=f.halls.a;
 assert.equal((await f.call('b',{action:'visit',hallId:id})).status,200);
 const memberId=(await f.hall('a',id)).data.members[0].id;
 assert.equal((await f.hall('a',id,{action:'remove_member',memberId})).status,200);
 assert.equal((await f.act('a','remove',await f.relation('a'))).status,200);
 assert.equal((await f.hall('b',id)).data.error,'removed');
 for(let i=0;i<2;i++){
  const restored=await f.hall('a',id,{action:'restore_member',memberId});
  assert.equal(restored.status,200);
  assert.equal(restored.data.restoredNeedsInvite,true);
  assert.equal(restored.data.memberCount,0);
  assert.deepEqual(restored.data.members,[]);
 }
 const suspended=await f.hall('b',id);
 assert.equal(suspended.status,403);
 assert.equal(suspended.data.error,'locked');
 assert.equal(suspended.data.friendVisitAvailable,undefined);
 const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
 assert.equal((await f.hall('a',id,{action:'invite',token,operationId:crypto.randomUUID()})).status,200);
 assert.equal((await f.hall('b',id,null,token)).data.invitation,'ready');
 const accepted=await f.hall('b',id,{action:'join',token,nickname:'重新来访'});
 assert.equal(accepted.status,200);
 assert.equal(accepted.data.membershipSource,'invite');
 assert.equal(accepted.data.nickname,'重新来访');
});
test('a stale accept/remove cannot change a newer relationship revision',async t=>{const f=fixture(t);await f.setup();await f.befriend();const old=await f.relation();await f.act('a','remove',old);f.clock.now+=86400001;await f.request();await f.act('b','accept',await f.relation());assert.equal((await f.act('a','remove',old)).status,409);assert.equal((await f.relation()).status,'accepted');});
test('requests reject cross-origin writes and stale login identity',async t=>{const f=fixture(t);await f.setup();f.membership('a','b');const body={action:'request',hallId:f.halls.b,contextHallId:f.halls.b};assert.equal((await f.call('a',body,null,{Origin:'https://bad.test'})).status,403);assert.equal((await f.call('a',{...body,sessionKey:(await f.call('b')).data.sessionKey})).data.error,'account_changed');});
test('friendship-only membership without an accepted edge cannot read, discover peers or play',async t=>{const f=fixture(t);await f.setup();f.membership('a','b','friend');assert.equal((await f.hall('a',f.halls.b)).status,403);assert.equal((await f.call('a',null,f.halls.b)).status,403);assert.equal((await f.hall('a',f.halls.b,{action:'light',slot:0})).status,403);assert.equal((await f.hall('a')).data.joined.length,0);});

function seedEdges(f,user,status,count){for(let n=0;n<count;n++){const peer='z'+n;f.sqlite.prepare('INSERT INTO account_profiles VALUES (?,?,?,?)').run(peer,crypto.randomUUID(),'private',1);const [low,high]=[user,peer].sort();f.sqlite.prepare('INSERT INTO friendships VALUES (?,?,?,?,?,?,?)').run(crypto.randomUUID(),low,high,peer,status,1,1);}}
test('pending relationship capacity is checked against either participant',async t=>{const f=fixture(t);await f.setup();f.membership('a','b');seedEdges(f,'b','pending',20);assert.equal((await f.request()).data.error,'limit');assert.equal(f.sqlite.prepare("SELECT count(*) n FROM friendships WHERE status='pending'").get().n,20);});
test('acceptance rechecks friend capacity after a request was sent',async t=>{const f=fixture(t);await f.setup();f.membership('a','b');await f.request();seedEdges(f,'a','accepted',32);assert.equal((await f.act('b','accept',await f.relation('b'))).status,409);assert.equal((await f.relation('b')).status,'pending');});
test('friend visits obey room capacity without evicting a current visitor',async t=>{const f=fixture(t);await f.setup();await f.befriend();for(let n=0;n<32;n++){const peer='capacity'+n;f.sqlite.prepare('INSERT INTO account_profiles VALUES (?,?,?,?)').run(peer,crypto.randomUUID(),'private',1);f.sqlite.prepare('INSERT INTO hall_members (hall_id,user_id,nickname,status,joined_at) VALUES (?,?,?,?,?)').run(f.halls.a,peer,'伙伴','active',1);}assert.equal((await f.call('b',{action:'visit',hallId:f.halls.a})).data.error,'capacity');});
test('removing a friend from their room succeeds even when that removal ends the current visit',async t=>{const f=fixture(t);await f.setup();await f.befriend();await f.call('b',{action:'visit',hallId:f.halls.a});const edge=await f.relation('b');const r=await f.call('b',{action:'remove',id:edge.id,revision:edge.revision},f.halls.a);assert.equal(r.status,200);assert.equal(r.data.contextLost,true);assert.deepEqual(r.data.relations,[]);assert.equal((await f.hall('b',f.halls.a)).status,403);});
