import {HALL_INVITE_TOKEN,HALL_UUID,hallHash} from './hall-http.mjs';

const HASH=/^[a-f0-9]{64}$/;
const INVITE_LIFETIME=7*86400000;

/** @typedef {{token:string,operationId:string,id:string,startedAt:number}} InviteDraft */
/** @typedef {{pending:InviteDraft|null,recent:InviteDraft|null}} InviteMemory */
/** @typedef {{id:string,expiresAt:number,revokedAt:number|null,uses:number,maxUses:number}} InviteRow */

/** @param {string|null} hallId @param {string|undefined} owner */
export function hallInviteKey(hallId,owner){
 return hallId&&HALL_UUID.test(hallId)&&owner&&HASH.test(owner)?'blue-isle-hall-invite-v1:'+hallId+':'+owner:null;
}

/** @returns {InviteMemory} */
export function emptyHallInvites(){return {pending:null,recent:null};}

/** @returns {Promise<InviteDraft>} */
export async function prepareHallInvite(){
 const token=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))))
  .replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
 return {token,operationId:crypto.randomUUID(),id:await hallHash(token),startedAt:Date.now()};
}

/** @returns {InviteDraft|null} */
function safeDraft(value){
 if(!value||typeof value.token!=='string'||typeof value.operationId!=='string'||typeof value.id!=='string'||
    !HALL_INVITE_TOKEN.test(value.token)||!HALL_UUID.test(value.operationId)||!HASH.test(value.id)||
    !Number.isSafeInteger(value.startedAt)||value.startedAt<0)return null;
 const {token,operationId,id,startedAt}=value;
 return {token,operationId,id,startedAt};
}

function session(){
 try{return typeof window==='undefined'?null:window.sessionStorage;}
 catch{return null;}
}

/** @param {string} key @returns {InviteMemory} */
export function readHallInvites(key,storage=session()){
 try{
  const value=JSON.parse(storage?.getItem(key)??'null');
  return {pending:safeDraft(value?.pending),recent:safeDraft(value?.recent)};
 }catch{return emptyHallInvites();}
}

/** @param {string} key @param {InviteMemory} value */
export function writeHallInvites(key,value,storage=session()){
 try{
  if(value.pending||value.recent)storage?.setItem(key,JSON.stringify(value));
  else storage?.removeItem(key);
 }catch{ /* Keep the in-memory draft when browser storage is denied. */ }
}

/** @param {InviteMemory} memory @param {InviteRow[]} rows */
export function reconcileHallInvites(memory,rows,now=Date.now()){
 const valid=row=>row&&row.revokedAt===null&&row.expiresAt>now&&row.uses<row.maxUses;
 let {pending,recent}=memory;
 if(recent&&!valid(rows.find(row=>row.id===recent?.id)))recent=null;
 if(pending){
  const acknowledged=rows.find(row=>row.id===pending?.id);
  // The owner snapshot can confirm a request even if its POST reply was lost.
  if(valid(acknowledged))recent=pending;
  if(acknowledged||pending.startedAt+INVITE_LIFETIME<=now)pending=null;
 }
 return pending===memory.pending&&recent===memory.recent?memory:{pending,recent};
}
