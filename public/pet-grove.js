import * as THREE from './vendor/three.module.js';
import { PET_TREE_SITES } from './pet-tree-sites.mjs?v=pet-tree-route';

const crownStyles = [
  { width: 1.00, height: 0.84, depth: 0.96, leaves: 0x5c8c81, bark: 0x687e87 },
  { width: 0.85, height: 0.98, depth: 0.87, leaves: 0x4c797d, bark: 0x587582 },
  { width: 0.93, height: 0.91, depth: 1.00, leaves: 0x86ada1, bark: 0x778c94 },
];
const lobesPerTree = 6;
const woodPerTree = 3;
const { smoothstep } = THREE.MathUtils;

function crownEnvelope(x, y, z) {
  return 0.97 + 0.058 * Math.sin(x * 5.6 + y * 2.1) * Math.cos(z * 6.4 - y * 1.9)
    + 0.032 * Math.cos(z * 9.4 + x * 5.1 - y * 3.2);
}

function smoothWrapNormals(geometry, sides, rings, poles = false) {
  const normal = geometry.getAttribute('normal');
  const sum = new THREE.Vector3(), sample = new THREE.Vector3();
  for (let ring = 0; ring < rings; ring++) {
    const start = ring * (sides + 1), end = start + sides;
    sum.fromBufferAttribute(normal, start);
    if (poles && (ring === 0 || ring === rings - 1)) {
      for (let i = start + 1; i <= end; i++) sum.add(sample.fromBufferAttribute(normal, i));
      sum.normalize();
      for (let i = start; i <= end; i++) normal.setXYZ(i, sum.x, sum.y, sum.z);
    } else {
      sum.add(sample.fromBufferAttribute(normal, end)).normalize();
      normal.setXYZ(start, sum.x, sum.y, sum.z);
      normal.setXYZ(end, sum.x, sum.y, sum.z);
    }
  }
}

function createCrown() {
  // Keep the refined leaves within the existing branch and ball clearance.
  const reference = new THREE.SphereGeometry(1, 16, 9);
  const referencePosition = reference.getAttribute('position');
  const bounds = new THREE.Box3(), point = new THREE.Vector3();
  let radius = 0;
  for (let i = 0; i < referencePosition.count; i++) {
    point.fromBufferAttribute(referencePosition, i).multiplyScalar(crownEnvelope(point.x, point.y, point.z));
    bounds.expandByPoint(point);
    radius = Math.max(radius, point.length());
  }
  reference.dispose();
  const sides = 20, rings = 11;
  const geometry = new THREE.SphereGeometry(1, sides, rings);
  const position = geometry.getAttribute('position');
  const colors = [];
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const cluster = Math.sin(x * 7.1 + y * 2.9 + z * 2.5) * Math.cos(z * 6.9 - y * 3.5);
    const leaves = Math.sin(x * 13.6 - z * 6.9) * Math.cos(y * 13.2 + z * 5.8);
    const contour = Math.min(crownEnvelope(x, y, z), 0.945 + 0.051 * cluster + 0.020 * leaves);
    point.set(x, y, z).multiplyScalar(contour).clamp(bounds.min, bounds.max);
    position.setXYZ(i, point.x, point.y, point.z);
    const brightness = 0.75 + 0.20 * smoothstep(y, -0.84, 0.85) + 0.045 * cluster + 0.031 * leaves;
    const cool = 1 - smoothstep(y, -0.55, 0.54);
    colors.push(brightness * (0.96 - 0.05 * cool), brightness, brightness * (0.96 + 0.08 * cool));
  }
  geometry.computeVertexNormals();
  smoothWrapNormals(geometry, sides, rings + 1, true);
  const normals = geometry.getAttribute('normal'), radial = new THREE.Vector3();
  for (let i = 0; i < normals.count; i++) {
    radial.fromBufferAttribute(position, i).normalize();
    point.fromBufferAttribute(normals, i).lerp(radial, 0.5).normalize();
    normals.setXYZ(i, point.x, point.y, point.z);
  }
  geometry.boundingBox = bounds;
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return { geometry, radius };
}

function createBarkMap() {
  const size = 128, data = new Uint8Array(size * size * 4);
  for (let row = 0; row < size; row++) {
    const height = row / size;
    for (let col = 0; col < size; col++) {
      const wrap = col / size * Math.PI * 2;
      const grain = 0.54 * Math.sin(wrap * 13 + 1.1 * Math.sin(wrap * 3 + height * 8))
        + 0.46 * Math.sin(wrap * 23 - 0.74 * Math.cos(wrap * 4 - height * 11));
      const tone = 240 - 39 * smoothstep(grain, 0.18, 0.91) + 7 * Math.cos(wrap * 5 + height * 5);
      const i = (row * size + col) * 4;
      data.set([tone, tone, tone, 255], i);
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function createWood() {
  const sides = 10, rings = 5;
  const geometry = new THREE.CylinderGeometry(0.39, 1, 1, sides, rings);
  const position = geometry.getAttribute('position');
  const colors = [];
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const t = y + 0.5;
    const bend = Math.sin(t * Math.PI) * THREE.MathUtils.smoothstep(t, 0.55, 0.8);
    position.setXYZ(i, x + bend * 0.55, y, z - bend * (0.18 + 0.14 * t));
    const grain = 0.80 + 0.15 * smoothstep(t, 0.06, 0.72) + 0.076 * Math.sin(Math.atan2(z, x) * 4 + t * 2.1);
    colors.push(grain * 0.93, grain * 0.99, grain);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  smoothWrapNormals(geometry, sides, rings + 1);
  return geometry;
}

export function createPetGrove(heightAt) {
  const { geometry: crownGeometry, radius: crownRadius } = createCrown();
  const woodGeometry = createWood();
  const foliage = new THREE.InstancedMesh(crownGeometry,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, emissive: 0x274c4b, emissiveIntensity: 0.17 }),
    PET_TREE_SITES.length * lobesPerTree);
  const wood = new THREE.InstancedMesh(woodGeometry,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, map: createBarkMap() }),
    PET_TREE_SITES.length * woodPerTree);
  foliage.name = 'grove-crowns';
  wood.name = 'grove-wood';
  const volumes = [];
  const matrix = new THREE.Matrix4(), color = new THREE.Color();
  const paleCanopy = new THREE.Color(0x9cbaaa);
  const up = new THREE.Vector3(0, 1, 0), direction = new THREE.Vector3();
  const center = new THREE.Vector3(), scale = new THREE.Vector3();
  const rotation = new THREE.Quaternion(), noRotation = new THREE.Quaternion();
  function addWood(index, start, end, width, shade) {
    direction.subVectors(end, start);
    scale.set(width, direction.length(), width);
    rotation.setFromUnitVectors(up, direction.normalize());
    matrix.compose(center.copy(start).lerp(end, 0.5), rotation, scale);
    wood.setMatrixAt(index, matrix);
    wood.setColorAt(index, color.setHex(shade));
  }

  PET_TREE_SITES.forEach(({ x, z, height, spread, radius }, index) => {
    const style = crownStyles[index % crownStyles.length];
    const base = heightAt(x, z);
    const root = new THREE.Vector3(x, base - 0.025, z);
    const lean = index % 2 ? 0.21 : 0.14;
    const top = new THREE.Vector3(x + lean, base + height + 0.08, z + 0.08 * Math.cos(index * 1.8));
    const woodIndex = index * woodPerTree;
    const trunkTop = new THREE.Vector3(x, top.y, z);
    addWood(woodIndex, root, trunkTop, radius, style.bark);
    for (let i = 0; i < lobesPerTree; i++) {
      const angle = index * 1.67 + i * 2.39996;
      const upper = i === lobesPerTree - 1;
      const reach = i === 0 ? 0 : (upper ? 0.24 : 0.48 + 0.11 * Math.sin(i * 2.2 + index)) * spread;
      const width = i === 0 ? 0.76 : 0.55 + 0.065 * Math.cos(i * 1.56 + index);
      const lift = upper ? 0.45 : 0.09 * Math.sin(i * 1.51 + index);
      const crown = new THREE.Vector3(top.x + Math.cos(angle) * reach, base + height + lift, top.z + Math.sin(angle) * reach);
      const size = new THREE.Vector3(width * spread * 1.10 * style.width,
        width * (upper ? 1.08 : 0.92) * style.height, width * spread * style.depth);
      matrix.compose(crown, noRotation, size);
      const leafIndex = index * lobesPerTree + i;
      foliage.setMatrixAt(leafIndex, matrix);
      foliage.setColorAt(leafIndex, color.setHex(style.leaves).lerp(paleCanopy,
        upper ? 0.33 : 0.08 + 0.095 * (1 + Math.sin(index * 1.16 + i * 2.17))));
      volumes.push({ center: crown, size: size.multiplyScalar(crownRadius) });
      if (i === 1 || i === 3) {
        const firstFork = i === 1;
        const start = root.clone().lerp(trunkTop, firstFork ? 0.63 : 0.74);
        const tip = crown.clone().add(new THREE.Vector3(0, -0.24, 0));
        addWood(woodIndex + (firstFork ? 1 : 2), start, tip, firstFork ? 0.066 : 0.052, 0x5d737a);
      }
    }
  });
  for (const mesh of [wood, foliage]) {
    mesh.castShadow = true;
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingBox();
    mesh.computeBoundingSphere();
  }
  return { wood, foliage, volumes };
}
