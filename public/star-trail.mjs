import {STAR_POSITIONS, STAR_PICKUP_RADIUS} from './star-hunt.mjs?v=assets-v4312';

const DIRECTION_SLACK = .08;
const DISTANCE_SLACK = .6;

function routeDirection(bearing, previous) {
  const angle = Math.abs(bearing);
  if (angle > 2.6 - (previous === 'turn' ? DIRECTION_SLACK : 0)) return 'turn';
  if (angle < .42 + (previous === 'forward' ? DIRECTION_SLACK : 0)) return 'forward';
  return bearing > 0 ? 'left' : 'right';
}

function approachPoints(star, player) {
  const radius = STAR_PICKUP_RADIUS - .16;
  const facing = Math.atan2(player.z - star.z, player.x - star.x);
  return [star, ...[0, 1, -1, 2, -2, 3, -3, 4].map(step => {
    const angle = facing + step * Math.PI / 4;
    return {x: star.x + radius * Math.cos(angle), z: star.z + radius * Math.sin(angle)};
  })];
}

export function createStarTrail(trail) {
  let enabled = true;
  let target = null;
  let routeAvailable = false;
  let guidance = null;

  function clear(player) {
    target = null;
    routeAvailable = false;
    guidance = null;
    trail.set(null, player);
  }

  function refresh(state, player, force = false) {
    if (!state.running || !enabled) {
      clear(player);
      return;
    }
    const collected = new Set(state.collected);
    if (!force && target !== null && !collected.has(target)) return;
    guidance = null;
    const remaining = STAR_POSITIONS
      .map((point, index) => ({point, index, distance: Math.hypot(point.x - player.x, point.z - player.z)}))
      .filter(({index}) => !collected.has(index))
      .sort((a, b) => a.distance - b.distance || a.index - b.index);

    for (const {point, index} of remaining) {
      // The centre can be occupied by scenery even when its pickup area is reachable.
      const hasRoute = approachPoints(point, player).some(approach =>
        trail.set({...approach, id: 'hunt:' + index, ring: false, dotScale: 1.6}, player)
      );
      if (hasRoute) {
        target = index;
        routeAvailable = true;
        return;
      }
    }
    clear(player);
  }

  return {
    refresh,
    toggle(state, player) {
      enabled = !enabled;
      refresh(state, player, true);
    },
    observe(navigation) {
      routeAvailable = target !== null && navigation?.id === 'hunt:' + target && Boolean(navigation.pathAvailable);
      if (!routeAvailable || !Number.isFinite(navigation.bearing) || !Number.isFinite(navigation.remainingDistance)) {
        guidance = null;
        return;
      }
      const direction = routeDirection(navigation.bearing, guidance?.direction);
      const distance = navigation.remainingDistance;
      // Hold the rounded readout through small changes near a metre boundary.
      const metres = guidance && Math.abs(distance - guidance.metres) <= DISTANCE_SLACK
        ? guidance.metres : Math.max(1, Math.round(distance));
      guidance = {direction, metres};
    },
    snapshot() {
      return {enabled, target, routeAvailable, ...(guidance && {guidance: {...guidance}})};
    }
  };
}
