import {normalizeGameRecords as normalizeRecords} from './game-records.mjs?v=assets-v4312';
import {normalizeJourney,legacyProgress,createJourney} from './journey-model.mjs?v=assets-v4312';
import {visitorTransaction} from './visitor-database.mjs?v=assets-v4312';
import {currentVisitorStorage,visitorChannel} from './visitor-workspace.mjs?v=assets-v4312';
export {normalizeRecords};
export const getStorage=currentVisitorStorage;
const commitListeners=new Set();
export function observeVisitorCommits(listener){commitListeners.add(listener);return()=>commitListeners.delete(listener);}
export const KEYS={snapshot:'blue-isle-visitor-change-v1',progress:'blue-isle-stroll-v1',records:'blue-isle-game-records-v1',visited:'blue-isle-visited-v1',quality:'blue-isle-quality-v1',journey:'blue-isle-journey-v1'};
export const VISITOR_CHANGE='blue-isle:visitor-change';
export const PLACE_IDS=['about','work','garden','lighthouse','grove','observatory'];
const STEP_IDS=['about','work','note','rest','photo'];
const string=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
export function normalizeProgress(value){const notes=new Map();for(const note of Array.isArray(value?.notes)?value.notes:[]){const id=string(note?.id,40),title=string(note?.title,100);if(id&&title)notes.set(id,{id,title,text:string(note.text,500)});}return{done:[...new Set(Array.isArray(value?.done)?value.done:[])].filter(id=>STEP_IDS.includes(id)),notes:[...notes.values()].slice(0,12),active:value?.active===true};}
export const normalizeVisited=value=>[...new Set(Array.isArray(value)?value:[])].filter(id=>PLACE_IDS.includes(id));
const quality=value=>['standard','lite','auto'].includes(value)?value:'auto';
export function parseJSON(value,fallback=null){try{return JSON.parse(value)}catch{return fallback}}
export function readStored(storage,key,fallback=null){try{return parseJSON(storage.getItem(key),fallback)}catch{return fallback}}
function journey(value){
 const state=normalizeJourney(value);
 if(!value||!Array.isArray(value.flags)||!Array.isArray(value.stamps)||!Array.isArray(value.notes)||typeof value.active!=='boolean'||typeof value.chapter!=='string'||value.records!==undefined&&(!value.records||typeof value.records!=='object'||Array.isArray(value.records)))throw new Error('本机记录结构不完整，当前版本会保留原文件，不自动覆盖。');
 return state;
}
function legacySnapshot(storage){
 if(!storage)throw new Error('当前环境无法使用本机存储，本次进度只保留在页面中。');
 const old=storage.getItem(KEYS.journey),rawJourney=old===null?null:JSON.parse(old);
 const state=rawJourney===null?normalizeJourney(null,{progress:normalizeProgress(readStored(storage,KEYS.progress)),records:normalizeRecords(readStored(storage,KEYS.records))}):normalizeJourney(journey(rawJourney),{records:normalizeRecords(readStored(storage,KEYS.records))});
 return{format:'blue-isle-local-state',schemaVersion:1,generation:'legacy',revision:0,journey:state,visited:normalizeVisited(readStored(storage,KEYS.visited)),quality:quality(storage.getItem(KEYS.quality))};
}
const cache=new Map(),failures=new Map();
function validateSnapshot(value){
 if(value?.format!=='blue-isle-local-state'||value.schemaVersion!==1)throw new Error('本机存档来自不支持的版本，当前版本不会覆盖它。');
 if(typeof value.generation!=='string'||!value.generation||value.generation.length>100||!Number.isSafeInteger(value.revision)||value.revision<1||!Array.isArray(value.visited)||!['auto','standard','lite'].includes(value.quality))throw new Error('本机存档结构不完整，当前版本不会覆盖它。');
 return{...value,journey:journey(value.journey),visited:normalizeVisited(value.visited)};
}
function remember(storage,value){const current=cache.get(storage);if(!current||value.revision>=current.revision)cache.set(storage,structuredClone(value));failures.delete(storage);}
export function readVisitor(storage){return structuredClone(cache.get(storage)||legacySnapshot(storage))}
export async function refreshVisitor(storage,options={}){
 try{const value=await (options.runTransaction||visitorTransaction)(value=>value===undefined?legacySnapshot(storage):validateSnapshot(value),{readOnly:true,workspace:storage?.visitorWorkspace});remember(storage,value);return readJourney(storage);}
 catch(error){failures.set(storage,error);throw error;}
}
export function readJourney(storage){
 try{if(failures.has(storage))throw failures.get(storage);const value=readVisitor(storage);return{state:value.journey,generation:value.generation,revision:value.revision,visited:value.visited,quality:value.quality,readOnly:false,message:''};}
 catch(error){let value;try{value=readVisitor(storage);}catch{}return{state:value?.journey||normalizeJourney(null),generation:value?.generation??null,revision:value?.revision||0,visited:value?.visited||[],quality:value?.quality||'auto',readOnly:true,message:error instanceof SyntaxError?'本机记录暂时无法解析，当前版本会保留原文件，不自动覆盖。':error.message};}
}
export function readProgress(storage){return legacyProgress(readJourney(storage).state)}
let queue=Promise.resolve();
export async function settleVisitorWrites(){await queue;}
function update(storage,change,options={}){
 const expectedGeneration=Object.hasOwn(options,'expectedGeneration')?options.expectedGeneration:readVisitor(storage).generation;
 const {runTransaction=visitorTransaction,target=globalThis.window}=options;
 const task=queue.catch(()=>{}).then(()=>runTransaction(stored=>{
  const current=stored===undefined?legacySnapshot(storage):validateSnapshot(stored);
  if(expectedGeneration!==undefined&&current.generation!==expectedGeneration){const error=new Error('另一页面已恢复存档，已更新为新的进度。请重新进行刚才的操作。');error.code='VISITOR_REPLACED';throw error;}
  if(current.revision>=Number.MAX_SAFE_INTEGER)throw new Error('本机存档版本已达上限，请先备份。');
  const next=change(structuredClone(current));next.revision=current.revision+1;
  if(storage?.visitorWorkspace&&options.source!=='account-sync')next.accountDirty=true;
  return next;
 },{workspace:storage?.visitorWorkspace}));
 queue=task.catch(()=>{});
 return task.then(value=>{
  remember(storage,value);
  for(const listener of commitListeners){try{listener({storage,value:structuredClone(value),source:options.source??'local'});}catch{/* A failed observer must not turn a committed local save into a reported failure. */}}
  if(target){
   try{storage?.setItem(KEYS.snapshot,value.generation+':'+value.revision);}catch{}
   try{const channel=new BroadcastChannel(visitorChannel(storage));channel.postMessage({v:1});channel.close();}catch{}
   setTimeout(()=>target.dispatchEvent(new Event(VISITOR_CHANGE)),0);
  }
  return value;
 });
}
export function applyJourneyActions(state,actions){
 const engine=createJourney(state);
 for(const action of actions){
  if(action.type==='select')engine.select(action.chapter);
  else if(action.type==='start')engine.start(action.chapter);
  else if(action.type==='stop'){
   // A stop queued in another tab belongs to the chapter it was showing.
   if(action.chapter===undefined||action.chapter===engine.snapshot().chapter)engine.stop();
  }else engine.record(action);
 }
 return engine.snapshot();
}
export async function writeJourneyActions(storage,actions,options){const copy=structuredClone(actions);return update(storage,current=>{current.journey=applyJourneyActions(current.journey,copy);return current;},options);}
export async function markVisited(storage,id,options){return update(storage,current=>{current.visited=normalizeVisited([...current.visited,id]);return current;},options)}
export async function saveQuality(storage,value,options){return update(storage,current=>{current.quality=quality(value);return current;},options)}
export async function createVisitorArchive(storage,now=new Date(),options={}){
 const actions=structuredClone(options.actions||[]);await refreshVisitor(storage,options);const value=readVisitor(storage);
 // A file can preserve unsaved actions after a quota failure. Never merge those
 // actions across an intervening restore, or into an unknown database format.
 if(options.expectedGeneration===value.generation){
  if(actions.length)value.journey=applyJourneyActions(value.journey,actions);
  if(Array.isArray(options.visited))value.visited=normalizeVisited([...value.visited,...options.visited]);
  if(['auto','lite','standard'].includes(options.quality))value.quality=options.quality;
 }
 return{format:'blue-isle-visitor-save',schemaVersion:2,exportedAt:now.toISOString(),progress:legacyProgress(value.journey),journey:value.journey,records:value.journey.records,visited:value.visited,quality:value.quality};
}
export function validateVisitorArchive(value){
 if(!value||value.format!=='blue-isle-visitor-save'||![1,2].includes(value.schemaVersion))throw new Error('不支持这个存档格式或版本。');
 if(!value.progress||!Array.isArray(value.progress.done)||!Array.isArray(value.progress.notes)||typeof value.progress.active!=='boolean'||!value.records||typeof value.records!=='object'||Array.isArray(value.records)||!Array.isArray(value.visited))throw new Error('存档内容不完整。');
 if(value.schemaVersion===2)journey(value.journey);
 const records=normalizeRecords(value.records),state=normalizeJourney(value.schemaVersion===2?value.journey:null,{progress:normalizeProgress(value.progress),records});
 return{format:value.format,schemaVersion:2,progress:legacyProgress(state),journey:state,records:state.records,visited:normalizeVisited(value.visited),quality:quality(value.quality)};
}
export async function restoreVisitorArchive(storage,value,options={}){const archive=validateVisitorArchive(value);return update(storage,current=>({...current,journey:archive.journey,visited:archive.visited,quality:archive.quality,generation:globalThis.crypto.randomUUID()}),{...options,expectedGeneration:undefined});}
