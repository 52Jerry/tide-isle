import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile,readdir} from 'node:fs/promises';
import {handleVisitorAccount} from '../lib/visitor-account-api.mjs';
import {validateVisitorArchive} from '../explorer/dist/account/visitor-archive.mjs';
import {validateVisitorArchive as currentValidator} from '../explorer/dist/visitor-data.mjs';
import {chapterStatus} from '../explorer/dist/account/shared/journey-model.mjs';

const complete=JSON.parse(await readFile(new URL('../explorer/tests/complete-visitor.fixture.json',import.meta.url),'utf8'));
const migration=await Promise.all((await readdir(new URL('../drizzle/',import.meta.url))).filter(name=>name.endsWith('.sql')).sort().map(name=>readFile(new URL('../drizzle/'+name,import.meta.url),'utf8'))).then(parts=>parts.join('\n'));
const alice={userId:'controlled-visitor-a',email:'a@sites.test',fullName:'测试居民 A'},bob={userId:'controlled-visitor-b',email:'b@sites.test',fullName:'测试居民 B'};
function fixture(t){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');sqlite.exec(migration);t.after(()=>sqlite.close());
 const database={prepare(sql){return{bind(...values){return{async first(){return sqlite.prepare(sql).get(...values)??null},run(){return sqlite.prepare(sql).run(...values)}}}}},async batch(statements){sqlite.exec('BEGIN');try{const r=statements.map(s=>s.run());sqlite.exec('COMMIT');return r}catch(e){sqlite.exec('ROLLBACK');throw e}}};
 async function call(identity,method='GET',body,headers={}){const request=new Request('https://visitor.test/api/visitor-account',{method,headers:{...(body?{Origin:'https://visitor.test','Content-Type':'application/json'}:{}),...headers},...(body?{body:JSON.stringify(body)}:{})}),response=await handleVisitorAccount(request,{database,identity,signInPath:'/signin-with-chatgpt',signOutPath:'/signout-with-chatgpt'});return{status:response.status,headers:response.headers,data:await response.json()};}
 async function create(identity,archive=complete){const session=await call(identity);return call(identity,'POST',{sessionKey:session.data.sessionKey,operationId:crypto.randomUUID(),archive});}
 return {sqlite,call,create};
}

test('reads and anonymous visitors do not create account profiles',async t=>{
 const f=fixture(t);assert.equal((await f.call(null)).data.signedIn,false);assert.equal((await f.call(null,'POST',{archive:complete})).status,401);const read=await f.call(alice);assert.equal(read.data.account,null);assert.equal(read.headers.get('Cache-Control'),'private, no-store');assert.equal(f.sqlite.prepare('SELECT count(*) n FROM account_profiles').get().n,0);
});

test('the actual completed visitor export round-trips through HTTP, SQLite and the published restore validator',async t=>{
 const f=fixture(t),created=await f.create(alice);assert.equal(created.status,201);const read=await f.call(alice),archive=currentValidator(read.data.archive);assert.deepEqual(archive,currentValidator(complete));assert.deepEqual(archive.records,{hunt:complete.records.hunt,memory:6,route:3});assert.equal(archive.journey.stamps.length,6);assert.equal(archive.journey.notes.length,1);assert.equal(archive.visited.length,6);for(const chapter of ['first-steps','coast-stamps','island-games'])assert.equal(chapterStatus(archive.journey,chapter).complete,true,chapter);assert.equal(read.data.account.id,created.data.account.id);assert.equal(read.data.revision,1);
});

test('account ownership comes from the authenticated context and ignores supplied foreign IDs',async t=>{
 const f=fixture(t),a=await f.create(alice),b=await f.create(bob,{...complete,quality:'auto'});assert.notEqual(a.data.account.id,b.data.account.id);const changed=await f.call(bob,'PUT',{archive:{...complete,quality:'standard'},revision:1,operationId:crypto.randomUUID(),sessionKey:b.data.sessionKey,ownerId:alice.userId,accountId:a.data.account.id});assert.equal(changed.status,200);assert.equal(changed.data.account.id,b.data.account.id);assert.equal((await f.call(alice)).data.archive.quality,'lite');assert.equal((await f.call(bob)).data.archive.quality,'standard');assert.equal((await f.call(alice)).data.revision,1);
});

test('simultaneous writes to one revision return one update and one conflict',async t=>{
 const f=fixture(t),a=await f.create(alice),body={sessionKey:a.data.sessionKey,revision:1,archive:complete};const r=await Promise.all([f.call(alice,'PUT',{...body,archive:{...complete,quality:'standard'},operationId:crypto.randomUUID()}),f.call(alice,'PUT',{...body,archive:{...complete,quality:'auto'},operationId:crypto.randomUUID()})]);assert.deepEqual(r.map(v=>v.status).sort(),[200,409]);assert.equal((await f.call(alice)).data.revision,2);const conflict=r.find(v=>v.status===409);assert.equal(conflict.data.error,'conflict');assert.equal(conflict.data.revision,2);
});

test('lost create and save acknowledgements can be retried without increasing the revision twice',async t=>{
 const f=fixture(t),session=await f.call(alice),create={sessionKey:session.data.sessionKey,operationId:crypto.randomUUID(),archive:complete};const first=await f.call(alice,'POST',create),again=await f.call(alice,'POST',create);assert.equal(first.status,201);assert.equal(again.status,201);assert.equal(again.data.account.id,first.data.account.id);assert.equal(again.data.revision,1);const update={sessionKey:again.data.sessionKey,operationId:crypto.randomUUID(),revision:1,archive:{...complete,quality:'standard'}};assert.equal((await f.call(alice,'PUT',update)).data.revision,2);assert.equal((await f.call(alice,'PUT',update)).data.revision,2);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM account_profiles').get().n,1);
});

test('switching identities does not write the previous account archive into the new account',async t=>{
 const f=fixture(t),a=await f.create(alice),r=await f.call(bob,'POST',{sessionKey:a.data.sessionKey,operationId:crypto.randomUUID(),archive:complete});assert.equal(r.status,409);assert.equal(r.data.error,'account_changed');assert.equal((await f.call(bob)).data.account,null);assert.equal((await f.call(alice)).data.revision,1);
});

test('pet archives and unknown future visitor formats are rejected without creating a profile',async t=>{
 const f=fixture(t),session=await f.call(alice);for(const archive of [{format:'blue-isle-pet',version:1,pet:{}},{...complete,schemaVersion:99}]){const r=await f.call(alice,'POST',{sessionKey:session.data.sessionKey,operationId:crypto.randomUUID(),archive});assert.equal(r.status,400);assert.equal(r.data.error,'archive');}assert.equal(f.sqlite.prepare('SELECT count(*) n FROM account_profiles').get().n,0);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM visitor_archives').get().n,0);
});

test('invalid origin and oversized bodies fail before any account data is created',async t=>{
 const f=fixture(t),session=await f.call(alice),body={sessionKey:session.data.sessionKey,operationId:crypto.randomUUID(),archive:complete};assert.equal((await f.call(alice,'POST',body,{Origin:'https://other.test'})).status,403);assert.equal((await f.call(alice,'POST',{...body,padding:'x'.repeat(140000)})).status,413);assert.equal(f.sqlite.prepare('SELECT count(*) n FROM account_profiles').get().n,0);
});

test('legacy visitor exports are normalized to the same v2 archive as the current application',()=>{
 const legacy={format:'blue-isle-visitor-save',schemaVersion:1,progress:{done:['about','work'],notes:[],active:true},records:{memory:6},visited:['about','work'],quality:'lite'};assert.deepEqual(validateVisitorArchive(legacy),currentValidator(legacy));assert.equal(validateVisitorArchive(legacy).schemaVersion,2);
});
