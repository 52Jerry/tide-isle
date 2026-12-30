import test from 'node:test';
import assert from 'node:assert/strict';
import {hallHash} from '../lib/hall-http.mjs';
import {
 emptyHallInvites,hallInviteKey,prepareHallInvite,readHallInvites,reconcileHallInvites,writeHallInvites,
} from '../lib/hall-invite-memory.mjs';

const hall='c4ffe298-f168-403a-b84b-4e54290ec9cb';
function storage(){
 const values=new Map();
 return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
}
const active=(draft,fields={})=>({id:draft.id,expiresAt:draft.startedAt+86400000,revokedAt:null,uses:0,maxUses:8,...fields});

test('the owner can recover an acknowledged invite after reload without creating another',async()=>{
 const key=hallInviteKey(hall,'b'.repeat(64)),tab=storage(),draft=await prepareHallInvite();
 assert.equal(draft.id,await hallHash(draft.token));
 writeHallInvites(key,{pending:draft,recent:null},tab);
 const restored=reconcileHallInvites(readHallInvites(key,tab),[active(draft)]);
 assert.deepEqual(restored,{pending:null,recent:draft});
 writeHallInvites(key,restored,tab);
 assert.deepEqual(reconcileHallInvites(readHallInvites(key,tab),[active(draft)]),restored);
 assert.deepEqual(readHallInvites(hallInviteKey(hall,'a'.repeat(64)),tab),emptyHallInvites());
});

test('a pending invite can retry while the previous valid link remains copyable',async()=>{
 const recent=await prepareHallInvite(),pending=await prepareHallInvite(),value={pending,recent};
 assert.equal(reconcileHallInvites(value,[active(recent)]),value);
 assert.deepEqual(reconcileHallInvites(value,[active(recent),active(pending)]),{pending:null,recent:pending});
 assert.deepEqual(reconcileHallInvites(value,[active(recent),active(pending,{revokedAt:pending.startedAt})]),{pending:null,recent});
});

test('full, expired, revoked and missing invitations leave no copyable cached link',async()=>{
 const draft=await prepareHallInvite(),now=draft.startedAt;
 for(const rows of [[],[active(draft,{uses:8})],[active(draft,{revokedAt:now})],[active(draft,{expiresAt:now})]]){
  assert.deepEqual(reconcileHallInvites({pending:null,recent:draft},rows,now),emptyHallInvites());
 }
 assert.deepEqual(reconcileHallInvites({pending:draft,recent:null},[],now+7*86400000),emptyHallInvites());
});
