import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile,readdir} from 'node:fs/promises';
import {handleHalls} from '../lib/hall-api.mjs';
import {handleVisitorAccount} from '../lib/visitor-account-api.mjs';
const sql=(await Promise.all((await readdir(new URL('../drizzle/',import.meta.url))).filter(n=>n.endsWith('.sql')).sort().map(n=>readFile(new URL('../drizzle/'+n,import.meta.url),'utf8')))).join('\n');
const actors=Object.fromEntries(['a','b','c','d'].map(id=>[id,{userId:'hall-test-'+id,email:id+'@test.invalid',fullName:'Private real name '+id}]));
const settings={title:'海风客厅',hostName:'蓝鲸',description:'慢慢坐一会儿',theme:'ocean'};
const token=()=>Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
function fixture(t){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');sqlite.exec(sql);t.after(()=>sqlite.close());
 const database={prepare(query){return{bind(...args){return{async first(){return sqlite.prepare(query).get(...args)??null},async all(){return{results:sqlite.prepare(query).all(...args)}},run(){return sqlite.prepare(query).run(...args)}}}}},async batch(statements){sqlite.exec('BEGIN');try{const result=statements.map(s=>s.run());sqlite.exec('COMMIT');return result}catch(e){sqlite.exec('ROLLBACK');throw e}}};
 const clock={now:Date.UTC(2026,10,17,12)};
 async function call(actor,method='GET',id=null,body,headers={},query=''){
  const request=new Request('https://hall.test/api/halls'+(id?'/'+id:'')+query,{method,headers:{...(body?{Origin:'https://hall.test','Content-Type':'application/json'}:{}),...headers},...(body?{body:JSON.stringify(body)}:{})});
  const response=await handleHalls(request,{database,identity:actors[actor]??null,signInPath:'/signin-with-chatgpt',signOutPath:'/signout-with-chatgpt',now:()=>clock.now},id);return{status:response.status,data:await response.json()};
 }
 async function post(actor,id,body,method='POST'){const session=await call(actor);return call(actor,method,id,{sessionKey:session.data.sessionKey,...body});}
 async function create(actor='a',fields={}){return post(actor,null,{...settings,...fields});}
 async function invite(actor,id){const value=token(),operationId=crypto.randomUUID(),result=await post(actor,id,{action:'invite',token:value,operationId});assert.equal(result.status,200);return{token:value,operationId,result};}
 async function join(actor,id,value,nickname='海风伙伴'){return post(actor,id,{action:'join',token:value,nickname});}
 return{sqlite,database,clock,call,post,create,invite,join};
}
test('anonymous and authenticated reads do not create profiles or halls',async t=>{
 const f=fixture(t);assert.equal((await f.call()).data.signedIn,false);assert.equal((await f.call('a')).data.hall,null);
 assert.equal(f.sqlite.prepare('SELECT count(*) n FROM account_profiles').get().n,0);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM halls').get().n,0);
 assert.equal((await f.call(null,'POST',null,settings)).status,401);
});
test('each explicit hall creation is independent and repeated creation preserves its address and settings',async t=>{
 const f=fixture(t),a=await f.create(),b=await f.create('b',{title:'另一座客厅'}),again=await f.create('a',{title:'不能覆盖旧设置'});
 assert.equal(a.status,201);assert.equal(b.status,201);assert.notEqual(a.data.hall.id,b.data.hall.id);assert.equal(again.data.hall.id,a.data.hall.id);assert.equal(again.data.hall.title,settings.title);
 assert.equal(f.sqlite.prepare('SELECT count(*) n FROM visitor_archives').get().n,0);assert.equal((await f.call('b','GET',a.data.hall.id)).status,403);
});
test('hall snapshots expose chosen hall nicknames and never leak real names, user IDs or exploration archives',async t=>{
 const f=fixture(t),a=await f.create(),i=await f.invite('a',a.data.hall.id);await f.join('b',a.data.hall.id,i.token,'小蓝');
 await f.post('b',a.data.hall.id,{action:'wave',operationId:crypto.randomUUID()});const read=await f.call('a','GET',a.data.hall.id),text=JSON.stringify(read.data);
 assert.equal(read.data.members[0].nickname,'小蓝');assert.equal(read.data.events[0].nickname,'小蓝');assert.ok(!text.includes('Private real name'));assert.ok(!text.includes('hall-test-'));assert.ok(!text.includes('archive_json'));
});
test('hall setup suggests only the current invited member’s nickname for the verified return context',async t=>{
 const f=fixture(t);
 const host=await f.create();
 const id=host.data.hall.id;
 const invitation=await f.invite('a',id);
 const one=await f.join('b',id,invitation.token,'银湾来客');
 const two=await f.join('c',id,invitation.token,'风岸来客');
 assert.equal(one.status,200);
 assert.equal(two.status,200);
 const query='?fromHall='+id;
 const setup=async(actor,search=query)=>(await f.call(actor,'GET',null,undefined,{},search)).data;
 const suggested=await setup('b','?fromHall='+id.toUpperCase());
 assert.deepEqual(suggested.setupNickname,{hallId:id,nickname:'银湾来客'});
 assert.ok(!JSON.stringify(suggested.joined).includes('银湾来客'));
 assert.ok(!JSON.stringify(suggested).includes('风岸来客'));
 assert.deepEqual((await setup('c')).setupNickname,{hallId:id,nickname:'风岸来客'});
 for(const [actor,search] of [[null,query],['d',query],['b',''],['b','?fromHall=invalid'],['b',query+'&fromHall='+id],['a',query]]){
  assert.equal((await setup(actor,search)).setupNickname,undefined);
 }
 const left=await f.post('c',id,{action:'leave_hall',joinedAt:two.data.joinedAt});
 assert.equal(left.data.left,true);
 assert.equal((await setup('c')).setupNickname,undefined);
 await f.join('c',id,invitation.token,'风岸来客');
 const member=(await f.call('a','GET',id)).data.members.find(person=>person.nickname==='风岸来客');
 assert.equal((await f.post('a',id,{action:'remove_member',memberId:member.id})).status,200);
 assert.equal((await setup('c')).setupNickname,undefined);
 const created=await f.create('b',{hostName:'银湾岛主'});
 assert.equal(created.data.hall.hostName,'银湾岛主');
 assert.equal((await setup('b')).setupNickname,undefined);
 assert.equal((await f.call('b','GET',id)).data.nickname,'银湾来客');
});
test('uninvited users and anonymous visitors cannot inspect or interact with a hall',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id;
 for(const actor of [null,'b']){const read=await f.call(actor,'GET',id);assert.ok([401,403].includes(read.status));assert.equal(read.data.hall,undefined);}
 assert.equal((await f.post('b',id,{action:'wave',operationId:crypto.randomUUID()})).status,403);assert.equal((await f.post('b',id,{action:'light',slot:0})).status,403);
});
test('leaving detaches only the visitor and preserves past waves, lights, and invitations',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id;
 const invitation=await f.invite('a',id);
 const guest=await f.join('b',id,invitation.token,'小蓝');
 await f.join('c',id,invitation.token,'海浪');
 await f.post('b',id,{action:'wave',operationId:crypto.randomUUID()});
 await f.post('b',id,{action:'light',slot:0});
 const addPresence=f.sqlite.prepare('INSERT INTO hall_presence (hall_id,user_id,lease_id,generation,sequence,slot,x,z,heading,seat_blend,updated_at,expires_at) VALUES (?,?,?,1,0,?,1,2,0,0,?,?)');
 addPresence.run(id,actors.b.userId,crypto.randomUUID(),0,f.clock.now,f.clock.now+10000);
 addPresence.run(id,actors.c.userId,crypto.randomUUID(),1,f.clock.now,f.clock.now+10000);
 const leave={action:'leave_hall',joinedAt:guest.data.joinedAt,memberId:actors.c.userId};
 assert.equal((await f.post('a',id,leave)).data.error,'owner');
 assert.equal((await f.post('d',id,leave)).data.error,'locked');
 assert.equal((await f.post('b',id,leave)).data.left,true);
 assert.equal((await f.post('b',id,leave)).data.left,true);
 const departed=await f.call('b','GET',id);
 assert.equal(departed.status,403);
 assert.equal(departed.data.leftJoinedAt,guest.data.joinedAt);
 assert.equal(departed.data.hall,undefined);
 assert.equal((await f.call('d','GET',id)).data.leftJoinedAt,undefined);
 assert.equal((await f.call('c','GET',id)).data.leftJoinedAt,undefined);
 assert.deepEqual((await f.call('b')).data.joined,[]);
 const {data:owner}=await f.call('a','GET',id);
 assert.equal(owner.memberCount,1);
 assert.deepEqual(owner.members.map(m=>m.nickname),['海浪']);
 assert.deepEqual(owner.island.players.map(p=>p.nickname),['海浪']);
 const {slot,expiresAt}=f.sqlite.prepare('SELECT slot,expires_at AS expiresAt FROM hall_presence WHERE user_id=?').get(actors.b.userId);
 assert.equal(slot,null);
 assert.equal(expiresAt,0);
 assert.equal(owner.events[0].nickname,'小蓝');
 assert.equal(owner.lanterns[0].nickname,'小蓝');
 assert.equal(owner.invites[0].uses,2);
 const rejoined=await f.join('b',id,invitation.token,'小蓝');
 assert.equal(rejoined.status,200);
 assert.ok(rejoined.data.joinedAt>guest.data.joinedAt);
 assert.equal((await f.call('b','GET',id)).data.leftJoinedAt,undefined);
 assert.equal((await f.post('b',id,leave)).data.error,'member_version');
 assert.equal((await f.call('b','GET',id)).status,200);
 const member=(await f.call('a','GET',id)).data.members.find(m=>m.nickname==='小蓝');
 await f.post('a',id,{action:'remove_member',memberId:member.id});
 assert.equal((await f.post('b',id,{...leave,joinedAt:rejoined.data.joinedAt})).data.error,'removed');
 assert.equal((await f.join('b',id,invitation.token,'小蓝')).data.error,'removed');
 assert.equal((await f.call('a','GET',id)).data.invites[0].uses,2);
});
test('owner settings use authenticated ownership and revision checks',async t=>{
 const f=fixture(t),a=await f.create(),b=await f.create('b',{title:'B'});
 const update=await f.post('a',null,{...settings,title:'新的蓝',revision:1,ownerId:actors.b.userId,hallId:b.data.hall.id},'PUT');assert.equal(update.status,200);assert.equal(update.data.hall.revision,2);
 assert.equal((await f.call('b','GET',b.data.hall.id)).data.hall.title,'B');assert.equal((await f.post('a',null,{...settings,revision:1},'PUT')).status,409);
});
test('invitation creation is idempotent, hashed at rest and limited to the owner',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);
 const replay=await f.post('a',id,{action:'invite',token:i.token,operationId:i.operationId});assert.equal(replay.data.joinUrl,i.result.data.joinUrl);
 assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_invites').get().n,1);assert.ok(!JSON.stringify(f.sqlite.prepare('SELECT * FROM hall_invites').all()).includes(i.token));
 assert.equal((await f.post('b',id,{action:'invite',token:token(),operationId:crypto.randomUUID()})).status,403);
});
test('an invitation cannot be redeemed for a different hall',async t=>{
 const f=fixture(t),a=await f.create(),b=await f.create('b'),i=await f.invite('a',a.data.hall.id);
 assert.equal((await f.join('c',b.data.hall.id,i.token)).status,403);assert.equal((await f.join('c',a.data.hall.id,i.token)).status,200);
});
test('a revoked link stops new entries while existing members retain access',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);await f.join('b',id,i.token);
 await f.post('a',id,{action:'revoke',inviteId:i.result.data.invites[0].id});assert.equal((await f.join('c',id,i.token)).status,403);assert.equal((await f.call('b','GET',id)).status,200);
});
test('older usable invitations remain manageable after newer invitation history fills the list',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id;
 const older=await f.invite('a',id);
 assert.equal((await f.join('b',id,older.token)).status,200);
 f.clock.now++;
 const other=await f.invite('a',id);
 for(let i=0;i<20;i++){
  f.clock.now++;
  const retired=await f.invite('a',id);
  assert.equal((await f.post('a',id,{action:'revoke',inviteId:retired.result.data.inviteId})).status,200);
 }
 const owner=await f.call('a','GET',id);
 assert.equal(owner.data.invites.length,20);
 assert.deepEqual(owner.data.invites.slice(0,2).map(row=>row.id),[other.result.data.inviteId,older.result.data.inviteId]);
 const {data}=await f.call('c','GET',id,undefined,{},'?invite='+older.token);
 assert.equal(data.invitation,'ready');
 const revoked=await f.post('a',id,{action:'revoke',inviteId:older.result.data.inviteId});
 assert.equal(revoked.status,200);
 assert.equal((await f.join('c',id,older.token)).status,403);
 assert.equal((await f.call('b','GET',id)).status,200);
 assert.equal((await f.join('d',id,other.token)).status,200);
});
test('an expired invitation cannot create membership or consume a place',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);f.clock.now+=8*86400000;
 assert.equal((await f.join('b',id,i.token)).status,403);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_redemptions').get().n,0);
});
test('concurrent joins respect a one-person remaining invitation capacity and replays do not consume another place',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);f.sqlite.prepare('UPDATE hall_invites SET max_uses=1').run();
 const results=await Promise.all([f.join('b',id,i.token),f.join('c',id,i.token)]);assert.deepEqual(results.map(r=>r.status).sort(),[200,403]);
 const winner=results[0].status===200?'b':'c';assert.equal((await f.join(winner,id,i.token)).status,200);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_redemptions').get().n,1);
});
test('removed members cannot use an old invitation, wave or light until the owner explicitly restores them',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);await f.join('b',id,i.token);
 const member=(await f.call('a','GET',id)).data.members[0];await f.post('a',id,{action:'remove_member',memberId:member.id});
 assert.equal((await f.join('b',id,i.token)).status,403);assert.equal((await f.post('b',id,{action:'wave',operationId:crypto.randomUUID()})).status,403);assert.equal((await f.post('b',id,{action:'light',slot:0})).status,403);
 await f.post('a',id,{action:'restore_member',memberId:member.id});assert.equal((await f.call('b','GET',id)).status,200);
});
test('only the owner may remove visitors or revoke invitations',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);await f.join('b',id,i.token);await f.join('c',id,i.token);
 const members=(await f.call('a','GET',id)).data.members;
 assert.equal((await f.post('b',id,{action:'remove_member',memberId:members[1].id})).status,403);assert.equal((await f.post('b',id,{action:'revoke',inviteId:i.result.data.invites[0].id})).status,403);
});
test('restoring a removed member at capacity returns a clear conflict rather than silent success',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);await f.join('b',id,i.token);
 const member=(await f.call('a','GET',id)).data.members[0];await f.post('a',id,{action:'remove_member',memberId:member.id});
 for(let n=0;n<32;n++){const user='capacity-'+n;f.sqlite.prepare('INSERT INTO account_profiles VALUES (?,?,?,?)').run(user,crypto.randomUUID(),'private',1);f.sqlite.prepare('INSERT INTO hall_members (hall_id,user_id,nickname,status,joined_at) VALUES (?,?,?,?,?)').run(id,user,'伙伴'+n,'active',1);}
 const result=await f.post('a',id,{action:'restore_member',memberId:member.id});assert.equal(result.status,409);assert.equal(result.data.error,'capacity');assert.equal((await f.call('b','GET',id)).status,403);
});
test('greeting retries are idempotent and rapid repeated waves are paused',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,operationId=crypto.randomUUID();
 assert.equal((await f.post('a',id,{action:'wave',operationId})).status,200);assert.equal((await f.post('a',id,{action:'wave',operationId})).status,200);
 assert.equal((await f.post('a',id,{action:'wave',operationId:crypto.randomUUID()})).status,429);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_events').get().n,1);
 f.clock.now+=3001;assert.equal((await f.post('a',id,{action:'wave',operationId:crypto.randomUUID()})).status,200);
});
test('three different participants can light the shared lamps, but each person gets one lamp per day',async t=>{
 const f=fixture(t),id=(await f.create()).data.hall.id,i=await f.invite('a',id);await f.join('b',id,i.token);await f.join('c',id,i.token);
 assert.equal((await f.post('a',id,{action:'light',slot:0})).status,200);assert.equal((await f.post('a',id,{action:'light',slot:1})).status,409);
 assert.equal((await f.post('b',id,{action:'light',slot:0})).status,409);assert.equal((await f.post('b',id,{action:'light',slot:1})).status,200);
 const all=await f.post('c',id,{action:'light',slot:2});assert.equal(all.data.lanterns.length,3);assert.equal((await f.post('c',id,{action:'light',slot:2})).status,200);
 f.clock.now+=86400000;assert.equal((await f.call('a','GET',id)).data.lanterns.length,0);
});
test('changing account identity blocks a stale action before any hall mutation',async t=>{
 const f=fixture(t),a=await f.call('a');const r=await f.call('b','POST',null,{...settings,sessionKey:a.data.sessionKey});assert.equal(r.status,409);assert.equal(r.data.error,'account_changed');assert.equal(f.sqlite.prepare('SELECT count(*) n FROM halls').get().n,0);
});
test('invalid origin, oversized body, warm theme and overlong fields do not create a hall',async t=>{
 const f=fixture(t),s=await f.call('a');assert.equal((await f.call('a','POST',null,{...settings,sessionKey:s.data.sessionKey},{Origin:'https://other.test'})).status,403);
 assert.equal((await f.post('a',null,{...settings,theme:'orange'})).status,400);assert.equal((await f.post('a',null,{...settings,title:'蓝'.repeat(41)})).status,400);
 assert.equal((await f.post('a',null,{...settings,padding:'x'.repeat(17000)})).status,413);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM halls').get().n,0);
});
test('creating a hall before adopting an exploration save preserves the same public account ID',async t=>{
 const f=fixture(t),created=await f.create(),id=created.data.hall.id;
 const archive=JSON.parse(await readFile(new URL('../explorer/tests/complete-visitor.fixture.json',import.meta.url),'utf8'));
 const user=actors.a,context={database:f.database,identity:user,signInPath:'/signin-with-chatgpt',signOutPath:'/signout-with-chatgpt'};
 const read=await handleVisitorAccount(new Request('https://hall.test/api/visitor-account'),context),session=await read.json();assert.equal(session.account.id,id);assert.equal(session.archive,null);
 const response=await handleVisitorAccount(new Request('https://hall.test/api/visitor-account',{method:'POST',headers:{Origin:'https://hall.test','Content-Type':'application/json'},body:JSON.stringify({archive,sessionKey:session.sessionKey,operationId:crypto.randomUUID()})}),context);
 assert.equal(response.status,201);assert.equal((await response.json()).account.id,id);assert.equal((await f.call('a','GET',id)).data.hall.id,id);
});


test('invite readiness after sign-in is private and never admits a visitor until they accept',async t=>{
 const f=fixture(t),hall=(await f.create()).data.hall.id,invite=await f.invite('a',hall);
 const query='?invite='+invite.token;
 assert.equal((await f.call(null,'GET',hall,undefined,{},query)).data.invitation,undefined);
 const guest=await f.call('b','GET',hall,undefined,{},query);
 assert.equal(guest.status,403);
 assert.equal(guest.data.invitation,'ready');
 for(const field of ['hall','island','members','events','nickname'])assert.equal(guest.data[field],undefined);
 assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_redemptions').get().n,0);
 assert.equal(f.sqlite.prepare('SELECT count(*) n FROM hall_members').get().n,0);
 const duplicate=await f.call('b','GET',hall,undefined,{},query+'&invite='+invite.token);
 assert.equal(duplicate.data.invitation,undefined);
 assert.equal((await f.join('b',hall,invite.token,'月光旅客')).status,200);
 assert.equal((await f.call('b','GET',hall)).data.nickname,'月光旅客');
});

test('an expired, revoked or depleted invitation is reported before the visitor fills out the form',async t=>{
 const f=fixture(t),hall=(await f.create()).data.hall.id,invite=await f.invite('a',hall);
 const status=async token=>(await f.call('c','GET',hall,undefined,{},'?invite='+token)).data.invitation;
 f.sqlite.prepare('UPDATE hall_invites SET max_uses=1').run();
 assert.equal(await status(invite.token),'ready');
 await f.join('b',hall,invite.token);
 assert.equal(await status(invite.token),'full');
 f.clock.now+=7*86400000;
 assert.equal(await status(invite.token),'expired');
 const another=await f.invite('a',hall);
 await f.post('a',hall,{action:'revoke',inviteId:another.result.data.inviteId});
 assert.equal(await status(another.token),'expired');
 assert.equal(await status(token()),'expired');
});

test('a fresh invitation converts a stale friendship visit while owner removal still takes precedence',async t=>{
 const f=fixture(t),hall=(await f.create()).data.hall.id,invite=await f.invite('a',hall);
 await f.create('b');
 f.sqlite.prepare("INSERT INTO hall_members (hall_id,user_id,nickname,status,joined_at,source) VALUES (?,?,?,'active',?,'friend')").run(hall,actors.b.userId,'旧称呼',f.clock.now);
 assert.equal((await f.call('b','GET',hall)).status,403);
 const joined=await f.join('b',hall,invite.token,'重新来访');
 assert.equal(joined.status,200);
 assert.equal(joined.data.nickname,'重新来访');
 assert.equal(f.sqlite.prepare('SELECT source FROM hall_members').get().source,'invite');
 const member=(await f.call('a','GET',hall)).data.members[0];
 await f.post('a',hall,{action:'remove_member',memberId:member.id});
 const blocked=await f.call('b','GET',hall,undefined,{},'?invite='+invite.token);
 assert.equal(blocked.data.error,'removed');
 assert.equal(blocked.data.invitation,undefined);
 assert.equal((await f.join('b',hall,invite.token)).status,403);
});
