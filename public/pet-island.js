import { loadPetSave, normalizePetSave, persistPetSave, createPetSimulation, PET_SAVE_KEY, PET_THROW_MIN_RANGE, PET_THROW_MAX_RANGE } from './pet-life.mjs';
import { createPetAccountPanel, renderPetArchiveComparison } from './pet-account.mjs?v=cloud-version-check';

let primaryWorldFailed = false;
let recoveryAttempt = 0;

async function loadWorldModule() {
  if (!primaryWorldFailed) {
    try {
      return await import('./pet-world.js?v=pet-display-quality');
    } catch (error) {
      primaryWorldFailed = true;
      console.warn('Pet island scene module failed to load. Trying recovery.', error);
    }
  }
  return import(`./pet-world-recovery.js?attempt=${++recoveryAttempt}`);
}

const byId = id => document.getElementById(id);
const displayQuality = byId('pet-display-quality');
const displayQualityKey = 'blue-isle-pet-display-quality';
const backupConfirmation = byId('confirm-pet-backup');
const backupDownloads = byId('pet-backup-downloads');
const restoreReview = byId('pet-cloud-restore-review');
const importStatus = byId('pet-import-status') ?? byId('storage-message');
const saveStamp = ({ save, hasPet }) => hasPet ? JSON.stringify(save) : null;
const guestDraftKey = 'blue-isle-pet-guest-draft-v1';
const emptyBackupMessage = '此浏览器还没有宠物档案。';
const guestStorageMessage = '当前使用访客档案，改动保存在此浏览器。';
const localSaveFailed = '档案暂时只在当前页面。请保存到账号或下载备份后再离开。';
const accountDraftWarning = '账号修改暂时只在当前页面。请先保存到账号或下载备份。';
const confirmBackupMessage = '确认下载的文件已保存后，请点「已保存备份」。下载取消时可以重试。';
const confirmedBackupMessage = '已确认备份。需要时可用「导入备份文件」取回。';
const tabSaveMessage = '档案已暂存在当前标签页。关闭前请保存到账号或下载备份。';
const tabConflictMessage = '另一页面已有新存档。你的改动已暂存在当前标签页，关闭前请保存到账号或下载备份。';
const guestConflictMessage = '另一页面已有新存档。当前改动仍留在此标签页，可下载备份或保存到账号。';
const cloudArchiveMessage = '这份宠物档案已保存到账号。';
const localSaveFeedback = '本机保存暂时失败，可以在“我的小屋”下载备份。';
let storage, session;
try { storage = window.localStorage; } catch { storage = null; }
try { session = window.sessionStorage; } catch { session = null; }
try {
  if (displayQuality && storage?.getItem(displayQualityKey) === 'smooth') displayQuality.value = 'smooth';
} catch { /* Keep the current choice when storage is unavailable. */ }
const loaded = loadPetSave(storage);
const recoveredGuest = readGuestDraft();
let save = recoveredGuest?.archive ?? loaded.save, world = null, worldPaused = false, feedbackTimer = 0;
let interactionFeedback = null;
let failedSaveStamp = null;
let createWorld = null, startingWorld = false, worldReady = false, leavingPage = false;
let recoveryView = null;
let hasPet = Boolean(recoveredGuest) || loaded.hasPet, lastMode = '', returnFocus = null;
let fetchStarter = null;
let aiming = false;
let creatingForHall = false;
let guestDraft = null, guestWriteFailed = Boolean(recoveredGuest), guestTabSaved = Boolean(recoveredGuest);
let guestBackupStamp = recoveredGuest?.backupConfirmed ? saveStamp({ save, hasPet }) : null;
let archiveGeneration = 0;
let importAttempt = 0, pendingImport = null;
let offeredBackup = null;
let storedGuest = recoveredGuest ? recoveredGuest.baseStamp : saveStamp(loaded), petFormStart = null;
const held = new Map(), directions = new Map();
const controls = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' };
const directionVector = { up: { x: 0, z: -1 }, down: { x: 0, z: 1 }, left: { x: -1, z: 0 }, right: { x: 1, z: 0 } };
const fetchStatus = {
  fetchPrepare: '站稳后就抛球', fetchThrow: '小球抛出去了', fetchOut: '正在追球', fetchPickup: '低头叼球',
  fetchBack: '叼住了，正在回来', fetchDeliver: '正在放下小球',
};
const blockedAimMessage = '这条投球路线不通，换一块空地试试。';
const fetchingBall = () => Object.hasOwn(fetchStatus, simulation.state.mode);

function readGuestDraft() {
  try {
    const value = JSON.parse(session?.getItem(guestDraftKey) ?? 'null');
    if (!value || !(value.baseStamp === null || typeof value.baseStamp === 'string')) return null;
    const archive = normalizePetSave(value.archive);
    return { archive, baseStamp: value.baseStamp, backupConfirmed: value.backupConfirmed === true };
  } catch { return null; }
}

function keepGuestDraft(archive) {
  try {
    if (!session) return false;
    if (archive) {
      const draft = { archive, baseStamp: storedGuest };
      if (guestBackupStamp && guestBackupStamp === JSON.stringify(archive)) draft.backupConfirmed = true;
      session.setItem(guestDraftKey, JSON.stringify(draft));
    } else session.removeItem(guestDraftKey);
    return true;
  } catch { return false; }
}

function currentGuest() {
  return account.active ? guestDraft : { save, hasPet };
}

function canLeaveGuest({ allowTabDraft = true } = {}) {
  if (!guestWriteFailed || (allowTabDraft && guestTabSaved)) return true;
  const guest = currentGuest();
  if (!guest?.hasPet) return true;
  const stamp = saveStamp(guest);
  return stamp === guestBackupStamp || account.hasCloudArchive(guest.save);
}

function canLeavePage() {
  // A tab draft can come back after navigation, but is lost on tab closure.
  return canLeaveGuest({ allowTabDraft: false }) && !account.hasDraftsNeedingBackup();
}

function warnBeforeLeaving(event) {
  if (canLeavePage()) return;
  event.preventDefault();
  event.returnValue = true;
}

function needsBackupConfirmation() {
  return account.active ? account.currentDraftNeedsBackup({ includeTab: true }) : !canLeaveGuest({ allowTabDraft: false });
}

function placeBackupDownloads() {
  const target = byId(restoreReview.hidden ? 'pet-archive-actions' : 'pet-cloud-review-backup');
  if (backupDownloads.parentElement === target) return;
  if (typeof target.moveBefore === 'function') {
    target.moveBefore(backupDownloads, target.firstChild);
  } else {
    const focused = document.activeElement;
    target.insertBefore(backupDownloads, target.firstChild);
    if (backupDownloads.contains(focused)) focused.focus({ preventScroll: true });
  }
}

function updateLeaveProtection() {
  if (offeredBackup && (offeredBackup.generation !== archiveGeneration
    || offeredBackup.stamp !== saveStamp({ save, hasPet }) || !needsBackupConfirmation())) {
    offeredBackup = null;
    backupConfirmation.hidden = true;
    if (document.activeElement === backupConfirmation) byId('export-pet').focus({ preventScroll: true });
  }
  // A later account check can invalidate the currently verified cloud copy.
  if (guestWriteFailed || account.hasDraftsNeedingBackup()) window.addEventListener('beforeunload', warnBeforeLeaving);
  else window.removeEventListener('beforeunload', warnBeforeLeaving);
  renderGuestArchiveConflict();
}

function renderGuestArchiveConflict() {
  const comparison = byId('guest-archive-conflict');
  const openBrowser = byId('open-browser-guest');
  const disk = byId('home-dialog').open && !account.active && hasPet && guestWriteFailed
    ? loadPetSave(storage) : null;
  const differs = disk?.hasPet && !disk.warning && saveStamp(disk) !== saveStamp({ save, hasPet });
  if (!differs) {
    if (document.activeElement === openBrowser || comparison.contains(document.activeElement)) {
      byId('export-pet').focus({ preventScroll: true });
    }
    comparison.open = false;
  }
  openBrowser.hidden = comparison.hidden = !differs;
  renderPetArchiveComparison(byId('guest-archive-compare'), save, differs && comparison.open ? disk.save : null);
}

byId('guest-archive-conflict').addEventListener('toggle', renderGuestArchiveConflict);

function accountDraftMessage(place) {
  if (place === 'cloud') return '此版本已保存在账号云端。';
  if (place === 'tab') return account.currentDraftNeedsBackup({ includeTab: true })
    ? '当前修改只保存在此标签页。关闭前请保存到账号，或下载并确认备份。'
    : '当前修改已保存在此标签页。下方可管理账号档案。';
  return accountDraftWarning;
}

function tell(message, duration = 4500, placement = '') {
  clearTimeout(feedbackTimer);
  failedSaveStamp = message === localSaveFeedback ? saveStamp({ save, hasPet }) : null;
  const feedback = byId('world-feedback');
  feedback.dataset.placement = placement;
  feedback.textContent = message;
  feedbackTimer = duration ? setTimeout(() => {
    feedback.textContent = '';
    failedSaveStamp = null;
    feedbackTimer = 0;
  }, duration) : 0;
  return feedbackTimer;
}

function showInteractionFeedback(kind, message) {
  const localSaveWarning = failedSaveStamp && failedSaveStamp === saveStamp({ save, hasPet });
  const resting = kind === 'rest';
  interactionFeedback = { kind, timer: localSaveWarning ? 0 : tell(message, undefined, 'action-result') };
  if (!resting) world?.cuePet(kind);
}

function clearInteractionFeedback(kind) {
  if (!interactionFeedback || (kind && interactionFeedback.kind !== kind)) return;
  const previous = interactionFeedback;
  interactionFeedback = null;
  if (byId('pet-reaction').dataset.reaction === previous.kind) world?.cuePet(null);
  if (previous.timer && previous.timer === feedbackTimer) tell('', 0);
}

function storeSave({ quiet = false } = {}) {
  const latestGuest = account.active ? null : loadPetSave(storage);
  const guestChanged = latestGuest && saveStamp(latestGuest) !== storedGuest;
  let saved, accountStorage;
  if (!account.active) {
    const persisted = !guestChanged && persistPetSave(storage, save);
    guestWriteFailed = !persisted;
    if (persisted) {
      storedGuest = saveStamp({ save, hasPet });
      keepGuestDraft(null);
      guestTabSaved = false;
    } else guestTabSaved = keepGuestDraft(save);
    saved = persisted || guestTabSaved;
  } else {
    accountStorage = account.storeDraft(save);
    saved = accountStorage !== 'memory';
  }
  const cloudBacked = !account.active && account.hasCloudArchive(save);
  const guestConflict = guestChanged && !latestGuest.warning;
  byId('storage-message').textContent = accountStorage ? accountDraftMessage(accountStorage)
    : cloudBacked ? cloudArchiveMessage
    : saved ? guestTabSaved ? guestConflict ? tabConflictMessage : tabSaveMessage
      : '已保存在当前浏览器。可下载备份，或登录后存到账号。'
    : guestConflict ? guestConflictMessage : localSaveFailed;
  byId('storage-message').dataset.saved = String(saved || cloudBacked);
  if (!saved && !cloudBacked && !quiet) tell(localSaveFeedback, 7000);
  updateLeaveProtection();
  renderJourney();
  account.changed();
  return saved || cloudBacked;
}

function callPhase({ calling, callGesture, mode, time }) {
  if (!callGesture) return '';
  const { heardAt, hearingUntil, arrivedAt } = callGesture;
  if (time < hearingUntil) return 'heard';
  if (calling) return mode === 'idle' ? 'settling' : 'approaching';
  if (arrivedAt !== null && time < Math.max(hearingUntil, arrivedAt) + 0.30) {
    return arrivedAt === heardAt ? 'nearby' : 'arrived';
  }
  return '';
}

const callMoods = {
  heard: '听见你了', approaching: '正朝你走来', settling: '正在站稳', nearby: '就在你身边', arrived: '走到你身边了',
};

function renderJourney() {
  const button = byId('journey-next');
  const status = byId('journey-step');
  const fetching = fetchingBall();
  const response = callPhase(simulation.state);
  let stage, message, label;
  if (!hasPet) {
    [stage, message, label] = ['create', worldReady ? '选一只小动物，给它起个名字。' : '可以先选一只小动物，给它起个名字。', '创建宠物'];
  } else if (worldReady && !fetching && !save.counts.fetches && response) {
    [stage, message, label] = ['call', `${save.pet.name}${callMoods[response]}。`,
      response === 'nearby' || response === 'arrived' ? '已经回应' : '正在回应'];
  } else if (!fetching && !save.counts.fetches && !(save.counts.pets || save.counts.calls)) {
    [stage, message, label] = ['interact', worldReady
      ? `${save.pet.name}在等你。摸摸头，或从下方呼唤它。`
      : byId('pet-fallback').hidden
        ? `${save.pet.name}已创建，等小岛加载好就能互动。`
        : `${save.pet.name}已创建。重试进入小岛后就能互动。`, '摸摸头'];
  } else if (!save.counts.fetches) {
    [stage, message, label] = fetching
      ? ['fetch', worldPaused ? '可以继续这一轮玩球。' : `等${save.pet.name}把小球带回来。`,
          worldPaused ? '玩球暂停中' : '玩球中']
      : ['fetch', '扔出小球，看它追过去再跑回来。', '玩一轮球'];
  } else if (!save.firstPlaySaved) {
    const destination = account.active
      ? account.currentDraftInMemory() ? accountDraftWarning : '把这一轮存到此标签页。也可选择保存到账号。'
      : guestTabSaved ? tabSaveMessage : guestWriteFailed ? localSaveFailed
        : '接球完成。把小伙伴和这一轮存到当前浏览器。';
    [stage, message, label] = ['save', destination, '保存这一程'];
  } else {
    const savedMessage = account.hasCloudArchive(save) ? '已保存到账号。登录同一账号可在其他设备恢复。'
      : account.active ? account.currentDraftInMemory() ? accountDraftWarning : '已暂存在此标签页。保存到账号后可在其他设备恢复。'
      : guestTabSaved ? tabSaveMessage : guestWriteFailed ? localSaveFailed : '已保存在当前浏览器。';
    [stage, message, label] = ['complete', savedMessage, '打开我的小屋'];
  }
  if (worldReady && worldPaused && !fetching && (stage === 'interact' || stage === 'call' || stage === 'fetch')) {
    message = stage === 'call' ? '继续后，它会接着回应。'
      : stage === 'interact' ? '继续后就能和宠物互动。' : '继续后就能再玩一轮球。';
    stage = 'resume';
    label = '继续小岛';
  }
  if (status.textContent !== message) status.textContent = message;
  if (button.textContent !== label) button.textContent = label;
  button.dataset.stage = stage;
  if (stage === 'call') button.setAttribute('aria-disabled', 'true');
  else button.removeAttribute('aria-disabled');
  button.disabled = fetching || ((stage === 'interact' || stage === 'fetch') && (!worldReady || worldPaused));
  for (const control of document.querySelectorAll('[data-action],[data-direction]')) {
    control.disabled = !hasPet || !worldReady || worldPaused || fetching;
    if (control.dataset.action === 'call') {
      if (response && !control.disabled) control.setAttribute('aria-disabled', 'true');
      else control.removeAttribute('aria-disabled');
    }
  }
  for (const control of document.querySelectorAll('[data-view],#pause-pet')) {
    control.disabled = !worldReady;
  }
  byId('pet-controls-help').hidden = !worldReady;
  byId('controls-move').hidden = !hasPet || fetching || worldPaused;
  byId('controls-look').hidden = worldPaused;
  byId('controls-resume').hidden = !worldPaused;
  renderFetchRound(fetching);
}

function renderFetchRound(fetching) {
  const round = byId('fetch-round'), status = byId('fetch-round-status');
  const resume = byId('resume-fetch');
  const visible = fetching;
  const focused = document.activeElement;
  const restoreFocus = !visible && round.contains(focused);
  const showResume = visible && worldReady && worldPaused;
  round.hidden = !visible;
  round.dataset.paused = String(showResume);
  if (resume) resume.hidden = !showResume;
  document.body.dataset.fetching = String(visible);
  status.dataset.phase = visible ? simulation.state.mode : '';
  const message = visible ? (!worldReady ? '等待小岛恢复' : worldPaused ? '玩球暂停中' : fetchStatus[simulation.state.mode]) : '';
  if (status.textContent !== message) status.textContent = message;
  if (restoreFocus) {
    const next = byId('journey-next');
    const pauseControl = byId('pause-pet');
    const target = ['save', 'resume'].includes(next.dataset.stage) ? next : fetchStarter;
    if (target && !target.disabled) target.focus({ preventScroll: true });
    else if (!byId('pet-fallback').hidden) byId('retry-pet').focus({ preventScroll: true });
    else if (!pauseControl.disabled) pauseControl.focus({ preventScroll: true });
    else byId('pet-load-status').focus({ preventScroll: true });
  }
  if (visible && !showResume && resume === focused) round.focus({ preventScroll: true });
  if (!visible) fetchStarter = null;
}

function renderProfile() {
  document.querySelector('.pet-profile').hidden = !hasPet;
  byId('edit-pet').hidden = !hasPet;
  byId('export-pet').disabled = !hasPet;
  byId('pet-name').textContent = save.pet.name;
  byId('pet-symbol').textContent = save.pet.species === 'cat' ? '猫' : '犬';
  byId('pet-kind').textContent = `${save.pet.personality === 'calm' ? '慢悠悠的' : '好奇的'}${save.pet.species === 'cat' ? '小猫' : '小狗'}`;
  byId('home-title').textContent = save.homeName;
  const homeName = byId('home-name-input');
  if (!byId('home-dialog').open || homeName.value === homeName.defaultValue) homeName.value = save.homeName;
  homeName.defaultValue = save.homeName;
  for (const key of ['pets', 'calls', 'fetches']) byId('home-' + key).textContent = save.counts[key];
  renderJourney();
}

function bump(key) {
  const pet = JSON.stringify(save.pet);
  // Delivery is reported after the simulation leaves its fetch mode.
  if (refreshGuestSave({ preservePet: key === 'fetches' }) && JSON.stringify(save.pet) !== pet) return false;
  save.counts[key] += 1;
  renderProfile();
  storeSave();
  return true;
}

function makeSimulation() {
  return createPetSimulation({
    personality: save.pet.personality,
    getDeliveryBearing: () => world?.petBearing(),
    onCallArrived: () => showInteractionFeedback('call', `${save.pet.name}走过来了。`),
    onCallInterrupted: () => clearInteractionFeedback('call'),
    onCallBlocked: () => tell(`${save.pet.name}暂时找不到过来的路。可以点草地带它往开阔处走。`),
    onFetch: () => {
      if (!bump('fetches')) return;
      world?.cuePet('fetch');
      const disk = !account.active && guestWriteFailed ? loadPetSave(storage) : null;
      if (disk && !disk.warning && saveStamp(disk) !== storedGuest) {
        tell(guestTabSaved ? '球带回来了。本轮进度暂存在此标签页。'
          : '球带回来了。进度只在当前页面，可在小屋下载备份。', 7000, 'fetch-result');
        return;
      }
      tell(save.firstPlaySaved ? '把球带回来了。点地上的球可以再玩一轮。'
        : '把球带回来了。点「保存这一程」留住进度。', 5500, 'fetch-result');
    },
    onFetchBlocked: ({ retryAim = false } = {}) => {
      const synchronized = refreshGuestSave();
      if (retryAim && !synchronized && hasPet && worldReady && !worldPaused) {
        setAiming(true);
        byId('fetch-aim-status').textContent = blockedAimMessage;
        return;
      }
      tell('这附近不太好取球。往开阔处走两步再试。', 6500);
    },
  });
}
let simulation = makeSimulation();

function syncPaused() {
  const paused = worldPaused || Boolean(document.querySelector('dialog[open]')) || document.hidden;
  world?.setPaused(paused);
  if (paused) {
    setAiming(false);
    held.clear();
    directions.clear();
  }
  else if (fetchingBall() || simulation.state.mode === 'walk') account.noteLocalActivity();
}

function closeDialog(dialog) {
  dialog.close();
}

function switchDialog(from, next, opener) {
  from.addEventListener('close', () => openDialog(next, opener), { once: true });
  closeDialog(from);
}

function openDialog(id, opener) {
  if (document.querySelector('dialog[open]')) return false;
  returnFocus = opener;
  if (id === 'pet-dialog') {
    petFormStart = { account: account.active, pet: hasPet ? JSON.stringify(save.pet) : null };
    const form = byId('pet-form');
    form.elements.name.value = save.pet.name;
    form.elements.species.value = save.pet.species;
    form.elements.coat.value = save.pet.coat;
    form.elements.personality.value = save.pet.personality;
    byId('pet-form-error').textContent = '';
  }
  if (id === 'home-dialog') byId('home-name-input').value = save.homeName;
  byId(id).showModal();
  syncPaused();
  if (id === 'home-dialog') {
    renderGuestArchiveConflict();
    void account.refresh();
  }
  return true;
}

function openAccount(opener) {
  if (!byId('home-dialog').open && !openDialog('home-dialog', opener)) return false;
  byId('pet-cloud-title').focus();
  return true;
}

byId('pet-journey-save').addEventListener('click', event => openAccount(event.currentTarget));
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openDialog(button.dataset.open, button)));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => closeDialog(dialog)));
  dialog.addEventListener('close', () => {
    if (dialog.id === 'home-dialog') {
      clearImportPreview();
      renderGuestArchiveConflict();
    }
    if (dialog.id === 'pet-dialog' && creatingForHall) {
      creatingForHall = false;
      if (openAccount(document.querySelector('[data-open="home-dialog"]'))) return;
    }
    syncPaused();
    const next = byId('journey-next');
    let target = returnFocus?.hidden ? next : returnFocus;
    if (!worldReady && target === next && next.disabled) {
      const focused = document.activeElement;
      if (focused === document.body || focused === next || dialog.contains(focused)) {
        // Creating a pet disables the form opener until the first frame is ready.
        target = byId('pet-fallback').hidden ? byId('pet-load-status') : byId('retry-pet');
      } else target = null;
    }
    target?.focus({ preventScroll: true });
    account.resumeAuthReturn();
  });
});

function replaceArchive(next, exists = true, keepHomeInput = false) {
  // The rig uses species and coat. The simulation and profile below still receive all fields.
  if (save.pet.species !== next.pet.species || save.pet.coat !== next.pet.coat) {
    world?.replacePet(next.pet);
  }
  setAiming(false);
  save = next;
  hasPet = exists;
  archiveGeneration++;
  held.clear();
  directions.clear();
  simulation = makeSimulation();
  clearInteractionFeedback();
  world?.cuePet(null);
  world?.invalidate();
  lastMode = '';
  if (!keepHomeInput) byId('home-name-input').value = save.homeName;
  renderProfile();
}

function refreshGuestSave({ preservePet = false } = {}) {
  if (account.active) return false;
  // A queued storage event may describe an older save than the one now on disk.
  const latest = loadPetSave(storage);
  if (latest.warning) return false;
  const stamp = saveStamp(latest);
  if (stamp === storedGuest) return false;
  if (guestWriteFailed) {
    byId('storage-message').textContent = guestTabSaved ? tabConflictMessage : guestConflictMessage;
    return false;
  }
  if (!latest.hasPet) return false;
  if (!hasPet || JSON.stringify(latest.save.pet) !== JSON.stringify(save.pet)) {
    // Keep the round with the pet that started it. storeSave can retain its result in this tab.
    if (preservePet || fetchingBall()) return false;
    replaceArchive(latest.save, true, true);
  } else {
    save = latest.save;
    renderProfile();
  }
  storedGuest = stamp;
  byId('storage-message').textContent = '另一个小岛页面的档案已经同步过来。';
  byId('storage-message').dataset.saved = 'true';
  account.changed();
  return true;
}

function applyProfile(next) {
  replaceArchive(next);
  storeSave();
}

const account = createPetAccountPanel({
  session,
  getArchive: () => hasPet ? save : null,
  canLeaveGuest,
  showAccount(next) {
    clearImportPreview();
    if (!account.active) guestDraft = { save, hasPet };
    if (hasPet && saveStamp({ save, hasPet }) === JSON.stringify(next)) {
      // The same archive can switch workspaces without resetting the current round.
      save = next;
      archiveGeneration++;
    } else replaceArchive(next);
    byId('storage-message').textContent = '当前使用账号档案。切换访客可查看本机宠物。';
  },
  showGuest(showCloudStatus) {
    clearImportPreview();
    const guest = guestWriteFailed && guestDraft ? guestDraft : loadPetSave(storage);
    if (!guestWriteFailed) storedGuest = saveStamp(guest);
    replaceArchive(guest.save, guest.hasPet);
    byId('storage-message').textContent = guestWriteFailed ? guestTabSaved ? tabSaveMessage : localSaveFailed
      : guest.warning || (guest.hasPet ? guestStorageMessage : emptyBackupMessage);
    byId('storage-message').dataset.saved = String((!guestWriteFailed || guestTabSaved) && guest.hasPet);
    if (guestWriteFailed) refreshGuestSave();
    if (showCloudStatus && hasPet && account.hasCloudArchive(save)) {
      byId('storage-message').textContent = cloudArchiveMessage;
      byId('storage-message').dataset.saved = 'true';
    }
    updateLeaveProtection();
  },
  onWorkspaceChanged(place) {
    if (place) {
      const status = byId('storage-message');
      status.textContent = accountDraftMessage(place);
      status.dataset.saved = String(place !== 'memory');
    }
    renderJourney();
    updateLeaveProtection();
  },
  onStatusChanged() {
    const feedback = byId('world-feedback').textContent;
    const cloudBacked = hasPet && account.hasCloudArchive(save);
    if (failedSaveStamp && cloudBacked) {
      const { firstPlaySaved, ...unfinished } = save;
      // The cloud can confirm the same archive plus the first-play completion flag.
      if (JSON.stringify(save) === failedSaveStamp || (firstPlaySaved && JSON.stringify(unfinished) === failedSaveStamp)) {
        tell(cloudArchiveMessage);
      }
    } else if (feedback === cloudArchiveMessage && !cloudBacked) tell('', 0);
    placeBackupDownloads();
    updateLeaveProtection();
    renderJourney();
  },
  onGuestCompletion: () => storeSave({ quiet: true }),
  onAuthReturn: () => openAccount(document.querySelector('[data-open="home-dialog"]')),
});

const currentTabLinkClick = event => !event.button && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
for (const link of document.querySelectorAll('#pet-sign-in, #pet-sign-out, #pet-journey-login, #pet-hall-entry, #pet-cloud-hall')) {
  link.addEventListener('click', event => {
    if (!currentTabLinkClick(event)) return;
    if (account.confirmingSave && link.matches('#pet-hall-entry, #pet-cloud-hall')) {
      event.preventDefault();
      openAccount(link);
      return;
    }
    if (account.currentDraftNeedsBackup()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openAccount(link);
      byId('storage-message').textContent = offeredBackup ? confirmBackupMessage : accountDraftWarning;
      byId('export-pet').focus();
      return;
    }
    if (!guestWriteFailed) return;
    const guest = currentGuest();
    if (!guest?.hasPet) return;
    const cached = readGuestDraft();
    guestTabSaved = Boolean(cached && cached.baseStamp === storedGuest && JSON.stringify(cached.archive) === saveStamp(guest))
      || keepGuestDraft(guest.save);
    updateLeaveProtection();
    if (canLeaveGuest()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openAccount(link);
    byId('storage-message').textContent = account.active ? '请先切回访客档案并下载备份。'
      : offeredBackup ? confirmBackupMessage : '请先下载备份文件并确认已保存。回来后可用「导入备份文件」取回。';
    byId(account.active ? 'pet-cloud-guest' : 'export-pet').focus();
  }, { capture: true });
}

for (const link of [byId('pet-sign-in'), byId('pet-journey-login')]) {
  link.addEventListener('click', event => {
    if (event.isTrusted && !event.defaultPrevented && currentTabLinkClick(event)) {
      account.rememberSignInDeparture();
    }
  });
}

byId('pet-hall-create').addEventListener('click', () => {
  const home = byId('home-dialog');
  if (!home.open || hasPet) return;
  creatingForHall = true;
  switchDialog(home, 'pet-dialog', byId('journey-next'));
});

for (const id of ['pet-form', 'home-form']) {
  byId(id).addEventListener('input', () => account.noteLocalActivity());
}

byId('pet-form').addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  try {
    refreshGuestSave();
    if (petFormStart?.account !== account.active) throw new Error('当前档案已切换。请重新打开表单再修改。');
    const currentPet = hasPet ? JSON.stringify(save.pet) : null;
    if (petFormStart.pet !== currentPet) {
      petFormStart.pet = currentPet;
      throw new Error(`当前宠物已更新为「${save.pet.name}」。核对填写的内容后，再点保存。`);
    }
    const next = normalizePetSave({ ...save, pet: Object.fromEntries(fields) });
    applyProfile(next);
    closeDialog(byId('pet-dialog'));
    if (!creatingForHall) {
      if (!account.active && guestTabSaved) tell(tabSaveMessage, 7000, 'action-result');
      else if (worldReady) tell(`${save.pet.name}上岛了。试试点它的头。`, 5000, 'action-result');
    }
  } catch (error) {
    byId('pet-form-error').textContent = error.message;
  }
});

byId('home-form').addEventListener('submit', event => {
  event.preventDefault();
  try {
    const input = byId('home-name-input');
    const homeName = input.value;
    refreshGuestSave();
    save = normalizePetSave({ ...save, homeName });
    input.value = save.homeName;
    renderProfile();
    if (hasPet) storeSave();
    else byId('storage-message').textContent = '创建宠物后，会一起保存小屋的名字。';
  } catch (error) {
    byId('storage-message').textContent = error.message;
  }
});

function petAnimal() {
  refreshGuestSave();
  if (!hasPet || worldPaused || fetchingBall()) return;
  if (!worldReady) return;
  setAiming(false);
  simulation.pet(world.petBearing());
  account.noteLocalActivity();
  if (bump('pets')) showInteractionFeedback('pet', `摸到${save.pet.name}了。`);
}

function setAiming(next, restoreFocus = false) {
  if (aiming === next) return;
  aiming = next;
  world?.setAiming(next);
  byId('fetch-aim').hidden = !next;
  document.body.dataset.aiming = String(next);
  byId('pet-scene').setAttribute('aria-describedby', next ? 'fetch-aim-status' : 'pet-controls-help');
  const button = byId('aim-fetch');
  button.setAttribute('aria-pressed', String(next));
  if (next) {
    held.clear();
    directions.clear();
    if (simulation.state.mode === 'walk' && simulation.state.target) {
      simulation.cancel({ brakeManual: true });
      clearInteractionFeedback();
    }
    byId('fetch-aim-status').textContent = '点一块空地，选小球停下的位置。';
    tell('');
  } else if (restoreFocus && !button.disabled) button.focus({ preventScroll: true });
}

function launchFetch(starter, keyboard, landing) {
  const fromJourney = starter === byId('journey-next');
  // A synchronized archive can advance the journey between focus and activation.
  if (fromJourney && (starter.dataset.stage !== 'fetch' || save.counts.fetches)) return false;
  const preferNearby = fromJourney && landing === undefined;
  // A round can outlive its renderer when the WebGL scene is retried.
  const canSeeDrop = (state, point) => world.canSeeDrop(state, point);
  const ballSupportHeight = (x, z) => world.ballSupportHeight(x, z);
  const canPlaceBall = point => world.canPlaceBall(point);
  let clearance;
  const canThrowBall = flight => (clearance ??= world.prepareThrow())(flight);
  if (!simulation.fetch(canThrowBall, canSeeDrop, ballSupportHeight, landing, canPlaceBall, { preferNearby })) return false;
  setAiming(false);
  account.noteLocalActivity();
  fetchStarter = starter;
  const focusRound = keyboard && document.activeElement === fetchStarter;
  held.clear();
  directions.clear();
  clearInteractionFeedback();
  world.cuePet(null);
  tell('');
  updateMode();
  if (focusRound) byId('fetch-round').focus({ preventScroll: true });
  return true;
}

function replayBall(returned) {
  refreshGuestSave();
  if (!hasPet || !worldReady || worldPaused || simulation.state.ball !== returned) return;
  launchFetch(byId('fetch-button'), false);
}

function chooseLanding(point) {
  refreshGuestSave();
  if (!aiming || !hasPet || !worldReady || worldPaused || fetchingBall()) return;
  const status = byId('fetch-aim-status');
  if (!point) {
    status.textContent = '选一块无遮挡的空地。';
    return;
  }
  const { x, z } = simulation.state;
  const distance = Math.hypot(point.x - x, point.z - z);
  if (distance < PET_THROW_MIN_RANGE) status.textContent = '太近了，点远一点的空地。';
  else if (distance > PET_THROW_MAX_RANGE) status.textContent = '太远了，点离宠物近一点的空地。';
  else if (!launchFetch(byId('aim-fetch'), false, point)) status.textContent = blockedAimMessage;
}

function act(action, event) {
  if (action === 'pet') { petAnimal(); return; }
  refreshGuestSave();
  if (!hasPet) return;
  if (!worldReady) return;
  if (worldPaused) { tell('先继续小岛，就能和它互动了。'); return; }
  if (fetchingBall()) return;
  if (action === 'aim') {
    if (!aiming) account.noteLocalActivity();
    setAiming(!aiming);
  } else if (action === 'call') {
    if (callPhase(simulation.state)) return;
    const response = simulation.call(world.callBearing());
    if (!response) { tell(`${save.pet.name}暂时找不到过来的路。`); return; }
    setAiming(false);
    account.noteLocalActivity();
    if (bump('calls')) {
      showInteractionFeedback('call', response === 'near' ? `${save.pet.name}就在附近，听见你了。` : `${save.pet.name}听到了。`);
    }
    updateMode();
  } else if (action === 'sit') {
    setAiming(false);
    account.noteLocalActivity();
    clearInteractionFeedback();
    simulation.sit();
    if (simulation.state.mode === 'sit') showInteractionFeedback('rest', '歇一会儿，听听海风。');
    else tell('休息好了，继续出发。', undefined, 'action-result');
  } else if (action === 'fetch') {
    setAiming(false);
    launchFetch(event?.currentTarget, event?.detail === 0);
  }
}
document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', event => act(button.dataset.action, event)));
byId('cancel-aim')?.addEventListener('click', () => setAiming(false, true));
byId('resume-fetch')?.addEventListener('click', () => {
  if (worldPaused && fetchingBall()) pause();
});
byId('cancel-fetch').addEventListener('click', () => {
  if (!fetchingBall()) return;
  simulation.cancel();
  account.noteLocalActivity();
  const synchronized = refreshGuestSave();
  world?.invalidate();
  const nextStep = synchronized ? '已同步另一个页面保存的档案。' : !worldReady ? '小岛恢复后可以再扔。'
    : worldPaused ? '继续小岛后可以再扔。' : '还可以再扔一次。';
  tell('这轮玩球已结束。' + nextStep);
  updateMode();
});
byId('journey-next').addEventListener('keydown', event => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
});
byId('journey-next').addEventListener('click', event => {
  const button = event.currentTarget;
  switch (button.dataset.stage) {
    case 'create': openDialog('pet-dialog', button); break;
    case 'interact': act('pet'); break;
    case 'call': break;
    case 'fetch': act('fetch', event); break;
    case 'resume': if (worldPaused) pause(); break;
    case 'save':
      refreshGuestSave();
      if (button.dataset.stage !== 'save') break;
      save.firstPlaySaved = true;
      if (storeSave()) {
        if (account.hasCloudArchive(save)) tell(cloudArchiveMessage, undefined, 'action-result');
        else if (account.active) tell('这一程已暂存在此标签页。', undefined, 'action-result');
        else if (guestTabSaved) tell(tabSaveMessage, 7000, 'action-result');
        else tell('这一程已保存。', undefined, 'action-result');
        if (event.detail === 0 && document.activeElement === button) {
          byId('journey-step').focus({ preventScroll: true });
        }
      } else {
        delete save.firstPlaySaved;
        if (account.active) account.storeDraft(save);
        updateLeaveProtection();
        account.changed();
      }
      renderJourney();
      break;
    case 'complete':
      if (event.detail < 2) openDialog('home-dialog', button);
      break;
  }
});

function pause() {
  if (!worldReady) return;
  worldPaused = !worldPaused;
  byId('pause-pet').setAttribute('aria-pressed', String(worldPaused));
  byId('pause-pet').setAttribute('aria-label', worldPaused ? '继续小岛' : '暂停小岛');
  byId('pause-pet').textContent = worldPaused ? '▷' : 'Ⅱ';
  syncPaused();
  renderJourney();
  if (!fetchingBall()) tell(worldPaused ? '小岛暂停中。' : '小岛继续，慢慢来。', worldPaused ? 0 : 3000);
}
byId('pause-pet').addEventListener('click', pause);
displayQuality?.addEventListener('change', () => {
  world?.setDisplayQuality?.(displayQuality.value);
  try {
    if (displayQuality.value === 'smooth') storage?.setItem(displayQualityKey, 'smooth');
    else storage?.removeItem(displayQualityKey);
  } catch { /* The current session can still use the selected quality. */ }
});
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
  if (!worldReady) return;
  world.setView(button.dataset.view);
  document.querySelectorAll('[data-view]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
}));

function movePetTo(x, z) {
  if (!simulation.goTo(x, z)) return false;
  clearInteractionFeedback();
  setAiming(false);
  account.noteLocalActivity();
  return true;
}

function movementKey(event) {
  // Shift and Caps Lock can change the character before the same key is released.
  return event.code && event.code !== 'Unidentified' ? event.code : event.key.toLowerCase();
}

window.addEventListener('keydown', event => {
  if (!worldReady || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey
    || event.target.closest('input,textarea,select,dialog') || document.querySelector('dialog[open]')) return;
  const key = event.key.toLowerCase();
  if (key === 'escape' && aiming) { event.preventDefault(); setAiming(false, true); return; }
  if (key === 'p') { event.preventDefault(); if (!event.repeat) pause(); return; }
  const direction = controls[key];
  if (!direction || !hasPet) return;
  event.preventDefault();
  if (worldPaused || fetchingBall()) return;
  setAiming(false);
  account.noteLocalActivity();
  held.set(movementKey(event), direction);
});
window.addEventListener('keyup', event => held.delete(movementKey(event)));
window.addEventListener('blur', () => { held.clear(); directions.clear(); });
document.addEventListener('visibilitychange', () => {
  syncPaused();
  if (byId('pet-fallback').hidden) void start();
});
document.querySelectorAll('[data-direction]').forEach(button => {
  button.addEventListener('pointerdown', event => {
    if (!hasPet || !worldReady || worldPaused || fetchingBall()) return;
    setAiming(false);
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    account.noteLocalActivity();
    directions.set(event.pointerId, button.dataset.direction);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    button.addEventListener(type, event => directions.delete(event.pointerId));
  }
  button.addEventListener('click', event => {
    if (event.detail || !hasPet || !worldReady || worldPaused || fetchingBall()) return;
    const { x, z } = directionVector[button.dataset.direction], state = simulation.state;
    const movement = world.screenMovement(x, z);
    movePetTo(state.x + movement.x * 0.8, state.z + movement.z * 0.8);
  });
});

const moods = {
  idle: '正在听海风', walk: '去看看那边', pet: '喜欢这样被摸摸头', sit: '慢慢歇一会儿',
  fetchThrow: '盯住小球了', fetchBack: '把球带回来',
};
function onFrame(dt) {
  let x = 0, z = 0;
  const active = [...held.values(), ...directions.values()];
  for (const key of active) { x += directionVector[key].x; z += directionVector[key].z; }
  const movement = x || z ? world.screenMovement(x, z) : null;
  const steps = Math.ceil(dt * 60);
  if (movement && steps) clearInteractionFeedback();
  for (let step = 0; step < steps; step++) simulation.update(dt / steps, movement);
  updateMode();
}
function updateMode() {
  const { mode } = simulation.state;
  const callMood = callMoods[callPhase(simulation.state)];
  const modeKey = callMood || mode;
  if (modeKey !== lastMode) {
    byId('pet-mood').textContent = callMood || moods[mode] || fetchStatus[mode] || moods.idle;
    byId('pet-scene').dataset.mode = mode;
    byId('sit-button').setAttribute('aria-pressed', String(mode === 'sit'));
    byId('sit-button').querySelector('b').textContent = mode === 'sit' ? '起来走走' : '歇一会儿';
    lastMode = modeKey;
    renderJourney();
  }
}

function unavailable() {
  const focused = document.activeElement;
  if (worldReady && world) recoveryView = world.captureView();
  setAiming(false);
  world?.dispose();
  world = null;
  worldReady = false;
  delete document.body.dataset.petReady;
  held.clear();
  directions.clear();
  byId('pet-loading').hidden = true;
  byId('pet-fallback').hidden = false;
  const retry = byId('retry-pet');
  const canvas = byId('pet-scene');
  canvas.tabIndex = -1;
  renderJourney();
  if (focused === canvas || focused?.matches(':disabled') || focused?.closest('[hidden]')) {
    retry.focus({ preventScroll: true });
  }
  tell('');
}
async function start() {
  if (world || startingWorld || leavingPage || document.hidden) return;
  const fallback = byId('pet-fallback');
  const retrying = !fallback.hidden;
  const retry = byId('retry-pet');
  const loadingStatus = byId('pet-load-status');
  const keepFocus = document.activeElement === retry;
  fallback.hidden = true;
  byId('pet-loading').hidden = false;
  loadingStatus.textContent = retrying ? '正在重新进入小岛' : '正在加载三维小岛';
  if (retrying) renderJourney();
  if (keepFocus) loadingStatus.focus({ preventScroll: true });
  startingWorld = true;
  try {
    if (!createWorld) {
      const module = await loadWorldModule();
      createWorld = module.createPetWorld;
    }
    if (leavingPage || document.hidden) return;
    const oldCanvas = byId('pet-scene');
    const canvas = retrying ? oldCanvas.cloneNode(false) : oldCanvas;
    if (retrying) oldCanvas.replaceWith(canvas);
    world = createWorld(canvas, {
      pet: save.pet, simulation: () => simulation, onFrame,
      displayQuality: displayQuality?.value,
      viewState: recoveryView,
      onGround: (x, z) => hasPet && worldReady && !worldPaused && !fetchingBall() && movePetTo(x, z), onPet: petAnimal,
      onCabin: () => openDialog('home-dialog', byId('pet-scene')),
      onAimLanding: chooseLanding,
      onReplayBall: replayBall,
      reaction: byId('pet-reaction'),
      ballMarker: byId('fetch-ball-marker'),
      onReady() {
        const focused = document.activeElement;
        worldReady = true;
        recoveryView = null;
        document.body.dataset.petReady = 'true';
        byId('pet-loading').hidden = true;
        canvas.tabIndex = 0;
        renderJourney();
        if (!retrying && !recoveredGuest && loaded.warning && !byId('world-feedback').textContent) {
          tell(loaded.warning);
        }
        if (focused === loadingStatus && !document.querySelector('dialog[open]')) {
          const round = byId('fetch-round');
          const next = byId('journey-next');
          const stepAvailable = !next.disabled && ['interact', 'fetch', 'resume', 'save'].includes(next.dataset.stage);
          const target = !round.hidden ? round : stepAvailable ? next : canvas;
          target.focus({ preventScroll: true });
        }
      },
      onUnavailable(error) {
        if (error) console.error('Pet island render failed', error);
        unavailable();
      },
    });
    world.setView(document.querySelector('[data-view][aria-pressed="true"]').dataset.view);
    syncPaused();
  } catch (error) {
    if (!leavingPage) {
      console.error('Pet island could not start', error);
      unavailable();
      if (keepFocus && [document.body, loadingStatus].includes(document.activeElement)) retry.focus({ preventScroll: true });
    }
  } finally { startingWorld = false; }
}
byId('retry-pet').addEventListener('click', () => { void start(); });
byId('export-pet').addEventListener('click', () => {
  if (!hasPet) return;
  const blob = new Blob([JSON.stringify(save, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url;
  link.download = 'BLUE-ISLE-宠物档案.json';
  link.click();
  if (needsBackupConfirmation()) {
    offeredBackup = { generation: archiveGeneration, stamp: saveStamp({ save, hasPet }) };
    backupConfirmation.hidden = false;
    byId('storage-message').textContent = confirmBackupMessage;
    if (!restoreReview.hidden) backupConfirmation.focus();
  } else if (!account.active && guestWriteFailed) {
    byId('storage-message').textContent = '已发起下载。保留文件，之后可用「导入备份文件」取回。';
  }
  setTimeout(() => URL.revokeObjectURL(url), 1500);
});
backupConfirmation.addEventListener('click', () => {
  updateLeaveProtection();
  if (!offeredBackup) return;
  const restoringCloud = !restoreReview.hidden;
  if (account.active) {
    if (!account.markCurrentDraftBackedUp(save)) {
      byId('storage-message').textContent = '暂时无法记录备份确认。可以重试，或保存到账号。';
      return;
    }
  } else {
    guestBackupStamp = offeredBackup.stamp;
    if (guestTabSaved) keepGuestDraft(save);
    account.changed();
  }
  updateLeaveProtection();
  byId('storage-message').textContent = confirmedBackupMessage;
  const cloudChoice = byId('pet-cloud-use');
  if (restoringCloud && !cloudChoice.disabled && !cloudChoice.closest('[hidden]')) cloudChoice.focus();
});
byId('import-pet').addEventListener('click', () => byId('pet-backup-file').click());

function clearImportPreview() {
  importAttempt++;
  if (importStatus.id === 'pet-import-status') importStatus.textContent = '';
  pendingImport = null;
  byId('pet-import-check').hidden = true;
  byId('pet-import-compare').tBodies[0].replaceChildren();
}

function importTarget() {
  return {
    generation: archiveGeneration,
    stamp: saveStamp({ save, hasPet }),
    disk: account.active ? null : saveStamp(loadPetSave(storage)),
  };
}

function canApplyImport(target) {
  const current = importTarget();
  return current.generation === target.generation && current.stamp === target.stamp && current.disk === target.disk;
}

const importChangedMessage = '当前档案已更新，请重新选择备份后再确认。';
const importIdenticalMessage = '备份与当前档案一致，已保留当前进度。';
const importPreviewMessage = '请核对当前档案和选中的备份。';

function applyImportedArchive(next) {
  applyProfile(next);
  if (account.active) {
    importStatus.textContent = '已导入此标签页的账号草稿。可选择保存到账号。';
  } else if (guestTabSaved) {
    importStatus.textContent = '已导入，暂存在此标签页。';
  } else {
    importStatus.textContent = byId('storage-message').dataset.saved === 'true'
      ? '已导入并保存在此浏览器。'
      : '已导入，当前仅保留在此页面。';
  }
}

byId('pet-backup-file').addEventListener('change', async event => {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file) return;
  input.value = '';
  clearImportPreview();
  const attempt = importAttempt;
  refreshGuestSave();
  account.noteLocalActivity();
  const target = importTarget();
  const canShow = () => attempt === importAttempt && byId('home-dialog').open;
  try {
    if (file.size > 262144) throw new Error('备份文件太大，请选择从小屋下载的文件。');
    let raw;
    try {
      raw = JSON.parse(await file.text());
    } catch {
      throw new Error('无法读取这个文件，请选择有效的宠物小岛 JSON 备份文件。');
    }
    const next = normalizePetSave(raw);
    if (!canShow()) return;
    if (!canApplyImport(target)) {
      refreshGuestSave();
      throw new Error(importChangedMessage);
    }
    if (target.stamp === JSON.stringify(next)) {
      importStatus.textContent = importIdenticalMessage;
    } else if (!hasPet) {
      applyImportedArchive(next);
    } else {
      pendingImport = { target, next };
      const hint = byId('pet-import-hint');
      hint.textContent = account.active
        ? '确认后会替换此标签页的账号草稿。你可以先在上方下载当前档案。'
        : '确认后会替换当前访客档案。你可以先在上方下载当前档案。';
      renderPetArchiveComparison(byId('pet-import-compare'), save, next);
      const panel = byId('pet-import-check');
      panel.hidden = false;
      importStatus.textContent = importPreviewMessage;
      byId('pet-import-title').focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'start', inline: 'nearest' });
    }
  } catch (error) {
    if (canShow()) importStatus.textContent = error.message;
  }
});
byId('pet-import-cancel').addEventListener('click', () => {
  clearImportPreview();
  byId('import-pet').focus();
});
byId('pet-import-confirm').addEventListener('click', () => {
  if (!pendingImport || !byId('home-dialog').open) return;
  const { target, next } = pendingImport;
  clearImportPreview();
  try {
    if (!canApplyImport(target)) {
      refreshGuestSave();
      throw new Error(importChangedMessage);
    }
    applyImportedArchive(next);
  } catch (error) {
    importStatus.textContent = error.message;
  }
  byId('import-pet').focus();
});
window.addEventListener('storage', event => {
  if (event.storageArea !== storage || event.key !== PET_SAVE_KEY) return;
  if (refreshGuestSave()) tell('另一个小岛页面的档案已经同步过来。');
  renderGuestArchiveConflict();
});
window.addEventListener('pagehide', () => {
  leavingPage = true;
  setAiming(false);
  clearTimeout(feedbackTimer);
  world?.dispose();
});
window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
renderProfile();
if (recoveredGuest) {
  byId('storage-message').textContent = guestBackupStamp ? confirmedBackupMessage
    : !loaded.warning && saveStamp(loaded) !== storedGuest ? tabConflictMessage : tabSaveMessage;
  byId('storage-message').dataset.saved = 'true';
}
else if (loaded.warning || hasPet) byId('storage-message').textContent = loaded.warning || guestStorageMessage;
updateLeaveProtection();
start();
void account.start();
