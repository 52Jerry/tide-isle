import { DatabaseSync } from 'node:sqlite';
import { readFile } from 'node:fs/promises';
import { handleVisitorAccount } from '../server/visitor-account-api.mjs';
import { createVisitorAccountSync } from '../dist/account/visitor-account-sync.mjs';
import { validateVisitorArchive } from '../dist/account/visitor-archive.mjs';

export const complete = JSON.parse(await readFile(new URL('./complete-visitor.fixture.json', import.meta.url), 'utf8'));
const schema = await readFile(new URL('../server/schema.sql', import.meta.url), 'utf8');
export const alice = { userId: 'sync-controlled-a', email: 'a@sites.test', fullName: '本地居民 A' };
export const bob = { userId: 'sync-controlled-b', email: 'b@sites.test', fullName: '本地居民 B' };
export function memoryStorage(initial = []) {
  const values = new Map(initial);
  return { values, getItem: key => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); }, removeItem: key => { values.delete(key); } };
}
export function deferred() {
  let resolve;
  const promise = new Promise(done => { resolve = done; });
  return { promise, resolve };
}
export function fakeLocks() {
  const held = new Set();
  return { async request(name, options, callback) {
    if (held.has(name)) return callback(null);
    held.add(name);
    try { return await callback({ name }); } finally { held.delete(name); }
  } };
}
export function remote(t) {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys=ON'); sqlite.exec(schema);
  t.after(() => sqlite.close());
  const database = {
    prepare(sql) { return { bind(...args) { return {
      async first() { return sqlite.prepare(sql).get(...args) ?? null; },
      run() { return sqlite.prepare(sql).run(...args); },
    }; } }; },
    async batch(statements) {
      sqlite.exec('BEGIN');
      try { const result = statements.map(s => s.run()); sqlite.exec('COMMIT'); return result; }
      catch (error) { sqlite.exec('ROLLBACK'); throw error; }
    },
  };
  const state = { identity: alice, offline: false, loseAck: false, delay: null, writes: [], requests: [] };
  async function call(identity, method = 'GET', body) {
    return handleVisitorAccount(new Request('https://visitor.test/api/visitor-account', {
      method, headers: body ? { Origin: 'https://visitor.test', 'Content-Type': 'application/json' } : {},
      ...(body ? { body: JSON.stringify(body) } : {}),
    }), { database, identity, signInPath: '/signin-with-chatgpt', signOutPath: '/signout-with-chatgpt' });
  }
  const fetcher = async (url, options) => {
    state.requests.push({ url, method: options.method });
    if (state.offline) throw new TypeError('Controlled connection loss');
    const gate = state.delay; state.delay = null;
    const identity = state.identity, body = options.body ? JSON.parse(options.body) : undefined;
    const response = await call(identity, options.method, body);
    if (options.method !== 'GET') state.writes.push({ identity: identity?.userId, body, status: response.status });
    if (gate) { gate.started.resolve(); await gate.release.promise; }
    if (options.method !== 'GET' && state.loseAck) {
      state.loseAck = false; throw new TypeError('Controlled lost acknowledgement');
    }
    return response;
  };
  async function read(identity = state.identity) { return (await call(identity)).json(); }
  async function seed(identity = alice, archive = complete) {
    const session = await read(identity);
    return (await call(identity, 'POST', { sessionKey: session.sessionKey, archive, operationId: crypto.randomUUID() })).json();
  }
  async function update(identity, archive) {
    const session = await read(identity);
    return (await call(identity, 'PUT', { sessionKey: session.sessionKey, archive,
      operationId: crypto.randomUUID(), revision: session.revision })).json();
  }
  function delayNext() {
    const gate = { started: deferred(), release: deferred() }; state.delay = gate; return gate;
  }
  return { sqlite, state, fetcher, read, seed, update, delayNext };
}
export function client(t, server, { storage = memoryStorage(), tabStorage = memoryStorage(),
  archive = { ...complete, quality: 'auto' }, locks = null, onApply, ...options } = {}) {
  let current = validateVisitorArchive(archive), status, applied = 0, guests = 0;
  const guest = structuredClone(current);
  const sync = createVisitorAccountSync({ storage, tabStorage, locks, fetcher: server.fetcher,
    debounceMs: 60000, getArchive: () => current,
    onArchive(value, meta) { onApply?.(value, meta); current = value; applied++; },
    onGuest() { current = structuredClone(guest); guests++; }, onStatus(value) { status = value; }, ...options,
  });
  t.after(() => sync.dispose());
  return { sync, storage, tabStorage, archive: () => current, status: () => status,
    applied: () => applied, guests: () => guests,
    change(patch) { current = validateVisitorArchive({ ...structuredClone(current), ...patch }); return sync.queue(current); } };
}
