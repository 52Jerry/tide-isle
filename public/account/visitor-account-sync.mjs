import { validateVisitorArchive } from './visitor-archive.mjs';

const PREFIX = 'blue-isle-visitor-sync-v1:';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clone = value => structuredClone(value);

// The application keeps guest persistence separately. Applying an account archive
// must not overwrite that guest slot; onGuest restores it on sign-out.
export function createVisitorAccountSync({
  storage, tabStorage, locks = globalThis.navigator?.locks,
  getArchive, onArchive, onGuest = () => {}, onStatus = () => {},
  fetcher = globalThis.fetch, endpoint = './api/visitor-account', debounceMs = 450,
  requestTimeoutMs = 10000,
  recoverDraft = () => null,
}) {
  let session = null, mode = 'loading', status = 'loading', candidate = null;
  let clientId, clientReady, releaseLock, timer, writing, choosing;
  let disposed = false, epoch = 0, editVersion = 0, loadingEdits = false, connectedKey = null;
  const drafts = new Map(), blockedCaches = new Set(), durable = new Map();

  const pending = () => session ? drafts.get(session.sessionKey) : null;
  const key = identity => `${PREFIX}draft:${identity}:${clientId}`;
  function notify() {
    if (disposed) return;
    onStatus({ mode, status, signedIn: Boolean(session?.signedIn),
      displayName: session?.displayName, accountId: session?.account?.id,
      signInPath: session?.signInPath, signOutPath: session?.signOutPath,
      revision: session?.revision ?? 0, pending: Boolean(pending()),
      identityKey: session?.sessionKey ?? null,
      syncedArchive: mode === 'cloud' && status === 'synced' && session?.archive ? clone(session.archive) : null,
      pendingCached: !pending() || durable.get(session.sessionKey) === true,
      cloudArchive: candidate?.archive ? clone(candidate.archive) : null,
      cloudRevision: candidate?.revision ?? session?.revision ?? 0,
      needsChoice: mode === 'select',
      recoveryBlocked: Boolean(session && blockedCaches.has(session.sessionKey)),
      unverifiedDraft: mode === 'unknown' && Boolean(pending()),
    });
  }
  async function allocateClient() {
    try { clientId = tabStorage?.getItem(PREFIX + 'tab'); } catch { /* Memory still works. */ }
    if (!UUID.test(clientId ?? '')) clientId = crypto.randomUUID();
    if (locks) {
      // A duplicated tab may inherit sessionStorage. Only its lock owner keeps
      // that tab ID; the duplicate gets a new draft namespace.
      for (;;) {
        const acquired = await new Promise(resolve => {
          locks.request(PREFIX + clientId, { ifAvailable: true }, async lock => {
            if (!lock) { resolve(false); return; }
            const held = new Promise(release => { releaseLock = release; });
            resolve(true);
            await held;
          }).catch(() => resolve(null));
        });
        if (acquired === true) break;
        if (acquired === null) { clientId = crypto.randomUUID(); break; }
        clientId = crypto.randomUUID();
      }
    }
    try {
      tabStorage?.setItem(PREFIX + 'tab', clientId);
      connectedKey = tabStorage?.getItem(PREFIX + 'connected') ?? null;
    } catch { /* No silent assumption that a prior choice was persisted. */ }
    if (disposed) releaseLock?.();
  }
  function connect(identity) {
    connectedKey = identity;
    try {
      if (identity) tabStorage?.setItem(PREFIX + 'connected', identity);
      else tabStorage?.removeItem(PREFIX + 'connected');
    } catch { /* The next page will ask again. */ }
  }
  function persist(identity) {
    const draft = drafts.get(identity);
    if (!draft) return;
    try {
      if (!storage || blockedCaches.has(identity)) throw new Error();
      storage.setItem(key(identity), JSON.stringify({ format: 'blue-isle-visitor-pending', version: 1, ...draft }));
      durable.set(identity, true);
    } catch { durable.set(identity, false); }
  }
  function clearDraft(identity) {
    drafts.delete(identity);
    durable.delete(identity);
    if (blockedCaches.has(identity)) return;
    try { storage?.removeItem(key(identity)); } catch { /* Acknowledged IDs are safe to replay. */ }
  }
  function recover(identity) {
    if (drafts.has(identity)) return drafts.get(identity);
    try {
      const text = storage?.getItem(key(identity));
      if (!text) return null;
      const value = JSON.parse(text);
      if (value.format !== 'blue-isle-visitor-pending' || value.version !== 1 || !UUID.test(value.operationId)
        || !Number.isSafeInteger(value.revision) || value.revision < 0
        || !['POST', 'PUT'].includes(value.method)
        || value.method === 'POST' && value.revision !== 0
        || value.method === 'PUT' && value.revision < 1) throw new Error();
      const draft = { archive: validateVisitorArchive(value.archive), revision: value.revision,
        method: value.method, operationId: value.operationId };
      drafts.set(identity, draft);
      durable.set(identity, true);
      return draft;
    } catch {
      // Retain corrupt/unreadable bytes for recovery instead of overwriting them.
      blockedCaches.add(identity);
      return null;
    }
  }
  function prepare(archive, method = session.account ? 'PUT' : 'POST') {
    const draft = { archive: validateVisitorArchive(archive), method,
      revision: session.revision, operationId: crypto.randomUUID() };
    drafts.set(session.sessionKey, draft);
    persist(session.sessionKey);
    return draft;
  }
  function snapshot(data) {
    if (data?.signedIn === false) return data;
    if (data?.signedIn !== true || !/^[0-9a-f]{64}$/i.test(data.sessionKey ?? '')
      || !Number.isSafeInteger(data.revision) || data.revision < 0
      || (data.archive ? !data.account?.id || data.revision < 1 : data.revision !== 0)) {
      throw new Error('无法读取账号存档，请保留本机备份。');
    }
    return { ...data, archive: data.archive ? validateVisitorArchive(data.archive) : null };
  }
  async function request(method, body) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);
    try {
      const response = await fetcher(endpoint, {
        method, credentials: 'same-origin', cache: 'no-store', signal: controller.signal,
        ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
      });
      let data = await response.json();
      if (response.ok || data.error === 'conflict') data = snapshot(data);
      if (!response.ok) {
        const error = new Error(data.message || '账号存档暂时无法读取。');
        error.status = response.status; error.data = data; throw error;
      }
      return data;
    } finally { clearTimeout(timeout); }
  }
  function schedule() {
    clearTimeout(timer);
    if (!disposed && mode === 'cloud') timer = setTimeout(() => { void flush(); }, debounceMs);
  }
  function queue(archive) {
    if (disposed) return false;
    editVersion++;
    if (mode === 'loading') loadingEdits = true;
    if (!session?.signedIn && ['unknown', 'loading'].includes(mode) && pending()) {
      drafts.set(session.sessionKey, { ...pending(), archive: validateVisitorArchive(archive), operationId: crypto.randomUUID() });
      persist(session.sessionKey); notify(); return true;
    }
    if (!session?.signedIn || !['cloud', 'select', 'expired', 'loading'].includes(mode)) return false;
    if (mode === 'select' && !pending()) return false;
    if (mode === 'loading' && connectedKey !== session.sessionKey && !pending()) return false;
    prepare(archive);
    if (mode === 'cloud') { status = 'saving'; schedule(); }
    notify();
    return true;
  }
  async function writePending() {
    const sent = pending();
    if (disposed || !sent || mode !== 'cloud') return;
    const ownEpoch = epoch, identity = session.sessionKey;
    status = 'saving'; notify();
    try {
      const result = await request(sent.method, { ...sent, sessionKey: identity });
      if (disposed || ownEpoch !== epoch) return;
      if (result.sessionKey !== identity) { mode = 'expired'; status = 'account_changed'; notify(); return; }
      session = result;
      if (pending()?.operationId === sent.operationId) {
        clearDraft(identity); status = 'synced';
      } else if (pending()) {
        const next = pending();
        next.revision = result.revision; next.method = 'PUT'; persist(identity);
        status = 'saving';
      }
    } catch (error) {
      if (disposed || ownEpoch !== epoch) return;
      if (error.status === 409 && error.data?.error === 'conflict') {
        candidate = error.data; mode = 'select'; status = 'conflict';
      } else if (error.status === 401 || error.data?.error === 'account_changed') {
        mode = 'expired'; status = 'account_changed';
      } else status = 'offline';
      persist(identity);
    }
    notify();
  }
  async function flush() {
    clearTimeout(timer);
    if (disposed) return;
    if (writing) return writing;
    writing = writePending();
    try { await writing; }
    finally {
      writing = null;
      if (pending() && mode === 'cloud' && status === 'saving') schedule();
    }
  }
  async function init() {
    if (disposed) return;
    clientReady ??= allocateClient();
    await clientReady;
    if (disposed) return;
    // Let an acknowledged write finish before a re-read; never discard its draft.
    if (writing) await writing;
    clearTimeout(timer);
    const ownEpoch = ++epoch, previousKey = session?.sessionKey;
    mode = 'loading'; status = 'loading'; loadingEdits = false; notify();
    try {
      const result = await request('GET');
      if (disposed || ownEpoch !== epoch) return;
      session = result; candidate = null;
      if (!result.signedIn) {
        connect(null); mode = 'guest'; status = 'guest'; await onGuest(); notify(); return;
      }
      let draft = recover(result.sessionKey);
      if (!draft) {
        const fallback = await recoverDraft(result.sessionKey);
        if (disposed || ownEpoch !== epoch) return;
        if (fallback) {
          if (!UUID.test(fallback.operationId) || !['POST','PUT'].includes(fallback.method)
            || !Number.isSafeInteger(fallback.revision) || fallback.revision < 0
            || fallback.method === 'POST' && fallback.revision !== 0
            || fallback.method === 'PUT' && fallback.revision < 1) throw new Error('工作区草稿无效。');
          draft = { ...fallback, archive: validateVisitorArchive(fallback.archive) };
          drafts.set(result.sessionKey, draft); persist(result.sessionKey);
        }
      }
      if (draft && result.lastOperationId === draft.operationId) {
        clearDraft(result.sessionKey); connect(result.sessionKey);
        mode = 'cloud'; status = 'synced'; await onArchive(clone(result.archive), { source: 'cloud', identityKey: result.sessionKey, revision: result.revision });
      } else if (draft) {
        await onArchive(clone(draft.archive), { source: 'draft', identityKey: result.sessionKey, revision: draft.revision });
        if (draft.method === 'POST' && !result.archive || draft.method === 'PUT' && result.archive && draft.revision === result.revision) {
          connect(result.sessionKey); mode = 'cloud'; status = 'saving'; schedule();
        } else {
          candidate = result; mode = result.archive ? 'select' : 'unadopted';
          status = result.archive ? 'conflict' : 'unadopted';
        }
      } else if (!result.archive) {
        mode = 'unadopted'; status = 'unadopted';
      } else if (connectedKey === result.sessionKey && !loadingEdits && !blockedCaches.has(result.sessionKey)
        && (!previousKey || previousKey === result.sessionKey)) {
        mode = 'cloud'; status = 'synced'; await onArchive(clone(result.archive), { source: 'cloud', identityKey: result.sessionKey, revision: result.revision });
      } else {
        candidate = result; mode = 'select'; status = 'choose';
      }
    } catch {
      if (disposed || ownEpoch !== epoch) return;
      mode = session?.signedIn ? 'expired' : 'unknown'; status = 'unavailable';
      if (!session?.signedIn && connectedKey) {
        const draft = recover(connectedKey);
        if (draft) {
          // A previously chosen tab can display its own draft offline. It cannot
          // send anything until GET confirms the currently authenticated owner.
          session = { signedIn: false, sessionKey: connectedKey, revision: draft.revision, account: null };
          await onArchive(clone(draft.archive), { source: 'draft-unverified', identityKey: connectedKey, revision: draft.revision });
        }
      }
    }
    notify();
  }
  async function adopt() {
    if (disposed || mode !== 'unadopted' || choosing) return;
    prepare(getArchive(), 'POST'); connect(session.sessionKey);
    mode = 'cloud'; status = 'saving'; notify(); await flush();
  }
  async function useCloud() {
    if (disposed || mode !== 'select' || !candidate?.archive || writing || choosing) return;
    const shownRevision = candidate.revision;
    const ownEpoch = epoch, identity = session.sessionKey, ownEditVersion = editVersion;
    choosing = (async () => {
      try {
        const result = await request('GET');
        if (disposed || ownEpoch !== epoch) return;
        if (result.sessionKey !== identity || !result.archive) {
          mode = 'expired'; status = 'account_changed'; notify(); return;
        }
        if (result.revision !== shownRevision || editVersion !== ownEditVersion) {
          candidate = result; status = 'conflict'; notify(); return;
        }
        // Apply first: if application persistence fails, retain the recovery draft.
        await onArchive(clone(result.archive), { source: 'cloud', identityKey: result.sessionKey, revision: result.revision });
        clearDraft(identity); session = result; candidate = null; connect(identity);
        mode = 'cloud'; status = 'synced';
      } catch {
        if (disposed || ownEpoch !== epoch) return;
        status = 'offline'; // mode stays select; retry cannot upload a rejected choice.
      }
      notify();
    })();
    try { await choosing; } finally { choosing = null; }
  }
  async function keepCurrent() {
    if (disposed || mode !== 'select' || !candidate || writing || choosing) return;
    const chosen = validateVisitorArchive(getArchive());
    session = candidate;
    prepare(chosen); candidate = null; connect(session.sessionKey);
    mode = 'cloud'; status = 'saving'; notify(); await flush();
  }
  async function retry() {
    if (disposed) return;
    // A failed decision fetch must leave the decision intact.
    if (mode === 'select') { notify(); return; }
    if (mode === 'expired' || mode === 'unknown' || mode === 'guest') return init();
    if (pending()) { status = 'saving'; return flush(); }
    return init();
  }
  function dispose() {
    disposed = true; epoch++; clearTimeout(timer); releaseLock?.();
  }
  return { init, adopt, queue, flush, useCloud, keepCurrent, retry, dispose,
    async prepareClient() { clientReady ??= allocateClient(); await clientReady; return { clientId, connectedKey }; },
    isCloud: () => ['cloud', 'expired'].includes(mode) || ['unknown', 'loading'].includes(mode) && Boolean(session?.account || pending()) };
}
