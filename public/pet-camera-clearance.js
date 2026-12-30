import { MathUtils, Vector3 } from './vendor/three.module.js';

const COMFORT_MARGIN = 0.42;
const LENS_MARGIN = 0.15;
const TRUNK_MARGIN = 0.20;
const MAX_TRUNK_TURN = 0.42;
const NEAR_TRUNK_RANGE = 1.55;
const ADJACENT_TURNS = [-0.1, 0.1, -0.2, 0.2];
const TRUNK_LOOKAHEAD = [0.12, 0.18, 0.24];
export const PET_CAMERA_FOV = 38;
const normalHalfField = Math.tan(MathUtils.degToRad(PET_CAMERA_FOV) / 2);

export function closeCameraField(distance) {
  // When the camera has to come forward, keep room for the paws and the ball.
  const framing = MathUtils.clamp(4.05 / distance, 1, 1.25);
  return MathUtils.radToDeg(2 * Math.atan(normalHalfField * framing));
}

export function createPetTrunkCameraAvoidance(trees) {
  const candidate = new Vector3();
  let tracked = null, side = 0, offset = 0, armTime = 0;
  let previousX = 0, previousZ = 0, previousBearing = null;

  function approachingTrunk(target, bearing, dt) {
    if (!dt || previousBearing === null) return false;
    const delta = bearing - previousBearing;
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
    return TRUNK_LOOKAHEAD.some(time => {
      const steps = time / dt;
      const x = target.x + (target.x - previousX) * steps;
      const z = target.z + (target.z - previousZ) * steps;
      const heading = bearing + turn * steps;
      const sin = Math.sin(heading), cos = Math.cos(heading);
      return trees.some(tree => {
        const dx = tree.x - x, dz = tree.z - z;
        const along = dx * sin + dz * cos;
        const across = dx * cos - dz * sin;
        return along >= 0.20 && along <= NEAR_TRUNK_RANGE && Math.abs(across) < tree.radius + 0.045;
      });
    });
  }

  return {
    place(target, eye, dt, measureClearance = null, previousRoom = Infinity) {
      const x = eye.x - target.x, z = eye.z - target.z;
      const radius = Math.hypot(x, z);
      const bearing = Math.atan2(x, z);
      armTime = Math.max(0, armTime - dt);
      // Help only when an otherwise open shot is approaching a near trunk.
      if (!tracked && !offset && !armTime && previousRoom >= 3.6 && approachingTrunk(target, bearing, dt) &&
          (!measureClearance || measureClearance(target, eye) >= 3.6)) armTime = 0.42;
      previousX = target.x;
      previousZ = target.z;
      previousBearing = bearing;
      let currentDistance = 0, currentDelta = 0;
      let nearest = null, nearestAlong = Infinity, nearestDistance = 0, nearestDelta = 0;
      for (const tree of trees) {
        const dx = tree.x - target.x, dz = tree.z - target.z;
        const distance = Math.hypot(dx, dz);
        const relative = bearing - Math.atan2(dx, dz);
        const delta = Math.atan2(Math.sin(relative), Math.cos(relative));
        const along = distance * Math.cos(delta);
        if (along < 0.20 || along > radius - 0.25) continue;
        if (tree === tracked) {
          currentDistance = distance;
          currentDelta = delta;
        }
        if (along <= NEAR_TRUNK_RANGE && along < nearestAlong &&
            Math.abs(distance * Math.sin(delta)) < tree.radius + TRUNK_MARGIN) {
          nearest = tree;
          nearestAlong = along;
          nearestDistance = distance;
          nearestDelta = delta;
        }
      }
      if (!currentDistance) {
        tracked = armTime ? nearest : null;
        if (tracked) armTime = 0;
        currentDistance = nearestDistance;
        currentDelta = nearestDelta;
        side = currentDelta < 0 ? -1 : 1;
      }

      let desired = 0;
      if (tracked) {
        const tangent = Math.asin(Math.min(0.98, (tracked.radius + TRUNK_MARGIN) / currentDistance));
        // Hold one side through the crossing, until easing back can miss the trunk.
        const gap = side * currentDelta;
        if (gap >= tangent || gap <= -tangent - MAX_TRUNK_TURN) tracked = null;
        else desired = side * Math.min(MAX_TRUNK_TURN, tangent - gap);
      }
      const previousOffset = offset;
      offset += MathUtils.clamp(desired - offset, -dt * 1.8, dt * 1.8);
      function clearance(turn) {
        candidate.set(target.x + Math.sin(bearing + turn) * radius, eye.y,
          target.z + Math.cos(bearing + turn) * radius);
        return measureClearance(target, candidate);
      }
      let safe;
      if (measureClearance && (offset || tracked)) safe = clearance(offset);
      const needed = Math.min(3.65, eye.distanceTo(target) * 0.75);
      if (safe !== undefined && safe < needed) {
        // A previously chosen side can run out of room when the target turns.
        const proposed = offset;
        const maxStep = MathUtils.clamp(dt * 1.8 + 0.04, 0.12, 0.20);
        for (const difference of ADJACENT_TURNS) {
          const turn = MathUtils.clamp(proposed + difference, -MAX_TRUNK_TURN, MAX_TRUNK_TURN);
          if (turn === proposed || Math.abs(turn - previousOffset) > maxStep) continue;
          const room = clearance(turn);
          if (room > safe) { offset = turn; safe = room; }
          if (safe >= needed) break;
        }
        if (safe < needed && Math.abs(previousOffset) <= maxStep) {
          const straight = measureClearance(target, eye);
          if (straight > safe) { offset = 0; safe = straight; }
        }
        if (tracked && offset !== proposed) {
          const visibleSide = currentDelta + offset;
          side = visibleSide < 0 ? -1 : 1;
        }
      }
      if (offset) {
        eye.x = target.x + Math.sin(bearing + offset) * radius;
        eye.z = target.z + Math.cos(bearing + offset) * radius;
      }
      return safe;
    },
    reset() { tracked = null; offset = 0; armTime = 0; previousBearing = null; },
  };
}

function inverseAxes(size, margin) {
  return new Vector3(1 / (size.x + margin), 1 / (size.y + margin), 1 / (size.z + margin));
}

// Sweep along the requested bearing so foliage clearance does not steer the player's orbit.
export function createPetCameraClearance(volumes) {
  const ellipsoids = volumes.map(({ center, size }) => ({
    center,
    comfort: inverseAxes(size, COMFORT_MARGIN),
    lens: inverseAxes(size, LENS_MARGIN),
  }));
  const direction = new Vector3();
  const origin = new Vector3();
  const scaledDirection = new Vector3();
  const scaledOrigin = new Vector3();
  const offset = new Vector3();
  let distance = Infinity;

  function limit(axes, length, soft) {
    scaledDirection.copy(direction).multiply(axes);
    scaledOrigin.copy(origin).multiply(axes);
    const a = scaledDirection.lengthSq();
    const b = scaledOrigin.dot(scaledDirection);
    const closest = MathUtils.clamp(-b / a, 0, length);
    const clearance = offset.copy(scaledOrigin).addScaledVector(scaledDirection, closest).length();
    if (closest < 0.2 || clearance >= 1 || scaledOrigin.lengthSq() <= 1) return length;
    const entry = (-b - Math.sqrt(Math.max(0, b * b - a * (scaledOrigin.lengthSq() - 1)))) / a;
    const safe = MathUtils.clamp(entry - 0.08, 0.1, length);
    if (!soft) return safe;
    return MathUtils.lerp(safe, length, MathUtils.smoothstep(clearance, 0.78, 1));
  }

  function measure(target, eye, solidDistance, comfort) {
    direction.subVectors(eye, target);
    const requested = direction.length();
    if (requested < 0.1) return { requested, safe: requested, desired: requested };
    direction.divideScalar(requested);
    let desired = requested;
    let safe = Math.min(requested, solidDistance);
    for (const { center, comfort: outer, lens } of ellipsoids) {
      origin.subVectors(target, center);
      if (comfort) desired = Math.min(desired, limit(outer, requested, true));
      safe = Math.min(safe, limit(lens, requested, false));
    }
    return { requested, safe, desired };
  }

  return {
    get distance() { return distance; },
    hardDistance(target, eye, solidDistance) { return measure(target, eye, solidDistance, false).safe; },
    place(target, eye, solidDistance, dt) {
      const { requested, safe, desired } = measure(target, eye, solidDistance, true);
      if (requested < 0.1) return requested;
      // Ease both ways; keep the inner limit authoritative if the eye is about to clip.
      const goal = Math.min(safe, desired);
      distance = Number.isFinite(distance)
        ? Math.min(safe, distance + MathUtils.clamp(goal - distance, -5 * dt, 3 * dt))
        : goal;
      eye.copy(target).addScaledVector(direction, distance);
      return distance;
    },
    reset() { distance = Infinity; },
  };
}
