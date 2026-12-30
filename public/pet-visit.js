import { createPetSimulation } from './pet-life.mjs';
import { hallPetDescription, hallPetProfile } from './hall-pet-profile.mjs?v=pet-cold-modules';

const byId = id => document.getElementById(id);
const hallIds = new URLSearchParams(location.search).getAll('hall');
const hallId = hallIds.length === 1 ? hallIds[0].toLowerCase() : '';
const validHall = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(hallId);
const name = byId('pet-visit-name'), kind = byId('pet-visit-kind'), status = byId('pet-visit-status');
const action = byId('pet-visit-pet'), view = byId('pet-visit-view'), retry = byId('pet-visit-retry');
const signIn = byId('pet-visit-sign-in'), back = byId('pet-visit-back');
const hallEntry = byId('pet-visit-hall-entry');
const welcome = '可以近看、切换视角或摸摸头。';
const checkingAccess = '正在重新查看大厅宠物…';
let canvas = byId('pet-visit-scene');
let world = null, simulation = null, active = null, controller = null;
let createWorld;
let loadingModel = false, modelVersion = 0, overview = false, pageActive = true, timer, feedbackTimer;
let focusAfterAccessCheck = null;

function resetWorld(discardCanvas = false) {
  focusAfterAccessCheck = null;
  modelVersion++;
  clearTimeout(feedbackTimer);
  loadingModel = false;
  active = null;
  world?.dispose();
  if (world || discardCanvas) {
    if (document.activeElement === canvas) status.focus({ preventScroll: true });
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    canvas = fresh;
  }
  world = null;
  simulation = null;
}

function setSceneState(state) {
  const ready = state === 'ready';
  document.body.dataset.petVisit = state;
  // The first draw needs a measured canvas while the loading state conceals it.
  canvas.hidden = !ready && state !== 'loading';
  canvas.tabIndex = ready ? 0 : -1;
  canvas.setAttribute('aria-hidden', String(!ready));
  action.hidden = view.hidden = !ready;
}

function keepFocusVisible(previous) {
  if (previous?.hidden || (previous === canvas && canvas.tabIndex < 0)) {
    (retry.hidden ? status : retry).focus({ preventScroll: true });
  }
}

function statusOnly(state, message) {
  const focused = document.activeElement;
  if (state !== 'checking') focusAfterAccessCheck = null;
  setSceneState(state);
  kind.hidden = true;
  name.textContent = '宠物小岛来访';
  kind.textContent = '';
  if (status.textContent !== message) status.textContent = message;
  signIn.hidden = state !== 'signin';
  retry.textContent = '重新读取';
  retry.hidden = !validHall || !['offline', 'unavailable', 'hidden', 'denied'].includes(state);
  // Checking and temporary failures leave the last verified return link in place.
  if (state !== 'checking' && state !== 'unavailable') {
    setBackDestination(state === 'hidden');
    setHallEntry(state !== 'hidden');
  }
  keepFocusVisible(focused);
}

function setHallEntry(visible) {
  if (hallEntry) hallEntry.hidden = !validHall || !visible;
}

function setBackDestination(toVisitedHall) {
  back.href = toVisitedHall && validHall ? '/hall/' + hallId : '/hall';
  back.textContent = toVisitedHall && validHall ? '返回大厅' : '回到我的大厅';
}

function present(pet, state) {
  const focused = document.activeElement;
  setSceneState(state);
  name.textContent = pet.name;
  kind.textContent = hallPetDescription(pet);
  kind.hidden = false;
  retry.hidden = state !== 'fallback';
  if (!retry.hidden) retry.textContent = createWorld ? '重试进入小岛' : '重新加载页面';
  signIn.hidden = true;
  setBackDestination(true);
  setHallEntry(false);
  status.textContent = state === 'ready' ? welcome
    : state === 'fallback' ? '当前浏览器暂时无法显示三维小岛。' : '正在准备三维小岛…';
  keepFocusVisible(focused);
  if (state === 'ready') {
    const resume = focusAfterAccessCheck;
    focusAfterAccessCheck = null;
    if (focused === status && resume?.isConnected && !resume.hidden) resume.focus({ preventScroll: true });
  }
}

function greet() {
  if (!world || document.body.dataset.petVisit !== 'ready') return;
  simulation.pet(world.petBearing());
  status.textContent = `${active.name}歪了歪头，尾巴也动了起来。`;
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    if (document.body.dataset.petVisit === 'ready') status.textContent = welcome;
  }, 3600);
}

async function show(pet) {
  if (active && JSON.stringify(active) === JSON.stringify(pet)) {
    if (loadingModel) return;
    if (world) {
      if (document.body.dataset.petVisit !== 'ready') {
        world.setPaused(false);
        present(pet, 'ready');
      }
    } else if (document.body.dataset.petVisit !== 'fallback') present(pet, 'fallback');
    return;
  }
  resetWorld();
  active = pet;
  loadingModel = true;
  const version = modelVersion;
  present(pet, 'loading');
  const stillLoading = () => version === modelVersion && pageActive && !document.hidden && navigator.onLine
    && document.body.dataset.petVisit === 'loading';
  function failed() {
    if (version !== modelVersion) return;
    resetWorld(true);
    active = pet;
    const state = document.body.dataset.petVisit;
    if (pageActive && !document.hidden && navigator.onLine && (state === 'ready' || state === 'loading')) {
      present(pet, 'fallback');
    }
  }
  try {
    createWorld ??= (await import('./pet-world.js?v=pet-display-quality')).createPetWorld;
    if (!stillLoading()) return;
    simulation = createPetSimulation({ personality: pet.personality });
    world = createWorld(canvas, {
      pet, simulation: () => simulation, onGround: () => false, onPet: greet,
      initialRenderScale: 0.6,
      onFrame(dt) {
        const steps = Math.ceil(dt * 60);
        for (let i = 0; i < steps; i++) simulation.update(dt / steps);
      },
      onReady() {
        if (!stillLoading()) return;
        loadingModel = false;
        present(pet, 'ready');
      },
      onUnavailable: failed,
    });
    world.setView(overview ? 'island' : 'close');
  } catch {
    failed();
  }
}

async function refresh() {
  if (!validHall || !pageActive || document.hidden || !navigator.onLine || controller) return;
  const current = new AbortController();
  controller = current;
  const timeout = setTimeout(() => current.abort('timeout'), 6000);
  const stillCurrent = () => controller === current && !current.signal.aborted && pageActive && !document.hidden && navigator.onLine;
  try {
    const response = await fetch('/api/halls/' + hallId + '/pet', {
      cache: 'no-store', credentials: 'same-origin', signal: current.signal,
    });
    if (!stillCurrent()) return;
    if (!response.ok) {
      if ([401, 403, 404].includes(response.status)) {
        resetWorld();
        if (response.status === 401) statusOnly('signin', '登录后可以看望大厅宠物。');
        else statusOnly('denied', '目前无法查看这只宠物。');
      } else showUnavailable();
      return;
    }
    const result = await response.json();
    if (!stillCurrent()) return;
    const pet = hallPetProfile(result?.pet);
    if ((result?.role !== 'owner' && result?.role !== 'member') || (!pet && result.pet !== null)) {
      throw new Error('无法确认大厅宠物状态。');
    }
    if (pet) void show(pet);
    else {
      resetWorld();
      statusOnly('hidden', '这座大厅暂时没有展示宠物。');
    }
  } catch {
    if (controller === current && pageActive && !document.hidden && navigator.onLine) showUnavailable();
  } finally {
    clearTimeout(timeout);
    if (controller === current) controller = null;
  }
}

function cancelRead() {
  const previous = controller;
  controller = null;
  previous?.abort();
}

function pausePet() {
  clearTimeout(feedbackTimer);
  if (loadingModel) resetWorld();
  world?.setPaused(true);
}

function pauseForAccessCheck() {
  const focused = document.activeElement;
  // The status holds focus only while the visit controls are unavailable.
  if (focused === action || focused === view || focused === canvas) focusAfterAccessCheck = focused;
  cancelRead();
  pausePet();
  statusOnly('checking', checkingAccess);
}

function showUnavailable() {
  pausePet();
  statusOnly('unavailable', '暂时无法读取大厅宠物。');
}

function showOffline() {
  if (!pageActive) return;
  cancelRead();
  resetWorld();
  statusOnly('offline', '网络已断开，联网后会重新确认访问。');
}

function recheckAccess() {
  if (!pageActive || document.hidden) return;
  if (!navigator.onLine) {
    showOffline();
    return;
  }
  pauseForAccessCheck();
  void refresh();
}

action.addEventListener('click', greet);
view.addEventListener('click', () => {
  if (!world || document.body.dataset.petVisit !== 'ready') return;
  overview = !overview;
  view.setAttribute('aria-pressed', String(overview));
  view.textContent = overview ? '近看宠物' : '看整座岛';
  world.setView(overview ? 'island' : 'close');
});
retry.addEventListener('click', () => {
  if (document.body.dataset.petVisit !== 'fallback') {
    void refresh();
    return;
  }
  if (!createWorld) {
    location.reload();
    return;
  }
  resetWorld();
  recheckAccess();
});
if (validHall) {
  signIn.href = '/signin-with-chatgpt?return_to=' + encodeURIComponent('/pet-visit?hall=' + hallId);
  if (hallEntry) hallEntry.href = '/hall/' + hallId;
  setHallEntry(true);
  if (navigator.onLine) void refresh();
  else showOffline();
  timer = setInterval(refresh, 5000);
  window.addEventListener('focus', recheckAccess);
  window.addEventListener('online', recheckAccess);
  window.addEventListener('offline', showOffline);
  document.addEventListener('visibilitychange', () => {
    if (!pageActive) return;
    if (document.hidden) pauseForAccessCheck();
    else recheckAccess();
  });
  window.addEventListener('pagehide', () => {
    pageActive = false;
    clearInterval(timer);
    cancelRead();
    resetWorld();
    statusOnly('checking', checkingAccess);
  });
  window.addEventListener('pageshow', event => {
    if (!event.persisted || pageActive) return;
    pageActive = true;
    timer = setInterval(refresh, 5000);
    recheckAccess();
  });
} else statusOnly('denied', '请从大厅打开宠物岛。');
