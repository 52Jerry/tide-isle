import test from 'node:test';import assert from 'node:assert/strict';import {createRoundClient} from '../dist/coop-round-client.mjs';
import {roundPhase,roundContext,roundTarget,ROUND_SHELLS} from '../dist/coop-round-rules.mjs';
import {ARCHITECTURE,modelObstacles} from '../dist/architecture-spec.mjs';import {findWalkRoute} from '../dist/walk-trail.js';import {START,isBlocked} from '../dist/vehicle.mjs';
const id='7fbc0d1c-6879-40fd-82fc-ac73dbd1af29',member='5eb23048-ed0f-47b6-bb99-724d1ac753d3';
const packet=()=>({sessionKey:'same-user',serverTime:10000,owner:true,history:[],round:{id,status:'active',revision:2,startsAt:13000,deadline:103000,members:[{id:member,nickname:'岛主',mine:true,ready:true,playing:true,online:true,count:0}],pickups:[]}});
function setup(fetch){let clock=0;const calls=[],timers=new Map(),c=createRoundClient({hallId:id,sessionKey:'same-user',now:()=>clock,fetch:async(url,options)=>{calls.push({url,options,body:options.body?JSON.parse(options.body):null});return fetch?fetch(url,options):Response.json(packet());},repeat:fn=>{timers.set(1,fn);return 1},cancel:id=>timers.delete(id)});return{c,calls,timers,advance(ms){clock+=ms;}};}
test('a hall without prior rounds loads as ready and can open its first lobby',async()=>{const f=setup(async()=>Response.json({...packet(),round:null}));assert.equal(await f.c.refresh(),true);assert.equal(f.c.snapshot().status,'ready');assert.equal(f.c.snapshot().round,null);f.c.dispose();});
test('round clock follows server time and reports confirmation until the server finalizes',async()=>{const f=setup();await f.c.refresh();assert.equal(roundPhase(f.c.snapshot().round,f.c.time()),'countdown');f.advance(3000);assert.equal(roundPhase(f.c.snapshot().round,f.c.time()),'playing');f.advance(90000);assert.equal(roundPhase(f.c.snapshot().round,f.c.time()),'confirming');assert.equal(f.c.snapshot().round.status,'active');f.c.dispose();});
test('collection sends round/session/slot, never client coordinates, with no optimistic score',async()=>{let resolve;const f=setup(async(u,o)=>o.method==='GET'?Response.json(packet()):new Promise(r=>resolve=r));await f.c.refresh();const p=f.c.collect(0);assert.equal(f.c.snapshot().round.pickups.length,0);assert.equal(f.c.snapshot().busy,true);assert.deepEqual(f.calls.at(-1).body,{sessionKey:'same-user',action:'collect',roundId:id,slot:0});resolve(Response.json(packet()));await p;f.c.dispose();});
test('ambiguous writes retain confirmed score and recover through a normal read',async()=>{let broken=false;const f=setup(async()=>{if(broken)throw Error();return Response.json(packet());});await f.c.refresh();broken=true;assert.equal(await f.c.collect(0),false);assert.equal(f.c.snapshot().status,'offline');assert.deepEqual(f.c.snapshot().round.pickups,[]);broken=false;await f.c.refresh();assert.equal(f.c.snapshot().status,'ready');f.c.dispose();});
test('an HTML 401 clears the active round and stops subsequent collection requests',async()=>{
 let denied=false;
 const f=setup(async()=>denied
  ?new Response('<h1>Unauthorized</h1>',{status:401,headers:{'Content-Type':'text/html'}})
  :Response.json(packet()));
 try{
  assert.equal(await f.c.refresh(),true);
  denied=true;
  assert.equal(await f.c.refresh(),false);
  const state=f.c.snapshot();
  assert.equal(state.status,'signed-out');
  assert.equal(state.round,null);
  assert.deepEqual(state.history,[]);
  assert.match(state.message,/登录/);
  const before=f.calls.length;
  assert.equal(await f.c.collect(0),false);
  assert.equal(f.calls.length,before);
 }finally{f.c.dispose();}
});
test('a changed identity clears round data and stops subsequent operations',async()=>{const f=setup(async()=>Response.json({...packet(),sessionKey:'other-user'}));await f.c.refresh();assert.equal(f.c.snapshot().status,'account_changed');assert.equal(f.c.snapshot().round,null);const count=f.calls.length;await f.c.collect(0);await f.c.refresh();assert.equal(f.calls.length,count);f.c.dispose();});
test('revocation and disposal prevent an in-flight response from restoring a round',async()=>{let finish;const f=setup(async()=>new Promise(r=>finish=r));const p=f.c.refresh();f.c.lock('访问结束');finish(Response.json(packet()));await p;assert.equal(f.c.snapshot().status,'locked');assert.equal(f.c.snapshot().round,null);f.c.startPolling();f.c.dispose();assert.equal(f.timers.size,0);});
test('an uncertain create retry reuses its operation ID',async()=>{let broken=true;const f=setup(async()=>{if(broken)throw Error();return Response.json({...packet(),round:{...packet().round,status:'lobby'}});});await f.c.create();broken=false;await f.c.create();assert.equal(f.calls[0].body.operationId,f.calls[1].body.operationId);f.c.dispose();});
test('a queued create observes the round at dispatch and retains its ID until another round is seen',async t=>{
 const before=packet().round;
 let current={...before,status:'cancelled'},hold=false,finishPoll;
 const f=setup(async(_url,options)=>{
  if(options.method==='POST')throw new TypeError('No response to create');
  if(hold)return new Promise(resolve=>{finishPoll=()=>resolve(Response.json({...packet(),round:current}));});
  return Response.json({...packet(),round:current});
 });
 t.after(()=>f.c.dispose());
 assert.equal(await f.c.refresh(),true);
 hold=true;
 const poll=f.c.refresh(),queued=f.c.create();
 assert.equal(f.calls.filter(call=>call.body).length,0);
 current={...current,id:'aa0c7c54-b05b-48e9-8ef2-f9ac85befc5f'};
 hold=false;
 finishPoll();
 assert.equal(await poll,true);
 assert.equal(await queued,false);
 assert.equal(await f.c.refresh(),true);
 assert.equal(await f.c.create(),false);
 const createIds=()=>f.calls.filter(call=>call.body).map(call=>call.body.operationId);
 assert.equal(createIds()[0],createIds()[1]);
 current=null;
 assert.equal(await f.c.refresh(),true);
 assert.equal(await f.c.create(),false);
 assert.equal(createIds()[1],createIds()[2]);
 current={...before,status:'cancelled',id:'95a411f8-a6d5-4564-8a9c-32cf221644d5'};
 assert.equal(await f.c.refresh(),true);
 assert.equal(await f.c.create(),false);
 assert.notEqual(createIds()[2],createIds()[3]);
});
test('one user action waits behind a poll instead of being silently dropped',async()=>{let finish,hold=false;const f=setup(async(u,o)=>hold&&o.method==='GET'?new Promise(r=>finish=r):Response.json(packet()));await f.c.refresh();hold=true;const read=f.c.refresh(),write=f.c.collect(0);assert.equal(f.calls.filter(c=>c.body).length,0);finish(Response.json(packet()));await read;assert.equal(await write,true);assert.equal(f.calls.at(-1).body.slot,0);f.c.dispose();});
test('a queued pickup rechecks admission immediately before transport',async t=>{
 let finish,hold=false,near=true,checks=0;
 const f=setup(async(_url,options)=>hold&&options.method==='GET'
  ? new Promise(resolve=>{finish=resolve;})
  : Response.json(packet()));
 t.after(()=>f.c.dispose());
 await f.c.refresh();
 const admitted=()=>{checks++;return near;};
 hold=true;
 const read=f.c.refresh(),pickup=f.c.collect(0,admitted);
 assert.equal(checks,0);
 near=false;
 finish(Response.json(packet()));
 await read;
 assert.equal(await pickup,false);
 assert.equal(checks,1);
 assert.equal(f.calls.filter(call=>call.body).length,0);
 hold=false;
 near=true;
 assert.equal(await f.c.collect(0,admitted),true);
 assert.equal(checks,2);
 assert.deepEqual(f.calls.filter(call=>call.body).map(call=>call.body),[{sessionKey:'same-user',action:'collect',roundId:id,slot:0}]);
});
test('revocation releases a queued action without sending it',async()=>{let finish;const f=setup(async()=>new Promise(r=>finish=r));const read=f.c.refresh(),write=f.c.collect(0);f.c.lock('结束');finish(Response.json(packet()));await read;assert.equal(await write,false);assert.equal(f.calls.length,1);f.c.dispose();});
test('invalid duplicate pickups cannot become a playable round',async()=>{const v=packet();v.round.pickups=[{slot:0,id:member},{slot:0,id:member}];const f=setup(async()=>Response.json(v));await f.c.refresh();assert.equal(f.c.snapshot().status,'offline');assert.equal(f.c.snapshot().round,null);f.c.dispose();});
test('a stale revision cannot rewind confirmed contributions',async()=>{let revision=3;const f=setup(async()=>Response.json({...packet(),round:{...packet().round,revision}}));await f.c.refresh();revision=2;await f.c.refresh();assert.equal(f.c.snapshot().round.revision,3);f.c.dispose();});
test('context and guidance require a live round, roster eligibility and remaining personal capacity',()=>{const state={status:'ready',busy:false,round:packet().round};assert.equal(roundContext(state,ROUND_SHELLS[0],13000).id,'coop:shell:0');assert.equal(roundContext(state,ROUND_SHELLS[0],12999),null);assert.equal(roundContext({...state,status:'offline'},ROUND_SHELLS[0],13000),null);state.round.pickups.push({slot:0,id:member});assert.equal(roundContext(state,ROUND_SHELLS[0],13000),null);assert.notEqual(roundTarget(state,ROUND_SHELLS[0],13000).slot,0);state.round.members[0].count=4;assert.equal(roundTarget(state,ROUND_SHELLS[1],13000),null);assert.equal(roundContext(state,ROUND_SHELLS[1],13000),null);});
test('all six shells are reachable from the original spawn without occupying architecture',()=>{const obstacles=Object.keys(ARCHITECTURE).flatMap(modelObstacles);for(const p of ROUND_SHELLS){assert.equal(isBlocked(p.x,p.z,obstacles),false,JSON.stringify(p));assert.ok(findWalkRoute(START,p,obstacles).length>0,JSON.stringify(p));}});
