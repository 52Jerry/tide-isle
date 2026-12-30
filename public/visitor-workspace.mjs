export const ACCOUNT_DATABASE = 'blue-isle-account-workspaces-v1';
let selected = null;
export function guestStorage() { try { return globalThis.localStorage; } catch { return null; } }
export function currentVisitorStorage() { return selected ?? guestStorage(); }
export function selectVisitorStorage(storage) { selected = storage; }
export function accountStorage(owner, tab, backingStorage = guestStorage()) {
  if (!/^[0-9a-f]{64}$/i.test(owner) || !/^[0-9a-f-]{36}$/i.test(tab)) throw new Error('账号工作区标识无效。');
  const scope = owner + ':' + tab;
  const noticeKey = 'blue-isle-account-notice:' + scope;
  return Object.freeze({
    visitorWorkspace: Object.freeze({ databaseName: ACCOUNT_DATABASE, recordKey: scope }),
    owner, tab, noticeKey, backingStorage,
    // Account workspaces must never migrate legacy guest localStorage values.
    getItem() { return null; },
    setItem(key, value) { if (key === 'blue-isle-visitor-change-v1') backingStorage?.setItem(noticeKey, value); },
  });
}
export const visitorChannel = storage => storage?.visitorWorkspace
  ? 'blue-isle-account-changes:' + storage.visitorWorkspace.recordKey : 'blue-isle-visitor-changes-v1';
