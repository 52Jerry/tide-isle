import {CHAPTERS,STAMPS,TASK_IDS} from './adventure-data.mjs?v=assets-v4312';
import {bestRecords,normalizeGameRecords} from './game-records.mjs?v=assets-v4312';
export const JOURNEY_VERSION=1;
export const JOURNEY_CONTENT_VERSION=1;
const unique=(values,allowed)=>[...new Set(Array.isArray(values)?values:[])].filter(v=>allowed.includes(v));
const text=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
export function normalizeJourney(raw,{progress={},records={}}={}){
 if(raw&&raw.schemaVersion!==JOURNEY_VERSION)throw new Error('本机漫游记录来自不支持的版本，当前版本不会覆盖它。');
 if(raw&&raw.contentVersion!==undefined&&raw.contentVersion!==JOURNEY_CONTENT_VERSION)throw new Error('本机漫游记录使用不同的章节版本，当前版本不会覆盖它。');
 records=bestRecords(raw?.records,records);
 const flags=unique(raw?.flags??progress.done,TASK_IDS.filter(id=>!id.startsWith('stamp:')));
 for(const game of ['hunt','memory','route'])if(Number.isFinite(records[game])&&records[game]>0&&!flags.includes('game:'+game))flags.push('game:'+game);
 const notes=new Map();for(const note of Array.isArray(raw?.notes??progress.notes)?raw?.notes??progress.notes:[]){const id=text(note?.id,40),title=text(note?.title,100);if(id&&title)notes.set(id,{id,title,text:text(note.text,500)});}
 if(notes.size&&!flags.includes('note'))flags.push('note');
 const chapter=CHAPTERS.some(c=>c.id===raw?.chapter)?raw.chapter:'first-steps';
 let replay=null;if(raw?.replay&&raw.replay.chapter===chapter)replay={chapter,done:unique(raw.replay.done,CHAPTERS.find(c=>c.id===chapter).tasks.map(t=>t.id))};
 return{schemaVersion:JOURNEY_VERSION,contentVersion:JOURNEY_CONTENT_VERSION,chapter,active:raw?raw.active===true:progress.active===true,flags,stamps:unique(raw?.stamps,STAMPS.map(s=>s.id)),notes:[...notes.values()].slice(-12),records,replay};
}
export const taskComplete=(state,task)=>task.stamp?state.stamps.includes(task.stamp):state.flags.includes(task.id);
export function chapterStatus(state,id,{replay=false}={}){const chapter=CHAPTERS.find(c=>c.id===id)||CHAPTERS[0],done=chapter.tasks.filter(t=>replay&&state.replay?.chapter===id?state.replay.done.includes(t.id):taskComplete(state,t));return{chapter,done:done.length,total:chapter.tasks.length,complete:done.length===chapter.tasks.length,current:chapter.tasks.find(t=>!done.includes(t))||null};}
export function legacyProgress(state){return{done:['about','work','note','rest','photo'].filter(id=>state.flags.includes(id)),notes:structuredClone(state.notes),active:state.active&&state.chapter==='first-steps'};}
export function createJourney(initial){
 let state=normalizeJourney(initial);
 const snapshot=()=>structuredClone(state);
 function select(id){if(id===state.chapter||!CHAPTERS.some(c=>c.id===id))return snapshot();state.chapter=id;state.replay=null;return snapshot();}
 function start(id=state.chapter){if(id!==state.chapter)select(id);const status=chapterStatus(state,id);if(status.complete&&(!state.replay||chapterStatus(state,id,{replay:true}).complete))state.replay={chapter:id,done:[]};state.active=true;return snapshot();}
 function stop(){
  state.active=false;
  if(state.replay&&chapterStatus(state,state.chapter,{replay:true}).complete)state.replay=null;
  return snapshot();
 }
 function record(event){
  const before=new Set(CHAPTERS.filter(c=>chapterStatus(state,c.id).complete).map(c=>c.id));let id=null;
  const replay=state.active?state.replay:null;
  if(event.type==='read'&&['about','work'].includes(event.place))id=event.place;
  if(event.type==='note'&&event.note){
   const note={id:text(event.note.id,40),title:text(event.note.title,100),text:text(event.note.text,500)};
   if(note.id&&note.title){
    // Re-reading a saved note counts for this round without changing the archive.
    const reread=replay?.chapter==='first-steps'&&state.notes.some(n=>n.id===note.id);
    if(!reread){state.notes=state.notes.filter(n=>n.id!==note.id);state.notes.push(note);state.notes=state.notes.slice(-12);}
    id='note';
   }
  }
  if(event.type==='rest'||event.type==='photo')id=event.type;
  if(event.type==='game'&&Object.hasOwn(normalizeGameRecords({[event.game]:event.score}),event.game)){id='game:'+event.game;state.records=bestRecords(state.records,{[event.game]:event.score});}
  if(event.type==='stamp'&&STAMPS.some(s=>s.id===event.stamp)){if(!state.stamps.includes(event.stamp))state.stamps.push(event.stamp);id='stamp:'+event.stamp;}
  if(id&&!id.startsWith('stamp:')&&!state.flags.includes(id))state.flags.push(id);
  if(id&&replay&&CHAPTERS.find(c=>c.id===replay.chapter).tasks.some(t=>t.id===id)&&!replay.done.includes(id))replay.done.push(id);
  return{state:snapshot(),completed:CHAPTERS.filter(c=>!before.has(c.id)&&chapterStatus(state,c.id).complete).map(c=>c.id)};
 }
 return{snapshot,select,start,record,stop,status:()=>chapterStatus(state,state.chapter,{replay:true})};
}
