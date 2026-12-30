import * as THREE from './vendor/three.module.js';
import { createTriangleHeightQuery } from './connection-surface.mjs?v=assets-v4312';
import { proceduralTexture, valueNoise } from './pet-coast.js?v=pet-cold-modules';
import { PET_BALL_RADIUS } from './pet-life.mjs';

const sides = 24;
const stoneProfile = [
  [0.42, 0.040], [0.65, 0.038], [0.83, 0.033],
  [0.93, 0.023], [0.987, 0.008], [1, -0.016],
];
const shadowProfile = [
  [0.72, 0.28], [0.94, 0.23], [1.02, 0.14], [1.11, 0.055], [1.25, 0],
];
const stoneColors = [0xa6bac3, 0x889fac, 0x9cb2bf, 0x829daa, 0xa1b6bf];
const { smoothstep } = THREE.MathUtils;
const ballFootprintSpokes = 20;
const ballFootprint = [0.18, 0.32, 0.46, 0.58, 0.70, 0.84].flatMap(scale => {
  const distance = PET_BALL_RADIUS * scale;
  const offset = Math.sqrt(PET_BALL_RADIUS ** 2 - distance ** 2) - PET_BALL_RADIUS;
  return Array.from({ length: ballFootprintSpokes }, (_, spoke) => {
    const angle = spoke * Math.PI * 2 / ballFootprintSpokes;
    return { x: Math.cos(angle) * distance, z: Math.sin(angle) * distance, offset };
  });
});

function addLayerIndices(indices, center, rings) {
  for (let side = 0; side < sides; side++) {
    const next = (side + 1) % sides;
    const start = center + 1 + side * rings, end = center + 1 + next * rings;
    indices.push(center, end, start);
    for (let ring = 0; ring < rings - 1; ring++) {
      const a = start + ring, b = end + ring;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
}

export function createPetPath(site, groundHeight) {
  const startZ = site.z + site.radius + 0.6;
  const curve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(site.x, 0, startZ),
    new THREE.Vector3(site.x, 0, startZ + 0.7),
    new THREE.Vector3(-3.6, 0, 0.28),
    new THREE.Vector3(0, 0, 0),
  );
  const placements = [];
  const positions = [], colors = [], uvs = [], indices = [];
  const shadowPoints = [], shadowColors = [], shadowIndices = [];
  const stoneColor = new THREE.Color();
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const { x, z } = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const yaw = Math.atan2(tangent.x, tangent.z) + Math.sin(i) * 0.12;
    const cos = Math.cos(yaw), sin = Math.sin(yaw);
    const width = 0.38 + Math.sin(i * 2.1) * 0.031;
    const depth = i === 0 ? 0.32 : 0.228 + Math.sin(i * 1.1) * 0.018;
    const phase = i * 2.13 + 0.4;
    const heightScale = 1 + 0.071 * Math.sin(phase);
    const stoneBase = positions.length / 3, shadowBase = shadowPoints.length / 3;
    stoneColor.setHex(stoneColors[i % stoneColors.length]);
    placements.push({ x, z, width });

    function appendStone(radius, height, angle) {
      const localX = radius * width * Math.cos(angle), localZ = radius * depth * Math.sin(angle);
      const worldX = x + cos * localX + sin * localZ, worldZ = z - sin * localX + cos * localZ;
      const unevenness = 0.0032 * radius * Math.sin(angle * 2 + phase);
      positions.push(worldX, groundHeight(worldX, worldZ) + height * heightScale + unevenness, worldZ);
      const edgeShade = 1 - 0.22 * (1 - smoothstep(height, -0.016, 0.031));
      const weather = edgeShade * (0.99 + 0.048 * radius * Math.sin(angle * 3 - phase));
      colors.push(stoneColor.r * weather, stoneColor.g * weather, stoneColor.b * weather);
      uvs.push(localX / width * 0.61 + 0.39 * i, localZ / depth * 0.73 + 0.57 * i);
    }

    function appendShadow(radius, alpha, angle) {
      const localX = radius * width * Math.cos(angle), localZ = radius * depth * Math.sin(angle);
      // Carry the falloff a little farther away from the sun.
      const worldX = x + cos * localX + sin * localZ + 0.012;
      const worldZ = z - sin * localX + cos * localZ - 0.016;
      shadowPoints.push(worldX, groundHeight(worldX, worldZ) + 0.004, worldZ);
      shadowColors.push(1, 1, 1, alpha);
    }

    appendStone(0, 0.041, 0);
    appendShadow(0, shadowProfile[0][1], 0);
    for (let side = 0; side < sides; side++) {
      const angle = side / sides * Math.PI * 2;
      const outline = 0.982 + 0.038 * Math.sin(angle * 3 + phase) + 0.015 * Math.cos(angle * 5 - phase);
      // Each raised bevel ends just below the rendered ground at its outer rim.
      for (const [radius, height] of stoneProfile) appendStone(radius * outline, height, angle);
      for (const [radius, alpha] of shadowProfile) appendShadow(radius * outline, alpha, angle);
    }
    // The vertices of each disk are stored by angle, with all concentric layers contiguous.
    addLayerIndices(indices, stoneBase, stoneProfile.length);
    addLayerIndices(shadowIndices, shadowBase, shadowProfile.length);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const grain = proceduralTexture(128, (u, v) => {
    const mineral = valueNoise(u, v, 9, 15);
    const grain = valueNoise(u, v, 48, 55);
    const seams = valueNoise(u, v + 0.12 * (mineral - 0.5), 18, 38);
    return 193 + 29 * mineral + 23 * seams + 13 * grain;
  }, THREE.SRGBColorSpace);
  const stones = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    vertexColors: true, map: grain, bumpMap: grain, bumpScale: 0.008, roughness: 0.96,
  }));
  stones.name = 'pet-path-stones';
  stones.receiveShadow = true;

  const shadow = new THREE.BufferGeometry();
  shadow.setAttribute('position', new THREE.Float32BufferAttribute(shadowPoints, 3));
  shadow.setAttribute('color', new THREE.Float32BufferAttribute(shadowColors, 4));
  shadow.setIndex(shadowIndices);
  const contact = new THREE.Mesh(shadow, new THREE.MeshBasicMaterial({
    color: 0x203638, vertexColors: true, transparent: true, depthWrite: false,
  }));
  contact.name = 'pet-path-contact';
  const stoneHeight = createTriangleHeightQuery({ positions: geometry.attributes.position.array, indices: geometry.index.array });
  const heightAt = (x, z) => Math.max(groundHeight(x, z), stoneHeight(x, z) ?? -Infinity);
  let lastBallX, lastBallZ, lastBallHeight;
  function ballSupportHeightAt(x, z) {
    if (x === lastBallX && z === lastBallZ) return lastBallHeight;
    // The side of the sphere can meet a bevel before its center passes over it.
    let height = heightAt(x, z);
    for (const sample of ballFootprint) {
      height = Math.max(height, heightAt(x + sample.x, z + sample.z) + sample.offset);
    }
    lastBallX = x;
    lastBallZ = z;
    lastBallHeight = height;
    return height;
  }
  return {
    stones, contact, placements,
    stoneHeightAt: stoneHeight,
    heightAt, ballSupportHeightAt,
    keepsGrassClear: (x, z) => !placements.some(site => Math.hypot(x - site.x, z - site.z) < site.width + 0.16),
  };
}
