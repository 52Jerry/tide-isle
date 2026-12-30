import { Box3, Raycaster, Vector3 } from './vendor/three.module.js';
import { PET_BALL_RADIUS } from './pet-life.mjs';

const markerInset = 30;
const hudCoverDelay = 110;

function sphereOutsideViewAxis(coordinate, depth, scale, offset) {
  const center = scale * coordinate - offset * depth;
  return center - depth > PET_BALL_RADIUS * Math.hypot(scale, 1 + offset)
    || -center - depth > PET_BALL_RADIUS * Math.hypot(scale, 1 - offset);
}

export function createPetBallMarker(marker, objects) {
  const blockers = objects.map(object => ({ object, box: new Box3().setFromObject(object) }));
  const document = marker.ownerDocument;
  const viewport = document?.defaultView;
  const controls = document?.querySelectorAll(
    '.island-brand, .island-header nav button, .journey-card, .pet-profile, #fetch-round, #pet-controls-help, .pet-actions, .view-controls, .pet-dpad, #world-feedback');
  const raycaster = new Raycaster();
  const direction = new Vector3(), cameraPoint = new Vector3(), projected = new Vector3();
  const fromEye = new Vector3(), axis = new Vector3(), across = new Vector3(), up = new Vector3(), sample = new Vector3();
  const hits = [];
  let nextProbe = 0, showUntil = 0;
  let layoutWidth = 0, layoutHeight = 0, nextLayout = 0, controlRects = [];
  let hudCoveredAt = null;
  raycaster.near = 0.08;

  function hitsBlocker(object) {
    hits.length = 0;
    raycaster.intersectObject(object, true, hits);
    return hits.some(hit => {
      for (let ancestor = hit.object; ancestor; ancestor = ancestor.parent) {
        if (!ancestor.visible) return false;
      }
      const coverage = hit.object.geometry.getAttribute('canopyCoverage');
      return !coverage || hit.instanceId === undefined || coverage.getX(hit.instanceId) >= 0.6;
    });
  }

  function blocked(eye, point, centerDistanceSquared, pet) {
    direction.subVectors(point, eye).normalize();
    const along = fromEye.dot(direction);
    const intersection = PET_BALL_RADIUS ** 2 - (centerDistanceSquared - along ** 2);
    if (intersection <= 0) return false;
    // An object behind the nearest visible surface of the ball cannot hide it.
    raycaster.far = along - Math.sqrt(intersection) - 0.002;
    if (raycaster.far <= raycaster.near) return false;
    raycaster.set(eye, direction);
    return blockers.some(({ object, box }) => raycaster.ray.intersectsBox(box) && hitsBlocker(object))
      || Boolean(pet && hitsBlocker(pet));
  }

  function ballOccluded(position, camera, pet) {
    const eye = camera.position;
    fromEye.subVectors(position, eye);
    const distanceSquared = fromEye.lengthSq();
    if (!blocked(eye, position, distanceSquared, pet)) return false;
    axis.copy(fromEye).normalize();
    across.setFromMatrixColumn(camera.matrixWorld, 0);
    across.addScaledVector(axis, -across.dot(axis)).normalize();
    up.crossVectors(across, axis);
    // Check the inner disc and rim so a visible strip beside the muzzle does not get a duplicate icon.
    for (const fraction of [0.45, 0.92]) {
      const radius = fraction * PET_BALL_RADIUS;
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;
        sample.copy(position).addScaledVector(across, radius * Math.cos(angle))
          .addScaledVector(up, radius * Math.sin(angle));
        if (!blocked(eye, sample, distanceSquared, pet)) return false;
      }
    }
    return true;
  }

  function conceal() {
    if (!marker.hidden) marker.hidden = true;
    if (marker.dataset.mode) delete marker.dataset.mode;
  }

  function hide() {
    conceal();
    showUntil = nextProbe = 0;
    nextLayout = 0;
    hudCoveredAt = null;
  }

  function show(mode, left, top) {
    if (marker.dataset.mode !== mode) marker.dataset.mode = mode;
    if (marker.hidden) marker.hidden = false;
    marker.style.left = `${left}%`;
    marker.style.top = `${top}%`;
  }

  function updateControls(now, width, height) {
    if (now < nextLayout && width === layoutWidth && height === layoutHeight) return;
    nextLayout = now + 120;
    layoutWidth = width;
    layoutHeight = height;
    controlRects = [];
    for (const element of controls ?? []) {
      if (element.id === 'world-feedback' && !element.textContent.trim()) continue;
      if (element.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) === false) continue;
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) controlRects.push(rect);
    }
  }

  function covers(x, y, inset = 0) {
    return controlRects.some(rect => x > rect.left - inset && x < rect.right + inset
      && y > rect.top - inset && y < rect.bottom + inset);
  }

  function pointMarker(mode, left, top, width, height, dx, dy) {
    marker.style.setProperty('--fetch-marker-angle', `${Math.atan2(dx, -dy)}rad`);
    show(mode, left / width * 100, top / height * 100);
  }

  function showDirection(camera, width, height) {
    // Camera coordinates keep the direction correct even behind the eye.
    const projection = camera.projectionMatrix.elements;
    const depth = Math.max(0, -cameraPoint.z);
    const dx = (cameraPoint.x * projection[0] - projection[8] * depth) * width;
    let dy = (projection[9] * depth - cameraPoint.y * projection[5]) * height;
    if (Math.hypot(dx, dy) < 1e-5) dy = 1;
    const middleX = width / 2, middleY = height / 2;
    const scale = Math.max(Math.abs(dx) / Math.max(1, middleX - markerInset),
      Math.abs(dy) / Math.max(1, middleY - markerInset));
    // Move inward along the same direction when the HUD covers the viewport edge.
    for (let step = 0; step < 9; step++) {
      const distance = (1 - step * 0.115) / scale;
      const x = middleX + dx * distance, y = middleY + dy * distance;
      if (covers(x, y, markerInset)) continue;
      pointMarker('edge', x, y, width, height, dx, dy);
      return;
    }
    conceal();
  }

  function mostlyCovered(x, y, radiusX, radiusY) {
    if (!covers(x, y)) return false;
    let samplesCovered = 0;
    for (let index = 0; index < 8; index++) {
      const angle = index * Math.PI / 4;
      if (covers(x + 0.72 * radiusX * Math.cos(angle), y + 0.72 * radiusY * Math.sin(angle))) samplesCovered++;
    }
    return samplesCovered >= 6;
  }

  function showBesideControls(x, y, width, height) {
    if (width <= 2 * markerInset || height <= 2 * markerInset) return false;
    const inside = (value, size) => Math.max(markerInset, Math.min(value, size - markerInset));
    const columns = [inside(x, width)], rows = [inside(y, height)];
    for (const rect of controlRects) {
      columns.push(inside(rect.left - markerInset, width), inside(rect.right + markerInset, width));
      rows.push(inside(rect.top - markerInset, height), inside(rect.bottom + markerInset, height));
    }
    // A nearest free position touches an expanded control edge, a corner, or the screen inset.
    let closest, distance = Infinity;
    for (const left of columns) {
      for (const top of rows) {
        const squared = (x - left) ** 2 + (y - top) ** 2;
        if (squared >= distance || covers(left, top, markerInset)) continue;
        closest = [left, top];
        distance = squared;
      }
    }
    if (!closest) return false;
    const [left, top] = closest;
    pointMarker('hud', left, top, width, height, x - left, y - top);
    return true;
  }

  return {
    hide,
    update(ballPosition, camera, now, pet, trackDuringFetch = false) {
      cameraPoint.copy(ballPosition).applyMatrix4(camera.matrixWorldInverse);
      const { x, y, z } = projected.copy(cameraPoint).applyMatrix4(camera.projectionMatrix);
      const depth = -cameraPoint.z;
      const width = viewport?.innerWidth ?? 600 * camera.aspect;
      const height = viewport?.innerHeight ?? 600;
      if (trackDuringFetch) updateControls(now, width, height);
      // Compare the whole sphere to the edge planes, including the near plane.
      const projection = camera.projectionMatrix.elements;
      const horizontal = projection[0], vertical = projection[5];
      if (trackDuringFetch && (depth + PET_BALL_RADIUS < camera.near || depth - PET_BALL_RADIUS > camera.far ||
        sphereOutsideViewAxis(cameraPoint.x, depth, horizontal, projection[8]) ||
        sphereOutsideViewAxis(cameraPoint.y, depth, vertical, projection[9]))) {
        showUntil = nextProbe = 0;
        hudCoveredAt = null;
        showDirection(camera, width, height);
        return;
      }
      if (trackDuringFetch && depth >= camera.near && depth <= camera.far && Math.abs(x) < 1 && Math.abs(y) < 1) {
        const left = (1 + x) * width / 2, top = (1 - y) * height / 2;
        const scale = PET_BALL_RADIUS / (2 * depth);
        if (mostlyCovered(left, top, scale * horizontal * width, scale * vertical * height)) {
          hudCoveredAt ??= now;
          if (now - hudCoveredAt >= hudCoverDelay && showBesideControls(left, top, width, height)) return;
        } else hudCoveredAt = null;
      } else hudCoveredAt = null;
      if (marker.dataset.mode === 'edge' || marker.dataset.mode === 'hud') {
        conceal();
        showUntil = nextProbe = 0;
      }
      if (Math.abs(x) > 0.96 || y < -0.94 || y > 0.88 || z < -1 || z > 1) {
        conceal();
        showUntil = nextProbe = 0;
        return;
      }
      if (now >= nextProbe) {
        nextProbe = now + 45;
        if (ballOccluded(ballPosition, camera, pet)) showUntil = now + 95;
        else if (pet) showUntil = 0;
      }
      // A brief hold avoids flashing where the ball skirts the edge of a branch.
      if (now >= showUntil) conceal();
      else show('occluded', (x * 0.5 + 0.5) * 100, (0.5 - y * 0.5) * 100);
    },
  };
}
