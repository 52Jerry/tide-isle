import test from 'node:test';import assert from 'node:assert/strict';
import {normalizeJourney,createJourney,chapterStatus,legacyProgress} from '../dist/journey-model.mjs';
import {readJourney,writeJourneyActions,createVisitorArchive,restoreVisitorArchive,KEYS} from '../dist/visitor-data.mjs';
import {memoryOptions} from './visitor-fixture.mjs';
const storage=()=>{const data=new Map();return{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}};
const first={done:['about','work','note','rest','photo'],active:true,notes:[{id:'blank',title:'留白',text:'已收藏的便笺'}]};
test('legacy five-step completion, collected notes and game records migrate without forced repetition',()=>{const state=normalizeJourney(null,{progress:first,records:{hunt:44,memory:5}});assert.equal(chapterStatus(state,'first-steps').complete,true);assert.equal(chapterStatus(state,'island-games').done,2);assert.equal(state.notes[0].text,'已收藏的便笺');assert.deepEqual(legacyProgress(state),first);});
test('replaying and resuming preserve original achievements, notes and stamps',()=>{const state=normalizeJourney(null,{progress:first});state.stamps=['about'];const engine=createJourney(state);engine.start();assert.equal(engine.status().done,0);engine.record({type:'read',place:'about'});engine.start();assert.equal(engine.status().done,1);for(const event of [{type:'read',place:'work'},{type:'note',note:first.notes[0]},{type:'rest'},{type:'photo'}])assert.deepEqual(engine.record(event).completed,[]);assert.equal(engine.status().complete,true);assert.equal(chapterStatus(engine.snapshot(),'first-steps').complete,true);assert.deepEqual(engine.snapshot().stamps,['about']);assert.equal(engine.snapshot().notes[0].text,'已收藏的便笺');engine.stop();assert.equal(engine.snapshot().replay,null);});
test('an unfinished chapter replay resumes from its saved objective after a free stroll',async()=>{
 const s=storage(),options=memoryOptions(s);
 s.setItem(KEYS.journey,JSON.stringify(normalizeJourney({schemaVersion:1,chapter:'island-games',records:{hunt:12,memory:6,route:3}})));
 await writeJourneyActions(s,[{type:'start'},{type:'game',game:'hunt',score:10},{type:'stop'}],options);
 await writeJourneyActions(s,[{type:'game',game:'memory',score:4}],options);

 const archive=await createVisitorArchive(s,new Date(),options);
 assert.equal(archive.journey.active,false);
 assert.deepEqual(archive.journey.replay,{chapter:'island-games',done:['game:hunt']});
 assert.equal(archive.records.memory,4);
 assert.equal(chapterStatus(archive.journey,'island-games').complete,true);

 const restored=storage(),restoreOptions=memoryOptions(restored);
 await restoreVisitorArchive(restored,archive,restoreOptions);
 const resumed=await writeJourneyActions(restored,[{type:'start'}],restoreOptions);
 const engine=createJourney(resumed.journey);
 assert.equal(resumed.journey.active,true);
 assert.equal(engine.status().done,1);
 assert.equal(engine.status().current.game,'memory');
 engine.record({type:'game',game:'memory',score:4});
 assert.equal(engine.status().current.game,'route');
 engine.record({type:'game',game:'route',score:3});
 assert.equal(engine.status().complete,true);
 engine.stop();
 engine.start();
 assert.equal(engine.status().current.game,'hunt');
});
test('an explicit chapter start is a single save and keeps collections and records',async()=>{
 const s=storage(),options=memoryOptions(s);
 const initial=normalizeJourney({schemaVersion:1,chapter:'island-games',active:true,
  replay:{chapter:'island-games',done:['game:hunt']},records:{hunt:23,memory:6,route:3},
  stamps:['garden'],notes:first.notes});
 s.setItem(KEYS.journey,JSON.stringify(initial));
 const continued=await writeJourneyActions(s,[{type:'start',chapter:'island-games'}],options);
 assert.deepEqual(continued.journey,initial);
 assert.equal(continued.revision,1);
 const switched=await writeJourneyActions(s,[{type:'start',chapter:'coast-stamps'}],options);
 assert.equal(switched.revision,continued.revision+1);
 assert.equal(switched.journey.chapter,'coast-stamps');
 assert.equal(switched.journey.active,true);
 assert.equal(switched.journey.replay,null);
 assert.deepEqual(switched.journey.records,initial.records);
 assert.deepEqual(switched.journey.stamps,initial.stamps);
 assert.deepEqual(switched.journey.notes,initial.notes);
 const lateStop=await writeJourneyActions(s,[{type:'stop',chapter:'island-games'}],
  {...options,expectedGeneration:continued.generation});
 assert.deepEqual(lateStop.journey,switched.journey);
 const stopped=await writeJourneyActions(s,[{type:'stop',chapter:'coast-stamps'}],options);
 assert.equal(stopped.journey.active,false);
});
test('re-reading a saved garden note advances replay without replacing or moving the archived note',()=>{
 const notes=[...first.notes,{id:'start',title:'以前保存的标题',text:'以前保存的正文'}];
 const engine=createJourney(normalizeJourney(null,{progress:{...first,notes}}));
 engine.start();
 engine.record({type:'read',place:'about'});
 engine.record({type:'read',place:'work'});
 assert.equal(engine.status().current.id,'note');
 engine.record({type:'note',note:{id:'blank',title:'新版标题',text:'新版正文'}});
 assert.equal(engine.status().current.id,'rest');
 assert.deepEqual(engine.snapshot().notes,notes);
});
test('stamp collection is idempotent, invalid stamps do not count, and chapters can complete independently',()=>{const engine=createJourney(normalizeJourney(null));engine.record({type:'stamp',stamp:'unknown'});assert.equal(engine.snapshot().stamps.length,0);for(const stamp of ['about','work','garden','lighthouse','grove','observatory']){engine.record({type:'stamp',stamp});engine.record({type:'stamp',stamp});}assert.equal(engine.snapshot().stamps.length,6);assert.equal(chapterStatus(engine.snapshot(),'coast-stamps').complete,true);assert.equal(chapterStatus(engine.snapshot(),'first-steps').complete,false);});
test('future and malformed local journey records remain untouched',async()=>{for(const raw of ['{broken',JSON.stringify({schemaVersion:1}),JSON.stringify({schemaVersion:99}),JSON.stringify({schemaVersion:1,contentVersion:99})]){const s=storage();s.setItem(KEYS.journey,raw);assert.equal(readJourney(s).readOnly,true);await assert.rejects(writeJourneyActions(s,[],memoryOptions(s)));await assert.rejects(createVisitorArchive(s,new Date(),memoryOptions(s)));assert.equal(s.getItem(KEYS.journey),raw);}});
test('v1 visitor archives upgrade to v2 while retaining their original progress and records',async()=>{const s=storage(),old={format:'blue-isle-visitor-save',schemaVersion:1,progress:first,records:{hunt:55,memory:4},visited:['about','garden'],quality:'lite'};await restoreVisitorArchive(s,old,memoryOptions(s));const archive=await createVisitorArchive(s,new Date(),memoryOptions(s));assert.equal(archive.schemaVersion,2);assert.deepEqual(archive.progress,first);assert.equal(chapterStatus(archive.journey,'first-steps').complete,true);assert.equal(chapterStatus(archive.journey,'island-games').done,2);assert.equal(archive.quality,'lite');});
test('future archive chapter versions fail before any local data changes',async()=>{const s=storage(),archive=await createVisitorArchive(s,new Date(),memoryOptions(s));archive.journey.contentVersion=99;const before=await createVisitorArchive(s,new Date(),memoryOptions(s));await assert.rejects(restoreVisitorArchive(s,archive,memoryOptions(s)));assert.deepEqual((await createVisitorArchive(s,new Date(),memoryOptions(s))).journey,before.journey);});

test('invalid game scores cannot award chapter completion',()=>{const engine=createJourney(normalizeJourney(null));engine.record({type:'game',game:'route',score:99});assert.equal(chapterStatus(engine.snapshot(),'island-games').done,0);engine.record({type:'game',game:'route',score:2});assert.equal(chapterStatus(engine.snapshot(),'island-games').done,1);});
