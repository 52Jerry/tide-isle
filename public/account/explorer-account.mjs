import { createVisitorAccountSync } from './visitor-account-sync.mjs';
import { createVisitorAccountPanel } from './visitor-account-panel.mjs';
import { getStorage, readVisitor, readJourney, refreshVisitor, restoreVisitorArchive,
  settleVisitorWrites, observeVisitorCommits, validateVisitorArchive } from '../visitor-data.mjs?v=assets-v4312';
import { guestStorage, accountStorage, selectVisitorStorage } from '../visitor-workspace.mjs?v=assets-v4312';
import { visitorTransaction } from '../visitor-database.mjs?v=assets-v4312';
import { legacyProgress } from '../journey-model.mjs?v=assets-v4312';
import { parsePuzzleCode } from '../route-puzzle.mjs?v=assets-v4312';

const ACTIVE = 'blue-isle-explorer-account-workspace-v1';
const LOGIN_RETURN = 'blue-isle-explorer-login-return-v1';
const LOGIN_RETURN_WINDOW = 30 * 60 * 1000;
const SIGN_IN_PATH = '/signin-with-chatgpt';
const SIGN_OUT_PATH = '/signout-with-chatgpt';
const SOLO_EXPLORER_PATHS = new Set(['/', '/explore', '/explore.html']);
const ACCOUNT_LAUNCH_LABELS = {
  unadopted: '设置云端存档',
  choose: '恢复云端存档',
  synced: '存档 · 已保存',
};
function entryFor(url) {
  // The hosted static handler serves the Explorer at its extensionless URL.
  const pathname = url.pathname === '/explore.html' ? '/explore' : url.pathname;
  return pathname + url.search + url.hash;
}

export function accountAuthPathForExplorer(href, currentUrl) {
  if (typeof href !== 'string' || !href.startsWith('/')) return href;
  try {
    const current = new URL(currentUrl), link = new URL(href, current);
    if (!SOLO_EXPLORER_PATHS.has(current.pathname) || current.searchParams.has('hall')
      || link.origin !== current.origin || ![SIGN_IN_PATH, SIGN_OUT_PATH].includes(link.pathname)) return href;
    const returnTo = link.searchParams.get('return_to');
    const puzzle = parsePuzzleCode(current.searchParams.get('puzzle'));
    if (!SOLO_EXPLORER_PATHS.has(returnTo) || puzzle === null) return href;
    link.searchParams.set('return_to', `${returnTo}?puzzle=${puzzle}`);
    return link.pathname + link.search + link.hash;
  } catch {
    return href;
  }
}

export function rememberAccountLogin(storage, href, currentUrl, now = Date.now()) {
  try {
    const current = new URL(currentUrl), link = new URL(href, current);
    const returnTo = link.searchParams.get('return_to');
    if (link.origin !== current.origin || link.pathname !== SIGN_IN_PATH || !returnTo?.startsWith('/')) return;
    const callback = new URL(returnTo, current);
    if (callback.origin !== current.origin) return;
    storage?.setItem(LOGIN_RETURN, JSON.stringify({entry:entryFor(callback),expiresAt:now+LOGIN_RETURN_WINDOW}));
  } catch { /* Sign-in works even when the browser does not keep session storage. */ }
}

export function takeAccountLogin(storage, currentUrl, state, now = Date.now()) {
  try {
    const saved = JSON.parse(storage?.getItem(LOGIN_RETURN) ?? 'null');
    if (!saved) return false;
    if (!Number.isFinite(saved.expiresAt) || saved.expiresAt <= now) {
      storage.removeItem(LOGIN_RETURN);
      return false;
    }
    if (saved.entry !== entryFor(new URL(currentUrl))) return false;
    const confirmed = state.signedIn && ['unadopted', 'select', 'cloud'].includes(state.mode);
    if (!confirmed && state.mode !== 'guest') return false;
    storage.removeItem(LOGIN_RETURN);
    return Boolean(confirmed);
  } catch { return false; }
}

export function archiveFromSnapshot(value) {
  return validateVisitorArchive({ format:'blue-isle-visitor-save',schemaVersion:2,
    progress:legacyProgress(value.journey),journey:value.journey,records:value.journey.records,
    visited:value.visited,quality:value.quality });
}
const equal = (a,b) => JSON.stringify(validateVisitorArchive(a)) === JSON.stringify(validateVisitorArchive(b));
export async function initExplorerAccount() {
  let tabs; try { tabs = sessionStorage; } catch { /* The guest island remains available. */ }
  const backing = guestStorage();
  let panel, state, clientId, hooks, switching, reloadQueued = false, loginChoice = false;
  let lastArchive = validateVisitorArchive({ format:'blue-isle-visitor-save',schemaVersion:1,
    progress:{done:[],notes:[],active:false},records:{},visited:[],quality:'auto' });
  const dialog = document.createElement('dialog');
  dialog.id = 'account-dialog'; dialog.setAttribute('aria-label','探索存档与账号');
  dialog.innerHTML = '<button class="dialog-close" data-close aria-label="关闭探索存档">×</button><p class="account-switch-note">切换存档后，小岛会重新载入。</p><div id="explorer-account-panel"></div><a class="account-hall-link" href="/hall">进入我的海风客厅 ↗</a>';
  document.body.append(dialog);
  const launch = document.createElement('button'); launch.type = 'button'; launch.id = 'account-launch';
  launch.textContent = '探索存档'; launch.setAttribute('aria-haspopup','dialog'); launch.setAttribute('aria-controls','account-dialog');
  launch.dataset.openAccount = '';
  document.getElementById('settings-button').after(launch);
  const launches = [...document.querySelectorAll('[data-open-account]')];
  const available = button => button?.isConnected && !button.disabled
    && !button.closest('[inert]') && button.getClientRects().length > 0;
  function openAccount(preferred) {
    hooks?.openDialog(dialog, {returnFocus:()=>available(preferred) ? preferred : launches.find(available)});
  }
  function getArchive() {
    const storage = getStorage(), loaded = readJourney(storage);
    if (loaded.readOnly) throw new Error(loaded.message);
    return lastArchive = archiveFromSnapshot(readVisitor(storage));
  }
  const viewArchive = () => { try { return getArchive(); } catch { return lastArchive; } };
  async function beforeSwitch() {
    if (hooks) { openAccount(); await hooks.beforeSwitch(); }
    await settleVisitorWrites();
  }
  function rememberActive(storage) {
    if (!tabs) throw new Error('浏览器不允许保存账号工作区，请先下载备份。');
    if (storage) tabs.setItem(ACTIVE,JSON.stringify({version:1,owner:storage.owner,tab:storage.tab}));
    else tabs.removeItem(ACTIVE);
  }
  function reload() {
    if (reloadQueued) return;
    reloadQueued = true;
    setTimeout(() => location.reload(),0);
  }
  async function applyAccount(value, meta) {
    const archive = validateVisitorArchive(value), current = getStorage();
    if (current?.owner === meta.identityKey && equal(viewArchive(),archive)) return;
    await beforeSwitch();
    const next = current?.owner === meta.identityKey ? current : accountStorage(meta.identityKey,clientId,backing);
    await refreshVisitor(next);
    await restoreVisitorArchive(next,archive,{source:'account-sync'});
    await visitorTransaction(stored => ({...stored,accountDirty:meta.source!=='cloud',accountBaseRevision:meta.revision}),{workspace:next.visitorWorkspace});
    rememberActive(next);
    if (!current?.owner) hooks?.rememberGuestScene();
    selectVisitorStorage(next); lastArchive = archive; reload();
  }
  async function useGuest() {
    if (!getStorage()?.visitorWorkspace) return;
    await beforeSwitch(); rememberActive(null); selectVisitorStorage(null); reload();
  }
  function backup(value, source='当前') {
    const url=URL.createObjectURL(new Blob([JSON.stringify({...value,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='BLUE-ISLE-'+source+'探索存档.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  const sync = createVisitorAccountSync({storage:backing,tabStorage:tabs,getArchive,
    onArchive:applyAccount,onGuest:useGuest,
    recoverDraft(identity) {
      const storage=getStorage(); if(storage?.owner!==identity)return null;
      const value=readVisitor(storage); if(!value.accountDirty)return null;
      const revision=Number.isSafeInteger(value.accountBaseRevision)?value.accountBaseRevision:0;
      return{archive:archiveFromSnapshot(value),revision,method:revision?'PUT':'POST',operationId:crypto.randomUUID()};
    },
    onStatus(next) {
      state=next;
      panel?.render({
        ...next,
        signInPath: accountAuthPathForExplorer(next.signInPath, location.href),
        signOutPath: accountAuthPathForExplorer(next.signOutPath, location.href),
      });
      const current=getStorage();
      const changedOwner=next.signedIn&&current?.owner&&next.identityKey&&next.identityKey!==current.owner;
      const needsChoice=next.mode==='unadopted'||next.needsChoice;
      if(!changedOwner&&takeAccountLogin(tabs,location.href,next)){
        loginChoice=needsChoice;
        if(loginChoice&&!document.querySelector('dialog[open]'))openAccount();
      }
      const label=loginChoice&&needsChoice?'存档 · 待确认'
        :next.pending?'存档 · 待同步':ACCOUNT_LAUNCH_LABELS[next.status]??'探索存档';
      for(const button of launches)button.textContent=label;
      if(changedOwner&&!switching){
        switching=useGuest().catch(()=>{}).finally(()=>{switching=null;});
      }
      if(next.syncedArchive&&current?.owner===next.identityKey){
        // Acknowledge only the exact current record. A newer local edit remains dirty.
        void visitorTransaction(stored=>stored&&equal(archiveFromSnapshot(stored),next.syncedArchive)
          ? {...stored,accountDirty:false,accountBaseRevision:next.revision}:stored,
        {workspace:current.visitorWorkspace}).catch(()=>{});
      }
    },
  });
  ({clientId}=await sync.prepareClient());
  try {
    const selected=JSON.parse(tabs?.getItem(ACTIVE)||'null');
    if(selected?.version===1){
      const next=accountStorage(selected.owner,clientId,backing);
      // A duplicated tab gets its own canonical slot as well as its own draft ID.
      if(selected.tab!==clientId){
        const original=accountStorage(selected.owner,selected.tab,backing);await refreshVisitor(original);
        const value=readVisitor(original);
        await restoreVisitorArchive(next,archiveFromSnapshot(value),{source:'account-sync'});
        await visitorTransaction(stored=>({...stored,accountDirty:value.accountDirty===true,accountBaseRevision:value.accountBaseRevision??0}),{workspace:next.visitorWorkspace});
      }
      selectVisitorStorage(next); rememberActive(next);
    }
  } catch { selectVisitorStorage(null); }
  try { await refreshVisitor(getStorage()); lastArchive=getArchive(); } catch { /* Existing read-only notices remain in the island. */ }
  async function localChoice(action) {
    await beforeSwitch(); await action();
    if(state?.mode==='cloud')await applyAccount(getArchive(),{source:state.pending?'local-selection':'cloud',identityKey:state.identityKey,revision:state.revision});
  }
  panel=createVisitorAccountPanel({container:dialog.querySelector('#explorer-account-panel'),getArchive:viewArchive,onBackup:backup,
    actions:{adopt:()=>localChoice(sync.adopt),keepCurrent:()=>localChoice(sync.keepCurrent),
      useCloud:async()=>{await beforeSwitch();await sync.useCloud();},retry:sync.retry}});
  const signIn=dialog.querySelector('[data-signin]');
  let preparingLogin=false,followLogin=false;
  signIn.addEventListener('click',async event=>{
    if(followLogin||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||getStorage()?.owner)return;
    event.preventDefault();
    if(preparingLogin||signIn.hidden)return;
    preparingLogin=true;
    const href=signIn.href,error=dialog.querySelector('[data-error]');
    signIn.setAttribute('aria-disabled','true');
    error.hidden=true;
    try{
      await beforeSwitch();
      if(!dialog.open||signIn.hidden||signIn.href!==href)return;
      hooks?.rememberGuestScene();
      rememberAccountLogin(tabs,href,location.href);
      // Reuse the real anchor so the platform's top-level auth target stays intact.
      followLogin=true;
      signIn.click();
    }catch(cause){
      error.textContent=cause instanceof Error?cause.message:'本机进度暂时无法确认，请先下载当前备份。';
      error.hidden=false;
    }finally{
      followLogin=false;
      preparingLogin=false;
      signIn.removeAttribute('aria-disabled');
    }
  });
  const stop=observeVisitorCommits(({storage,value,source})=>{
    if(source!=='account-sync'&&storage===getStorage()){sync.queue(archiveFromSnapshot(value));panel.render();}
  });
  addEventListener('pagehide',event=>{
    if(!event.persisted){sync.dispose();stop();}
  });
  addEventListener('pageshow',event=>{
    if(event.persisted)void sync.init();
  });
  return{attach(value){
    hooks=value;
    for(const button of launches)button.addEventListener('click',()=>{panel.render();openAccount(button);});
    void sync.init();
  }};
}
