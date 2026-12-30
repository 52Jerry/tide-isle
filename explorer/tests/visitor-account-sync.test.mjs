import test from 'node:test';
import assert from 'node:assert/strict';
import { alice, bob, complete, memoryStorage, fakeLocks, remote, client } from './sync-test-support.mjs';

test('guest and unadopted visitors never create a cloud archive without consent', async t => {
  const r = remote(t); r.state.identity = null;
  const c = client(t, r); await c.sync.init();
  assert.equal(c.status().mode, 'guest');
  assert.equal(c.change({ quality: 'standard' }), false);
  await c.sync.adopt(); await c.sync.flush();
  assert.equal(r.state.writes.length, 0);
  r.state.identity = alice; await c.sync.init();
  assert.equal(c.status().mode, 'unadopted');
  c.change({ quality: 'standard' }); await c.sync.flush();
  assert.equal((await r.read()).archive, null);
  await c.sync.adopt();
  assert.equal((await r.read()).archive.quality, 'standard');
  assert.equal(c.status().status, 'synced');
  assert.equal(r.state.writes.length, 1);
  assert.deepEqual((await r.read()).archive.journey.stamps, complete.journey.stamps);
});

test('an existing account asks which archive to use and preserves the guest until a choice', async t => {
  const r = remote(t); await r.seed();
  const c = client(t, r); await c.sync.init();
  assert.equal(c.status().needsChoice, true);
  assert.equal(c.applied(), 0);
  assert.equal(c.archive().quality, 'auto');
  assert.equal(c.change({ quality: 'standard' }), false);
  await c.sync.flush();
  assert.equal(r.state.writes.length, 0);
  assert.equal(c.storage.values.size, 0);
  // A reload after editing the choice screen still asks; it never auto-adopts.
  const again = client(t, r, { storage: c.storage, tabStorage: c.tabStorage });
  await again.sync.init(); assert.equal(again.status().needsChoice, true);
  await c.sync.useCloud();
  assert.equal(c.archive().quality, 'lite');
  assert.equal(c.status().status, 'synced');
  assert.equal(r.state.writes.length, 0);
});

test('keeping local progress explicitly replaces only the selected account at its known revision', async t => {
  const r = remote(t); await r.seed(); await r.seed(bob, { ...complete, quality: 'standard' });
  const c = client(t, r); await c.sync.init(); await c.sync.keepCurrent();
  assert.equal(c.status().status, 'synced');
  assert.equal((await r.read(alice)).archive.quality, 'auto');
  assert.equal((await r.read(alice)).revision, 2);
  assert.equal((await r.read(bob)).revision, 1);
  assert.equal((await r.read(bob)).archive.quality, 'standard');
});

test('a newer cloud revision is shown for confirmation before replacing the current archive', async t => {
  const r = remote(t); await r.seed();
  const c = client(t, r); await c.sync.init();
  assert.equal(c.status().cloudRevision, 1);
  await r.update(alice, { ...complete, quality: 'standard' });
  await c.sync.useCloud();
  assert.equal(c.applied(), 0);
  assert.equal(c.archive().quality, 'auto');
  assert.equal(c.status().status, 'conflict');
  assert.equal(c.status().cloudRevision, 2);
  assert.equal(c.status().cloudArchive.quality, 'standard');
  await c.sync.useCloud();
  assert.equal(c.applied(), 1);
  assert.equal(c.archive().quality, 'standard');
  assert.equal(r.state.writes.length, 0);
});

test('offline edits survive reload and resume without losing completed chapters or game scores', async t => {
  const r = remote(t); await r.seed();
  const c = client(t, r); await c.sync.init(); await c.sync.useCloud();
  r.state.offline = true; c.change({ quality: 'standard' }); await c.sync.flush();
  assert.equal(c.status().status, 'offline'); assert.equal(c.status().pendingCached, true);
  assert.equal(c.storage.values.size, 1); c.sync.dispose();
  r.state.offline = false;
  const reload = client(t, r, { storage: c.storage, tabStorage: c.tabStorage });
  await reload.sync.init();
  assert.equal(reload.archive().quality, 'standard');
  await reload.sync.flush();
  const saved = await r.read();
  assert.equal(saved.revision, 2); assert.equal(saved.archive.quality, 'standard');
  assert.deepEqual(saved.archive.journey, complete.journey);
  assert.deepEqual(saved.archive.records, complete.records);
  assert.equal(c.storage.values.size, 0);
});

test('new edits during an in-flight update use the acknowledged revision', async t => {
  const r = remote(t); await r.seed();
  const c = client(t, r); await c.sync.init(); await c.sync.useCloud();
  c.change({ quality: 'standard' }); const gate = r.delayNext(), writing = c.sync.flush();
  await gate.started.promise; c.change({ quality: 'auto' }); gate.release.resolve();
  await writing; await c.sync.flush();
  assert.equal((await r.read()).archive.quality, 'auto');
  assert.equal((await r.read()).revision, 3);
  assert.deepEqual(r.state.writes.map(w => w.body.revision), [1, 2]);
  assert.equal(c.status().pending, false);
});

for (const adoption of [false, true]) test(`lost ${adoption ? 'adoption' : 'update'} acknowledgement recovers without a duplicate write`, async t => {
  const r = remote(t); if (!adoption) await r.seed();
  const c = client(t, r); await c.sync.init(); if (!adoption) await c.sync.useCloud();
  r.state.loseAck = true;
  if (adoption) await c.sync.adopt(); else { c.change({ quality: 'auto' }); await c.sync.flush(); }
  assert.equal(c.status().status, 'offline'); c.sync.dispose();
  const reload = client(t, r, { storage: c.storage, tabStorage: c.tabStorage });
  await reload.sync.init();
  assert.equal(reload.status().status, 'synced');
  assert.equal(r.state.writes.length, 1);
  assert.equal(c.storage.values.size, 0);
  assert.equal((await r.read()).revision, adoption ? 1 : 2);
});

test('stale drafts pause for conflict choice; failed cloud selection and retry never upload them', async t => {
  const r = remote(t); await r.seed(); const c = client(t, r);
  await c.sync.init(); await c.sync.useCloud();
  r.state.offline = true; c.change({ quality: 'auto' }); await c.sync.flush();
  r.state.offline = false; await r.update(alice, { ...complete, quality: 'standard' });
  await c.sync.retry(); assert.equal(c.status().status, 'conflict');
  const attempts = r.state.writes.length;
  r.state.offline = true; await c.sync.useCloud(); await c.sync.retry();
  assert.equal(c.status().needsChoice, true);
  assert.equal(c.archive().quality, 'auto'); assert.equal(r.state.writes.length, attempts);
  r.state.offline = false; await c.sync.useCloud();
  assert.equal(c.archive().quality, 'standard');
  assert.equal((await r.read()).revision, 2); assert.equal(c.storage.values.size, 0);
});

test('keeping a conflicting draft uses compare-and-swap if the cloud changes again', async t => {
  const r = remote(t); await r.seed(); const c = client(t, r);
  await c.sync.init(); await c.sync.useCloud();
  await r.update(alice, { ...complete, quality: 'standard' });
  c.change({ quality: 'auto' }); await c.sync.flush();
  assert.equal(c.status().status, 'conflict');
  await r.update(alice, { ...complete, quality: 'lite' });
  await c.sync.keepCurrent();
  assert.equal(c.status().status, 'conflict'); assert.equal((await r.read()).revision, 3);
  await c.sync.keepCurrent();
  assert.equal(c.status().status, 'synced'); assert.equal((await r.read()).revision, 4);
  assert.equal((await r.read()).archive.quality, 'auto');
});

test('different tabs retain independent drafts and acknowledging one leaves the other intact', async t => {
  const r = remote(t); await r.seed(); const storage = memoryStorage();
  const a = client(t, r, { storage }), b = client(t, r, { storage });
  await a.sync.init(); await a.sync.useCloud(); await b.sync.init(); await b.sync.useCloud();
  r.state.offline = true; a.change({ quality: 'auto' }); b.change({ quality: 'standard' });
  await a.sync.flush(); await b.sync.flush(); assert.equal(storage.values.size, 2);
  r.state.offline = false; await a.sync.retry();
  assert.equal(storage.values.size, 1);
  assert.equal(JSON.parse([...storage.values.values()][0]).archive.quality, 'standard');
  await b.sync.retry(); assert.equal(b.status().status, 'conflict');
  assert.equal((await r.read()).archive.quality, 'auto');
});

test('duplicated-tab sessionStorage receives a different draft namespace while the original lock is held', async t => {
  const r = remote(t); await r.seed(); const storage = memoryStorage(), tab = memoryStorage(), locks = fakeLocks();
  const a = client(t, r, { storage, tabStorage: tab, locks });
  await a.sync.init(); await a.sync.useCloud();
  const duplicate = memoryStorage(tab.values);
  const b = client(t, r, { storage, tabStorage: duplicate, locks }); await b.sync.init();
  r.state.offline = true; a.change({ quality: 'auto' }); b.change({ quality: 'standard' });
  await a.sync.flush(); await b.sync.flush();
  assert.equal(storage.values.size, 2);
  assert.notEqual(tab.getItem('blue-isle-visitor-sync-v1:tab'), duplicate.getItem('blue-isle-visitor-sync-v1:tab'));
});

test('switching identity preserves A drafts and never writes them into B', async t => {
  const r = remote(t); await r.seed(); await r.seed(bob, { ...complete, quality: 'standard' });
  const c = client(t, r); await c.sync.init(); await c.sync.useCloud();
  r.state.identity = bob; c.change({ quality: 'auto' }); await c.sync.flush();
  assert.equal(c.status().mode, 'expired');
  await c.sync.retry(); assert.equal(c.status().needsChoice, true);
  assert.equal((await r.read(bob)).archive.quality, 'standard');
  assert.equal((await r.read(bob)).revision, 1); assert.equal(c.storage.values.size, 1);
  await c.sync.useCloud(); assert.equal(c.archive().quality, 'standard');
  r.state.identity = alice; await c.sync.init(); await c.sync.flush();
  assert.equal((await r.read(alice)).archive.quality, 'auto');
  assert.equal((await r.read(alice)).revision, 2); assert.equal(c.storage.values.size, 0);
});

test('signing out restores guest data and leaves unsaved account drafts recoverable', async t => {
  const r = remote(t); await r.seed(); const c = client(t, r);
  await c.sync.init(); await c.sync.useCloud();
  r.state.offline = true; c.change({ quality: 'standard' }); await c.sync.flush();
  r.state.offline = false; r.state.identity = null; await c.sync.init();
  assert.equal(c.status().mode, 'guest'); assert.equal(c.archive().quality, 'auto');
  assert.equal(c.guests(), 1); assert.equal(c.storage.values.size, 1);
  assert.equal((await r.read(alice)).archive.quality, 'lite');
});

test('storage denial keeps the current in-memory draft usable and exposes its durability limit', async t => {
  const r = remote(t); await r.seed();
  const denied = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); }, removeItem() { throw new Error('denied'); } };
  const c = client(t, r, { storage: denied, tabStorage: denied });
  await c.sync.init(); await c.sync.useCloud();
  r.state.offline = true; c.change({ quality: 'standard' }); await c.sync.flush();
  assert.equal(c.status().pendingCached, false);
  r.state.offline = false; await c.sync.retry();
  assert.equal(c.status().status, 'synced'); assert.equal((await r.read()).archive.quality, 'standard');
});

test('edits made while choosing the cloud copy are not overwritten by its delayed response', async t => {
  const r = remote(t); await r.seed(); const c = client(t, r); await c.sync.init();
  const gate = r.delayNext(), choice = c.sync.useCloud();
  await gate.started.promise; c.change({ quality: 'standard' }); gate.release.resolve(); await choice;
  assert.equal(c.archive().quality, 'standard'); assert.equal(c.status().needsChoice, true);
  assert.equal(c.applied(), 0); assert.equal(r.state.writes.length, 0);
});

test('dispose suppresses late cloud responses and notifications', async t => {
  const r = remote(t); await r.seed(); let notifications = 0;
  const c = client(t, r, { onStatus() { notifications++; } });
  const gate = r.delayNext(), init = c.sync.init(); await gate.started.promise;
  c.sync.dispose(); const before = notifications; gate.release.resolve(); await init;
  assert.equal(notifications, before); assert.equal(c.applied(), 0);
  assert.equal(c.change({ quality: 'standard' }), false);
  await c.sync.adopt(); await c.sync.flush(); assert.equal(r.state.writes.length, 0);
});

test('refreshing while still offline restores the last chosen tab draft without assuming authentication', async t => {
  const r = remote(t); await r.seed(); const c = client(t, r);
  await c.sync.init(); await c.sync.useCloud();
  r.state.offline = true; c.change({ quality: 'standard' }); await c.sync.flush(); c.sync.dispose();
  const reload = client(t, r, { storage: c.storage, tabStorage: c.tabStorage });
  await reload.sync.init();
  assert.equal(reload.status().signedIn, false); assert.equal(reload.status().unverifiedDraft, true);
  assert.equal(reload.archive().quality, 'standard'); assert.equal(reload.archive().journey.stamps.length, 6);
  assert.equal(reload.change({ quality: 'auto' }), true);
  await reload.sync.flush(); assert.equal(r.state.writes.length, 0);
  assert.equal(JSON.parse([...c.storage.values.values()][0]).archive.quality, 'auto');
  r.state.offline = false; await reload.sync.retry(); await reload.sync.flush();
  assert.equal((await r.read()).archive.quality, 'auto'); assert.equal((await r.read()).revision, 2);
  assert.equal(reload.status().status, 'synced');
});

test('an offline-restored A draft is held when reconnecting to B and survives returning to A', async t => {
  const r = remote(t); await r.seed(); await r.seed(bob, { ...complete, quality: 'standard' });
  const c = client(t, r); await c.sync.init(); await c.sync.useCloud();
  r.state.offline = true; c.change({ quality: 'auto' }); await c.sync.flush(); c.sync.dispose();
  const reload = client(t, r, { storage: c.storage, tabStorage: c.tabStorage }); await reload.sync.init();
  r.state.identity = bob; r.state.offline = false; await reload.sync.retry(); await reload.sync.flush();
  assert.equal(reload.status().needsChoice, true); assert.equal((await r.read(bob)).revision, 1);
  assert.equal((await r.read(bob)).archive.quality, 'standard');
  assert.equal(c.storage.values.size, 1);
  await reload.sync.useCloud(); r.state.identity = alice; await reload.sync.init(); await reload.sync.flush();
  assert.equal((await r.read(alice)).archive.quality, 'auto'); assert.equal((await r.read(alice)).revision, 2);
});

test('edits made while account revalidation is loading remain in the same owner draft', async t => {
  const r = remote(t); await r.seed(); const c = client(t, r);
  await c.sync.init(); await c.sync.useCloud();
  const gate = r.delayNext(), reading = c.sync.init(); await gate.started.promise;
  c.change({ quality: 'standard' }); gate.release.resolve(); await reading; await c.sync.flush();
  assert.equal((await r.read()).archive.quality, 'standard'); assert.equal((await r.read()).revision, 2);
});

test('unreadable pending bytes are retained and prevent automatic replacement of the current archive', async t => {
  const r = remote(t); await r.seed(); const c = client(t, r);
  await c.sync.init(); await c.sync.useCloud(); r.state.offline = true;
  c.change({ quality: 'standard' }); await c.sync.flush(); c.sync.dispose();
  const key = [...c.storage.values.keys()][0]; c.storage.setItem(key, '{broken-draft');
  r.state.offline = false;
  const reload = client(t, r, { storage: c.storage, tabStorage: c.tabStorage }); await reload.sync.init();
  assert.equal(reload.status().recoveryBlocked, true); assert.equal(reload.status().needsChoice, true);
  assert.equal(reload.applied(), 0); assert.equal(c.storage.getItem(key), '{broken-draft');
  await reload.sync.useCloud(); assert.equal(c.storage.getItem(key), '{broken-draft');
});
