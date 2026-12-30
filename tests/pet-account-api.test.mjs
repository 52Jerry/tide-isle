import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readdir, readFile } from 'node:fs/promises';
import { handlePetAccount } from '../lib/pet-account-api.mjs';
import { newPetSave } from '../explorer/dist/pet-life.mjs';

const directory = new URL('../drizzle/', import.meta.url);
const migrationFiles = (await readdir(directory)).filter(name => name.endsWith('.sql')).sort();
const migrations = await Promise.all(migrationFiles.map(name => readFile(new URL(name, directory), 'utf8')));
const a = { userId: 'pet-test-a', email: 'a@sites.test', fullName: '测试居民 A' };
const b = { userId: 'pet-test-b', email: 'b@sites.test', fullName: '测试居民 B' };

function completed(name) {
  const save = newPetSave();
  save.pet.name = name;
  save.counts = { pets: 1, calls: 0, fetches: 1 };
  save.firstPlaySaved = true;
  return save;
}

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  for (const migration of migrations) db.exec(migration);
  t.after(() => db.close());
  const database = {
    prepare(sql) {
      return { bind: (...args) => ({
        first: async () => db.prepare(sql).get(...args) ?? null,
        run: () => db.prepare(sql).run(...args),
      }) };
    },
    async batch(list) {
      db.exec('BEGIN');
      try {
        const result = list.map(statement => statement.run());
        db.exec('COMMIT');
        return result;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  };
  async function call(identity, method = 'GET', body, headers = {}, query = '') {
    const request = new Request('https://pet.test/api/pet-account' + query, {
      method, headers: { ...(body ? { Origin: 'https://pet.test', 'Content-Type': 'application/json' } : {}), ...headers },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const response = await handlePetAccount(request, {
      database, identity, signInPath: '/signin-with-chatgpt?return_to=%2Fpet-island%3Fpet-account%3D1',
      signOutPath: '/signout-with-chatgpt?return_to=%2Fpet-island',
    });
    return { status: response.status, headers: response.headers, data: await response.json() };
  }
  async function create(identity, archive = completed('雾团')) {
    const { data } = await call(identity);
    const payload = { sessionKey: data.sessionKey, revision: 0, operationId: crypto.randomUUID(), archive };
    return { payload, ...(await call(identity, 'POST', payload)) };
  }
  return { db, call, create };
}

test('anonymous and signed-in reads keep tables empty and use private responses', async t => {
  const f = fixture(t), guest = await f.call(null), account = await f.call(a);
  assert.equal(guest.data.signedIn, false);
  assert.equal(guest.data.signInPath, '/signin-with-chatgpt?return_to=%2Fpet-island%3Fpet-account%3D1');
  assert.equal(account.data.archive, null);
  assert.equal(account.data.revision, 0);
  assert.equal(account.data.email, undefined);
  assert.equal(account.headers.get('Cache-Control'), 'private, no-store');
  assert.equal((await f.call(null, 'POST', { archive: completed('来访者') })).status, 401);
  assert.equal(f.db.prepare('SELECT count(*) AS n FROM account_profiles').get().n, 0);
  assert.equal(f.db.prepare('SELECT count(*) AS n FROM pet_archives').get().n, 0);
});

test('adoption reuses a Sites profile and restores the exact completed pet archive', async t => {
  const f = fixture(t), profile = crypto.randomUUID();
  f.db.prepare('INSERT INTO account_profiles VALUES (?, ?, ?, ?)').run(a.userId, profile, '现有居民', Date.now());
  const archive = completed('雾团'), initial = await f.create(a, archive), read = await f.call(a);
  assert.equal(initial.status, 201);
  assert.equal(initial.data.account.id, profile);
  assert.equal(read.data.account.id, profile);
  assert.equal(read.data.displayName, '现有居民');
  assert.equal(read.data.revision, 1);
  assert.deepEqual(read.data.archive, archive);
  assert.equal(f.db.prepare('SELECT count(*) AS n FROM visitor_archives').get().n, 0);
});

test('cloud save and restore keep a first round completed without a separate pet or call', async t => {
  const f = fixture(t), archive = completed('先玩球的雾团');
  archive.counts.pets = 0;
  const created = await f.create(a, archive);
  assert.equal(created.status, 201);
  assert.deepEqual(created.data.archive, archive);
  assert.deepEqual((await f.call(a)).data.archive, archive);
});

test('profile identifiers in requests cannot select another owner, and stale identity cannot save', async t => {
  const f = fixture(t), first = await f.create(a, completed('雾团'));
  const guestB = await f.call(b, 'GET', undefined, {}, '?ownerId=' + a.userId);
  assert.equal(guestB.data.archive, null);
  assert.equal((await f.call(b, 'POST', first.payload)).data.error, 'account_changed');
  const second = await f.create(b, completed('海盐'));
  assert.notEqual(first.data.sessionKey, second.data.sessionKey);
  assert.notEqual(first.data.account.id, second.data.account.id);
  const updated = await f.call(b, 'PUT', { ...second.payload, revision: 1, operationId: crypto.randomUUID(),
    ownerId: a.userId, accountId: first.data.account.id, archive: completed('新海盐') });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.archive.pet.name, '新海盐');
  assert.equal((await f.call(a)).data.archive.pet.name, '雾团');
  assert.equal((await f.call(a)).data.revision, 1);
});

test('parallel writes allow one winner and preserve both snapshots for a conflict choice', async t => {
  const f = fixture(t), first = await f.create(a);
  const make = name => ({ ...first.payload, revision: 1, operationId: crypto.randomUUID(), archive: completed(name) });
  const [left, right] = await Promise.all([f.call(a, 'PUT', make('青苔')), f.call(a, 'PUT', make('浮冰'))]);
  const results = [left, right];
  assert.deepEqual(results.map(result => result.status).sort(), [200, 409]);
  const saved = results.find(result => result.status === 200), conflict = results.find(result => result.status === 409);
  assert.equal(conflict.data.error, 'conflict');
  assert.equal(conflict.data.revision, 2);
  assert.deepEqual(conflict.data.archive, saved.data.archive);
  assert.equal((await f.call(a)).data.revision, 2);
});

test('identical retry does not advance a revision and a reused ID with different content is rejected', async t => {
  const f = fixture(t), first = await f.create(a);
  assert.equal((await f.call(a, 'POST', first.payload)).status, 201);
  const next = { ...first.payload, revision: 1, operationId: crypto.randomUUID(), archive: completed('雪栎') };
  assert.equal((await f.call(a, 'PUT', next)).data.revision, 2);
  assert.equal((await f.call(a, 'PUT', next)).data.revision, 2);
  const reuse = await f.call(a, 'PUT', { ...next, archive: completed('别的内容') });
  assert.equal(reuse.data.error, 'operation_reused');
  const later = await f.call(a, 'PUT', { ...next, revision: 2, operationId: crypto.randomUUID(), archive: completed('薄雾') });
  assert.equal(later.data.revision, 3);
  const stale = await f.call(a, 'PUT', next);
  assert.equal(stale.data.error, 'conflict');
  assert.equal(stale.data.archive.pet.name, '薄雾');
  assert.equal((await f.call(a)).data.revision, 3);
});

test('invalid origin, oversized bodies and invalid archive names create no account rows', async t => {
  const f = fixture(t), { data } = await f.call(a), archive = completed('雾团');
  const body = { sessionKey: data.sessionKey, revision: 0, operationId: crypto.randomUUID(), archive };
  assert.equal((await f.call(a, 'POST', body, { Origin: 'https://different.test' })).status, 403);
  assert.equal((await f.call(a, 'POST', { ...body, padding: 'x'.repeat(17000) })).status, 413);
  for (const invalid of [{ ...archive, pet: { ...archive.pet, name: { invalid: true } } },
    { ...archive, homeName: false }, { ...archive, version: 99 }, { format: 'blue-isle-visitor-save' }]) {
    assert.equal((await f.call(a, 'POST', { ...body, archive: invalid })).data.error, 'archive');
  }
  assert.equal(f.db.prepare('SELECT count(*) AS n FROM account_profiles').get().n, 0);
});
