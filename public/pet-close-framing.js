import { MathUtils, Matrix4, Vector3 } from './vendor/three.module.js';

const maxHalfField = Math.tan(MathUtils.degToRad(84) / 2);
const bodyAspect = 1.4;
const closeFramingDistance = 3.6;

function clearRegions(width, height, controls) {
  const gap = Math.max(10, Math.min(width, height) * 0.018);
  let regions = [{ left: gap, right: width - gap, top: gap, bottom: height - gap }];
  for (const control of controls) {
    const rect = control.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    const left = rect.left - gap, right = rect.right + gap, top = rect.top - gap, bottom = rect.bottom + gap;
    // Keep the usable rectangles along each side of the control.
    regions = regions.flatMap(region => {
      if (right <= region.left || left >= region.right || bottom <= region.top || top >= region.bottom) return [region];
      return [
        { ...region, right: left },
        { ...region, left: right },
        { ...region, bottom: top },
        { ...region, top: bottom },
      ].filter(candidate => candidate.right - candidate.left >= 36 && candidate.bottom - candidate.top >= 36);
    });
    regions = regions.filter((region, index) => !regions.some((other, otherIndex) =>
      otherIndex !== index && other.left <= region.left && other.right >= region.right &&
      other.top <= region.top && other.bottom >= region.bottom &&
      (otherIndex < index || other.left < region.left || other.right > region.right ||
        other.top < region.top || other.bottom > region.bottom)));
  }
  let best, bestScore = 0;
  for (const region of regions) {
    const centerX = (region.right + region.left) / width - 1;
    const centerY = (region.bottom + region.top) / height - 1;
    const size = Math.min((region.right - region.left) / bodyAspect, region.bottom - region.top);
    const score = size / (1 + 0.55 * Math.hypot(centerX, centerY));
    if (score > bestScore) {
      best = region;
      bestScore = score;
    }
  }
  if (!best) return { left: -0.92, right: 0.92, bottom: -0.92, top: 0.92 };
  return { left: 2 * best.left / width - 1, right: 2 * best.right / width - 1,
    top: 1 - 2 * best.top / height, bottom: 1 - 2 * best.bottom / height };
}

function fitShift(current, minimum, maximum) {
  if (minimum > maximum) return (minimum + maximum) / 2;
  return MathUtils.clamp(current, minimum, maximum);
}

export function createPetCloseFraming(canvas, invalidate) {
  const controls = [...canvas.ownerDocument.querySelectorAll(
    '.island-brand, .island-header nav, .journey-card, .pet-profile, .pet-actions, .view-controls, ' +
    '.pet-dpad, #fetch-round, #fetch-aim, #pet-controls-help, .pet-visit-nav, .pet-visit-card')];
  const observer = new ResizeObserver(() => {
    region = null;
    invalidate();
  });
  for (const element of [canvas, ...controls]) observer.observe(element);
  const meshToView = new Matrix4(), corner = new Vector3();
  let region, group, ballPart, wasFetching, parts = [];
  let extraField = 0, shiftX = 0, shiftY = 0;

  function includePart(bounds, part, camera) {
    const { object } = part;
    if (!object.visible) return;
    const { geometry } = object;
    const { version } = geometry.getAttribute('position');
    if (version !== part.version) {
      geometry.computeBoundingBox();
      part.version = version;
    }
    const { min, max } = geometry.boundingBox;
    meshToView.multiplyMatrices(camera.matrixWorldInverse, object.matrixWorld);
    for (let index = 0; index < 8; index++) {
      corner.set(index & 1 ? max.x : min.x, index & 2 ? max.y : min.y, index & 4 ? max.z : min.z)
        .applyMatrix4(meshToView);
      const depth = -corner.z;
      if (depth <= camera.near) continue;
      const x = corner.x / (depth * camera.aspect), y = corner.y / depth;
      bounds.left = Math.min(bounds.left, x);
      bounds.right = Math.max(bounds.right, x);
      bounds.bottom = Math.min(bounds.bottom, y);
      bounds.top = Math.max(bounds.top, y);
    }
  }

  function measure(pet, camera, returnedBall) {
    if (pet !== group) {
      group = pet;
      parts = [];
      group.traverse(object => {
        if (object.isMesh && object.geometry.getAttribute('position')) parts.push({ object, version: -1 });
      });
    }
    camera.updateMatrixWorld();
    group.updateWorldMatrix(true, true);
    const bounds = { left: Infinity, right: -Infinity, bottom: Infinity, top: -Infinity };
    for (const part of parts) includePart(bounds, part, camera);
    if (returnedBall) {
      returnedBall.updateWorldMatrix(true, false);
      if (ballPart?.object !== returnedBall) ballPart = { object: returnedBall, version: -1 };
      includePart(bounds, ballPart, camera);
    }
    return Number.isFinite(bounds.left) ? bounds : null;
  }

  return {
    update(pet, camera, baseField, distance, dt, returnedBall, fetching, pursuedBall = null) {
      const base = Math.tan(MathUtils.degToRad(baseField) / 2);
      const shortClose = Number.isFinite(distance) && canvas.clientWidth >= 761 && canvas.clientHeight <= 420;
      const fit = shortClose || distance < closeFramingDistance || (pursuedBall && Number.isFinite(distance));
      const easing = Math.exp(-5 * dt);
      const release = Number.isFinite(distance) ? easing : 0;
      extraField = Math.min(extraField * release, maxHalfField - base);
      shiftX *= release;
      shiftY *= release;
      if (fit) {
        // The controls return in the same frame that the ball is delivered.
        if (wasFetching !== fetching) {
          wasFetching = fetching;
          region = null;
        }
        region ??= clearRegions(canvas.clientWidth || 1, canvas.clientHeight || 1, controls);
        const bounds = measure(pet, camera, pursuedBall ?? (shortClose ? returnedBall : null));
        if (bounds) {
          const width = (bounds.right - bounds.left) / (region.right - region.left);
          const height = (bounds.top - bounds.bottom) / (region.top - region.bottom);
          const needed = Math.min(maxHalfField, Math.max(width, height));
          extraField = Math.max(extraField, needed - base);
          const field = base + extraField;
          shiftX = fitShift(shiftX, region.left - bounds.left / field, region.right - bounds.right / field);
          shiftY = fitShift(shiftY, region.bottom - bounds.bottom / field, region.top - bounds.top / field);
        }
      }
      if (extraField < 0.0002) extraField = 0;
      if (Math.abs(shiftX) < 0.0002) shiftX = 0;
      if (Math.abs(shiftY) < 0.0002) shiftY = 0;
      const field = MathUtils.radToDeg(2 * Math.atan(base + extraField));
      const offsetX = -shiftX * camera.aspect / 2, offsetY = shiftY / 2;
      const view = camera.view;
      if (shiftX || shiftY) {
        if (!view?.enabled || view.fullWidth !== camera.aspect || view.offsetX !== offsetX ||
            view.offsetY !== offsetY || Math.abs(camera.fov - field) > 0.02) {
          camera.fov = field;
          // Move the frame on the same projection without steering the collision-safe eye.
          camera.setViewOffset(camera.aspect, 1, offsetX, offsetY, camera.aspect, 1);
        }
      } else if (view?.enabled || Math.abs(camera.fov - field) > 0.02) {
        camera.fov = field;
        if (view?.enabled) camera.clearViewOffset();
        else camera.updateProjectionMatrix();
      }
    },
    dispose() { observer.disconnect(); },
  };
}
