import { normalizePetSave, PET_COATS } from './pet-life.mjs';

const endpoint = '/api/pet-account';
const hallIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const activeKey = 'blue-isle-pet-active-workspace-v1';
const signInBackKey = 'blueIslePetSignInBack';
const draftPrefix = 'blue-isle-pet-account-draft-v1:';
const draftKey = key => draftPrefix + key;
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isCloudCopy = saved => saved?.cloudConfirmed === true || saved?.backupConfirmed === null;
const cloudChanged = '云端档案刚更新，请查看新版后再选择。';
const checkSaveNotice = '暂时无法确认刚才的保存。连接恢复后，请先检查账号。';

const archiveFields = [
  ['宠物名', archive => archive.pet.name],
  ['小屋名', archive => archive.homeName],
  ['种类', archive => archive.pet.species === 'cat' ? '小猫' : '小狗'],
  ['毛色', archive => PET_COATS[archive.pet.coat].name],
  ['性格', archive => archive.pet.personality === 'calm' ? '慢悠悠' : '好奇'],
  ['抚摸', archive => `${archive.counts.pets} 次`],
  ['呼唤', archive => `${archive.counts.calls} 次`],
  ['接球', archive => `${archive.counts.fetches} 轮`],
  ['首轮保存', archive => archive.firstPlaySaved ? '已保存' : archive.counts.fetches ? '待确认' : '尚未接球'],
];

export function renderPetArchiveComparison(table, current, candidate) {
  const rows = table.tBodies[0];
  rows.replaceChildren();
  if (!candidate) return;
  let hasDifferences = false;
  for (const [label, value] of archiveFields) {
    const localValue = current ? value(current) : '—';
    const candidateValue = value(candidate);
    const differs = !current || localValue !== candidateValue;
    if (!differs && label !== '宠物名') continue;
    const row = rows.insertRow();
    row.classList.toggle('archive-field-differs', differs);
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = label;
    row.append(heading);
    row.insertCell().textContent = localValue;
    row.insertCell().textContent = candidateValue;
    hasDifferences ||= differs;
  }
  if (!hasDifferences) {
    const message = rows.insertRow().insertCell();
    message.colSpan = 3;
    message.textContent = '两份档案内容相同。';
  }
}

function archiveForSave(archive) {
  return normalizePetSave({ ...archive, firstPlaySaved: true });
}

function hasSubmittedArchive(next, body) {
  return next.signedIn && next.key === body.sessionKey && next.revision > body.revision
    && equal(next.archive, body.archive);
}

function confirmsSave(next, body) {
  return next.lastOperationId === body.operationId && next.revision === body.revision + 1
    && hasSubmittedArchive(next, body);
}

function authLink(value, path, returnTo) {
  const expected = path + '?return_to=' + encodeURIComponent(returnTo);
  if (value !== expected) throw new Error('账号入口暂时无法读取。');
  return expected;
}

function setSignInBackMarker(keep) {
  try {
    const state = { ...history.state };
    if (keep) state[signInBackKey] = true;
    else delete state[signInBackKey];
    history.replaceState(state, '');
  } catch { /* If history is unavailable, the usual sign-in callback still works. */ }
}

function snapshot(value) {
  if (typeof value?.signedIn !== 'boolean') throw new Error('账号状态暂时无法读取。');
  const links = {
    signInPath: authLink(value.signInPath, '/signin-with-chatgpt', '/pet-island?pet-account=1'),
    signOutPath: authLink(value.signOutPath, '/signout-with-chatgpt', '/pet-island'),
  };
  if (!value.signedIn) return { signedIn: false, ...links };
  if (typeof value.sessionKey !== 'string' || !/^[0-9a-f]{64}$/.test(value.sessionKey)
      || !Number.isSafeInteger(value.revision) || value.revision < 0
      || Boolean(value.archive) !== (value.revision > 0)) {
    throw new Error('账号档案暂时无法读取。');
  }
  return { ...links, signedIn: true, key: value.sessionKey, revision: value.revision,
    archive: value.archive ? normalizePetSave(value.archive) : null,
    displayName: typeof value.displayName === 'string' ? value.displayName : '小岛居民',
    updatedAt: value.updatedAt, lastOperationId: value.lastOperationId };
}

export function createPetAccountPanel({
  session, getArchive, canLeaveGuest, showAccount, showGuest, onWorkspaceChanged,
  onStatusChanged, onGuestCompletion, onAuthReturn,
}) {
  const field = id => document.getElementById(id);
  const section = field('pet-cloud'), status = field('pet-cloud-status');
  const signIn = field('pet-sign-in'), signOut = field('pet-sign-out');
  const hall = field('pet-cloud-hall');
  const handoff = field('pet-hall-handoff'), handoffHint = field('pet-hall-handoff-hint');
  const handoffCreate = field('pet-hall-create');
  const cloudEntry = field('pet-cloud-entry'), entryName = field('pet-cloud-entry-name');
  const entrySummary = field('pet-cloud-entry-summary');
  const entryRestore = field('pet-cloud-entry-restore'), entryStatus = field('pet-cloud-entry-status');
  const journeyLogin = field('pet-journey-login'), journeySave = field('pet-journey-save');
  const saveButton = field('pet-cloud-save'), restore = field('pet-cloud-restore'), refreshButton = field('pet-cloud-refresh');
  const guest = field('pet-cloud-guest'), draftButton = field('pet-cloud-draft');
  const comparison = field('pet-cloud-conflict'), useCloud = field('pet-cloud-use'), overwrite = field('pet-cloud-overwrite');
  const comparisonTitle = field('pet-cloud-conflict-title');
  const comparisonTable = field('pet-cloud-compare'), comparisonHint = field('pet-cloud-conflict-hint');
  const restoreReview = field('pet-cloud-restore-review');
  const keepLocal = field('pet-cloud-keep-local'), discardLocal = field('pet-cloud-discard-local');
  const overwriteHint = comparisonHint.textContent;
  const memoryDrafts = new Map();
  let remote = null, workspace = null, conflict = null, pending = null, resumeWorkspace = null;
  let reviewedDraft = null;
  let checking = null, writing = false, recheckAfterWrite = false, epoch = 0, verified = false;
  const waitingForSave = () => Boolean(pending && (writing || checking));
  let localActivity = 0;
  let entryRestoreAttempted = false;
  let notice = '', readNotice = '';
  const params = new URL(location.href).searchParams;
  const hallValues = params.getAll('hallReturn');
  const returnHall = hallValues.length === 1 && hallValues[0].length === 36 && hallIdPattern.test(hallValues[0])
    ? hallValues[0].toLowerCase() : '';
  const hallHref = returnHall ? `/hall/${returnHall}#hall-pet` : '/hall';
  const hallLogin = returnHall
    ? '/signin-with-chatgpt?return_to=' + encodeURIComponent('/pet-island?pet-account=1&hallReturn=' + returnHall) : '';
  const returnedFromSignIn = history.state?.[signInBackKey] === true;
  if (returnedFromSignIn) setSignInBackMarker(false);
  let awaitingAuthReturn = returnedFromSignIn || params.get('pet-account') === '1';
  let authReturnShown = false;
  if (returnHall) {
    hall.href = hallHref;
    hall.textContent = '返回原大厅';
    field('pet-hall-entry').href = hallHref;
    field('pet-hall-entry').textContent = '返回原大厅';
  }

  function read(key) {
    try { return session?.getItem(key) ?? null; } catch { return null; }
  }

  function write(key, value) {
    try {
      if (!session) return false;
      if (value === null) session.removeItem(key);
      else session.setItem(key, value);
      return true;
    } catch { return false; }
  }

  function draft(key) {
    try {
      const memory = memoryDrafts.get(key);
      const saved = JSON.parse(memory?.value ?? read(draftKey(key)));
      if (Number.isSafeInteger(saved?.revision) && saved.revision > 0) {
        return { archive: normalizePetSave(saved.archive), revision: saved.revision,
          backupConfirmed: memory?.backedUp ?? saved.backupConfirmed,
          ...(saved.cloudConfirmed === true ? { cloudConfirmed: true } : {}) };
      }
    } catch { /* A damaged tab draft can be replaced from the cloud. */ }
    return null;
  }

  function storeDraft(archive) {
    if (!workspace) return 'memory';
    const { key, revision } = workspace;
    const storageKey = draftKey(key);
    const value = JSON.stringify({ archive, revision });
    const inCloud = verified && remote?.key === key && remote.revision === revision && equal(remote.archive, archive);
    const previous = draft(key);
    const sameArchive = equal(previous?.archive, archive);
    const backedUp = sameArchive && previous.backupConfirmed === true;
    // Preserve a receipt for the same archive and revision through later account checks.
    const cloudCopy = inCloud || (sameArchive && previous.revision === revision && isCloudCopy(previous));
    const tabValue = JSON.stringify({
      archive, revision, backupConfirmed: backedUp || (cloudCopy ? null : false),
      ...(cloudCopy && backedUp ? { cloudConfirmed: true } : {}),
    });
    if (write(storageKey, tabValue) || read(storageKey) === tabValue) {
      memoryDrafts.delete(key);
      write(activeKey, key);
      return inCloud ? 'cloud' : 'tab';
    }
    if (inCloud) {
      memoryDrafts.delete(key);
      // A previous local revision must not win over the confirmed cloud copy on return.
      if (write(storageKey, null)) write(activeKey, key);
      else write(activeKey, null);
      return 'cloud';
    }
    memoryDrafts.set(key, { value, backedUp });
    return 'memory';
  }

  function tabDraftNeedsBackup(key, saved = draft(key)) {
    // Unmarked drafts from older versions are pending until matched to their account's cloud copy.
    return Boolean(saved && saved.backupConfirmed !== true && !isCloudCopy(saved)
      && !(verified && remote?.key === key && equal(remote.archive, saved.archive)));
  }

  function detachedDraftNeedsReview(current, archive, saved = current?.signedIn ? draft(current.key) : null) {
    // The current visitor archive is kept separately. Protect a different unsynced account draft.
    return Boolean(!workspace && saved && !equal(saved.archive, archive) && tabDraftNeedsBackup(current.key, saved));
  }

  function hasDraftsNeedingBackup() {
    if ([...memoryDrafts.values()].some(saved => !saved.backedUp)) return true;
    try {
      for (let i = 0; i < (session?.length ?? 0); i++) {
        const name = session.key(i);
        if (!name?.startsWith(draftPrefix)) continue;
        const key = name.slice(draftPrefix.length);
        // When a local write failed, the newer in-memory draft takes precedence.
        if (!memoryDrafts.has(key) && tabDraftNeedsBackup(key)) return true;
      }
    } catch { /* In-memory drafts are checked above. */ }
    return false;
  }

  function markCurrentDraftBackedUp(archive) {
    if (!workspace) return false;
    const { key } = workspace;
    const saved = draft(key);
    if (!equal(saved?.archive, archive)) return false;
    const memory = memoryDrafts.get(key);
    if (memory) {
      memory.backedUp = true;
      render();
      return true;
    }
    if (!tabDraftNeedsBackup(key)) return false;
    if (!write(draftKey(key), JSON.stringify({ ...saved, backupConfirmed: true }))) {
      // The downloaded file was confirmed; keep its receipt for this exact draft in this page.
      memoryDrafts.set(key, { value: JSON.stringify(saved), backedUp: true });
    }
    render();
    return true;
  }

  function isUnchangedCloudCopy(cloud, archive) {
    return Boolean(workspace?.cloudBase && workspace.key === cloud?.key && workspace.cloudBase === JSON.stringify(archive));
  }

  function restoreDraftAtRisk(cloud, archive) {
    if (!workspace || workspace.key !== cloud?.key || !cloud.archive || !archive ||
        equal(archive, cloud.archive) || isUnchangedCloudCopy(cloud, archive)) return null;
    const saved = draft(workspace.key);
    if (equal(saved?.archive, archive) && !tabDraftNeedsBackup(workspace.key, saved)) return null;
    // A review only authorizes this exact local draft and the cloud version shown beside it.
    return JSON.stringify([cloud.key, cloud.revision, localActivity, archive]);
  }

  function render({ focusComparison = false } = {}) {
    const focused = document.activeElement;
    // Keep the last snapshot for reconciliation without displaying it during an identity check.
    const current = verified && !checking ? remote : null;
    const signed = current?.signedIn, busy = Boolean(checking || writing);
    const confirming = waitingForSave();
    const archive = getArchive(), savedDraft = signed ? draft(current.key) : null;
    const reviewDraft = detachedDraftNeedsReview(current, archive, savedDraft);
    const visibleConflict = signed && !reviewDraft ? conflict : null;
    const restoreNewer = visibleConflict && !pending && isUnchangedCloudCopy(visibleConflict, archive);
    const draftAtRisk = visibleConflict && restoreDraftAtRisk(visibleConflict, archive);
    if (!busy && reviewedDraft !== draftAtRisk) reviewedDraft = null;
    const reviewOpen = Boolean(reviewedDraft && reviewedDraft === draftAtRisk);
    const differs = current?.archive && !equal(archive, current.archive);
    const canFinishFirstPlay = archive?.counts.fetches && !archive.firstPlaySaved && !current?.archive?.firstPlaySaved;
    const canSave = Boolean(signed && !reviewDraft && !restoreNewer
      && (pending || (current.archive ? differs || canFinishFirstPlay : !workspace)));
    const canResume = reviewDraft || (savedDraft && !isCloudCopy(savedDraft) && current.archive
      && !equal(savedDraft.archive, archive) && !equal(savedDraft.archive, current.archive));
    const canRestoreFromIsland = signed && current.archive && !archive && !workspace && !visibleConflict && !reviewDraft;
    if (current || archive || workspace) entryRestoreAttempted = false;
    const canRecheckFromIsland = entryRestoreAttempted && !current;
    cloudEntry.hidden = !(canRestoreFromIsland || canRecheckFromIsland);
    entrySummary.hidden = !canRestoreFromIsland;
    entryName.textContent = canRestoreFromIsland ? current.archive.pet.name : '';
    entryRestore.setAttribute('aria-disabled', String(busy));
    entryRestore.textContent = canRecheckFromIsland ? busy ? '正在检查账号…' : '重新检查账号' : '恢复云端宠物';
    const entryMessage = canRecheckFromIsland && !busy ? '暂时无法确认云端档案。连接恢复后，可以在这里重新检查。'
      : canRestoreFromIsland && notice === cloudChanged ? notice : '';
    if (entryStatus.textContent !== entryMessage) entryStatus.textContent = entryMessage;
    section.dataset.state = writing ? 'saving' : checking ? 'checking' : visibleConflict ? 'conflict'
      : !current ? 'unavailable' : !signed ? 'guest' : workspace ? 'active' : 'ready';
    document.body.dataset.petWorkspace = workspace ? 'account' : 'guest';
    signIn.hidden = !current || signed;
    signOut.hidden = !signed;
    hall.hidden = !signed && !returnHall;
    const completedHere = Boolean(archive?.firstPlaySaved && !returnHall);
    journeyLogin.hidden = !(completedHere && current?.signedIn === false && canLeaveGuest());
    journeySave.hidden = !(!returnHall && archive?.counts.fetches && canSave);
    journeySave.disabled = busy;
    if (current) {
      signIn.href = hallLogin || current.signInPath;
      journeyLogin.href = current.signInPath;
      signOut.href = current.signOutPath;
    }
    handoff.hidden = !returnHall || confirming;
    if (returnHall) {
      const savedForHall = signed && current.archive;
      handoffCreate.hidden = !signed || Boolean(archive || savedForHall) || reviewDraft;
      handoffCreate.disabled = busy;
      handoffHint.textContent = reviewDraft ? '打开账号草稿后，可以保存到账号或下载备份。切换时会保留访客档案。'
        : visibleConflict ? '请在下方选择要用的档案。回原大厅后，可以更新宠物展示。'
        : savedForHall ? workspace
        ? '已载入账号宠物。编辑后保存到账号，再回原大厅选择展示。'
        : '点「恢复云端宠物」可编辑账号宠物。也可以直接返回原大厅。'
        : !current ? '确认账号后，就可以准备大厅宠物。'
        : !signed ? '登录后可保存宠物，再返回原大厅。'
        : archive ? '把当前宠物保存到账号，再返回原大厅选择展示。' : '先创建宠物，再把它保存到账号。';
    }
    saveButton.hidden = !signed || !archive || Boolean(visibleConflict) || reviewDraft;
    saveButton.textContent = writing ? '保存中…' : pending ? '重试保存' : canSave ? '保存到账号' : '已同步';
    restore.hidden = !signed || !current.archive || Boolean(workspace) || Boolean(visibleConflict) || reviewDraft;
    guest.hidden = !workspace;
    draftButton.hidden = !canResume || Boolean(visibleConflict);
    refreshButton.hidden = current?.signedIn === false && !awaitingAuthReturn;
    refreshButton.textContent = awaitingAuthReturn || !current ? '重新检查账号' : '检查云端';
    refreshButton.disabled = busy && !awaitingAuthReturn;
    refreshButton.setAttribute('aria-disabled', String(busy));
    saveButton.disabled = busy || !canSave;
    guest.disabled = busy;
    for (const button of [restore, draftButton, useCloud, overwrite]) button.disabled = busy || !signed;
    comparison.hidden = !visibleConflict;
    comparisonTable.tHead.rows[0].cells[2].textContent = visibleConflict ? `云端版本 ${visibleConflict.revision}` : '云端档案';
    renderPetArchiveComparison(comparisonTable, archive, visibleConflict?.archive);
    comparisonHint.hidden = !archive || reviewOpen;
    comparisonHint.textContent = restoreNewer ? '当前档案没有本机修改。选择「使用云端档案」可恢复新版。'
      : draftAtRisk ? '当前账号档案有未备份的本机修改。' : overwriteHint;
    useCloud.hidden = reviewOpen;
    restoreReview.hidden = !reviewOpen;
    keepLocal.disabled = discardLocal.disabled = busy || !reviewOpen;
    overwrite.hidden = Boolean(restoreNewer || reviewOpen);
    if (visibleConflict) {
      overwrite.disabled = busy || !archive;
      overwrite.textContent = writing ? '保存中…' : pending ? '重试刚才的保存' : '用当前档案更新云端';
    }
    status.textContent = writing ? '正在保存到账号，确认后可进入大厅。'
      : checking ? confirming ? '正在确认保存结果，请稍等。' : '正在检查账号档案…' :
      readNotice || (!current ? '云端暂时无法连接，本机档案仍可使用。'
        : reviewDraft ? '这个标签页还有未同步的账号草稿，请先选择「继续标签页草稿」。'
        : notice || (visibleConflict ? '请选择本次要使用的档案。'
        : !signed ? awaitingAuthReturn ? '还没确认登录。可以重新检查账号，或再登录一次。'
          : '登录后可以把宠物保存到账号，在其他设备恢复。'
        : workspace ? (differs ? '当前标签页有修改，可保存到账号。' : '这份宠物档案已同步到账号。')
        : current.archive ? `账号里有「${current.archive.pet.name}」，可以恢复到这座小岛。`
        : `你好，${current.displayName}。可以把当前宠物保存到账号。`));
    if (focusComparison && visibleConflict) {
      comparisonTitle.focus();
    } else if (cloudEntry.hidden && focused === entryRestore && !document.querySelector('dialog[open]')) {
      field('journey-next').focus({ preventScroll: true });
    } else if (section.contains(focused) && focused.closest('[hidden]')) {
      field('pet-cloud-title').focus({ preventScroll: true });
    }
    onStatusChanged();
  }

  function activate(next, revision, key) {
    resumeWorkspace = null;
    showAccount(normalizePetSave(next));
    const cloudBase = remote?.key === key && remote.revision === revision && remote.archive
      ? JSON.stringify(remote.archive) : null;
    workspace = { key, revision, cloudBase };
    onWorkspaceChanged(storeDraft(next));
  }

  function detach({ showCloudStatus = false } = {}) {
    epoch++;
    resumeWorkspace = null;
    reviewedDraft = null;
    write(activeKey, null);
    const wasAccount = Boolean(workspace);
    workspace = null;
    conflict = null;
    pending = null;
    if (wasAccount) showGuest(showCloudStatus);
  }

  async function request(method = 'GET', body, signal = AbortSignal.timeout(8000)) {
    const response = await fetch(endpoint, {
      method, credentials: 'same-origin', cache: 'no-store', signal,
      ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
    });
    return { status: response.status, ok: response.ok, data: await response.json() };
  }

  function acceptSaved(next, savedArchive, alreadyInCloud = false) {
    remote = next;
    verified = true;
    pending = null;
    conflict = null;
    const current = getArchive();
    // Adopt completion only if this receipt covers the entire current archive.
    const matches = Boolean(current && equal(archiveForSave(current), savedArchive));
    const completedNow = matches && savedArchive.firstPlaySaved && !current.firstPlaySaved;
    const confirmed = alreadyInCloud ? '这份档案已在账号云端确认。' : '宠物已保存到账号。';
    const previous = alreadyInCloud ? '上次选中的档案已在账号云端确认。' : '上次的档案已保存。';
    if (completedNow) current.firstPlaySaved = true;
    if (workspace && current) {
      workspace.revision = next.revision;
      workspace.cloudBase = JSON.stringify(next.archive);
      const durability = storeDraft(current);
      notice = matches ? confirmed : previous + '当前修改还在这个标签页，可再次保存。';
      onWorkspaceChanged(durability);
    } else if (matches && field('home-dialog').open) {
      activate(next.archive, next.revision, next.key);
      notice = confirmed;
    } else {
      if (completedNow) onGuestCompletion();
      notice = matches ? confirmed + '当前继续使用访客档案。'
        : previous + '访客档案还有新修改，可以继续留在本机。';
    }
  }

  function reconcileMatchingWorkspace(next) {
    const archive = getArchive();
    if (!workspace || workspace.key !== next.key || !next.archive || !equal(next.archive, archive)) return false;
    workspace.revision = next.revision;
    workspace.cloudBase = JSON.stringify(next.archive);
    conflict = null;
    notice = '当前修改已在账号云端确认。';
    onWorkspaceChanged(storeDraft(archive));
    return true;
  }

  function acceptRemote(next) {
    if (remote && remote.key !== next.key) {
      const wasAccount = Boolean(workspace), wasSaving = Boolean(pending);
      detach();
      notice = wasAccount ? '登录状态已改变，已回到访客档案。'
        : wasSaving ? '登录状态已改变，请重新确认要保存的档案。' : '';
    }
    if (remote?.key !== next.key) {
      conflict = null;
      pending = null;
      if (read(activeKey) && read(activeKey) !== next.key) write(activeKey, null);
    }
    remote = next;
    verified = true;
    if (pending) {
      const { body } = pending;
      const confirmed = confirmsSave(next, body);
      if (confirmed || hasSubmittedArchive(next, body)) {
        acceptSaved(next, body.archive, !confirmed);
        return;
      }
      if (next.revision > body.revision) {
        pending = null;
        // A different operation can already have stored this exact workspace.
        if (reconcileMatchingWorkspace(next)) return;
        conflict = next;
        notice = '云端已有更新的档案。请选择要使用的版本。';
        if (!memoryDrafts.has(next.key) || !equal(getArchive(), next.archive)) return;
      } else {
        notice = '云端尚未确认这次保存。可以重试刚才的保存。';
        return;
      }
    }
    if (workspace && workspace.revision !== next.revision && reconcileMatchingWorkspace(next)) return;
    const cached = next.signedIn ? draft(next.key) : null;
    const cachedMatchesCloud = cached && cached.backupConfirmed !== true && !isCloudCopy(cached)
      && equal(cached.archive, next.archive);
    if (memoryDrafts.has(next.key) || cachedMatchesCloud) {
      if (workspace?.key === next.key) {
        if (reconcileMatchingWorkspace(next)) return;
        const durability = storeDraft(getArchive());
        if (durability !== 'memory') onWorkspaceChanged(durability);
      } else if (equal(cached?.archive, next.archive)) {
        memoryDrafts.delete(next.key);
        write(draftKey(next.key), null);
        onWorkspaceChanged();
      }
    }
    const workspaceOutdated = workspace && next.revision !== workspace.revision;
    if (next.archive && (workspaceOutdated || (conflict && next.revision !== conflict.revision))) {
      conflict = next;
      notice = '另一处小岛更新了云端宠物。请选择要用的档案。';
    }
  }

  function resumeAuthReturn() {
    if (!awaitingAuthReturn) return;
    if (!authReturnShown) {
      if (!onAuthReturn()) return;
      authReturnShown = true;
    }
    if (!verified || !remote?.signedIn) return;
    awaitingAuthReturn = false;
    const url = new URL(location.href);
    if (url.searchParams.has('pet-account')) {
      url.searchParams.delete('pet-account');
      history.replaceState(history.state, '', url);
    }
  }

  function discardResume() {
    if (resumeWorkspace && read(activeKey) === resumeWorkspace.key) write(activeKey, null);
    resumeWorkspace = null;
  }

  function resumeVerifiedWorkspace(next) {
    const previous = resumeWorkspace;
    if (!previous) return;
    if (next.key !== previous.key || !next.archive || workspace
        || read(activeKey) !== previous.key || JSON.stringify(getArchive()) !== previous.guestArchive) {
      discardResume();
      return;
    }
    const saved = draft(next.key);
    // A cached cloud copy is replaceable once this account's latest copy is verified.
    const local = isCloudCopy(saved) ? null : saved;
    activate(local?.archive ?? next.archive, local?.revision ?? next.revision, next.key);
    if (workspace.revision !== next.revision) conflict = next;
  }

  function refresh(replaceRead = false) {
    if (!replaceRead && checking) return checking.task;
    if (!replaceRead && writing) return Promise.resolve(false);
    const previous = checking, originalEpoch = epoch;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const readAttempt = { controller, task: null };
    checking = readAttempt;
    previous?.controller.abort();
    if (replaceRead) {
      verified = false;
      if (writing) recheckAfterWrite = true;
    }
    const isCurrent = () => checking === readAttempt && epoch === originalEpoch;
    let accepted = false;
    readAttempt.task = request('GET', undefined, controller.signal).then(response => {
      if (!isCurrent()) return false;
      if (controller.signal.aborted || !response.ok) throw new Error(response.data?.message);
      const next = snapshot(response.data);
      readNotice = '';
      accepted = true;
      // During a write this read confirms identity. Reconcile the receipt with a read after the write settles.
      if (writing && next.key === remote?.key) {
        verified = true;
        return true;
      }
      acceptRemote(next);
      resumeVerifiedWorkspace(next);
      return true;
    }).catch(() => {
      if (!isCurrent()) return false;
      verified = false;
      readNotice = pending ? checkSaveNotice : awaitingAuthReturn
        ? '暂时无法检查账号，本机档案仍可使用。'
        : '暂时无法检查云端，本机档案仍可使用。';
      return false;
    }).finally(() => {
      clearTimeout(timeout);
      if (checking !== readAttempt) return;
      if (accepted || epoch === originalEpoch) resumeAuthReturn();
      checking = null;
      render();
    });
    render();
    return readAttempt.task;
  }

  async function save(toRevision, retry = null) {
    const original = getArchive();
    if (writing || checking || !verified || !remote?.signedIn || !original) return;
    if (detachedDraftNeedsReview(remote, original)) { render(); return; }
    const key = remote.key, originalEpoch = epoch;
    const body = retry?.body ?? {
      sessionKey: key, revision: toRevision, archive: archiveForSave(original), operationId: crypto.randomUUID(),
    };
    pending = { body };
    writing = true;
    notice = '';
    readNotice = '';
    render();
    let checkAfterWrite = false;
    try {
      const response = await request(body.revision ? 'PUT' : 'POST', body);
      if (epoch !== originalEpoch || recheckAfterWrite) return;
      if (response.status === 401 || response.data?.error === 'account_changed') {
        detach();
        remote = null;
        verified = false;
        notice = '登录状态已改变，已回到访客档案。';
        return;
      }
      if (response.status === 409 && response.data.error === 'conflict') {
        const next = snapshot(response.data);
        if (next.key !== key) throw new Error('登录状态已变更。');
        if (hasSubmittedArchive(next, body)) {
          acceptSaved(next, body.archive, true);
          return;
        }
        remote = next;
        pending = null;
        if (!reconcileMatchingWorkspace(next)) conflict = next;
        return;
      }
      if (!response.ok) {
        if (response.status < 500) pending = null;
        throw new Error(response.data?.message || '云端暂时无法保存，请重试。');
      }
      const next = snapshot(response.data);
      if (!confirmsSave(next, body)) throw new Error('无法确认云端档案。');
      acceptSaved(next, body.archive);
    } catch (error) {
      if (epoch !== originalEpoch || recheckAfterWrite) return;
      checkAfterWrite = Boolean(pending);
      notice = pending ? checkSaveNotice : error.message;
    } finally {
      const verifyReceipt = recheckAfterWrite && epoch === originalEpoch;
      recheckAfterWrite = false;
      writing = false;
      if (verifyReceipt) void refresh(true);
      else {
        render();
        if (!remote || checkAfterWrite) void refresh();
      }
    }
  }

  async function confirmMatchingGuestSave(archive, selectedArchive) {
    const key = remote.key, originalEpoch = epoch;
    const originalArchive = JSON.stringify(archive);
    const originalActivity = localActivity;
    notice = '';
    if (!await refresh() || epoch !== originalEpoch || remote?.key !== key) return;
    const current = getArchive();
    if (workspace || localActivity !== originalActivity || JSON.stringify(current) !== originalArchive) {
      notice = '这座小岛刚有新的操作，请确认档案后再保存。';
      render();
      return;
    }
    if (detachedDraftNeedsReview(remote, current)) { render(); return; }
    if (remote.archive && equal(remote.archive, selectedArchive)) {
      acceptSaved(remote, selectedArchive, true);
      render();
      return;
    }
    conflict = remote.archive ? remote : null;
    notice = conflict ? cloudChanged : '云端档案已更新，可以重新保存本机宠物。';
    render({ focusComparison: field('home-dialog').open });
  }

  saveButton.addEventListener('click', () => {
    if (checking || writing || !verified || !remote?.signedIn) return;
    if (detachedDraftNeedsReview(remote, getArchive())) { render(); return; }
    if (pending) { void save(pending.body.revision, pending); return; }
    if (!workspace && remote?.archive) {
      const archive = getArchive();
      const selectedArchive = archive && archiveForSave(archive);
      if (selectedArchive && equal(remote.archive, selectedArchive)) {
        void confirmMatchingGuestSave(archive, selectedArchive);
        return;
      }
      conflict = remote;
      notice = '当前账号已有云端宠物。确认后才会替换。';
      render({ focusComparison: true });
      return;
    }
    void save(workspace?.revision ?? 0);
  });
  async function chooseCloud(discard = false) {
    if (checking || writing || !verified) return;
    const current = getArchive();
    if (detachedDraftNeedsReview(remote, current)) { render(); return; }
    const selected = conflict ?? remote;
    if (!selected?.archive) return;
    const draftAtRisk = restoreDraftAtRisk(selected, current);
    const authorizedDiscard = discard && draftAtRisk && reviewedDraft === draftAtRisk ? draftAtRisk : null;
    if (discard && !authorizedDiscard) { render(); return; }
    if (draftAtRisk && !authorizedDiscard) {
      reviewedDraft = draftAtRisk;
      render();
      keepLocal.focus();
      return;
    }
    const originalEpoch = epoch;
    const originalArchive = JSON.stringify(current);
    const originalActivity = localActivity;
    notice = '';
    if (!await refresh() || epoch !== originalEpoch || remote?.key !== selected.key || !remote.archive) return;
    if (remote.revision !== selected.revision) {
      notice = cloudChanged;
      render();
      return;
    }
    const archiveChanged = JSON.stringify(getArchive()) !== originalArchive;
    if (localActivity !== originalActivity || archiveChanged) {
      notice = `这座小岛刚有新的${archiveChanged ? '修改' : '操作'}，可以再选择一次云端档案。`;
      render();
      return;
    }
    if (detachedDraftNeedsReview(remote, getArchive())) { render(); return; }
    const latestRisk = restoreDraftAtRisk(remote, getArchive());
    if (latestRisk && latestRisk !== authorizedDiscard) {
      reviewedDraft = latestRisk;
      render();
      keepLocal.focus();
      return;
    }
    reviewedDraft = null;
    activate(remote.archive, remote.revision, remote.key);
    conflict = null;
    pending = null;
    notice = '已恢复云端宠物。';
    render();
    return true;
  }
  restore.addEventListener('click', () => chooseCloud());
  useCloud.addEventListener('click', () => chooseCloud());
  keepLocal.addEventListener('click', () => {
    reviewedDraft = null;
    render();
    useCloud.focus();
  });
  discardLocal.addEventListener('click', () => chooseCloud(true));
  entryRestore.addEventListener('click', () => {
    if (checking || writing) return;
    if (!verified) {
      if (entryRestoreAttempted) void refresh();
      return;
    }
    entryRestoreAttempted = true;
    void chooseCloud();
  });
  overwrite.addEventListener('click', () => {
    if (pending) { void save(pending.body.revision, pending); return; }
    if (conflict && !isUnchangedCloudCopy(conflict, getArchive())) void save(conflict.revision);
  });
  refreshButton.addEventListener('click', () => {
    if (checking || writing) return;
    notice = '';
    void refresh();
  });
  // Sign-out is a document navigation and can be canceled before leaving this workspace.
  guest.addEventListener('click', () => {
    detach({ showCloudStatus: true });
    notice = '已切回访客档案。';
    readNotice = '';
    render();
  });
  draftButton.addEventListener('click', async () => {
    if (checking || writing || !verified) return;
    const key = remote?.key;
    const originalEpoch = epoch;
    const originalArchive = JSON.stringify(getArchive());
    const originalActivity = localActivity;
    if (!await refresh() || epoch !== originalEpoch || remote?.key !== key) return;
    const archiveChanged = JSON.stringify(getArchive()) !== originalArchive;
    if (localActivity !== originalActivity || archiveChanged) {
      notice = `这座小岛刚有新的${archiveChanged ? '修改' : '操作'}，可以再选择一次标签页草稿。`;
      render();
      return;
    }
    const previous = draft(key);
    if (!previous || isCloudCopy(previous)) return;
    activate(previous.archive, previous.revision, key);
    conflict = remote.archive && remote.revision !== previous.revision ? remote : null;
    notice = '已恢复此标签页的账号草稿。';
    render();
  });
  const verifyVisible = () => {
    // A sibling tab can change the signed-in account while this island is in the background.
    if (!document.hidden && navigator.onLine) void refresh(true);
  };
  window.addEventListener('focus', verifyVisible);
  document.addEventListener('visibilitychange', verifyVisible);
  window.addEventListener('online', verifyVisible);

  return {
    get active() { return Boolean(workspace); },
    get confirmingSave() { return waitingForSave(); },
    currentDraftInMemory() { return Boolean(workspace && memoryDrafts.has(workspace.key)); },
    currentDraftNeedsBackup({ includeTab = false } = {}) {
      if (!workspace) return false;
      const saved = memoryDrafts.get(workspace.key);
      return saved ? !saved.backedUp : includeTab && tabDraftNeedsBackup(workspace.key);
    },
    hasDraftsNeedingBackup,
    markCurrentDraftBackedUp,
    hasCloudArchive(archive) { return Boolean(verified && remote?.archive && equal(archive, remote.archive)); },
    changed() {
      if (resumeWorkspace && JSON.stringify(getArchive()) !== resumeWorkspace.guestArchive) discardResume();
      notice = '';
      render();
    },
    storeDraft,
    noteLocalActivity() {
      localActivity++;
      discardResume();
    },
    refresh,
    rememberSignInDeparture() {
      setSignInBackMarker(true);
    },
    resumeAuthReturn,
    start() {
      const key = read(activeKey);
      if (key) resumeWorkspace = { key, guestArchive: JSON.stringify(getArchive()) };
      const initialCheck = refresh();
      // On an explicit account return, show the pending check before the player starts exploring.
      resumeAuthReturn();
      return initialCheck;
    },
  };
}
