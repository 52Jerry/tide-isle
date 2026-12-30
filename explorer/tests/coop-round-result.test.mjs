import test from 'node:test';
import assert from 'node:assert/strict';
import {rememberedRoundResult} from '../dist/coop-round-ui.mjs';

const cancelled={id:'played',status:'cancelled',startsAt:100,endedAt:1100,count:2};
const me={mine:true,playing:true,count:1};
const saved={...cancelled,contributors:[me,{mine:false,count:1}]};

test('a participant sees the cancelled round and their confirmed score',()=>{
 const round={...cancelled,members:[me],pickups:[{},{}]};
 assert.deepEqual(rememberedRoundResult({round,history:[]},round.id),{...cancelled,ownCount:1});
 assert.equal(rememberedRoundResult({round:{...round,members:[{...me,playing:false}]},history:[]},round.id),null);
});

test('after a new lobby opens, only the remembered played result can settle',()=>{
 const first={...saved,id:'newer',status:'complete',count:6};
 const round={id:'next',status:'lobby'};
 const state={round,history:[first,saved]};
 assert.deepEqual(rememberedRoundResult(state,saved.id),{...saved,ownCount:1});
 assert.equal(rememberedRoundResult({round,history:[first,{...saved,contributors:[{mine:false,count:2}]}]},saved.id),null);
 assert.equal(rememberedRoundResult(state,null),null);
});

test('an active round takes priority over an earlier confirmed settlement',()=>{
 const state={round:{id:'next',status:'active'},history:[saved]};
 assert.equal(rememberedRoundResult(state,saved.id),null);
 assert.deepEqual(rememberedRoundResult({...state,round:{id:'next',status:'complete'}},saved.id),{...saved,ownCount:1});
});
