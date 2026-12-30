import { PET_TREE_SITES } from './pet-tree-sites.mjs?v=pet-tree-route';

export const PET_SAVE_KEY = 'blue-isle-pet-v1';
export const PET_SPECIES = ['cat', 'dog'];
export const PET_COATS = {
  frost: { name: '冷白', body: 0xe5e9e5, markings: 0x87979c, light: 0xf7f8ef },
  silver: { name: '银灰', body: 0x9da9ad, markings: 0x55636f, light: 0xe3e9e8 },
  slate: { name: '岩蓝', body: 0x536b80, markings: 0x344653, light: 0xd7e0df },
};

export function normalizePetSave(raw) {
  if (!raw || raw.format !== 'blue-isle-pet' || raw.version !== 1) {
    throw new Error('请选择宠物小岛的第一版备份文件。');
  }
  if (!PET_SPECIES.includes(raw.pet?.species) || !Object.hasOwn(PET_COATS, raw.pet?.coat)) {
    throw new Error('备份中的动物类型或毛色无法识别。');
  }
  const name = String(raw.pet.name ?? '').trim();
  const homeName = String(raw.homeName ?? '').trim();
  if (!name || [...name].length > 20 || !homeName || [...homeName].length > 30) {
    throw new Error('请检查动物名字和小屋名称的长度。');
  }
  if (!['curious', 'calm'].includes(raw.pet.personality)) {
    throw new Error('备份中的性格无法识别。');
  }
  const counts = {};
  for (const key of ['pets', 'calls', 'fetches']) {
    const value = raw.counts?.[key] ?? 0;
    if (!Number.isSafeInteger(value) || value < 0 || value > 1e9) {
      throw new Error('备份中的陪伴记录格式不正确。');
    }
    counts[key] = value;
  }
  return {
    format: 'blue-isle-pet', version: 1,
    pet: { species: raw.pet.species, coat: raw.pet.coat, personality: raw.pet.personality, name },
    homeName, counts,
    ...(raw.firstPlaySaved === true && counts.fetches ? { firstPlaySaved: true } : {}),
  };
}

export function newPetSave() {
  return {
    format: 'blue-isle-pet', version: 1,
    pet: { name: '雪团', species: 'cat', coat: 'frost', personality: 'curious' },
    homeName: '海风小屋', counts: { pets: 0, calls: 0, fetches: 0 },
  };
}

export function loadPetSave(storage) {
  try {
    const text = storage?.getItem(PET_SAVE_KEY);
    return { save: text ? normalizePetSave(JSON.parse(text)) : newPetSave(), hasPet: Boolean(text), warning: '' };
  } catch {
    return { save: newPetSave(), hasPet: false, warning: '原来的宠物档案暂时无法读取，可从备份恢复。' };
  }
}

export function persistPetSave(storage, save) {
  try {
    if (!storage) throw new Error();
    storage.setItem(PET_SAVE_KEY, JSON.stringify(normalizePetSave(save)));
    return true;
  } catch {
    return false;
  }
}

export const PET_HOME = { x: -4.8, z: -0.9 };
export const PET_START = { x: 0, z: 1.3 };
const PET_CALL_POINT = { x: 0, z: 3.6 };
const callListenTime = 0.30;
const callLookLimit = 0.68;
const callPivotRate = 1.7;
export const PET_OBSTACLES = [{ x: -5.1, z: -4.0, radius: 2.2 }, ...PET_TREE_SITES];
const houseCircle = { ...PET_OBSTACLES[0], radius: PET_OBSTACLES[0].radius + 0.4, detour: 0.45, samples: 24 };
const treeCircles = PET_TREE_SITES.map(({ x, z, radius, walkingMargin = 0.8 }) => ({
  x, z, radius: radius + walkingMargin, detour: 0.27, samples: 16,
  noseReach: radius + 1.25, noseWidth: radius + 0.40,
}));
const walkCircles = [houseCircle, ...treeCircles];
const walkRadiusX = 10.6, walkRadiusZ = 7.2;

export function canPetWalk(x, z) {
  return (x / walkRadiusX) ** 2 + (z / walkRadiusZ) ** 2 < 1
    && walkCircles.every(o => (x - o.x) ** 2 + (z - o.z) ** 2 >= o.radius ** 2);
}

function clearSegment(a, b) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const squared = dx * dx + dz * dz;
  return walkCircles.every(o => {
    const ox = o.x - a.x, oz = o.z - a.z;
    const t = squared ? Math.max(0, Math.min(1, (ox * dx + oz * dz) / squared)) : 0;
    return (t * dx - ox) ** 2 + (t * dz - oz) ** 2 >= o.radius ** 2 - 1e-8;
  });
}

export function planPetRoute(start, end) {
  if (!canPetWalk(end.x, end.z)) return [];
  if (clearSegment(start, end)) return [end];
  const points = [start, end];
  for (const obstacle of walkCircles) {
    for (let i = 0; i < obstacle.samples; i++) {
      const angle = i * 2 * Math.PI / obstacle.samples;
      const distance = obstacle.radius + obstacle.detour;
      const point = { x: obstacle.x + Math.cos(angle) * distance, z: obstacle.z + Math.sin(angle) * distance };
      if (canPetWalk(point.x, point.z)) points.push(point);
    }
  }
  const costs = points.map(() => Infinity), parents = points.map(() => -1), visited = new Set();
  costs[0] = 0;
  while (visited.size < points.length) {
    let current = -1;
    for (let i = 0; i < points.length; i++) {
      if (!visited.has(i) && (current < 0 || costs[i] < costs[current])) current = i;
    }
    if (current < 0 || !Number.isFinite(costs[current])) return [];
    if (current === 1) {
      const route = [];
      for (let i = 1; i > 0; i = parents[i]) route.unshift(points[i]);
      return route;
    }
    visited.add(current);
    for (let i = 0; i < points.length; i++) {
      if (visited.has(i)) continue;
      const cost = costs[current] + Math.hypot(points[current].x - points[i].x, points[current].z - points[i].z);
      if (cost < costs[i] && clearSegment(points[current], points[i])) { costs[i] = cost; parents[i] = current; }
    }
  }
  return [];
}

function walkRoomAhead(position, yaw, nosePadding = 0) {
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  const x = position.x / walkRadiusX, z = position.z / walkRadiusZ;
  const alongX = sin / walkRadiusX, alongZ = cos / walkRadiusZ;
  const directionLength = alongX ** 2 + alongZ ** 2;
  const projection = x * alongX + z * alongZ;
  const inside = Math.max(0, 1 - x ** 2 - z ** 2);
  // The forward intersection with the same ellipse that bounds normal walking.
  let room = (Math.sqrt(projection ** 2 + directionLength * inside) - projection) / directionLength;
  for (const obstacle of walkCircles) {
    const dx = obstacle.x - position.x, dz = obstacle.z - position.z;
    const ahead = dx * sin + dz * cos;
    if (ahead <= 0) continue;
    const across = dx * cos - dz * sin;
    const contact = obstacle.radius ** 2 - across ** 2;
    if (contact < 0) continue;
    // Brake earlier only when the muzzle is aimed at the trunk.
    let reach = Math.sqrt(contact);
    if (obstacle.noseWidth) {
      const noseRoom = 1 - (across / (obstacle.noseWidth + nosePadding)) ** 2;
      reach = Math.max(reach, obstacle.noseReach * Math.sqrt(Math.max(0, noseRoom)));
    }
    room = Math.min(room, Math.max(0, ahead - reach));
  }
  return room;
}

const wrapAngle = value => Math.atan2(Math.sin(value), Math.cos(value));
const walkTurnRate = 2.8;
const walkStopSpeed = 0.02;
const walkTurnAcceleration = 16;
const manualTurnRelease = 24;
const fetchReturnTurnRate = 2.6;

function fetchTurnPoint(arc, sweep) {
  const yaw = arc.yaw + arc.side * sweep;
  const signedRadius = arc.radius * arc.side;
  return {
    x: arc.x + signedRadius * (Math.cos(arc.yaw) - Math.cos(yaw)),
    z: arc.z + signedRadius * (Math.sin(yaw) - Math.sin(arc.yaw)),
    yaw,
  };
}

function planFetchReturnTurn(state, target) {
  if (!target || Math.hypot(target.x - state.x, target.z - state.z) < 0.86) return null;
  const turn = wrapAngle(Math.atan2(target.x - state.x, target.z - state.z) - state.yaw);
  if (Math.abs(turn) < 1.62) return null;
  const firstSide = Math.sign(turn);
  // Look for room to take a few turning steps with the ball, including a clear exit.
  for (const radius of [0.34, 0.26]) {
    for (const side of [firstSide, -firstSide]) {
      const arc = { x: state.x, z: state.z, yaw: state.yaw, side, radius, sweep: 0, limit: 0 };
      let previous = state;
      for (let sample = 1; sample <= 56; sample++) {
        const sweep = sample * 0.064;
        const point = fetchTurnPoint(arc, sweep);
        if (!canPetWalk(point.x, point.z) || !clearSegment(previous, point)) break;
        const exit = wrapAngle(Math.atan2(target.x - point.x, target.z - point.z) - point.yaw);
        if (Math.abs(exit) < 0.20 && clearSegment(point, target)) {
          arc.limit = sweep;
          return arc;
        }
        previous = point;
      }
    }
  }
  return null;
}

function desiredWalkTurnRate(turn, maxChange) {
  // Leave room for this step and the remaining braking distance.
  const stopRate = Math.sqrt(maxChange ** 2 + 2 * walkTurnAcceleration * Math.abs(turn)) - maxChange;
  return Math.sign(turn) * Math.min(walkTurnRate, stopRate);
}

function stepTurnRate(rate, target, maxChange) {
  return rate + Math.max(-maxChange, Math.min(maxChange, target - rate));
}

function predictManualTurn(turn, rate, duration) {
  const steps = Math.ceil(duration * 60);
  const dt = duration / steps, maxChange = walkTurnAcceleration * dt;
  let change = 0;
  for (let step = 0; step < steps; step++) {
    const remaining = wrapAngle(turn - change);
    rate = stepTurnRate(rate, desiredWalkTurnRate(remaining, maxChange), maxChange);
    change += rate * dt;
  }
  return change;
}

export const petGroundHeight = (x, z) => 0.35 + 0.025 * Math.sin(x * 0.45) * Math.cos(z * 0.4);
export const PAW_SOLE_OFFSET = 0.071;
const pawStance = [[-0.27, 0.49], [0.27, 0.49], [-0.27, -0.49], [0.27, -0.49]];
const regularBraceWait = 0.18;
const fetchRiseTime = 0.36;

function footPosition(x, z, yaw, [side, fore]) {
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  return { x: x + cos * side + sin * fore, z: z - sin * side + cos * fore };
}

function nearShore(x, z, threshold = 0.92) {
  return Math.hypot(x / walkRadiusX, z / walkRadiusZ) >= threshold;
}

function isDisplacedShoreFoot(paw, displacement) {
  return displacement > 0.26 && Math.hypot(paw.x / walkRadiusX, paw.z / walkRadiusZ) >= 1.015;
}

function needsShoreBraceStep({ x, z, yaw, paws }) {
  if (!paws || !nearShore(x, z)) return false;
  for (let i = 0; i < 2; i++) {
    const paw = paws[i], home = footPosition(x, z, yaw, pawStance[i]);
    if (isDisplacedShoreFoot(paw, Math.hypot(paw.x - home.x, paw.z - home.z))) return true;
  }
  return false;
}
export const PET_BALL_RADIUS = 0.14;
export const PET_THROW_MIN_RANGE = 1.35, PET_THROW_MAX_RANGE = 6;

const pickupDistance = 0.96;
const fetchStandingThreshold = 0.05;
function makeThrowBearings(halfSteps) {
  const bearings = [0];
  for (let step = 1; step < halfSteps; step++) {
    const angle = step * Math.PI / halfSteps;
    bearings.push(angle, -angle);
  }
  bearings.push(Math.PI);
  return bearings;
}
const throwBearings = makeThrowBearings(12);
const dropBearings = makeThrowBearings(48);
const shortThrow = { distance: 2.35, rise: 0.65, duration: 0.53 };
const nearbyThrows = [
  { distance: 4.4, rise: 1.45, duration: 0.65 },
  { distance: 3.2, rise: 1.1, duration: 0.59 },
  shortThrow,
  { distance: 1.65, rise: 0.5, duration: 0.49 },
  { distance: PET_THROW_MIN_RANGE, rise: 0.45, duration: 0.48, bearings: makeThrowBearings(24) },
];
// Side, advance toward the landing, release height, and maximum arc.
const sideReleases = [
  [0.86, 0, 1.14], [-0.86, 0, 1.14], [1.05, 0, 1.14], [-1.05, 0, 1.14], [0, 0, 2.08, 0.95],
  [0.74, 0.66, 0.70, 0.34], [0, 0.92, 2.08, 0.95], [-1.21, 0.28, 0.96, 0.71], [1.21, 0.28, 0.96, 0.71],
];
// Side relative to the flight, advance fraction and cap, height, and arc.
const angledReleases = [
  [0.65, 0.84, 1.17, 0.76, 0.40], [-0.65, 0.84, 1.17, 0.76, 0.40],
];
// Short underhand throws can approach the landing from the open side.
const shortReleases = [
  [0.72, 0.16, 0.29, 0.14], [-0.72, 0.16, 0.29, 0.14], [0, 0.62, 0.20, 0.065],
];

export function petThrowHeight({ start, end, rebound, rise }, t) {
  const landing = rebound?.touchdown ?? end;
  return start.y + (landing.y - start.y) * t + Math.sin(t * Math.PI) * rise;
}

function selectedThrowRange(origin, landing) {
  if (!Number.isFinite(landing?.x) || !Number.isFinite(landing?.z) || !canPetWalk(landing.x, landing.z)) return null;
  const distance = Math.hypot(landing.x - origin.x, landing.z - origin.z);
  return distance >= PET_THROW_MIN_RANGE && distance <= PET_THROW_MAX_RANGE ? distance : null;
}

function chooseThrow(state, canThrowBall, supportHeight, landing, preferNearby) {
  const origin = { x: state.x, z: state.z };
  const ground = petGroundHeight(origin.x, origin.z);
  const sideX = Math.cos(state.yaw), sideZ = -Math.sin(state.yaw);
  const clearing = { x: origin.x > 3 ? 1.8 : 5.5, z: origin.z > 2 ? -0.3 : 3.2 };
  function tryLanding(x, z, rise, duration) {
    if (!canPetWalk(x, z)) return null;
    const end = { x, z, y: supportHeight(x, z) + PET_BALL_RADIUS };
    if (!clearSegment(origin, end)) return null;
    const dx = x - origin.x, dz = z - origin.z;
    const distance = Math.hypot(dx, dz);
    const stride = pickupDistance / distance;
    const pickup = { x: x - dx * stride, z: z - dz * stride };
    if (!canPetWalk(pickup.x, pickup.z)) return null;
    const toward = Math.sign(dx * sideX + dz * sideZ) || 1;
    const aimX = dx / distance, aimZ = dz / distance;
    function fitRelease(start, arc) {
      const shot = { origin, start, end, pickup, rise: arc, duration };
      return canThrowBall(shot) ? shot : null;
    }
    let flight;
    // Prefer a release beside the pet. Use the other side or a raised toss in a tight clearing.
    for (const [side, advance, height, cap = Infinity] of sideReleases) {
      const sx = sideX * toward * side, sz = sideZ * toward * side;
      const room = Math.max(0, distance - 0.23 - (sx * aimX + sz * aimZ));
      const along = Math.min(advance, room);
      const start = {
        x: origin.x + sx + aimX * along, z: origin.z + sz + aimZ * along, y: ground + height,
      };
      const arc = Math.min(rise, cap);
      flight = fitRelease(start, arc) ?? (arc > 0.8 ? fitRelease(start, arc * 0.7) : null);
      if (flight) break;
    }
    if (!flight) {
      for (const [side, fraction, forwardCap, height, cap] of angledReleases) {
        const along = Math.min(forwardCap, distance * fraction, distance - 0.19);
        flight = fitRelease({
          x: origin.x + aimX * along + aimZ * side,
          z: origin.z + aimZ * along - aimX * side,
          y: ground + height,
        }, Math.min(rise, cap));
        if (flight) break;
      }
    }
    if (!flight && distance < 2.15) {
      for (const [side, ahead, height, cap] of shortReleases) {
        const sx = x + aimX * ahead + aimZ * side;
        const sz = z + aimZ * ahead - aimX * side;
        flight = fitRelease({ x: sx, z: sz, y: supportHeight(sx, sz) + height }, Math.min(rise, cap));
        if (flight) break;
      }
    }
    if (!flight) return null;
    const { start } = flight;
    const travel = Math.hypot(end.x - start.x, end.z - start.z);
    const remaining = Math.min(0.25, travel * 0.095) / travel;
    const touchX = end.x - (end.x - start.x) * remaining;
    const touchZ = end.z - (end.z - start.z) * remaining;
    const rebound = {
      touchdown: { x: touchX, z: touchZ, y: supportHeight(touchX, touchZ) + PET_BALL_RADIUS },
      duration: 0.32,
      height: 0.05,
    };
    const withRebound = { ...flight, rebound };
    return canThrowBall(withRebound) ? withRebound : flight;
  }

  if (landing !== undefined) {
    const distance = selectedThrowRange(origin, landing);
    if (distance === null) return null;
    const { x, z } = landing;
    const rise = Math.max(0.45, Math.min(1.6, distance * 0.31));
    const flight = tryLanding(x, z, rise, 0.44 + distance * 0.045);
    return flight && { ...flight, selectedLanding: true };
  }

  const aim = Math.atan2(clearing.x - origin.x, clearing.z - origin.z);
  function tryThrowProfile({ distance, rise, duration, bearings = throwBearings }) {
    for (const offset of bearings) {
      const angle = aim + offset;
      const flight = tryLanding(origin.x + Math.sin(angle) * distance, origin.z + Math.cos(angle) * distance, rise, duration);
      if (flight) return flight;
    }
    return null;
  }

  if (preferNearby) {
    const flight = tryThrowProfile(shortThrow);
    if (flight) return flight;
  }

  // Keep the original throw when the clearing is close and accessible from here.
  const toClearing = Math.hypot(clearing.x - origin.x, clearing.z - origin.z);
  if (toClearing >= 2.35 && toClearing <= PET_THROW_MAX_RANGE) {
    const flight = tryLanding(clearing.x, clearing.z, 1.6, 0.7);
    if (flight) return flight;
  }
  // Search towards the clearing first. Shorter, lower throws fit under nearby branches.
  for (const profile of nearbyThrows) {
    if (preferNearby && profile === shortThrow) continue;
    const flight = tryThrowProfile(profile);
    if (flight) return flight;
  }
  return null;
}

function easeBetween(value, from, to) {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

export function createPetSimulation({
  personality = 'curious', onCallArrived = () => {}, onCallBlocked = () => {}, onCallInterrupted = () => {},
  onFetch = () => {}, onFetchBlocked = () => {},
  getDeliveryBearing = () => null,
} = {}) {
  const gait = createPawGait();
  const state = {
    x: PET_START.x, z: PET_START.z, yaw: 0, speed: 0, distance: 0,
    time: 0, target: null, walkDestination: null, manualBrake: false, mode: 'idle', sitting: 0, affection: 0, attention: 0,
    fetchDip: 0, fetchBraced: false, fetchRecovery: null,
    petAt: null, petGesture: null, calling: false, callGesture: null, deliveryBearing: null,
    ball: { visible: false, x: 0, y: 0, z: 0, carried: false, gripBlend: 0 },
  };
  let stageTime = 0, settleTime = 0, returnPoint = null, waypoints = [], manualTarget = null, dropYaw = null;
  let canSeeDrop = null, canPlaceBall = null, walkYawRate = 0, callPivotYaw = null, returnTurn = null;
  let usedReturnTurn = false;
  let ballSupportHeight = petGroundHeight, pendingFetch = null;

  function cancel({ brakeManual = false, keepWalkTurn = false } = {}) {
    const interruptedCall = state.calling;
    state.target = null;
    state.walkDestination = null;
    state.calling = false;
    state.callGesture = null;
    callPivotYaw = null;
    state.manualBrake = brakeManual;
    if (!brakeManual && !keepWalkTurn) walkYawRate = 0;
    clearTouch();
    state.deliveryBearing = null;
    state.mode = 'idle';
    if (state.fetchDip > 0) {
      // Keep the planted contact pose while the ball and round end immediately.
      state.fetchRecovery ??= {
        startedAt: state.time, dip: state.fetchDip, contact: { x: state.ball.x, z: state.ball.z },
      };
    } else state.fetchBraced = false;
    state.ball.visible = state.ball.deliveredAt !== undefined;
    state.ball.carried = false;
    state.ball.gripBlend = 0;
    settleTime = 0;
    returnPoint = null;
    returnTurn = null;
    usedReturnTurn = false;
    canSeeDrop = null;
    canPlaceBall = null;
    pendingFetch = null;
    ballSupportHeight = petGroundHeight;
    manualTarget = null;
    stageTime = 0;
    waypoints = [];
    if (interruptedCall) onCallInterrupted();
  }

  function renewRoute(destination) {
    waypoints = planPetRoute(state, destination);
    state.target = waypoints.shift() ?? null;
    if (state.target) return;
    const fetching = state.mode.startsWith('fetch');
    const calling = state.calling;
    cancel();
    if (fetching) onFetchBlocked();
    else if (calling) onCallBlocked();
  }

  function goTo(x, z) {
    if (!canPetWalk(x, z)) return false;
    const destination = { x, z };
    const route = planPetRoute(state, destination);
    if (!route.length) return false;
    cancel({ keepWalkTurn: true });
    waypoints = route;
    state.target = waypoints.shift();
    state.walkDestination = destination;
    state.mode = 'walk';
    return true;
  }

  function clearTouch() {
    state.petAt = null;
    state.petGesture = null;
  }

  function settledForTouch() {
    const stablePose = state.mode === 'sit' ? state.sitting >= 0.90 : state.sitting < 0.075;
    return state.speed < 0.08 && !state.fetchRecovery && stablePose && (state.paws?.every(paw => paw.planted) ?? true);
  }

  function pet(bearing = null) {
    // Rapid taps can extend the affection without restarting the same expression.
    const seated = state.mode === 'sit';
    const ongoing = state.petAt !== null && state.time - state.petAt < 0.94;
    const petAt = ongoing ? state.petAt : state.time;
    const previous = ongoing ? state.petGesture : null;
    const direction = previous ? previous.bearing : bearing;
    const settledAt = previous?.settledAt ?? (settledForTouch() ? state.time : null);
    const brakeManual = state.speed >= 0.08 || state.manualBrake;
    cancel({ brakeManual });
    state.mode = seated ? 'sit' : 'pet';
    state.petAt = petAt;
    state.petGesture = { bearing: Number.isFinite(direction) ? direction : null, settledAt };
    state.affection = 1;
  }

  function call(bearing = null) {
    if (state.calling) return 'walk';
    const nearby = Math.hypot(state.x - PET_CALL_POINT.x, state.z - PET_CALL_POINT.z) < 0.25
      && state.speed < 0.07 && !state.target;
    const hearingUntil = state.time + (state.speed < 0.07 ? callListenTime : 0);
    if (nearby && state.mode === 'sit') clearTouch();
    else if (nearby) cancel();
    if (!nearby && !goTo(PET_CALL_POINT.x, PET_CALL_POINT.z)) return null;
    state.attention = 1;
    state.calling = !nearby;
    state.callGesture = {
      bearing: Number.isFinite(bearing) ? bearing : null,
      heardAt: state.time,
      hearingUntil,
      arrivedAt: nearby ? state.time : null,
    };
    return nearby ? 'near' : 'walk';
  }

  function sit() {
    const wasSitting = state.mode === 'sit';
    cancel({ brakeManual: true });
    state.mode = wasSitting ? 'idle' : 'sit';
  }

  function readyToThrow() {
    return !state.fetchRecovery && state.sitting <= fetchStandingThreshold
      && !state.manualBrake && state.speed < walkStopSpeed && walkYawRate === 0
      && (state.paws?.every(paw => paw.planted) ?? true);
  }

  function releaseFetch({ canThrowBall, deliverySight, supportHeight, landing, dropClearance, preferNearby }) {
    const flight = chooseThrow(state, canThrowBall, supportHeight, landing, preferNearby);
    if (!flight) return false;
    cancel();
    state.speed = 0;
    returnPoint = flight.origin;
    canSeeDrop = deliverySight;
    canPlaceBall = dropClearance;
    ballSupportHeight = supportHeight;
    state.ball = { ...flight, ...flight.start, visible: true, carried: false, gripBlend: 0 };
    state.mode = 'fetchThrow';
    return true;
  }

  function fetch(canThrowBall = () => true, deliverySight = null, supportHeight = petGroundHeight, landing,
    dropClearance = null, { preferNearby = false } = {}) {
    if (state.mode.startsWith('fetch')) return false;
    const request = { canThrowBall, deliverySight, supportHeight, landing, dropClearance, preferNearby };
    if (readyToThrow()) {
      const released = releaseFetch(request);
      if (!released && landing === undefined) onFetchBlocked();
      return released;
    }
    if (landing !== undefined) {
      if (selectedThrowRange(state, landing) === null || !clearSegment(state, landing)) return false;
      request.landing = { x: landing.x, z: landing.z };
    }
    // Choose the flight from the stance reached after braking or standing up.
    cancel({ brakeManual: true });
    pendingFetch = request;
    state.ball.visible = false;
    state.mode = 'fetchPrepare';
    return true;
  }

  function beginPickupRoute() {
    state.mode = 'fetchOut';
    renewRoute(state.ball.pickup);
  }

  function advanceThrow() {
    const ball = state.ball;
    const { start, end, duration, rebound } = ball;
    if (rebound && stageTime >= duration) {
      const elapsed = Math.min(1, (stageTime - duration) / rebound.duration);
      const progress = 1 - (1 - elapsed) ** 2;
      // One small hop followed by a decelerating roll on the ground.
      const hop = Math.min(1, elapsed / 0.56);
      const from = rebound.touchdown;
      ball.x = from.x + (end.x - from.x) * progress;
      ball.z = from.z + (end.z - from.z) * progress;
      ball.y = ballSupportHeight(ball.x, ball.z) + PET_BALL_RADIUS + 4 * rebound.height * hop * (1 - hop);
      ball.reboundProgress = progress;
      if (elapsed === 1) beginPickupRoute();
      return;
    }
    const landing = rebound?.touchdown ?? end;
    const t = Math.min(1, stageTime / duration);
    ball.x = start.x + (landing.x - start.x) * t;
    ball.z = start.z + (landing.z - start.z) * t;
    ball.y = petThrowHeight(ball, t);
    if (t === 1) beginPickupRoute();
  }

  function chooseDropPoint() {
    // Sample from the settled position so the ball cannot cross the shore during braking.
    const dropAt = yaw => {
      const x = state.x + Math.sin(yaw) * pickupDistance;
      const z = state.z + Math.cos(yaw) * pickupDistance;
      const point = { x, z, yaw };
      if (!canPetWalk(x, z) || !clearSegment(state, point)) return null;
      point.y = ballSupportHeight(x, z) + PET_BALL_RADIUS;
      return !canPlaceBall || canPlaceBall(point) ? point : null;
    };
    let fallback, openPoint;
    for (const offset of [0, 0.55, -0.55, 1.1, -1.1, 1.7, -1.7, 2.35, -2.35, Math.PI]) {
      const yaw = state.yaw + offset;
      const sin = Math.sin(yaw), cos = Math.cos(yaw);
      const point = dropAt(yaw);
      if (!point) continue;
      fallback ??= point;
      if (!canPetWalk(state.x + sin * 1.15, state.z + cos * 1.15)) continue;
      openPoint ??= point;
      // Prefer the shortest extra turn that puts the ball in view.
      if (!canSeeDrop || (Math.abs(offset) <= 2.35 && canSeeDrop(state, point))) return point;
    }
    if (!fallback) {
      // A narrow opening between scenery and the shore may need a finer angle.
      for (const offset of dropBearings) {
        const point = dropAt(state.yaw + offset);
        if (point) return point;
      }
    }
    return openPoint ?? fallback;
  }

  function advancePaws(allowShoreDetour = false, deliveryHeading = null) {
    const manualSteering = manualTarget !== null && state.target === manualTarget;
    state.paws = gait.update(state, allowShoreDetour, deliveryHeading, manualSteering);
  }

  function turnWalk(targetRate, dt) {
    const step = (state.manualBrake ? manualTurnRelease : walkTurnAcceleration) * dt;
    walkYawRate = stepTurnRate(walkYawRate, targetRate, step);
    state.yaw += walkYawRate * dt;
  }

  function animateFetchContact(dt) {
    const ball = state.ball;
    const pickingUp = state.mode === 'fetchPickup';
    if (!pickingUp && dropYaw === null) {
      stageTime = 0;
      if (state.speed > 0.035) {
        turnWalk(0, dt);
        advancePaws();
        return;
      }
      const point = chooseDropPoint();
      if (!point) {
        cancel();
        advancePaws();
        onFetchBlocked();
        return;
      }
      dropYaw = point.yaw;
      ball.x = point.x;
      ball.z = point.z;
      ball.y = point.y;
    }
    const heading = pickingUp ? Math.atan2(ball.end.x - state.x, ball.end.z - state.z) : dropYaw;
    const turn = wrapAngle(heading - state.yaw);
    if (!state.fetchBraced) turnWalk(desiredWalkTurnRate(turn, walkTurnAcceleration * dt), dt);
    const aligned = state.speed <= 0.045 && Math.abs(turn) <= 0.05 && Math.abs(walkYawRate) <= 0.08;
    let allowShoreDetour = false;
    if (!state.fetchBraced) {
      settleTime = aligned ? settleTime + dt : 0;
      if (aligned) state.speed = 0;
      // Give a downhill forepaw time to step in before lowering the muzzle.
      const needsStep = needsShoreBraceStep(state);
      const settleLimit = needsStep ? 0.58 : regularBraceWait;
      if (settleTime >= settleLimit) state.fetchBraced = true;
      else allowShoreDetour = aligned && !pickingUp && needsStep && settleTime >= regularBraceWait;
    }
    const shorePivot = !pickingUp && !aligned && nearShore(state.x, state.z);
    advancePaws(allowShoreDetour, shorePivot ? heading : null);
    const planted = state.paws.every(paw => paw.planted);
    if (aligned && planted && !needsShoreBraceStep(state)) state.fetchBraced = true;
    if (!state.fetchBraced || !planted) {
      stageTime = 0;
      return;
    }
    if (pickingUp) {
      const riseEnd = 0.92;
      state.fetchDip = easeBetween(stageTime, 0, 0.33) * (1 - easeBetween(stageTime, 0.46, riseEnd));
      ball.gripBlend = easeBetween(stageTime, 0.30, 0.46);
      ball.carried = ball.gripBlend === 1;
      if (stageTime < riseEnd) return;
      state.mode = 'fetchBack';
      state.fetchBraced = false;
      settleTime = 0;
      renewRoute(returnPoint);
      // A drop at the edge needs the usual direct approach so the forepaws can settle on the bank.
      if (returnPoint && !nearShore(returnPoint.x, returnPoint.z, 0.97)) {
        returnTurn = planFetchReturnTurn(state, state.target);
        usedReturnTurn = returnTurn !== null;
      }
      return;
    }
    const releaseStart = 0.48;
    const riseEnd = 1.03;
    state.fetchDip = easeBetween(stageTime, 0, releaseStart) * (1 - easeBetween(stageTime, 0.69, riseEnd));
    ball.gripBlend = 1 - easeBetween(stageTime, releaseStart, 0.67);
    ball.carried = ball.gripBlend > 0;
    if (stageTime < riseEnd) return;
    ball.deliveredAt = state.time;
    cancel();
    const bearing = getDeliveryBearing();
    state.deliveryBearing = Number.isFinite(bearing) ? bearing : null;
    state.affection = 1;
    onFetch();
  }

  function update(dt, manual = null) {
    dt = Math.max(0, Math.min(dt, 1 / 30));
    state.time += dt;
    stageTime += dt;
    if (state.fetchRecovery) {
      const { startedAt, dip } = state.fetchRecovery;
      state.fetchDip = dip * (1 - easeBetween(state.time - startedAt, 0, fetchRiseTime));
      if (state.fetchDip === 0) {
        state.fetchRecovery = null;
        state.fetchBraced = false;
      }
    }
    if (manual && Math.hypot(manual.x, manual.z) > 0) {
      if (!manualTarget && (!state.manualBrake || state.petGesture || state.callGesture)) cancel({ keepWalkTurn: true });
      const length = Math.hypot(manual.x, manual.z);
      state.target = { x: state.x + manual.x / length, z: state.z + manual.z / length };
      manualTarget = state.target;
      state.manualBrake = false;
      state.mode = 'walk';
    } else if (manualTarget) {
      cancel({ brakeManual: true });
    }
    if (state.mode === 'fetchThrow') advanceThrow();

    const target = state.target;
    // Take the clear exit at the current turn rate instead of clipping the last arc step.
    if (returnTurn && target && returnTurn.limit - returnTurn.sweep <= fetchReturnTurnRate * dt
        && clearSegment(state, target)) returnTurn = null;
    const turningWithBall = returnTurn !== null;
    const targetDistance = target ? Math.hypot(target.x - state.x, target.z - state.z) : 0;
    const approachingBall = state.mode === 'fetchOut' && !waypoints.length;
    const nextWaypoint = waypoints[0];
    const closeEnoughToSteer = nextWaypoint ? 0.015 : approachingBall ? 0.047 : 0.12;
    let desiredSpeed = 0, damping = state.manualBrake ? 16 : 8;
    // Raise weight over the paws before taking the first step.
    const gettingUp = state.fetchRecovery || (state.mode !== 'sit' && state.sitting > 0.28);
    const listening = state.calling && state.time < state.callGesture.hearingUntil;
    if (turningWithBall) {
      desiredSpeed = returnTurn.radius * fetchReturnTurnRate;
    } else if (!gettingUp && !listening && target && targetDistance > closeEnoughToSteer) {
      const heading = Math.atan2(target.x - state.x, target.z - state.z);
      const turn = wrapAngle(heading - state.yaw);
      if (state.mode === 'walk' || (state.mode === 'fetchBack' && usedReturnTurn)) {
        turnWalk(desiredWalkTurnRate(turn, walkTurnAcceleration * dt), dt);
      } else {
        const yawStep = dt * walkTurnRate;
        state.yaw += Math.max(-yawStep, Math.min(yawStep, turn));
      }
      const pace = state.mode.startsWith('fetch') ? 2.4 : personality === 'calm' ? 1.25 : 1.75;
      desiredSpeed = Math.min(pace, targetDistance * 3) * Math.max(0, Math.cos(turn));
      if (Math.abs(turn) > 0.65 && desiredSpeed < state.speed) damping = 14;
      // A click can land on valid grass closer to a trunk than the muzzle can reach.
      const finalClickApproach = !manualTarget && state.mode === 'walk' && !state.calling && !nextWaypoint
        && clearSegment(state, target);
      if (manualTarget || finalClickApproach) {
        const room = manualTarget ? walkRoomAhead(state, state.yaw) : walkRoomAhead(state, heading, 0.20);
        if (room * 4 < desiredSpeed) {
          desiredSpeed = room * 4;
          damping = 16;
        }
        if (room < 0.018 && state.speed < 0.045) {
          desiredSpeed = state.speed = 0;
          // A blocked body can still be taking steps to face inland.
          if (Math.abs(turn) < 0.05 && Math.abs(walkYawRate) < 0.12) {
            state.target = null;
            state.mode = 'idle';
          }
        }
      }
    } else if (callPivotYaw !== null && state.speed < 0.04) {
      const turn = wrapAngle(callPivotYaw - state.yaw);
      const rate = desiredWalkTurnRate(turn, walkTurnAcceleration * dt);
      turnWalk(Math.max(-callPivotRate, Math.min(callPivotRate, rate)), dt);
    } else if (state.manualBrake || state.mode === 'walk' || state.mode === 'idle') {
      turnWalk(0, dt);
    }
    state.speed += (desiredSpeed - state.speed) * (1 - Math.exp(-damping * dt));
    if (state.manualBrake && state.speed < walkStopSpeed) {
      state.speed = 0;
      if (walkYawRate === 0) state.manualBrake = false;
    }
    let dx = Math.sin(state.yaw) * state.speed * dt;
    let dz = Math.cos(state.yaw) * state.speed * dt;
    if (targetDistance > 0 && Math.hypot(dx, dz) > targetDistance) {
      const scale = targetDistance / Math.hypot(dx, dz);
      dx *= scale;
      dz *= scale;
    }
    const sweep = turningWithBall
      ? Math.min(returnTurn.limit, returnTurn.sweep + state.speed * dt / returnTurn.radius)
      : 0;
    const next = turningWithBall ? fetchTurnPoint(returnTurn, sweep) : { x: state.x + dx, z: state.z + dz };
    if (canPetWalk(next.x, next.z) && clearSegment(state, next)) {
      state.distance += turningWithBall ? Math.hypot(next.x - state.x, next.z - state.z) : Math.hypot(dx, dz);
      state.x = next.x;
      state.z = next.z;
      if (turningWithBall) {
        if (dt > 0) walkYawRate = wrapAngle(next.yaw - state.yaw) / dt;
        state.yaw = next.yaw;
        returnTurn.sweep = sweep;
        if (sweep === returnTurn.limit) returnTurn = null;
      }
    } else {
      returnTurn = null;
      state.speed = 0;
      // A gradual turn can leave the original segment near the cottage.
      // Plan from the actual paws' position before steering farther.
      if (manualTarget) {
        state.target = null;
        state.mode = 'idle';
      } else if (target) renewRoute(waypoints.at(-1) ?? target);
    }

    const arrival = nextWaypoint ? 0.085 : approachingBall ? 0.054 : 0.16;
    if (!state.fetchRecovery && !turningWithBall && target && state.target === target && targetDistance <= arrival
        && (!nextWaypoint || clearSegment(state, nextWaypoint))) {
      state.target = waypoints.shift() ?? null;
      if (state.target) {
        // Continue to the next clear waypoint before completing the action.
      } else if (state.mode === 'fetchOut') {
        state.mode = 'fetchPickup';
        stageTime = 0;
      } else if (state.mode === 'fetchBack') {
        state.mode = 'fetchDeliver';
        stageTime = 0;
        dropYaw = null;
      } else {
        state.mode = 'idle';
        const bearing = state.callGesture?.bearing;
        if (state.calling && Number.isFinite(bearing)) {
          const turn = wrapAngle(bearing - state.yaw);
          // Pivot over the paws only when the caller is too far to one side for a head turn.
          if (Math.abs(turn) > callLookLimit) callPivotYaw = bearing - Math.sign(turn) * 0.12;
        }
      }
    }
    if (!state.target) state.walkDestination = null;
    state.affection *= Math.exp(-0.6 * dt);
    state.attention *= Math.exp(-2.2 * dt);
    if (state.petGesture && stageTime > 3) {
      if (state.mode === 'pet') state.mode = 'idle';
      clearTouch();
    }
    if (state.mode === 'fetchPickup' || state.mode === 'fetchDeliver') animateFetchContact(dt);
    else advancePaws();
    if (state.petGesture?.settledAt === null && settledForTouch()) state.petGesture.settledAt = state.time;
    // Finish the braking and support steps before lowering the hindquarters.
    const readyToSit = state.mode === 'sit' && !state.fetchRecovery && !state.manualBrake && state.speed === 0
      && state.paws.every(paw => paw.planted);
    state.sitting += (Number(readyToSit) - state.sitting) * (1 - Math.exp(-(readyToSit ? 6 : 7.5) * dt));
    const callTurnFinished = callPivotYaw === null ||
      (Math.abs(wrapAngle(callPivotYaw - state.yaw)) < 0.03 && Math.abs(walkYawRate) < 0.08);
    if (state.calling && state.mode === 'idle' && state.speed < 0.05
        && callTurnFinished && state.paws.every(paw => paw.planted)) {
      state.calling = false;
      state.attention = 1;
      state.callGesture.arrivedAt = state.time;
      callPivotYaw = null;
      onCallArrived();
    }
    const arrivedAt = state.callGesture?.arrivedAt ?? state.time;
    if (state.time - arrivedAt > 1.45) state.callGesture = null;
    if (state.mode === 'fetchBack') {
      state.ball.x = state.x + Math.sin(state.yaw) * 1.1;
      state.ball.z = state.z + Math.cos(state.yaw) * 1.1;
      state.ball.y = petGroundHeight(state.x, state.z) + 1.0;
    }
    if (pendingFetch && readyToThrow()) {
      const request = pendingFetch;
      if (!releaseFetch(request)) {
        cancel();
        onFetchBlocked({ retryAim: request.landing !== undefined });
      }
    }
    return state;
  }
  return { state, update, goTo, pet, call, sit, fetch, cancel };
}

export function createPawGait(supportHeight = petGroundHeight) {
  const paws = [0, 0.5, 0.75, 0.25].map(phase => ({
    phase, x: 0, z: 0, y: 0, yaw: 0, planted: false, initialized: false, swing: null, lastCycle: -1,
  }));
  let previous = null;

  function swingProgress(t) {
    return t * t * (3 - 2 * t);
  }

  function swingAxis(start, end, arc, progress) {
    const bow = 4 * progress * (1 - progress);
    return start + (end - start) * progress + arc * bow;
  }

  function swingPathClear(paw, swing) {
    const separation = 0.22;
    // Check the step against where the other paws will be, including a swing already under way.
    for (let sample = 1; sample <= 14; sample++) {
      const fraction = sample / 14;
      const at = swing.time + swing.duration * fraction;
      const progress = swingProgress(fraction);
      const x = swingAxis(swing.x, swing.to.x, swing.arcX, progress);
      const z = swingAxis(swing.z, swing.to.z, swing.arcZ, progress);
      for (const other of paws) {
        if (other === paw || !other.initialized) continue;
        let otherX = other.x, otherZ = other.z;
        if (other.swing) {
          const move = other.swing;
          const t = Math.max(0, Math.min(1, (at - move.time) / move.duration));
          const progress = swingProgress(t);
          otherX = swingAxis(move.x, move.to.x, move.arcX, progress);
          otherZ = swingAxis(move.z, move.to.z, move.arcZ, progress);
        }
        const dx = x - otherX, dz = z - otherZ;
        if (dx * dx + dz * dz < separation * separation) return false;
      }
    }
    return true;
  }

  function findSwing(goal, paw, landingYaw, stanceSide, time, duration, settling, shoreDetour) {
    const cos = Math.cos(landingYaw), sin = Math.sin(landingYaw), side = Math.sign(stanceSide);
    const realignment = Math.abs(wrapAngle(landingYaw - paw.yaw)) > 0.26;
    const currentError = Math.hypot(paw.x - goal.x, paw.z - goal.z);
    const swing = { x: paw.x, z: paw.z, yaw: paw.yaw, landingYaw, time, duration, height: settling ? 0.052 : 0.118 };
    const tryLanding = (x, z) => {
      const offset = ((x - goal.x) * cos - (z - goal.z) * sin) * side;
      if (Math.abs(stanceSide) + offset < 0.13) return null;
      // An idle correction must actually improve the stance or turn the paw.
      if (settling && !realignment && Math.hypot(x - goal.x, z - goal.z) > currentError - 0.015) return null;
      for (const other of paws) {
        if (other === paw || !other.initialized) continue;
        const endpoint = other.swing?.to ?? other;
        if (Math.hypot(x - endpoint.x, z - endpoint.z) < 0.25) return null;
      }
      swing.to = { x, z };
      // Use an outward arc only if the straight step would cross another paw.
      for (const arc of [0, 0.12, 0.24]) {
        swing.arcX = cos * side * arc;
        swing.arcZ = -sin * side * arc;
        if (swingPathClear(paw, swing)) return swing;
      }
      if (!shoreDetour) return null;
      const dx = x - paw.x, dz = z - paw.z;
      const length = Math.hypot(dx, dz);
      if (length <= 0.01) return null;
      // A foot left behind by a turn may need to step around its planted neighbor.
      for (const arc of [0.16, -0.16, 0.24, -0.24]) {
        swing.arcX = dz / length * arc;
        swing.arcZ = -dx / length * arc;
        if (swingPathClear(paw, swing)) return swing;
      }
      return null;
    };
    const direct = tryLanding(goal.x, goal.z);
    if (direct) return direct;
    for (const radius of [0.075, 0.15, 0.23]) {
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;
        const x = goal.x + radius * Math.cos(angle), z = goal.z + radius * Math.sin(angle);
        const alternative = tryLanding(x, z);
        if (alternative) return alternative;
      }
    }
    return null;
  }

  function advance(state, allowShoreDetour, deliveryHeading, manualSteering) {
    const { x, z, yaw, time, speed, distance, target } = state;
    // Take the last shorter steps while the body is still slowing down.
    const settling = !target && (state.manualBrake || speed < 0.085);
    const shoreDetour = settling && allowShoreDetour && nearShore(x, z);
    const dt = previous ? time - previous.time : 0;
    const yawRate = dt > 0 ? wrapAngle(yaw - previous.yaw) / dt : 0;
    const duration = settling ? 0.145 : Math.max(0.11, 0.205 - Math.abs(yawRate) * 0.024 - speed * 0.018);
    const anticipation = duration + 0.015;
    const turn = target ? wrapAngle(Math.atan2(target.x - x, target.z - z) - yaw) : 0;
    const slowShoreSteering = manualSteering && state.mode === 'walk' && speed < 0.12 && nearShore(x, z, 0.985);
    const reversingOnShore = slowShoreSteering && speed < 0.10 && Math.abs(turn) > 2.45 && yawRate * turn < 0;
    // During a reversal, the body must brake its old rotation before turning into the new input.
    const reversingInland = manualSteering && yawRate * turn < 0 && !nearShore(x, z);
    const landingTurn = reversingOnShore || reversingInland ? predictManualTurn(turn, yawRate, anticipation)
      : Math.sign(turn) * Math.min(Math.abs(turn), Math.abs(yawRate) * anticipation);
    const landingYaw = yaw + landingTurn;
    const travelYaw = (yaw + landingYaw) / 2;
    const lead = target ? Math.min(0.30, speed * anticipation) : 0;
    const turning = target && Math.abs(yawRate) > 1.05;
    const remainingTurn = deliveryHeading === null ? 0 : wrapAngle(deliveryHeading - yaw);
    const pivotYaw = yaw + Math.max(-0.40, Math.min(0.40, remainingTurn));
    const anticipateShorePivot = settling && Math.abs(remainingTurn) > 0.35 && nearShore(x, z);
    const rearSwinging = target && state.mode === 'walk' && speed > 0.17 && !turning && Math.abs(turn) < 0.15
      && paws.slice(2).some(({ swing }) => swing && time < swing.time + swing.duration);
    const forwardX = Math.sin(yaw), forwardZ = Math.cos(yaw);
    let swinging = 0, next = null, nextScore = -1;

    for (let i = 0; i < paws.length; i++) {
      const paw = paws[i], home = footPosition(x, z, yaw, pawStance[i]);
      if (!paw.initialized) {
        Object.assign(paw, home, { yaw, y: supportHeight(home.x, home.z) + PAW_SOLE_OFFSET, initialized: true, planted: true });
      }
      if (paw.swing) {
        const swing = paw.swing;
        const t = Math.min(1, (time - swing.time) / swing.duration);
        const progress = swingProgress(t), lift = 4 * t * (1 - t);
        paw.x = swingAxis(swing.x, swing.to.x, swing.arcX, progress);
        paw.z = swingAxis(swing.z, swing.to.z, swing.arcZ, progress);
        paw.yaw = swing.yaw + wrapAngle(swing.landingYaw - swing.yaw) * progress;
        paw.y = supportHeight(paw.x, paw.z) + PAW_SOLE_OFFSET + lift * lift * swing.height;
        if (t < 1) {
          swinging++;
          continue;
        }
        paw.swing = null;
        paw.planted = true;
      }
      if (state.fetchBraced) continue;

      const displacement = Math.hypot(paw.x - home.x, paw.z - home.z);
      const position = distance / 0.95 + paw.phase;
      const cycle = Math.floor(position), phase = position - cycle;
      const landing = footPosition(x + Math.sin(travelYaw) * lead, z + Math.cos(travelYaw) * lead, landingYaw, pawStance[i]);
      const forecast = Math.hypot(paw.x - landing.x, paw.z - landing.z);
      const yawGap = Math.abs(wrapAngle(yaw - paw.yaw));
      // Start a turning step before the shoulder rotates far past its planted paw.
      const turningStep = turning && displacement > 0.085 && forecast > 0.20;
      // Allow a trailing forepaw to compete for the next step while a rear
      // paw is in the air. Keep the normal scoring and clearance checks.
      const behind = (home.x - paw.x) * forwardX + (home.z - paw.z) * forwardZ;
      const trailingForepaw = rearSwinging && i < 2 && behind > 0.26 && forecast > 0.41;
      const ahead = anticipateShorePivot && i < 2 ? footPosition(x, z, pivotYaw, pawStance[i]) : null;
      const aheadGap = ahead ? Math.hypot(paw.x - ahead.x, paw.z - ahead.z) : 0;
      const shoreForepaw = ahead && isDisplacedShoreFoot(paw, Math.max(displacement, aheadGap));
      // Use the projected reach while choosing the step, before the rear paw takes the settling slot.
      const overdue = settling
        ? shoreForepaw || displacement > 0.095 || yawGap > 0.26
        : displacement > 0.28 || turningStep || trailingForepaw;
      const onBeat = target && speed > 0.08 && phase > 0.64 && cycle !== paw.lastCycle;
      if (!overdue && !onBeat) continue;
      const projectedGap = shoreForepaw ? aheadGap : 0;
      const score = Math.max(displacement, projectedGap) * 0.8
        + Math.min(0.55, Math.max(forecast, projectedGap)) * 0.4 + (overdue ? 0.5 : 0) + phase * 0.025;
      if (score <= nextScore) continue;
      const detour = shoreDetour && i < 2 && isDisplacedShoreFoot(paw, displacement);
      const stanceSide = pawStance[i][0];
      let swing;
      if (shoreForepaw) swing = findSwing(ahead, paw, pivotYaw, stanceSide, time, duration, settling, false);
      swing ??= findSwing(landing, paw, landingYaw, stanceSide, time, duration, settling, detour);
      if (!swing) continue;
      next = { paw, swing, cycle };
      nextScore = score;
    }

    if (next && swinging < (settling && speed < 0.20 ? 1 : 2)) {
      const { paw, swing, cycle } = next;
      // Keep slow pivots close to the ground without shortening the horizontal step.
      if (slowShoreSteering && turning) swing.height = Math.min(swing.height, 0.09);
      paw.swing = swing;
      paw.planted = false;
      paw.lastCycle = cycle;
    }
    previous = { x, z, yaw, time, speed, distance };
  }

  function update(state, allowShoreDetour = false, deliveryHeading = null, manualSteering = false) {
    let start = previous;
    if (start && state.time < start.time) {
      // An archive switch can start a new simulation even with the same pet mesh.
      for (const paw of paws) {
        paw.initialized = false;
        paw.lastCycle = -1;
        paw.swing = null;
      }
      previous = start = null;
    }
    if (start && state.time === start.time) return paws;
    if (start) {
      const elapsed = state.time - start.time;
      const steps = Math.min(60, Math.ceil(elapsed * 60 - 1e-8));
      const yawChange = wrapAngle(state.yaw - start.yaw);
      // Rendering can skip several physics ticks. Advance the foot plan through
      // intermediate poses so a sharp turn does not wait for the next frame.
      for (let i = 1; i < steps; i++) {
        const mix = i / steps;
        advance({
          x: start.x + (state.x - start.x) * mix, z: start.z + (state.z - start.z) * mix,
          yaw: start.yaw + yawChange * mix, time: start.time + elapsed * mix,
          speed: start.speed + (state.speed - start.speed) * mix,
          distance: start.distance + (state.distance - start.distance) * mix, target: state.target,
          mode: state.mode, manualBrake: state.manualBrake, fetchBraced: state.fetchBraced,
        }, allowShoreDetour, deliveryHeading, manualSteering);
      }
    }
    advance(state, allowShoreDetour, deliveryHeading, manualSteering);
    return paws;
  }
  return { update, paws };
}
