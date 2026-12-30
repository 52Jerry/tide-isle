import * as THREE from './vendor/three.module.js';
import { COASTAL_BREEZE_GLSL } from './coastal-breeze.mjs';

// [center x, center z, spread x, spread z, tufts, height].
const patches = [
  [-8.0, 1.2, 0.83, 0.50, 16, 0.90], [-7.4, 3.8, 0.93, 0.51, 13, 0.73],
  [-5.9, 4.9, 0.72, 0.53, 14, 0.89], [-3.0, 5.1, 1.27, 0.56, 16, 0.79],
  [-1.9, -4.5, 1.26, 0.61, 18, 0.94], [1.7, 5.6, 1.01, 0.47, 16, 1.02],
  [4.2, 4.7, 1.05, 0.53, 12, 0.76], [6.3, 3.8, 1.11, 0.49, 16, 0.82],
  [8.0, 2.1, 0.76, 0.62, 16, 0.87], [8.7, -0.6, 0.89, 0.78, 14, 0.80],
  [6.5, -3.8, 1.31, 0.57, 16, 0.86], [1.9, -5.7, 1.18, 0.51, 13, 0.94],
  [-6.9, -3.4, 0.65, 0.50, 10, 0.60], [-2.5, 2.65, 1.15, 0.70, 13, 0.43],
  [1.9, 2.78, 1.04, 0.61, 12, 0.42], [2.2, -0.28, 1.11, 0.71, 12, 0.40],
  [4.1, -1.9, 1.30, 0.78, 12, 0.55], [-2.20, -1.10, 0.88, 0.61, 11, 0.41],
];
const palette = [0x577b6d, 0x699176, 0x789a80, 0x8aa98d, 0x608783];
const tipTravel = 0.044;
const breezeProject = THREE.ShaderChunk.project_vertex.replace('gl_Position =',
  'mvPosition.xyz += (viewMatrix * vec4(meadowBend, 0.)).xyz;\ngl_Position =');
const breezeWorld = THREE.ShaderChunk.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;',
  'worldPosition = modelMatrix * worldPosition;\nworldPosition.xyz += meadowBend;');

function variation(seed) {
  let value = Math.imul(seed + 79, 0x45d9f3b);
  value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
  return ((value ^ (value >>> 16)) >>> 0) / 0xffffffff;
}

function createPlant(flower) {
  const positions = [], colors = [], indices = [];
  function vertex(x, y, z, r, g, b) {
    positions.push(x, y, z);
    colors.push(r, g, b);
  }
  function blade(x, z, width, height, bend, heading) {
    const start = positions.length / 3;
    const sin = Math.sin(heading), cos = Math.cos(heading);
    for (const t of [0, 0.39, 0.74]) {
      const bow = bend * t * t;
      const halfWidth = width * (1 - t * 0.91);
      const shade = 0.63 + 0.37 * t;
      const r = flower ? shade * 0.23 : shade, g = flower ? shade * 0.40 : shade, b = flower ? shade * 0.33 : shade;
      vertex(x + bow * sin - halfWidth * cos, t * height, z + bow * cos + halfWidth * sin, r, g, b);
      vertex(x + bow * sin + halfWidth * cos, t * height, z + bow * cos - halfWidth * sin, r, g, b);
    }
    vertex(x + bend * sin, height, z + bend * cos, flower ? 0.23 : 1, flower ? 0.4 : 1, flower ? 0.33 : 1);
    indices.push(start, start + 1, start + 2, start + 1, start + 3, start + 2,
      start + 2, start + 3, start + 4, start + 3, start + 5, start + 4, start + 4, start + 5, start + 6);
  }
  if (flower) {
    blade(0, 0, 0.008, 0.24, 0, 0);
    blade(0, 0, 0.008, 0.24, 0, Math.PI * 0.5);
    const center = positions.length / 3;
    vertex(0, 0.239, 0, 0.92, 0.99, 1);
    for (let petal = 0; petal < 5; petal++) {
      const angle = petal * Math.PI * 2 / 5;
      const sin = Math.sin(angle), cos = Math.cos(angle);
      const next = positions.length / 3;
      vertex(sin * 0.029 - cos * 0.013, 0.245, cos * 0.029 + sin * 0.013, 0.79, 0.92, 0.96);
      vertex(sin * 0.046, 0.254, cos * 0.046, 0.93, 0.99, 1);
      vertex(sin * 0.029 + cos * 0.013, 0.247, cos * 0.029 - sin * 0.013, 0.81, 0.94, 0.98);
      indices.push(center, next, next + 1, center, next + 1, next + 2);
    }
  } else {
    blade(-0.037, -0.018, 0.018, 0.21, 0.081, -1.1);
    blade(0.003, 0.006, 0.019, 0.28, 0.078, 0.2);
    blade(0.033, 0.015, 0.015, 0.18, 0.082, 1.28);
    blade(-0.011, 0.027, 0.014, 0.17, 0.069, 2.65);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createPetMeadow(heightAt, canPlant, motionTime = { value: 0 }) {
  const tufts = [], blooms = [];
  patches.forEach(([cx, cz, spreadX, spreadZ, count, height], patch) => {
    for (let i = 0; i < count; i++) {
      const seed = patch * 32 + i;
      const angle = i * 2.39996 + patch * 0.66 + (variation(seed) - 0.5) * 0.61;
      const radius = Math.sqrt((i + 0.25) / count) * (0.64 + variation(seed + 611) * 0.36);
      const x = cx + Math.cos(angle) * radius * spreadX, z = cz + Math.sin(angle) * radius * spreadZ;
      if (!canPlant(x, z)) continue;
      const width = 0.64 + variation(seed + 239) * 0.48;
      const tall = height * (0.62 + variation(seed + 325) * 0.52);
      tufts.push({ x, z, angle, width, tall, hue: variation(seed + 413) });
      const flowerX = x + 0.075, flowerZ = z - 0.035;
      if (height > 0.78 && i % 6 === patch % 6 && canPlant(flowerX, flowerZ)) {
        blooms.push({ x: flowerX, z: flowerZ, angle, width: 0.72, tall: tall * 0.86, hue: 0 });
      }
    }
  });
  const meadow = new THREE.Group(), transform = new THREE.Object3D(), color = new THREE.Color();
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.98 });
  material.onBeforeCompile = shader => {
    shader.uniforms.uMeadowTime = motionTime;
    shader.vertexShader = 'uniform float uMeadowTime;\n' + COASTAL_BREEZE_GLSL + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vec3 meadowBend = vec3(0.);
#ifdef USE_INSTANCING
  vec2 root = (modelMatrix * instanceMatrix[3]).xz;
  float plantScale = length(mat3(modelMatrix) * instanceMatrix[1].xyz);
  // The root stays planted. All petals and the top of the stem travel together.
  float bend = smoothstep(0., 0.238, position.y);
  float travel = ${tipTravel} * mix(0.52, 1., smoothstep(0.28, 1., plantScale));
  meadowBend = coastalBreezeDirection * (travel * bend * coastalBreeze(root, uMeadowTime));
#endif`)
      .replace('#include <project_vertex>', breezeProject)
      .replace('#include <worldpos_vertex>', breezeWorld);
  };
  material.customProgramCacheKey = () => 'pet-meadow-breeze';
  for (const [plants, flower] of [[tufts, false], [blooms, true]]) {
    const mesh = new THREE.InstancedMesh(createPlant(flower), material, plants.length);
    mesh.name = flower ? 'meadow-flowers' : 'meadow-tufts';
    mesh.receiveShadow = true;
    plants.forEach(({ x, z, angle, width, tall, hue }, index) => {
      transform.position.set(x, heightAt(x, z) - 0.01, z);
      transform.rotation.y = angle;
      transform.scale.set(width, tall, width);
      transform.updateMatrix();
      mesh.setMatrixAt(index, transform.matrix);
      if (!flower) mesh.setColorAt(index, color.setHex(palette[Math.floor(hue * palette.length) % palette.length]));
    });
    mesh.computeBoundingSphere();
    mesh.boundingSphere.radius += tipTravel;
    meadow.add(mesh);
  }
  return meadow;
}
