import { Color, DynamicDrawUsage, InstancedBufferAttribute, Mesh, Raycaster, Vector3 } from './vendor/three.module.js';

const foregroundCoverage = 0.16;
// Interpolated opacity can round just below one on an opaque triangle.
const opaqueCoverage = 0.999;

function addCoverage(mesh) {
  const coverage = new InstancedBufferAttribute(new Float32Array(mesh.count).fill(1), 1);
  coverage.setUsage(DynamicDrawUsage);
  mesh.geometry.setAttribute('canopyCoverage', coverage);
  mesh.material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float canopyCoverage;\nvarying float vCanopyCoverage;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCanopyCoverage = canopyCoverage;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vCanopyCoverage;')
      .replace('#include <alphatest_fragment>',
        `#include <alphatest_fragment>\nif (vCanopyCoverage < ${opaqueCoverage}) discard;`);
  };
  mesh.material.customProgramCacheKey = () => 'pet-canopy-coverage-v2';
  return { mesh, coverage, hold: new Float32Array(mesh.count), foreground: new Array(mesh.count) };
}

const ignoreRay = () => {};

function showForegroundPart(part, index, opacity) {
  const { mesh, foreground } = part;
  let layer = foreground[index];
  if (opacity >= opaqueCoverage) {
    if (layer) layer.visible = false;
    return;
  }
  // Render faded pieces independently so the renderer can sort them by depth.
  // Keep their original instances for camera collision and the tree's shadow.
  if (!layer) {
    const material = mesh.material.clone();
    material.transparent = true;
    material.depthWrite = false;
    if (mesh.instanceColor) {
      const tint = new Color();
      mesh.getColorAt(index, tint);
      material.color.multiply(tint);
    }
    layer = new Mesh(mesh.geometry, material);
    layer.matrixAutoUpdate = false;
    mesh.getMatrixAt(index, layer.matrix);
    layer.matrixWorldNeedsUpdate = true;
    layer.receiveShadow = mesh.receiveShadow;
    layer.raycast = ignoreRay;
    mesh.add(layer);
    foreground[index] = layer;
  }
  layer.material.opacity = opacity;
  layer.visible = true;
}

export function createPetTreeVisibility(wood, foliage) {
  const parts = [addCoverage(wood), addCoverage(foliage)];
  const raycaster = new Raycaster();
  const direction = new Vector3(), across = new Vector3(), sample = new Vector3();
  const hits = [];
  let active = false;
  raycaster.near = 0.08;

  function trace(eye, point) {
    direction.subVectors(point, eye);
    const distance = direction.length();
    if (distance <= 0.16) return;
    raycaster.set(eye, direction.divideScalar(distance));
    raycaster.far = distance - 0.05;
    for (const part of parts) {
      hits.length = 0;
      raycaster.intersectObject(part.mesh, false, hits);
      for (const { instanceId } of hits) part.hold[instanceId] = 0.12;
    }
  }

  return {
    update(eye, face, chest, dt, reducedMotion, paws = null) {
      for (const { hold } of parts) {
        for (let i = 0; i < hold.length; i++) hold[i] = Math.max(0, hold[i] - dt);
      }
      across.set(eye.z - face.z, 0, face.x - eye.x).normalize();
      trace(eye, face);
      trace(eye, sample.copy(face).addScaledVector(across, 0.24));
      trace(eye, sample.copy(face).addScaledVector(across, -0.24));
      trace(eye, sample.set(face.x, face.y + 0.21, face.z));
      trace(eye, chest);
      if (paws) {
        for (const paw of paws) trace(eye, sample.set(paw.x, paw.y, paw.z));
      }
      active = false;
      for (const part of parts) {
        const { coverage, hold } = part;
        let changed = false;
        for (let i = 0; i < hold.length; i++) {
          const current = coverage.getX(i);
          const target = hold[i] ? foregroundCoverage : 1;
          const rate = target < current ? 25 : 7.5;
          const eased = reducedMotion ? target : target + (current - target) * Math.exp(-rate * dt);
          const next = Math.fround(Math.abs(eased - target) < 0.002 ? target : eased);
          if (next !== current) {
            coverage.setX(i, next);
            showForegroundPart(part, i, next);
            changed = true;
          }
          active ||= next < 1 || hold[i] > 0;
        }
        if (changed) coverage.needsUpdate = true;
      }
    },
    reset() {
      if (!active) return;
      active = false;
      for (const { coverage, hold, foreground } of parts) {
        coverage.array.fill(1);
        hold.fill(0);
        for (const layer of foreground) if (layer) layer.visible = false;
        coverage.needsUpdate = true;
      }
    },
  };
}
