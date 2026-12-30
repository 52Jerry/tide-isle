import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readdir, readFile } from 'node:fs/promises';
import { handleHallPet } from '../lib/hall-pet-api.mjs';
import { newPetSave } from '../explorer/dist/pet-life.mjs';

const folder = new URL('../drizzle/', import.meta.url);
const files = (await readdir(folder)).filter(name => name.endsWith('.sql')).sort();
const migrations = await Promise.all(files.map(name => readFile(new URL(name, folder), 'utf8')));
const [owner, friend, invitee] = ['hall-pet-a', 'hall-pet-b', 'hall-pet-c'].map(userId => ({
  userId, email: userId + '@sites.test',
}));
const profile = { name: '浮冰', species: 'dog', coat: 'slate', personality: 'calm' };

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  for (const migration of migrations) db.exec(migration);
  t.after(() => db.close());
  const database = { prepare: sql => ({ bind: (...params) => ({ first: async () => db.prepare(sql).get(...params) ?? null }) }) };
  const hallId = crypto.randomUUID();
  const makeProfile = db.prepare('INSERT INTO account_profiles VALUES (?,?,?,1)');
  for (const identity of [owner, friend, invitee]) makeProfile.run(identity.userId, crypto.randomUUID(), identity.userId);
  db.prepare("INSERT INTO halls VALUES (?,?,'海风客厅','岛主','','ocean',1,1,1)").run(hallId, owner.userId);
  const archive = { ...newPetSave(), pet: profile, homeName: '只给岛主的小屋', counts: { pets: 1, calls: 2, fetches: 3 } };
  db.prepare('INSERT INTO pet_archives VALUES (?,1,?,?,1)').run(owner.userId, JSON.stringify(archive), crypto.randomUUID());

  function member(identity, source) {
    db.prepare("INSERT INTO hall_members (hall_id,user_id,nickname,status,joined_at,source) VALUES (?,?,?,'active',1,?)")
      .run(hallId, identity.userId, identity.userId, source);
  }
  function friendship() {
    db.prepare("INSERT INTO friendships VALUES (?,?,?,?,'accepted',1,1)")
      .run(crypto.randomUUID(), owner.userId, friend.userId, owner.userId);
  }
  async function call(identity, method = 'GET', body, headers = {}) {
    const response = await handleHallPet(new Request('https://pet.test/api/halls/' + hallId + '/pet', {
      method, headers: { ...(body ? { Origin: 'https://pet.test', 'Content-Type': 'application/json' } : {}), ...headers },
      ...(body ? { body: JSON.stringify(body) } : {}),
    }), { database, identity, hallId });
    return { status: response.status, headers: response.headers, data: await response.json() };
  }
  async function setting(enabled = true) {
    const { data } = await call(owner);
    return { enabled, sessionKey: data.sessionKey, revision: data.revision, archiveRevision: data.archiveRevision };
  }
  async function publish() { return call(owner, 'PUT', await setting()); }
  return { db, member, friendship, call, setting, publish, archive };
}

test('only a confirmed display projects four pet fields to hall visitors', async t => {
  const f = fixture(t);
  f.member(invitee, 'invite');
  assert.deepEqual((await f.call(invitee)).data, { role: 'member', pet: null });
  const preview = await f.call(owner);
  assert.deepEqual(preview.data.current, profile);
  assert.equal(preview.data.pet, null);
  assert.equal(f.db.prepare('SELECT count(*) n FROM hall_pet_showcases').get().n, 0);
  const published = await f.call(owner, 'PUT', { ...await f.setting(), pet: { ...profile, name: '请求里的名字' } });
  assert.equal(published.status, 200);
  assert.equal(published.data.revision, 1);
  const peer = await f.call(invitee);
  assert.equal(peer.headers.get('Cache-Control'), 'private, no-store');
  assert.deepEqual(peer.data, { role: 'member', pet: profile });
});

test('anonymous, stranger and friend before an explicit visit cannot read a displayed pet', async t => {
  const f = fixture(t);
  await f.publish();
  f.friendship();
  for (const [identity, status] of [[null, 401], [invitee, 403], [friend, 403]]) {
    const response = await f.call(identity);
    assert.equal(response.status, status);
    assert.equal(response.data.pet, undefined);
    assert.equal(response.data.current, undefined);
  }
  f.member(friend, 'friend');
  assert.deepEqual((await f.call(friend)).data.pet, profile);
});

test('leaving, owner removal and unfriending revoke the appropriate pet views', async t => {
  const f = fixture(t);
  await f.publish();
  f.friendship();
  f.member(friend, 'friend');
  f.member(invitee, 'invite');
  assert.equal((await f.call(friend)).status, 200);
  f.db.prepare("UPDATE friendships SET status='removed'").run();
  assert.equal((await f.call(friend)).status, 403);
  assert.equal((await f.call(invitee)).status, 200);
  f.db.prepare("UPDATE hall_members SET status='removed' WHERE user_id=?").run(invitee.userId);
  assert.equal((await f.call(invitee)).status, 403);
  f.db.prepare("UPDATE hall_members SET status='active', source='left' WHERE user_id=?").run(invitee.userId);
  assert.equal((await f.call(invitee)).status, 403);
});

test('cloud edits stay private until the owner confirms a new display version', async t => {
  const f = fixture(t);
  f.member(invitee, 'invite');
  await f.publish();
  const previous = await f.setting();
  const newPet = { ...profile, name: '海盐' };
  f.db.prepare('UPDATE pet_archives SET archive_json=?,revision=2 WHERE owner_id=?')
    .run(JSON.stringify({ ...f.archive, pet: newPet }), owner.userId);
  assert.equal((await f.call(owner, 'PUT', previous)).data.error, 'conflict');
  assert.deepEqual((await f.call(invitee)).data.pet, profile);
  assert.equal((await f.publish()).data.revision, 2);
  assert.deepEqual((await f.call(invitee)).data.pet, newPet);
});

test('withdrawing a display wins against a stale update and keeps the hall accessible', async t => {
  const f = fixture(t);
  f.member(invitee, 'invite');
  await f.publish();
  const stale = await f.setting();
  assert.equal((await f.call(invitee, 'PUT', stale)).status, 403);
  assert.equal((await f.call(owner, 'PUT', stale, { Origin: 'https://elsewhere.test' })).status, 403);
  const hidden = await f.call(owner, 'PUT', { ...stale, enabled: false });
  assert.equal(hidden.data.revision, 2);
  assert.equal(hidden.data.pet, null);
  assert.equal((await f.call(owner, 'PUT', stale)).status, 409);
  assert.deepEqual((await f.call(invitee)).data, { role: 'member', pet: null });
  assert.equal((await f.publish()).data.revision, 3);
});
