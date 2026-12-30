const DURATION = .48;
const PICKUP_ARC = .32;
const READY_RING_COLOR = 0xe3b554;
const PICKUP_RING_COLOR = 0xa7e5ff;

export function createStarPickupFeedback(stars) {
  const active = new Map();
  const origins = stars.map(({star}) => star.position.clone());

  function restore(index, visible) {
    const {star, ring} = stars[index];
    star.visible = ring.visible = visible;
    star.position.copy(origins[index]);
    star.scale.setScalar(1);
    star.rotation.z = 0;
    ring.scale.setScalar(1);
    ring.material.color.setHex(READY_RING_COLOR);
    ring.material.opacity = .5;
  }

  return {
    reset(visible = false) {
      active.clear();
      stars.forEach((_, index) => restore(index, visible));
    },
    collect(index, reduced) {
      const pair = stars[index];
      if (reduced) {
        restore(index, false);
        return;
      }
      pair.ring.material.color.setHex(PICKUP_RING_COLOR);
      active.set(index, {age: 0, origin: pair.star.position.clone()});
    },
    step(dt, {paused, reduced, target}) {
      if (paused && !reduced) return active.size > 0;
      for (const [index, effect] of active) {
        const pair = stars[index];
        effect.age += dt;
        const t = effect.age / DURATION;
        if (reduced || t >= 1) {
          restore(index, false);
          active.delete(index);
          continue;
        }
        const easeOut = 1 - (1 - t) ** 2;
        const travel = t * t * (3 - 2 * t);
        pair.star.position.lerpVectors(effect.origin, target, travel);
        pair.star.position.y += PICKUP_ARC * Math.sin(t * Math.PI);
        pair.star.scale.setScalar((1 - t) ** .65 * (1 + .2 * Math.sin(t * Math.PI)));
        pair.star.rotation.z = -.28 * easeOut;
        pair.ring.scale.setScalar(1 + .85 * easeOut);
        pair.ring.material.opacity = .76 * (1 - t) ** 2;
      }
      return active.size > 0;
    },
    has(index) {
      return active.has(index);
    }
  };
}
