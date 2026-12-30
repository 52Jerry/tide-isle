import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createBoardCheckpoints} from '../dist/board-checkpoints.mjs';

function fakeStorage(){
 const values=new Map();
 return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
}

test('local boards survive a new controller under the same save generation and remain separate',()=>{
 const storage=fakeStorage(),options={storage,generation:'guest-save'},first=createBoardCheckpoints(options);
 first.write('memory',{moves:1});
 first.write('route',{moves:2});
 const fresh=createBoardCheckpoints(options);
 assert.deepEqual(fresh.read('memory'),{moves:1});
 assert.deepEqual(fresh.read('route'),{moves:2});
 assert.equal(createBoardCheckpoints({storage,generation:'other-save'}).read('memory'),null);
 fresh.write('memory',null);
 assert.equal(first.read('memory'),null);
 assert.deepEqual(first.read('route'),{moves:2});
});

test('finishing an older board keeps a newer checkpoint, and storage failure does not reject play',()=>{
 const storage=fakeStorage(),options={storage,generation:'guest-save'},first=createBoardCheckpoints(options),second=createBoardCheckpoints(options);
 first.write('route',{moves:5});
 assert.deepEqual(second.read('route'),{moves:5});
 second.write('route',{moves:7});
 first.write('route',null);
 assert.deepEqual(second.read('route'),{moves:7});
 const stale=createBoardCheckpoints({...options,isCurrent:()=>false});
 stale.write('route',{moves:8});
 assert.deepEqual(second.read('route'),{moves:7});
 const blocked=createBoardCheckpoints({...options,storage:{getItem(){throw Error('denied');},setItem(){throw Error('denied');}}});
 assert.equal(blocked.read('route'),null);
 assert.doesNotThrow(()=>blocked.write('route',{moves:9}));
});
