import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {STAR_POSITIONS, createStarHunt} from '../dist/star-hunt.mjs';
import {createStarTrail} from '../dist/star-trail.mjs';
import {createWalkTrail} from '../dist/walk-trail.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {START} from '../dist/vehicle.mjs';

function setup(t, obstacles = []) {
  const scene = new THREE.Scene();
  const trail = createWalkTrail(scene, obstacles, () => .34);
  const guide = createStarTrail(trail);
  const hunt = createStarHunt();
  t.after(() => releaseSceneResources([scene]));
  return {guide, trail, hunt, dots: scene.getObjectByName('stroll-route-dots'), scene};
}

test('the shared trail skips an obstructed star and adds no scene objects', t => {
  const {guide, hunt, dots, scene} = setup(t, [{...STAR_POSITIONS[0], r: 1.3}]);
  const existing = scene.children.length;
  guide.refresh(hunt.start(), START, true);
  const selected = guide.snapshot();
  assert.notEqual(selected.target, 0);
  assert.ok(Number.isInteger(selected.target) && selected.routeAvailable);
  assert.ok(dots.count > 0);
  assert.equal(scene.children.length, existing);
  assert.equal(scene.children.find(child => child.geometry.type === 'RingGeometry').visible, false);
});

test('the route can approach within pickup range when the star centre is blocked', t => {
  const star = STAR_POSITIONS[0];
  const {guide, hunt, trail} = setup(t, [{...star, r: .2}]);
  guide.refresh(hunt.start(), START, true);
  const route = trail.update(START, 0);
  assert.equal(route.id, 'hunt:0');
  assert.ok(route.pathAvailable);
  const startDistance = Math.hypot(star.x - START.x, star.z - START.z);
  assert.ok(route.distance < startDistance - .9);
  const fraction = route.distance / startDistance;
  assert.deepEqual(hunt.step({
    x: START.x + (star.x - START.x) * fraction,
    z: START.z + (star.z - START.z) * fraction
  }, .1).pickups, [0]);
});

test('hunt guidance describes the walkable detour and the current turn', t => {
  const {guide, hunt, trail} = setup(t, [{x: -2.1, z: 7.3, w: .5, d: 2}]);
  guide.refresh(hunt.start(), START, true);
  const navigation = trail.update(START, 0);
  assert.ok(navigation.remainingDistance > navigation.distance + 2);
  guide.observe(navigation);
  assert.deepEqual(guide.snapshot().guidance, {direction: 'left', metres: 6});

  guide.observe({...navigation, bearing: -3});
  assert.deepEqual(guide.snapshot().guidance, {direction: 'turn', metres: 6});
  guide.observe({...navigation, bearing: -.8});
  assert.deepEqual(guide.snapshot().guidance, {direction: 'right', metres: 6});
  guide.observe({...navigation, bearing: 0});
  assert.deepEqual(guide.snapshot().guidance, {direction: 'forward', metres: 6});
});

test('hunt guidance holds steady near a threshold and clears on pickup or lost route', t => {
  const {guide, hunt, trail} = setup(t);
  guide.refresh(hunt.start(), START, true);
  const navigation = trail.update(START, 0);
  guide.observe({...navigation, bearing: .40, remainingDistance: 3.48});
  assert.deepEqual(guide.snapshot().guidance, {direction: 'forward', metres: 3});
  guide.observe({...navigation, bearing: .45, remainingDistance: 3.52});
  assert.deepEqual(guide.snapshot().guidance, {direction: 'forward', metres: 3});
  guide.observe({...navigation, bearing: .51, remainingDistance: 3.61});
  assert.deepEqual(guide.snapshot().guidance, {direction: 'left', metres: 4});

  const star = STAR_POSITIONS[guide.snapshot().target];
  const {state} = hunt.step(star, .1);
  guide.refresh(state, star);
  assert.equal(guide.snapshot().guidance, undefined);
  guide.observe(navigation);
  assert.equal(guide.snapshot().guidance, undefined);
  const next = trail.update(star, 1, START.heading);
  guide.observe(next);
  assert.ok(guide.snapshot().guidance);
  guide.observe({...next, pathAvailable: false});
  assert.equal(guide.snapshot().guidance, undefined);
  guide.toggle(state, star);
  assert.deepEqual(guide.snapshot(), {enabled: false, target: null, routeAvailable: false});
});

test('pickups redirect the shared route and toggling preserves progress', t => {
  const {guide, hunt, trail, dots} = setup(t);
  guide.refresh(hunt.start(), START, true);
  const first = guide.snapshot().target;
  assert.equal(first, 0);
  const unrelated = hunt.step(STAR_POSITIONS[1], .1);
  guide.refresh(unrelated.state, STAR_POSITIONS[1]);
  assert.equal(guide.snapshot().target, first);
  const picked = hunt.step(STAR_POSITIONS[first], .1);
  guide.refresh(picked.state, STAR_POSITIONS[first]);
  const second = guide.snapshot().target;
  assert.ok(Number.isInteger(second) && !picked.state.collected.includes(second));
  assert.equal(trail.update(STAR_POSITIONS[first], 0).id, 'hunt:' + second);
  guide.toggle(picked.state, STAR_POSITIONS[first]);
  assert.deepEqual(guide.snapshot(), {enabled: false, target: null, routeAvailable: false});
  assert.equal(dots.count, 0);
  guide.toggle(picked.state, STAR_POSITIONS[first]);
  assert.ok(dots.count > 0);
  assert.equal(hunt.snapshot().count, 2);
  guide.refresh(hunt.stop(), START);
  assert.equal(dots.count, 0);
  assert.equal(trail.update(START, 0), null);
});

test('the final pickup clears the guide before exploration takes over', t => {
  const {guide, hunt, trail, dots} = setup(t);
  guide.refresh(hunt.start(), START, true);
  let state;
  for (const point of STAR_POSITIONS) {
    ({state} = hunt.step(point, .1));
    guide.refresh(state, point);
  }
  assert.equal(state.finished, true);
  assert.equal(dots.count, 0);
  assert.equal(guide.snapshot().target, null);
  assert.ok(trail.set({x: START.x + 3, z: START.z, id: 'stroll'}, START));
  assert.equal(trail.update(START, 0).id, 'stroll');
});
