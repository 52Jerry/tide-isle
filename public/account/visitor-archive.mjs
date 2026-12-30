// Pure validation snapshot from published source 775ee06b55c155ff8f0e0e1e1b6259b1fe771f9b.
import {normalizeGameRecords as normalizeRecords} from './shared/game-records.mjs';
import {normalizeJourney,legacyProgress} from './shared/journey-model.mjs';
export const PLACE_IDS=['about','work','garden','lighthouse','grove','observatory'];
const STEP_IDS=['about','work','note','rest','photo'];
const string=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
export function normalizeProgress(value){const notes=new Map();for(const note of Array.isArray(value?.notes)?value.notes:[]){const id=string(note?.id,40),title=string(note?.title,100);if(id&&title)notes.set(id,{id,title,text:string(note.text,500)});}return{done:[...new Set(Array.isArray(value?.done)?value.done:[])].filter(id=>STEP_IDS.includes(id)),notes:[...notes.values()].slice(0,12),active:value?.active===true};}
export const normalizeVisited=value=>[...new Set(Array.isArray(value)?value:[])].filter(id=>PLACE_IDS.includes(id));
const quality=value=>['standard','lite','auto'].includes(value)?value:'auto';
function journey(value){
 const state=normalizeJourney(value);
 if(!value||!Array.isArray(value.flags)||!Array.isArray(value.stamps)||!Array.isArray(value.notes)||typeof value.active!=='boolean'||typeof value.chapter!=='string'||value.records!==undefined&&(!value.records||typeof value.records!=='object'||Array.isArray(value.records)))throw new Error('本机记录结构不完整，当前版本会保留原文件，不自动覆盖。');
 return state;
}
export function validateVisitorArchive(value){
 if(!value||value.format!=='blue-isle-visitor-save'||![1,2].includes(value.schemaVersion))throw new Error('不支持这个存档格式或版本。');
 if(!value.progress||!Array.isArray(value.progress.done)||!Array.isArray(value.progress.notes)||typeof value.progress.active!=='boolean'||!value.records||typeof value.records!=='object'||Array.isArray(value.records)||!Array.isArray(value.visited))throw new Error('存档内容不完整。');
 if(value.schemaVersion===2)journey(value.journey);
 const records=normalizeRecords(value.records),state=normalizeJourney(value.schemaVersion===2?value.journey:null,{progress:normalizeProgress(value.progress),records});
 return{format:value.format,schemaVersion:2,progress:legacyProgress(state),journey:state,records:state.records,visited:normalizeVisited(value.visited),quality:quality(value.quality)};
}
