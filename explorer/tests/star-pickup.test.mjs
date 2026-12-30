import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createStarPickupFeedback} from '../dist/star-pickup.js';

function fixtures() {
  const stars = [1.2, 2.4].map((height, index) => {
    const star = new THREE.Object3D();
    star.position.set(.8 + index * 3, height, .5 + index * 2);
    const ring = new THREE.Mesh(undefined, new THREE.MeshBasicMaterial());
    ring.position.set(star.position.x, .37, star.position.z);
    return {star, ring};
  });
  const feedback = createStarPickupFeedback(stars);
  feedback.reset(true);
  return {stars, feedback, target:new THREE.Vector3(1.6, 2.6, .8)};
}

test('a pickup arcs from its visible position toward the moving player while its ring stays put', () => {
  const {stars: [first, second], feedback, target} = fixtures();
  first.star.position.y = 1.4;
  const origin = first.star.position.clone();
  const ringPosition = first.ring.position.clone();
  feedback.collect(0, false);
  assert.equal(feedback.step(.2, {paused:false, reduced:false, target}), true);
  assert.ok(first.star.position.x > origin.x && first.star.position.x < target.x);
  assert.ok(first.star.position.z > origin.z && first.star.position.z < target.z);
  assert.ok(first.star.position.y > 1.4);
  assert.ok(first.star.scale.x < 1 && first.ring.scale.x > 1);
  assert.equal(first.ring.material.color.getHex(), 0xa7e5ff);
  assert.equal(second.star.position.y, 2.4);
  assert.equal(second.star.visible, true);
  target.z -= .5;
  const previousDistance = first.star.position.distanceTo(target);
  assert.equal(feedback.step(.16, {paused:false, reduced:false, target}), true);
  assert.ok(first.star.position.distanceTo(target) < previousDistance);
  assert.deepEqual(first.ring.position.toArray(), ringPosition.toArray());
  assert.equal(feedback.step(.13, {paused:false, reduced:false, target}), false);
  assert.equal(first.star.visible, false);
  assert.equal(first.ring.visible, false);
});

test('the pickup clock respects pauses and reduced motion cancels effects immediately', () => {
  const {stars: [first, second], feedback} = fixtures();
  feedback.collect(0, false);
  assert.equal(feedback.step(1, {paused:true, reduced:false}), true);
  assert.equal(first.star.position.y, 1.2);
  assert.equal(feedback.step(0, {paused:true, reduced:true}), false);
  feedback.collect(1, true);
  assert.equal(first.star.visible, false);
  assert.equal(second.star.visible, false);
  assert.equal(feedback.has(1), false);
});

test('leaving or replaying restores the original transforms and clears pending cues', () => {
  const {stars: [first], feedback, target} = fixtures();
  const origin = first.star.position.clone();
  feedback.collect(0, false);
  feedback.step(.3, {paused:false, reduced:false, target});
  assert.ok(first.star.position.distanceTo(origin) > .2);
  feedback.reset();
  assert.equal(first.star.visible, false);
  assert.equal(feedback.has(0), false);
  feedback.reset(true);
  assert.equal(first.star.visible, true);
  assert.deepEqual(first.star.position.toArray(), origin.toArray());
  assert.equal(first.ring.scale.x, 1);
  assert.equal(first.ring.material.color.getHex(), 0xe3b554);
});
