import test from 'node:test';import assert from 'node:assert/strict';
import {createHallSession,hallFromSearch} from '../dist/hall-session.mjs';
const hallId='7fbc0d1c-6879-40fd-82fc-ac73dbd1af29',other='5eb23048-ed0f-47b6-bb99-724d1ac753d3';
const data=(lamps=[],sessionKey='identity-a')=>({hall:{id:hallId,title:'海风客厅',hostName:'岛主'},nickname:'海风',role:'member',day:'2026-11-17',lanterns:lamps,sessionKey,events:[],members:[{user_id:'PRIVATE'}],invites:['PRIVATE']});
const ok=value=>Response.json(value),deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return{promise,resolve};};
test('hall query parsing rejects ambiguous, malformed and repeated hall identifiers',()=>{assert.equal(hallFromSearch(''),null);assert.equal(hallFromSearch('?hall='+hallId),hallId);assert.throws(()=>hallFromSearch('?hall=bad'));assert.throws(()=>hallFromSearch('?hall='+hallId+'&hall='+other));});
test('initial access is checked and local snapshots omit owner management records',async()=>{const session=createHallSession({hallId,fetch:async()=>ok(data())});await session.refresh();assert.equal(session.snapshot().status,'ready');assert.ok(!JSON.stringify(session.snapshot()).includes('PRIVATE'));session.dispose();});
test('shared island reads all three saved themes and falls back for legacy or unrecognized data',async()=>{
 let theme;
 const session=createHallSession({hallId,fetch:async()=>{
  const value=data();value.hall.theme=theme;return ok(value);
 }});
 try{
  for(const [input,expected] of [[undefined,'ocean'],['slate','slate'],['lavender','lavender'],['constructor','ocean'],['ocean','ocean']]){
   theme=input;
   assert.equal((await session.refresh()).data.hall.theme,expected);
  }
 }finally{session.dispose();}
});
test('a different hall response or malformed lamp records cannot be displayed as this hall',async()=>{for(const value of [{...data(),hall:{id:other}},{...data(),lanterns:[{slot:4,nickname:'假灯'}]}]){const session=createHallSession({hallId,fetch:async()=>ok(value)});await session.refresh();assert.equal(session.snapshot().status,'offline');assert.equal(session.snapshot().data,null);session.dispose();}});
test('server lighting is not optimistic and a second write cannot overlap the first',async()=>{const pending=deferred(),calls=[];const session=createHallSession({hallId,fetch:async(url,options)=>{calls.push(options);return options.method==='GET'?ok(data()):pending.promise;}});await session.refresh();const lighting=session.light(0);assert.equal(session.snapshot().busy,true);assert.equal(session.snapshot().data.lanterns.length,0);assert.equal(await session.light(1),false);assert.equal(calls.length,2);pending.resolve(ok(data([{slot:0,nickname:'我',mine:1}])));assert.equal(await lighting,true);assert.equal(session.snapshot().data.lanterns[0].mine,true);session.dispose();});
test('a failed ambiguous write disables further writes until an authoritative refresh',async()=>{let fails=true;const session=createHallSession({hallId,fetch:async(_url,options)=>{if(options.method==='POST'&&fails)throw new TypeError('network');return ok(data());}});await session.refresh();assert.equal(await session.light(0),false);assert.equal(session.snapshot().status,'offline');assert.match(session.snapshot().message,/结果尚未确认/);fails=false;assert.equal(await session.light(0),false);await session.refresh();assert.equal(session.snapshot().status,'ready');session.dispose();});
test('removed access clears shared data and stops all subsequent write attempts',async()=>{let removed=false,writes=0;const session=createHallSession({hallId,fetch:async(_url,options)=>{if(options.method==='POST')writes++;return removed?Response.json({error:'removed',message:'已暂停访问'},{status:403}):ok(data());}});await session.refresh();removed=true;await session.refresh();assert.equal(session.snapshot().status,'locked');assert.equal(session.snapshot().data,null);assert.equal(await session.light(0),false);assert.equal(writes,0);session.dispose();});
test('identity changes never attach a second account to the current island session',async()=>{let identity='one';const session=createHallSession({hallId,fetch:async()=>ok(data([],identity))});await session.refresh();identity='two';await session.refresh();assert.equal(session.snapshot().status,'account-changed');assert.equal(session.snapshot().data,null);assert.equal(await session.light(0),false);session.dispose();});
test('an old read response cannot overwrite a newly confirmed light',async()=>{let reads=0;const pending=deferred(),session=createHallSession({hallId,fetch:async(_url,options)=>options.method==='POST'?ok(data([{slot:0,nickname:'我',mine:1}])):++reads===1?ok(data()):pending.promise});await session.refresh();const reading=session.refresh();await session.light(0);pending.resolve(ok(data()));await reading;assert.equal(session.snapshot().data.lanterns.length,1);session.dispose();});
test('a lamp conflict refreshes the partner contribution without losing server ownership',async()=>{let claimed=false;const session=createHallSession({hallId,fetch:async(_url,options)=>{if(options.method==='POST'){claimed=true;return Response.json({error:'lantern',message:'伙伴已点亮'},{status:409});}return ok(data(claimed?[{slot:0,nickname:'伙伴',mine:0}]:[]));}});await session.refresh();assert.equal(await session.light(0),false);assert.equal(session.snapshot().data.lanterns[0].nickname,'伙伴');session.dispose();});
test('visible polling and disposal own exactly one timer and cannot revive stale data',async()=>{const timers=new Map();let id=0,visible=false,calls=0;const session=createHallSession({hallId,fetch:async()=>{calls++;return ok(data());},repeat:fn=>{timers.set(++id,fn);return id;},cancel:key=>timers.delete(key),isVisible:()=>visible});session.start();session.start();assert.equal(timers.size,1);for(const fn of timers.values())fn();assert.equal(calls,0);visible=true;await session.refresh();assert.equal(calls,1);session.dispose();assert.equal(timers.size,0);await session.refresh();assert.equal(session.snapshot().status,'disposed');});
test('unauthenticated and temporarily unavailable responses have distinct access states',async()=>{for(const [status,expected]of [[401,'signed-out'],[503,'offline']]){const session=createHallSession({hallId,fetch:async()=>Response.json({error:status===401?'sign_in':'unavailable'},{status})});await session.refresh();assert.equal(session.snapshot().status,expected);session.dispose();}});
test('a hosting sign-in page clears shared records and stops writes even without a JSON body',async()=>{
 let signedIn=true,writes=0;
 const session=createHallSession({hallId,fetch:async(_url,options)=>{
  if(options.method==='POST')writes++;
  return signedIn?ok(data()):new Response('<h1>Unauthorized</h1>',{status:401,headers:{'Content-Type':'text/html'}});
 }});
 try{
  assert.equal((await session.refresh()).status,'ready');
  signedIn=false;
  const result=await session.refresh();
  assert.equal(result.status,'signed-out');
  assert.equal(result.data,null);
  assert.match(result.message,/登录/);
  assert.equal(await session.light(0),false);
  assert.equal(writes,0);
 }finally{session.dispose();}
});
test('a denied island connection invalidates an older pending hall write before checking access again',async()=>{
 const write=deferred(),check=deferred();let reads=0,writeSignal;
 const session=createHallSession({hallId,fetch:async(_url,options)=>{
  if(options.method==='POST'){writeSignal=options.signal;return write.promise;}
  return ++reads===1?ok(data()):check.promise;
 }});
 try{
  await session.refresh();
  const lighting=session.light(0);
  const rechecking=session.recheckAccess({status:'signed-out',message:'请重新登录。'});
  assert.equal(writeSignal.aborted,true);
  assert.equal(session.snapshot().status,'signed-out');
  assert.equal(session.snapshot().data,null);
  assert.equal(await session.light(1),false);
  check.resolve(ok(data([{slot:1,nickname:'伙伴',mine:0}])));
  assert.equal((await rechecking).status,'ready');
  write.resolve(ok(data([{slot:0,nickname:'我',mine:1}])));
  assert.equal(await lighting,false);
  assert.equal(session.snapshot().data.lanterns[0].slot,1);
 }finally{session.dispose();}
});
test('rechecking after a round denial rejects a changed account',async()=>{
 let identity='identity-a';
 const session=createHallSession({hallId,fetch:async()=>ok(data([],identity))});
 try{
  await session.refresh();
  identity='identity-b';
  const result=await session.recheckAccess({status:'account_changed',message:'账号已改变。'});
  assert.equal(result.status,'account-changed');
  assert.equal(result.data,null);
 }finally{session.dispose();}
});
