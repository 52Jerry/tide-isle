import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeProgress,normalizeRecords,normalizeVisited,createVisitorArchive,restoreVisitorArchive,KEYS,readProgress} from '../dist/visitor-data.mjs';
const storage=()=>{const values=new Map();return{getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,String(value)),removeItem:key=>values.delete(key)}};
test('corrupt and duplicated progress cannot inflate completion or introduce invalid steps',()=>{assert.deepEqual(normalizeProgress({done:['about','about','unknown',{},'photo'],active:'yes',notes:[{id:'a',title:'old'},{id:'a',title:'new'},{}]}),{done:['about','photo'],active:false,notes:[{id:'a',title:'new',text:''}]});assert.deepEqual(readProgress(null),{done:[],notes:[],active:false});});
test('game records reject non-finite, negative and fractional memory values',()=>{assert.deepEqual(normalizeRecords({hunt:Infinity,memory:4.5}),{});assert.deepEqual(normalizeRecords({hunt:.8,memory:4,unknown:1}),{hunt:.8,memory:4});assert.deepEqual(normalizeVisited(['about','about','lighthouse','invalid']),['about','lighthouse']);});
