import test from 'node:test';
import assert from 'node:assert/strict';
import {accountStorage,selectVisitorStorage,visitorChannel} from '../dist/visitor-workspace.mjs?v=assets-v4312';
import {getStorage,readVisitor,refreshVisitor,writeJourneyActions,restoreVisitorArchive,observeVisitorCommits} from '../dist/visitor-data.mjs?v=assets-v4312';
import {memoryOptions,memoryDatabase} from './visitor-fixture.mjs';
import {client,remote,memoryStorage,complete,deferred} from './sync-test-support.mjs';
import {accountAuthPathForExplorer,rememberAccountLogin,takeAccountLogin} from '../dist/account/explorer-account.mjs';

test('the save-panel sign-in intent waits for a confirmed login at the right return page and is taken once',()=>{
 const tab=memoryStorage(),origin='https://blue-isle.example';
 const callback=origin+'/explore.html',login='/signin-with-chatgpt?return_to=%2Fexplore.html';
 const unadopted={signedIn:true,mode:'unadopted'};
 rememberAccountLogin(tab,login,origin+'/explore.html?puzzle=76',100);
 assert.equal(takeAccountLogin(tab,origin+'/hall',unadopted,200),false);
 assert.equal(takeAccountLogin(tab,callback+'?puzzle=76',unadopted,200),false);
 assert.equal(takeAccountLogin(tab,origin+'/explore#other',unadopted,200),false);
 assert.equal(takeAccountLogin(tab,callback,{signedIn:false,mode:'loading'},200),false);
 assert.equal(takeAccountLogin(tab,callback,{signedIn:true,mode:'expired'},200),false);
 assert.equal(takeAccountLogin(tab,origin+'/explore',unadopted,200),true);
 assert.equal(takeAccountLogin(tab,callback,unadopted,200),false);
});

test('a cancelled, missing or expired save-panel handoff does not reopen after an unrelated login',()=>{
 const tab=memoryStorage(),callback='https://blue-isle.example/explore.html';
 const login='/signin-with-chatgpt?return_to=%2Fexplore.html',signedIn={signedIn:true,mode:'select'};
 assert.equal(takeAccountLogin(tab,callback,signedIn,200),false);
 rememberAccountLogin(tab,login,callback,100);
 assert.equal(takeAccountLogin(tab,callback,{signedIn:false,mode:'guest'},200),false);
 assert.equal(takeAccountLogin(tab,callback,signedIn,300),false);
 rememberAccountLogin(tab,login,callback,100);
 assert.equal(takeAccountLogin(tab,callback,signedIn,100+30*60*1000),false);
 rememberAccountLogin(tab,'/signin-with-chatgpt?return_to=%2F%2Fother.example',callback,100);
 assert.equal(takeAccountLogin(tab,callback,signedIn,200),false);
});

test('platform account links carry only the parsed shared puzzle on solo Explorer',()=>{
 const origin='https://blue-isle.example';
 for(const auth of ['signin','signout']){
  const href=`/${auth}-with-chatgpt?return_to=%2Fexplore.html`;
  const current=origin+'/explore.html?puzzle=00076&from=hall&invite=secret#ignored';
  const link=new URL(accountAuthPathForExplorer(href,current),origin);
  assert.equal(link.pathname,`/${auth}-with-chatgpt`);
  assert.equal(link.searchParams.get('return_to'),'/explore.html?puzzle=76');
  const edge=new URL(accountAuthPathForExplorer(href,origin+'/explore?puzzle=4294967295'),origin);
  assert.equal(edge.searchParams.get('return_to'),'/explore.html?puzzle=4294967295');
  for(const entry of ['/explore.html','/explore.html?puzzle=0','/explore.html?puzzle=76%26extra%3D1',
   '/explore.html?puzzle=4294967296','/explore.html?hall=123&puzzle=76','/hall?puzzle=76']){
   assert.equal(accountAuthPathForExplorer(href,origin+entry),href);
  }
 }
 const external='//other.example/signin-with-chatgpt?return_to=%2Fexplore.html';
 const invite='/signin-with-chatgpt?return_to=%2Fhall%2F123%3Finvite%3Dtoken';
 assert.equal(accountAuthPathForExplorer(external,origin+'/?puzzle=76'),external);
 assert.equal(accountAuthPathForExplorer(invite,origin+'/?puzzle=76'),invite);
});

test('the shared puzzle sign-in intent only matches the correct returned puzzle and is taken once',()=>{
 const tab=memoryStorage(),origin='https://blue-isle.example';
 const current=origin+'/explore.html?puzzle=76';
 const href=accountAuthPathForExplorer('/signin-with-chatgpt?return_to=%2Fexplore.html',current);
 const signedIn={signedIn:true,mode:'select'};
 rememberAccountLogin(tab,href,current,100);
 assert.equal(takeAccountLogin(tab,origin+'/explore',signedIn,200),false);
 assert.equal(takeAccountLogin(tab,origin+'/explore?puzzle=77',signedIn,200),false);
 assert.equal(takeAccountLogin(tab,origin+'/explore?puzzle=76#other',signedIn,200),false);
 assert.equal(takeAccountLogin(tab,origin+'/explore?puzzle=76',signedIn,200),true);
 assert.equal(takeAccountLogin(tab,current,signedIn,200),false);
});

test('account actions remain in their captured workspace when another workspace is selected while queued',async()=>{
 const backing=memoryStorage(),a=accountStorage('a'.repeat(64),crypto.randomUUID(),backing),b=accountStorage('b'.repeat(64),crypto.randomUUID(),backing);
 const options=memoryOptions(a),seen=[];
 selectVisitorStorage(a);
 const saving=writeJourneyActions(getStorage(),[{type:'read',place:'about'}],{...options,runTransaction(change,context){seen.push(context.workspace.recordKey);return options.runTransaction(change,context)}});
 selectVisitorStorage(b);await saving;
 assert.equal(readVisitor(a).journey.flags.includes('about'),true);assert.equal(readVisitor(b).journey.flags.includes('about'),false);
 assert.deepEqual(seen,[a.visitorWorkspace.recordKey]);assert.notEqual(visitorChannel(a),visitorChannel(b));
 assert.equal(backing.values.size,0);selectVisitorStorage(null);
});

test('only local account commits mark the workspace dirty, and guest data stays independent',async()=>{
 const guest=memoryStorage(),account=accountStorage('a'.repeat(64),crypto.randomUUID(),guest),options=memoryOptions(account),events=[];
 await writeJourneyActions(guest,[{type:'read',place:'about'}],memoryOptions(guest));
 const stop=observeVisitorCommits(event=>events.push(event.source));
 try{
  await restoreVisitorArchive(account,complete,{...options,source:'account-sync'});
  assert.notEqual(readVisitor(account).accountDirty,true);
  memoryDatabase(account).value.accountBaseRevision=7;await refreshVisitor(account,options);
  await writeJourneyActions(account,[{type:'read',place:'work'}],options);
  assert.equal(readVisitor(account).accountDirty,true);assert.equal(readVisitor(account).accountBaseRevision,7);
  assert.equal(readVisitor(guest).journey.stamps.length,0);assert.deepEqual(readVisitor(guest).journey.flags,['about']);
  assert.deepEqual(events,['account-sync','local']);
 }finally{stop();}
});

test('cloud choice awaits native persistence before reporting success or clearing a recovery draft',async t=>{
 const r=remote(t);await r.seed();const gate=deferred();let persisted=false;
 const c=client(t,r,{async onApply(){await gate.promise;persisted=true;}});await c.sync.init();
 const selection=c.sync.useCloud();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(c.status().needsChoice,true);assert.equal(persisted,false);
 gate.resolve();await selection;assert.equal(persisted,true);assert.equal(c.status().status,'synced');
});

test('a dirty IndexedDB workspace can recover even when the optional localStorage draft is unavailable',async t=>{
 const r=remote(t);await r.seed();
 const denied={getItem(){throw Error('quota')},setItem(){throw Error('quota')},removeItem(){throw Error('quota')}};
 const c=client(t,r,{storage:denied,recoverDraft:()=>({archive:{...complete,quality:'standard'},revision:1,method:'PUT',operationId:crypto.randomUUID()})});
 await c.sync.init();assert.equal(c.archive().quality,'standard');assert.equal(c.status().pendingCached,false);
 await c.sync.flush();assert.equal((await r.read()).archive.quality,'standard');assert.equal((await r.read()).revision,2);
});
