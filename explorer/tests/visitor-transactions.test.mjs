import test from 'node:test';
import assert from 'node:assert/strict';
import {KEYS,readVisitor,readJourney,readProgress,createVisitorArchive,restoreVisitorArchive,writeJourneyActions,markVisited,saveQuality} from '../dist/visitor-data.mjs';
import {createJourneySession} from '../dist/visitor-session.mjs';
import {memoryOptions,memoryDatabase} from './visitor-fixture.mjs';
import {chapterStatus} from '../dist/journey-model.mjs';
const storage=()=>{const data=new Map();return{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}};
const archive=s=>createVisitorArchive(s,new Date('2026-11-08T00:00:00Z'),memoryOptions(s));
const write=(s,actions,extra={})=>writeJourneyActions(s,actions,{...memoryOptions(s),...extra});
const restore=(s,value)=>restoreVisitorArchive(s,value,memoryOptions(s));
const event=(type,values={})=>({type,...values});

test('first commit migrates all legacy fields together, retains old entries and excludes private drafts',async()=>{
 const s=storage();s.setItem(KEYS.progress,JSON.stringify({done:['about'],notes:[{id:'a',title:'便笺'}],active:true}));s.setItem(KEYS.records,JSON.stringify({route:3,hunt:42,memory:5}));s.setItem(KEYS.visited,'["garden"]');s.setItem(KEYS.quality,'lite');s.setItem('blue-isle-content-draft-v1','private biography');
 const before=s.getItem(KEYS.progress);await write(s,[event('read',{place:'work'})]);
 const value=readVisitor(s);assert.equal(value.revision,1);assert.equal(value.quality,'lite');assert.deepEqual(value.visited,['garden']);assert.deepEqual(value.journey.records,{route:3,hunt:42,memory:5});assert.ok(value.journey.flags.includes('work'));assert.equal(s.getItem(KEYS.progress),before);assert.ok(!JSON.stringify(memoryDatabase(s).value).includes('private biography'));
});
test('queued game intents preserve each best score and append distinct progress rather than stale snapshots',async()=>{
 const s=storage();await Promise.all([write(s,[event('game',{game:'hunt',score:40}),event('stamp',{stamp:'about'})]),write(s,[event('game',{game:'memory',score:4}),event('stamp',{stamp:'work'})]),write(s,[event('game',{game:'hunt',score:60}),event('game',{game:'route',score:3})])]);
 const state=readVisitor(s);assert.equal(state.revision,3);assert.deepEqual(state.journey.records,{hunt:40,memory:4,route:3});assert.deepEqual(new Set(state.journey.stamps),new Set(['about','work']));assert.equal(chapterStatus(state.journey,'island-games').complete,true);
});
test('one transaction replaces all archive fields and the original v2 download remains compatible',async()=>{
 const a=storage(),b=storage();await write(a,[event('read',{place:'about'}),event('game',{game:'route',score:2}),event('stamp',{stamp:'grove'})]);await markVisited(a,'garden',memoryOptions(a));await saveQuality(a,'standard',memoryOptions(a));
 const savedArchive=await archive(a);await restore(b,JSON.parse(JSON.stringify(savedArchive)));assert.equal(memoryDatabase(b).writes,1);assert.equal(savedArchive.schemaVersion,2);assert.deepEqual((await archive(b)).journey,savedArchive.journey);assert.deepEqual(readProgress(b),savedArchive.progress);assert.deepEqual(readVisitor(b).visited,['garden']);assert.equal(readVisitor(b).quality,'standard');
});
test('quota failure leaves the old whole snapshot and every unrelated key unchanged',async()=>{
 const s=storage();await write(s,[event('read',{place:'about'})]);s.setItem('private','untouched');const db=memoryDatabase(s),before=JSON.stringify(db.value);db.fail=true;await assert.rejects(write(s,[event('read',{place:'work'})]),/quota/);await assert.rejects(restore(s,await archive(storage())),/quota/);assert.equal(JSON.stringify(memoryDatabase(s).value),before);assert.equal(s.getItem('private'),'untouched');db.fail=false;await write(s,[event('rest')]);assert.ok(readVisitor(s).journey.flags.includes('rest'));
});
test('restore invalidates all already queued old-generation intents and permits fresh operations',async()=>{
 const s=storage(),a=storage();await write(s,[event('read',{place:'about'})]);await write(a,[event('game',{game:'route',score:1})]);const generation=readVisitor(s).generation;
 const restored=restore(s,await archive(a)),stale=write(s,[event('game',{game:'memory',score:4}),event('read',{place:'work'})],{expectedGeneration:generation});await restored;await assert.rejects(stale,{code:'VISITOR_REPLACED'});assert.deepEqual(readVisitor(s).journey.records,{route:1});assert.ok(!readVisitor(s).journey.flags.includes('about'));await write(s,[event('read',{place:'work'})]);assert.ok(readVisitor(s).journey.flags.includes('work'));
});
test('two restore commands serialize in order, do not combine archives, and change generation each time',async()=>{
 const s=storage(),a=storage(),b=storage();await write(a,[event('read',{place:'about'})]);await write(b,[event('read',{place:'work'})]);const [first,last]=await Promise.all([restore(s,await archive(a)),restore(s,await archive(b))]);assert.notEqual(first.generation,last.generation);assert.deepEqual(readVisitor(s).journey.flags,['work']);assert.equal(readVisitor(s).revision,2);
});
test('old pages cannot resurrect legacy scores after a new snapshot or explicit restore',async()=>{
 const s=storage();await write(s,[event('game',{game:'route',score:1})]);s.setItem(KEYS.records,'{"route":3,"memory":4}');assert.deepEqual((await archive(s)).records,{route:1});await restore(s,await archive(storage()));assert.deepEqual((await archive(s)).records,{});assert.equal(s.getItem(KEYS.records),'{"route":3,"memory":4}');
});
test('future, malformed and overflow snapshots are preserved, including during archive restore',async()=>{
 const valid=storage();await write(valid,[]);const good=readVisitor(valid),savedArchive=await archive(valid);
 for(const raw of ['{broken',JSON.stringify({...good,schemaVersion:99}),JSON.stringify({...good,revision:0}),JSON.stringify({...good,journey:{...good.journey,contentVersion:99}}),JSON.stringify({...good,revision:Number.MAX_SAFE_INTEGER})]){
  const s=storage();memoryDatabase(s).value=raw==='{broken'?{format:'broken'}:JSON.parse(raw);await assert.rejects(write(s,[event('rest')]));await assert.rejects(restore(s,savedArchive));assert.deepEqual(memoryDatabase(s).value,raw==='{broken'?{format:'broken'}:JSON.parse(raw));
 }
});
test('invalid archive fails before acquiring a lock or changing any entry',async()=>{
 const s=storage();s.setItem(KEYS.records,'original');for(const value of [{format:'blue-isle-visitor-save',schemaVersion:99},{format:'blue-isle-visitor-save',schemaVersion:1}])await assert.rejects(restoreVisitorArchive(s,value,{runTransaction:()=>{throw Error('must not acquire')}}));assert.equal(s.getItem(KEYS.records),'original');assert.equal(s.getItem(KEYS.snapshot),null);
});
test('optimistic failed actions survive unrelated updates and are retried before export',async()=>{
 const s=storage();let failing=true;const session=createJourneySession({storage:s,save:(s,a,o)=>failing?Promise.reject(Error('quota')):write(s,a,o)});session.dispatch(event('game',{game:'memory',score:4}));await assert.rejects(session.flush(),/quota/);assert.equal(session.snapshot().state.records.memory,4);assert.equal(readVisitor(s).journey.records.memory,undefined);await saveQuality(s,'lite',memoryOptions(s));session.sync(readJourney(s));assert.equal(session.snapshot().state.records.memory,4);failing=false;session.dispatch(event('read',{place:'about'}));await session.flush();assert.equal(session.snapshot().unsaved,false);assert.equal((await archive(s)).records.memory,4);assert.ok(readVisitor(s).journey.flags.includes('about'));
});
test('restore discards unsaved old actions in the optimistic view instead of resurrecting them',async()=>{
 const s=storage();const session=createJourneySession({storage:s,save:()=>Promise.reject(Error('quota'))});session.dispatch(event('game',{game:'memory',score:4}));await assert.rejects(session.flush());await restore(s,await archive(storage()));session.sync(readJourney(s));assert.deepEqual(session.snapshot().state.records,{});assert.equal(session.snapshot().unsaved,false);
});
test('chapter selection, stop, and replay actions preserve per-page intent order',async()=>{
 const s=storage();const session=createJourneySession({storage:s,save:write});session.dispatch(event('select',{chapter:'island-games'}));session.dispatch(event('start'));session.dispatch(event('game',{game:'memory',score:4}));session.dispatch(event('stop'));await session.flush();const state=readVisitor(s).journey;assert.equal(state.chapter,'island-games');assert.equal(state.active,false);assert.equal(state.records.memory,4);
});

test('a file backup can include pending score and replay/notes while the database remains unchanged',async()=>{
 const s=storage();await write(s,[event('note',{note:{id:'a',title:'海风',text:'留给自己的话'}}),event('read',{place:'about'}),event('read',{place:'work'}),event('rest'),event('photo'),event('start')]);
 const session=createJourneySession({storage:s,save:()=>Promise.reject(Error('quota'))});session.dispatch(event('game',{game:'memory',score:4}));await assert.rejects(session.flush());const pending=await session.prepareBackup();
 const saved=await createVisitorArchive(s,new Date(),{...memoryOptions(s),...pending,visited:['garden'],quality:'standard'});assert.equal(saved.records.memory,4);assert.equal(saved.quality,'standard');assert.deepEqual(saved.visited,['garden']);assert.equal(readVisitor(s).quality,'auto');assert.equal(readVisitor(s).journey.records.memory,undefined);assert.equal(saved.journey.notes[0].text,'留给自己的话');assert.equal(saved.journey.replay.chapter,'first-steps');
 const restored=storage();await restore(restored,saved);assert.deepEqual((await archive(restored)).journey,saved.journey);
});

test('a backup ignores old pending actions if another page restores between preparation and download',async()=>{
 const s=storage();const pending={actions:[event('game',{game:'memory',score:4})],expectedGeneration:readVisitor(s).generation};await restore(s,await archive(storage()));const saved=await createVisitorArchive(s,new Date(),{...memoryOptions(s),...pending});assert.deepEqual(saved.records,{});
});
