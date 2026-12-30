import * as THREE from './vendor/three.module.js';
import { PET_COATS, createPawGait, PAW_SOLE_OFFSET, PET_BALL_RADIUS, petGroundHeight } from './pet-life.mjs';

const tubeSides = 12;
const ringProfile = Array.from({ length: tubeSides + 1 }, (_, side) => {
  const angle = side * Math.PI * 2 / tubeSides;
  return [Math.cos(angle), Math.sin(angle)];
});
const limbRings = 12;
// Rings descend from the ankle and close at the sole. The front of the paw
// broadens gradually and uses the same vertices as the rest of the leg.
const pawRings = [
  [0.088, 0.074, 0.081, -0.019],
  [0.064, 0.087, 0.103, -0.009],
  [0.041, 0.109, 0.131, 0.010],
  [0.011, 0.126, 0.153, 0.023],
  [-0.020, 0.125, 0.149, 0.025],
  [-0.046, 0.100, 0.126, 0.021],
  [-0.064, 0.065, 0.088, 0.013],
  [-0.07, 0, 0, 0.011],
];
const legRings = limbRings + pawRings.length;
const solePole = tubeSides * 2;
const soleFaces = Array.from({ length: tubeSides }, (_, side) => {
  const next = (side + 1) % tubeSides;
  return [[side, next, side + tubeSides], [next, next + tubeSides, side + tubeSides],
    [side + tubeSides, next + tubeSides, solePole]];
}).flat();
const soleSamples = [[0.5, 0.5, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [1 / 3, 1 / 3, 1 / 3]];
const soleCenterSamples = [...soleSamples,
  [0.25, 0, 0.75], [0.75, 0, 0.25], [0, 0.25, 0.75], [0, 0.75, 0.25]];

const coatTextureSize = 128;
let coatHeights;

function periodicCoatNoise(columns, rows, seed) {
  const samples = new Float32Array(columns * rows);
  for (let i = 0; i < samples.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    samples[i] = seed / 4294967296;
  }
  return (u, v) => {
    const x = u * columns, y = v * rows;
    const col = Math.floor(x), row = Math.floor(y);
    const right = (col + 1) % columns, next = (row + 1) % rows;
    const across = THREE.MathUtils.smoothstep(x - col, 0, 1);
    const along = THREE.MathUtils.smoothstep(y - row, 0, 1);
    const near = THREE.MathUtils.lerp(samples[row * columns + col], samples[row * columns + right], across);
    const far = THREE.MathUtils.lerp(samples[next * columns + col], samples[next * columns + right], across);
    return THREE.MathUtils.lerp(near, far, along);
  };
}

function createCoatTexture() {
  const size = coatTextureSize;
  if (!coatHeights) {
    const fibers = periodicCoatNoise(46, 23, 37);
    const undercoat = periodicCoatNoise(58, 34, 407);
    const direction = periodicCoatNoise(5, 6, 791);
    coatHeights = new Uint8Array(size * size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size, v = y / size;
        // Vary the direction over the tile so the short fibers do not form straight rows.
        const combed = u + 0.040 * (direction(u, v) - 0.5);
        const fiberHeight = fibers(combed - Math.floor(combed), v);
        coatHeights[y * size + x] = Math.round(128 + 40 * (fiberHeight - 0.5) + 24 * (undercoat(u, v) - 0.5));
      }
    }
  }
  // Share immutable samples, but let each rig own the GPU texture it releases.
  const texture = new THREE.DataTexture(coatHeights, size, size, THREE.RedFormat);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

// Cross-sections from rump to chest. The spine and coat use one closed surface.
const torsoSections = {
  cat: [
    [0.718, 0, 0], [0.711, 0.176, 0.172], [0.709, 0.326, 0.300],
    [0.689, 0.368, 0.337], [0.673, 0.387, 0.355], [0.667, 0.350, 0.334],
    [0.662, 0.303, 0.313], [0.659, 0.176, 0.192], [0.659, 0, 0],
  ],
  dog: [
    [0.704, 0, 0], [0.714, 0.182, 0.180], [0.710, 0.328, 0.307],
    [0.688, 0.373, 0.344], [0.673, 0.388, 0.356], [0.667, 0.356, 0.335],
    [0.662, 0.309, 0.317], [0.659, 0.182, 0.195], [0.659, 0, 0],
  ],
};
const torsoOrigin = 0.67;
const torsoRings = 38;
const torsoSides = 28;

function createCatFlankMap(start, end, base, pigment) {
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  const { lerp, smoothstep } = THREE.MathUtils;
  const red = pigment.r / base.r, green = pigment.g / base.g, blue = pigment.b / base.b;
  for (let row = 0; row < size; row++) {
    const rise = 2 * (row + 0.5) / size - 1;
    const flank = smoothstep(Math.sqrt(1 - rise * rise), 0.52, 0.91);
    const frontHeight = (rise - 0.20) / 0.48;
    const rearHeight = (rise - 0.27) / 0.45;
    const frontCenter = -0.21 - frontHeight * (0.10 - 0.042 * frontHeight);
    const rearCenter = -0.45 - rearHeight * (0.075 - 0.038 * rearHeight);
    for (let column = 0; column < size; column++) {
      const z = lerp(start, end, (column + 0.5) / size);
      const front = Math.hypot((z - frontCenter) / 0.094, frontHeight);
      const rear = Math.hypot((z - rearCenter) / 0.084, rearHeight);
      const weight = 0.90 * flank * (1 - smoothstep(Math.min(front, rear), 0.38, 1.05));
      const index = (row * size + column) * 4;
      pixels[index] = Math.round(255 * lerp(1, red, weight));
      pixels[index + 1] = Math.round(255 * lerp(1, green, weight));
      pixels[index + 2] = Math.round(255 * lerp(1, blue, weight));
      pixels[index + 3] = 255;
    }
  }
  // Sample the linear tint separately from the fur grain's original UVs.
  const map = new THREE.DataTexture(pixels, size, size);
  map.channel = 1;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

function createTorso(species, coat) {
  const cat = species === 'cat';
  const sections = new THREE.CatmullRomCurve3(
    torsoSections[species].map(section => new THREE.Vector3(...section)), false, 'catmullrom',
  );
  const geometry = new THREE.BufferGeometry();
  const rings = torsoRings, sides = torsoSides;
  const points = [], indices = [], colors = [], uv = [];
  const markingsUv = cat ? [] : null;
  const start = cat ? -0.83 : -0.85, end = 0.78;
  const profile = [];
  const base = new THREE.Color(coat.body), light = new THREE.Color(coat.light);
  const color = new THREE.Color(), section = new THREE.Vector3();
  const { smoothstep } = THREE.MathUtils;

  function vertex(x, y, z, side, rise) {
    points.push(x, y - torsoOrigin, z);
    // Comb the grain along the spine without splitting the closed torso at a UV seam.
    uv.push(0.5 + 1.28 * (y - torsoOrigin) + 0.32 * x, 0.5 + 0.61 * z);
    markingsUv?.push((z - start) / (end - start), (rise + 1) * 0.5);
    const chest = smoothstep(z, 0.30, 0.72) * (1 - smoothstep(y, 0.77, 0.96))
      * (1 - 0.30 * smoothstep(Math.abs(side), 0.55, 1));
    color.copy(base).lerp(light, chest);
    colors.push(color.r, color.g, color.b);
  }

  vertex(0, torsoSections[species][0][0], start, 0, 0);
  for (let ring = 1; ring < rings; ring++) {
    const t = ring / rings;
    const z = start + (end - start) * (1 - Math.cos(t * Math.PI)) * 0.5;
    const { x: height, y: width, z: depth } = sections.getPoint(t, section);
    profile[ring] = { z, height, width, depth };
    for (let side = 0; side < sides; side++) {
      const angle = side * Math.PI * 2 / sides;
      const across = Math.cos(angle), rise = Math.sin(angle);
      vertex(across * width, height + rise * depth, z, across, rise);
      const a = 1 + (ring - 1) * sides + side;
      const next = 1 + (ring - 1) * sides + (side + 1) % sides;
      if (ring === 1) indices.push(0, next, a);
      if (ring === rings - 1) indices.push(a, next, 1 + (rings - 1) * sides);
      else indices.push(a, next, a + sides, next, next + sides, a + sides);
    }
  }
  vertex(0, torsoSections[species].at(-1)[0], end, 0, 0);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (markingsUv) geometry.setAttribute('uv1', new THREE.Float32BufferAttribute(markingsUv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const markingsMap = cat ? createCatFlankMap(start, end, base, new THREE.Color(coat.markings)) : null;
  return { geometry, profile, start, end, markingsMap };
}

function ellipsoidDistance(x, y, z, width, height, depth) {
  const a = x / width, b = y / height, c = z / depth;
  const radius = Math.sqrt(a * a + b * b + c * c);
  return radius ? radius * (radius - 1) / Math.hypot(a / width, b / height, c / depth)
    : -Math.min(width, height, depth);
}

function mergeSurfaces(a, b, softness) {
  const blend = Math.max(0, softness - Math.abs(a - b)) / softness;
  return Math.min(a, b) - 0.25 * softness * blend * blend;
}

function surfaceAlong(field, x, y, z, dx, dy, dz) {
  let inner = 0, outer = 0.78;
  for (let i = 0; i < 16; i++) {
    const mid = (inner + outer) * 0.5;
    if (field(x + dx * mid, y + dy * mid, z + dz * mid) <= 0) inner = mid;
    else outer = mid;
  }
  return (inner + outer) * 0.5;
}

function prepareJawWarp(geometry, bend) {
  const { position, normal } = geometry.attributes;
  const neutralPosition = position.array.slice(), neutralNormal = normal.array.slice();
  const openPosition = neutralPosition.slice(), openNormal = neutralNormal.slice();
  const affected = [];
  const point = new THREE.Vector3(), open = new THREE.Vector3(), baseNormal = new THREE.Vector3();
  const along = new THREE.Vector3(), across = new THREE.Vector3();
  const warpedAlong = new THREE.Vector3(), warpedAcross = new THREE.Vector3();
  const yAxis = new THREE.Vector3(0, 1, 0), xAxis = new THREE.Vector3(1, 0, 0);
  let maxTravel = 0;
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i);
    bend(point.x, point.y, point.z, open);
    if (open.equals(point)) continue;
    const offset = i * 3;
    affected.push(offset);
    open.toArray(openPosition, offset);
    maxTravel = Math.max(maxTravel, open.distanceTo(point));
    // Warp the original smooth normal through two short tangents.
    baseNormal.fromBufferAttribute(normal, i);
    along.crossVectors(baseNormal, Math.abs(baseNormal.y) > 0.9 ? xAxis : yAxis).normalize();
    across.crossVectors(baseNormal, along).normalize();
    along.multiplyScalar(0.001).add(point);
    across.multiplyScalar(0.001).add(point);
    bend(along.x, along.y, along.z, warpedAlong).sub(open);
    bend(across.x, across.y, across.z, warpedAcross).sub(open);
    warpedAlong.cross(warpedAcross).normalize().toArray(openNormal, offset);
  }
  geometry.computeBoundingSphere();
  geometry.boundingSphere.radius += maxTravel;
  position.setUsage(THREE.DynamicDrawUsage);
  normal.setUsage(THREE.DynamicDrawUsage);
  function apply(amount) {
    for (const offset of affected) {
      for (let axis = offset; axis < offset + 3; axis++) {
        position.array[axis] = amount ? THREE.MathUtils.lerp(neutralPosition[axis], openPosition[axis], amount) : neutralPosition[axis];
        normal.array[axis] = amount ? THREE.MathUtils.lerp(neutralNormal[axis], openNormal[axis], amount) : neutralNormal[axis];
      }
    }
    position.needsUpdate = normal.needsUpdate = true;
  }
  return { apply, openPosition };
}

function clipMouthPolygon(points, a, b) {
  const distance = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const clipped = [];
  let previous = points.at(-1), from = distance(previous);
  for (const point of points) {
    const to = distance(point);
    if ((to >= 0) !== (from >= 0)) {
      const t = from / (from - to);
      clipped.push(previous.map((value, i) => THREE.MathUtils.lerp(value, point[i], t)));
    }
    if (to >= 0) clipped.push(point);
    previous = point;
    from = to;
  }
  return clipped;
}

function prepareMouthOpening(surface, openPosition, width, lipHeight, minDepth) {
  const position = surface.attributes.position.array;
  const covered = [], opening = [];
  const rails = Array.from({ length: 17 }, (_, i) => {
    const t = i / 8 - 1, top = lipHeight(t), x = t * width;
    return [[x, top], [x, top - 0.023 * Math.pow(1 - t * t, 0.7)]];
  });
  const index = surface.index.array;
  for (let i = 0; i < index.length; i += 3) {
    const offsets = [index[i] * 3, index[i + 1] * 3, index[i + 2] * 3];
    const triangle = offsets.map((offset, j) => [position[offset], position[offset + 1],
      Number(j === 0), Number(j === 1), Number(j === 2)]);
    const [a, b, c] = triangle;
    const facing = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (facing <= 0 || offsets.every(offset => position[offset + 2] < minDepth)) continue;
    const xs = triangle.map(point => point[0]), ys = triangle.map(point => point[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    if (minX > width || maxX < -width || Math.min(...ys) > -0.177 || Math.max(...ys) < -0.22) continue;
    for (let rail = 0; rail < rails.length - 1; rail++) {
      const [upperLeft, lowerLeft] = rails[rail], [upperRight, lowerRight] = rails[rail + 1];
      if (maxX <= upperLeft[0] || minX >= upperRight[0]) continue;
      const edges = [upperLeft, lowerLeft, lowerRight, upperRight];
      let clipped = triangle;
      for (let edge = 0; edge < edges.length && clipped.length; edge++) {
        clipped = clipMouthPolygon(clipped, edges[edge], edges[(edge + 1) % edges.length]);
      }
      for (let point = 1; point + 1 < clipped.length; point++) {
        for (const vertex of [clipped[0], clipped[point], clipped[point + 1]]) {
          for (let axis = 0; axis < 3; axis++) {
            const bias = axis === 2 ? 0.0015 : 0;
            const project = array => offsets.reduce((sum, offset, j) => sum + array[offset + axis] * vertex[j + 2], bias);
            covered.push(project(position));
            opening.push(project(openPosition));
          }
        }
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  const points = new THREE.Float32BufferAttribute(opening, 3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', points);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  geometry.boundingSphere.radius += 0.05;
  points.array.set(covered);
  function apply(amount) {
    for (let i = 0; i < covered.length; i++) points.array[i] = THREE.MathUtils.lerp(covered[i], opening[i], amount);
    points.needsUpdate = true;
  }
  return { geometry, apply };
}

function createFace(species, coat) {
  const cat = species === 'cat';
  const { smoothstep, lerp } = THREE.MathUtils;
  function muzzle(x, y, z, rounded = true) {
    const front = z - (cat ? 0.29 : 0.38), depth = cat ? 0.12 : 0.20;
    const left = ellipsoidDistance(x - 0.105, y + 0.13, front, 0.14, 0.10, depth);
    const right = ellipsoidDistance(x + 0.105, y + 0.13, front, 0.14, 0.10, depth);
    return rounded ? mergeSurfaces(left, right, lerp(0.075, 0.038, smoothstep(-y, 0.15, 0.24)))
      : Math.min(left, right);
  }
  // Round the cheek and muzzle transitions while retaining their different volumes.
  function field(x, y, z) {
    const skull = ellipsoidDistance(x, y, z, 0.39, 0.35, 0.36);
    const side = Math.abs(x);
    const cheek = ellipsoidDistance(side - 0.28, y + 0.09, z - 0.10, 0.15, 0.18, 0.21);
    const noseBridge = muzzle(x, y, z);
    const rounded = mergeSurfaces(mergeSurfaces(skull, cheek, 0.09), noseBridge,
      lerp(0.075, 0.035, smoothstep(-y, 0.15, 0.24)));
    // Leave room for the existing lower eyelid and lens as the cheeks round outward.
    const socket = smoothstep(side, 0.073, 0.132) * (1 - smoothstep(side, 0.283, 0.358))
      * smoothstep(y, -0.104, -0.069) * (1 - smoothstep(y, 0.111, 0.172))
      * smoothstep(z, 0.204, 0.284);
    if (!socket) return rounded;
    const recessed = mergeSurfaces(mergeSurfaces(skull, cheek, 0.040), muzzle(x, y, z, false), 0.028);
    return lerp(rounded, recessed + 0.008, socket);
  }
  const surface = new THREE.SphereGeometry(1, 44, 32);
  const { position, normal } = surface.attributes;
  const colors = new Float32Array(position.count * 3);
  const base = new THREE.Color(coat.body), light = new THREE.Color(coat.light), dark = new THREE.Color(coat.markings);
  const color = new THREE.Color(), gradient = new THREE.Vector3();
  // Average the surface gradient across a small patch so the soft junction
  // does not reproduce the primitive intersection as a thin lighting crease.
  const epsilon = 0.019;
  for (let i = 0; i < position.count; i++) {
    const dx = position.getX(i), dy = position.getY(i), dz = position.getZ(i);
    const radius = surfaceAlong(field, 0, -0.03, 0.045, dx, dy, dz);
    const x = dx * radius, y = -0.03 + dy * radius, z = 0.045 + dz * radius;
    position.setXYZ(i, x, y, z);
    gradient.set(
      field(x + epsilon, y, z) - field(x - epsilon, y, z),
      field(x, y + epsilon, z) - field(x, y - epsilon, z),
      field(x, y, z + epsilon) - field(x, y, z - epsilon),
    ).normalize();
    normal.setXYZ(i, gradient.x, gradient.y, gradient.z);
    const snout = (1 - smoothstep(muzzle(x, y, z), 0.006, 0.085)) * smoothstep(z, 0.19, cat ? 0.30 : 0.37);
    const marking = (x / 0.136) ** 2 + ((z + 0.033) / 0.23) ** 2;
    const forehead = smoothstep(y, 0.218, 0.330) * (1 - smoothstep(marking, 0.40, 1.12));
    color.copy(base).lerp(light, snout).lerp(dark, forehead);
    color.toArray(colors, i * 3);
  }
  surface.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mouthWidth = cat ? 0.096 : 0.112;
  const lipHeight = t => -0.196 + 0.019 * t * t;
  const muzzleFront = (x, y) => surfaceAlong(field, x, y, 0, 0, 0, 1);
  const mouthPoints = Array.from({ length: 11 }, (_, i) => {
    const t = i / 5 - 1, x = t * mouthWidth, y = lipHeight(t);
    return new THREE.Vector3(x, y, muzzleFront(x, y) + 0.002);
  });
  const mouth = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mouthPoints), 20, 0.0045, 6);
  const hingeY = -0.16, hingeZ = cat ? 0.13 : 0.23;
  function bend(x, y, z, target) {
    const lower = smoothstep(-y, 0.157, 0.258), front = smoothstep(z, hingeZ, hingeZ + 0.16);
    const angle = (cat ? 0.17 : 0.155) * lower * front * (1 - smoothstep(Math.abs(x), 0.13, 0.28));
    if (!angle) return target.set(x, y, z);
    const dy = y - hingeY, dz = z - hingeZ;
    const sin = Math.sin(angle), cos = Math.cos(angle);
    return target.set(x, hingeY + dy * cos - dz * sin, hingeZ + dy * sin + dz * cos);
  }
  const warpFace = prepareJawWarp(surface, bend), warpMouth = prepareJawWarp(mouth, bend);

  // Anchor every patch vertex to the triangulated skin before warping either surface.
  const shadedMouth = prepareMouthOpening(surface, warpFace.openPosition, mouthWidth, lipHeight, cat ? 0.22 : 0.32);
  function setJaw(amount) {
    warpFace.apply(amount);
    warpMouth.apply(amount);
    shadedMouth.apply(amount);
  }
  return { surface, mouth, aperture: shadedMouth.geometry, setJaw };
}

function furTube(rings, base, tip, fadeFrom, fadeTo) {
  const geometry = new THREE.BufferGeometry();
  const count = (rings + 1) * (tubeSides + 1);
  const colors = new Float32Array(count * 3), uv = new Float32Array(count * 2), indices = [];
  const start = new THREE.Color(base), end = new THREE.Color(tip), color = new THREE.Color();
  for (let ring = 0; ring <= rings; ring++) {
    color.copy(start).lerp(end, THREE.MathUtils.smoothstep(ring / rings, fadeFrom, fadeTo));
    for (let side = 0; side <= tubeSides; side++) {
      const a = ring * (tubeSides + 1) + side, b = a + tubeSides + 1;
      color.toArray(colors, a * 3);
      uv[a * 2] = side / tubeSides;
      uv[a * 2 + 1] = ring / rings;
      if (ring < rings && side < tubeSides) indices.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  // The same ring coordinates stay attached to the animated vertices.
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  return geometry;
}

const eyeSamples = new Map();

function createEyeTexture(species) {
  const width = 256, height = 128;
  if (!eyeSamples.has(species)) {
    const pixels = new Uint8Array(width * height * 4);
    const cat = species === 'cat';
    const eyeWhite = [20, 34, 43], irisRim = [35, 61, 71], pupil = [10, 18, 24];
    const irisLight = cat ? [122, 175, 166] : [116, 150, 171];
    const { lerp, smoothstep } = THREE.MathUtils;
    for (let row = 0; row < height; row++) {
      const latitude = Math.PI * (1 - (row + 0.5) / height);
      const y = Math.cos(latitude), across = Math.sin(latitude);
      for (let col = 0; col < width; col++) {
        const longitude = Math.PI * 2 * (col + 0.5) / width;
        const x = -Math.cos(longitude) * across, front = Math.sin(longitude) * across;
        const u = x / 0.80, v = (y + 0.058) / 0.83;
        const radius = Math.hypot(u, v), angle = Math.atan2(v, u);
        const iris = smoothstep(front, 0.04, 0.43) * (1 - smoothstep(radius, 0.91, 1.02));
        const fiber = 0.52 + 0.16 * Math.cos(angle * 27 + radius * 15) + 0.12 * Math.sin(angle * 49 - radius * 26);
        const light = fiber * (1 - 0.53 * smoothstep(radius, 0.76, 1));
        const aperture = Math.hypot(u / (cat ? 0.36 : 0.56), v / (cat ? 0.76 : 0.57));
        const opening = iris * (1 - smoothstep(aperture, 0.91, 1.07));
        const offset = (row * width + col) * 4;
        for (let channel = 0; channel < 3; channel++) {
          const coloredIris = lerp(irisRim[channel], irisLight[channel], light);
          pixels[offset + channel] = lerp(lerp(eyeWhite[channel], coloredIris, iris), pupil[channel], opening);
        }
        pixels[offset + 3] = 255;
      }
    }
    eyeSamples.set(species, pixels);
  }
  const texture = new THREE.DataTexture(eyeSamples.get(species), width, height);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function createCatEarGeometry() {
  const outline = new THREE.Shape();
  outline.moveTo(-0.14, 0);
  outline.quadraticCurveTo(-0.17, 0.1, -0.08, 0.34);
  outline.quadraticCurveTo(-0.045, 0.4, -0.01, 0.34);
  outline.quadraticCurveTo(0.16, 0.16, 0.14, 0);
  const geometry = new THREE.ExtrudeGeometry(outline, {
    depth: 0.055, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.035,
    bevelSegments: 3, steps: 1, curveSegments: 10,
  });
  const { position, normal } = geometry.attributes;
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const normalsAt = new Map();
  const sharedNormals = [];
  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const face = new THREE.Vector3(), along = new THREE.Vector3(), across = new THREE.Vector3();
  // ExtrudeGeometry duplicates vertices for the caps and UV seams. Share their
  // light direction without welding the mesh or changing the coat mapping.
  for (let triangle = 0; triangle < position.count; triangle += 3) {
    corners.forEach((point, index) => point.fromBufferAttribute(position, triangle + index));
    face.fromBufferAttribute(normal, triangle);
    for (let index = 0; index < 3; index++) {
      const point = corners[index];
      const key = `${point.x}/${point.y}/${point.z}`;
      let direction = normalsAt.get(key);
      if (!direction) {
        direction = new THREE.Vector3();
        normalsAt.set(key, direction);
      }
      along.subVectors(corners[(index + 1) % 3], point);
      across.subVectors(corners[(index + 2) % 3], point);
      direction.addScaledVector(face, along.angleTo(across));
      sharedNormals.push(direction);
    }
  }
  for (const direction of normalsAt.values()) direction.normalize();
  sharedNormals.forEach(({ x, y, z }, index) => {
    const depth = position.getZ(index);
    // The bevel meets the two flat caps tangentially.
    if (depth === min.z || depth === max.z) normal.setXYZ(index, 0, 0, depth === min.z ? -1 : 1);
    else normal.setXYZ(index, x, y, z);
  });
  return geometry;
}

export function createIslandPet(
  { species = 'cat', coat = 'frost' } = {}, supportHeight = petGroundHeight, supportUp = null, stoneHeightAt = null,
  ballSupportHeight = supportHeight,
) {
  const colors = PET_COATS[coat];
  const group = new THREE.Group();
  group.name = 'island-pet';
  const body = new THREE.Group();
  group.add(body);
  const sphere = new THREE.SphereGeometry(1, 20, 14);
  const material = color => new THREE.MeshStandardMaterial({ color, roughness: 0.88 });
  const coatFinish = {
    roughness: 0.94,
    bumpMap: createCoatTexture(),
    bumpScale: 0.40,
    sheen: 0.25,
    sheenColor: new THREE.Color(0x8b9eaa),
    sheenRoughness: 0.9,
  };
  const pale = material(colors.light);
  const dark = new THREE.MeshPhysicalMaterial({ ...coatFinish, color: colors.markings });
  const blendedFur = new THREE.MeshPhysicalMaterial({ ...coatFinish, vertexColors: true });
  const eyeMaterial = new THREE.MeshPhysicalMaterial({
    map: createEyeTexture(species), roughness: 0.31, clearcoat: 0.55, clearcoatRoughness: 0.24,
  });
  const lidMaterial = material(0x263d4a), noseMaterial = material(0x687d85);

  function ball(parent, mat, x, y, z, sx, sy, sz) {
    const object = new THREE.Mesh(sphere, mat);
    object.position.set(x, y, z);
    object.scale.set(sx, sy, sz);
    object.castShadow = true;
    parent.add(object);
    return object;
  }

  const torsoSurface = createTorso(species, colors);
  const torsoFur = torsoSurface.markingsMap
    ? new THREE.MeshPhysicalMaterial({ ...coatFinish, vertexColors: true, map: torsoSurface.markingsMap })
    : blendedFur;
  const torso = new THREE.Mesh(torsoSurface.geometry, torsoFur);
  torso.name = 'pet-torso';
  torso.position.y = torsoOrigin;
  torso.castShadow = true;
  body.add(torso);
  const head = new THREE.Group();
  head.position.set(0, 1.08, 0.65);
  body.add(head);
  const face = createFace(species, colors);
  const skin = new THREE.Mesh(face.surface, blendedFur);
  skin.name = 'pet-face';
  skin.castShadow = true;
  const mouth = new THREE.Mesh(face.mouth, material(0x536d79));
  mouth.name = 'pet-mouth';
  const apertureMaterial = new THREE.MeshStandardMaterial({
    color: 0x314550, roughness: 0.88, transparent: true, opacity: 0, depthWrite: false,
  });
  const aperture = new THREE.Mesh(face.aperture, apertureMaterial);
  aperture.name = 'pet-lower-jaw';
  aperture.visible = false;
  aperture.raycast = () => {};
  head.add(skin, mouth, aperture);
  let jawOpening = 0;
  ball(head, noseMaterial, 0, -0.1, species === 'dog' ? 0.55 : 0.4, 0.075, 0.047, 0.037);
  const grip = new THREE.Object3D();
  grip.name = 'pet-ball-grip';
  const gripContactY = -0.22;
  grip.position.set(0, gripContactY, species === 'dog' ? 0.57 : 0.43);
  head.add(grip);
  const restingBall = new THREE.Vector3(), muzzleGrip = new THREE.Vector3();
  const contactReachStart = 0.86;

  function meetRestingBall(state, dip) {
    if (dip <= contactReachStart || !state.fetchBraced) return;
    const contact = state.fetchRecovery?.contact ?? (state.ball?.visible ? state.ball : null);
    if (!contact) return;
    const { x, z } = contact;
    grip.getWorldPosition(muzzleGrip);
    // Limit extra downward reach on the way into the crouch.
    const height = Math.max(ballSupportHeight(x, z) + PET_BALL_RADIUS, muzzleGrip.y - 0.012);
    restingBall.set(x, height, z);
    // Adjust the muzzle to the actual surface while the four planted paws hold the pose.
    body.worldToLocal(restingBall);
    body.worldToLocal(muzzleGrip);
    const reach = restingBall.sub(muzzleGrip).clampLength(0, 0.082);
    head.position.addScaledVector(reach, THREE.MathUtils.smoothstep(dip, contactReachStart, 0.99));
  }
  const eyes = [], eyesTarget = new THREE.Vector3();
  let gazeYaw = 0, gazePitch = 0;
  const closedEye = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.078, 0, 0.043),
    new THREE.Vector3(0, 0.038, 0.071),
    new THREE.Vector3(0.078, 0, 0.043),
  ), 12, 0.010, 6);
  for (const side of [-1, 1]) {
    const name = side < 0 ? 'left' : 'right';
    const socket = new THREE.Group();
    socket.position.set(side * 0.2, 0.028, 0.283);
    socket.rotation.y = side * 0.3;
    head.add(socket);
    const eye = new THREE.Group(), lid = new THREE.Mesh(closedEye, lidMaterial);
    eye.name = 'pet-eye-' + name;
    lid.name = 'pet-eyelid-' + name;
    lid.visible = false;
    socket.add(eye, lid);
    const cornea = new THREE.Group();
    cornea.scale.set(0.089, species === 'dog' ? 0.100 : 0.105, 0.052);
    eye.add(cornea);
    const globe = ball(cornea, eyeMaterial, 0, 0, 0, 1, 1, 1);
    globe.name = 'pet-cornea-' + name;
    globe.rotation.y = -side * 0.20;
    eyes.push({ eye, lid, globe, side });
  }
  const ears = [];
  const earGeometry = species === 'cat' ? createCatEarGeometry() : null;
  for (const side of [-1, 1]) {
    const ear = new THREE.Group();
    ear.name = side < 0 ? 'pet-ear-left' : 'pet-ear-right';
    ear.position.set(side * 0.25, species === 'cat' ? 0.23 : 0.1, -0.02);
    head.add(ear);
    if (species === 'cat') {
      const mesh = new THREE.Mesh(earGeometry, dark);
      mesh.castShadow = true;
      ear.add(mesh);
      ball(ear, pale, 0, 0.14, 0.092, 0.057, 0.12, 0.022);
    } else {
      ball(ear, dark, side * 0.14, -0.12, 0, 0.14, 0.3, 0.17);
    }
    ears.push(ear);
  }
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.029, 6, 24), material(0x78a8b7));
  collar.position.set(0, 0.89, 0.53);
  collar.rotation.x = Math.PI / 2 - 0.3;
  body.add(collar);

  const legs = [-1, 1, -1, 1].map((side, i) => {
    const front = i < 2;
    const pawTint = new THREE.Color(colors.body).lerp(new THREE.Color(colors.light), 0.76);
    const skin = new THREE.Mesh(furTube(legRings, colors.body, pawTint, 0.57, 0.91), blendedFur);
    skin.geometry.attributes.color.setUsage(THREE.DynamicDrawUsage);
    skin.name = ['front-left-leg', 'front-right-leg', 'rear-left-leg', 'rear-right-leg'][i];
    skin.castShadow = true;
    skin.frustumCulled = false;
    group.add(skin);
    const paw = new THREE.Object3D();
    paw.name = ['front-left-paw', 'front-right-paw', 'rear-left-paw', 'rear-right-paw'][i];
    group.add(paw);
    const stoneContact = stoneHeightAt && { lift: new Float64Array(solePole + 1) };
    return { side, front, skin, paw, stoneContact };
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.76, -0.58);
  body.add(tail);
  const tailGeometry = furTube(24, colors.body, colors.light, 0.67, 0.94);
  tailGeometry.attributes.color.setUsage(THREE.DynamicDrawUsage);
  const tailMesh = new THREE.Mesh(tailGeometry, blendedFur);
  tailMesh.name = 'pet-tail';
  tailMesh.castShadow = true;
  tailMesh.frustumCulled = false;
  tail.add(tailMesh);
  const center = new THREE.Vector3(), tangent = new THREE.Vector3(), sideAxis = new THREE.Vector3(), otherAxis = new THREE.Vector3();
  const lateral = new THREE.Vector3(1, 0, 0), forward = new THREE.Vector3(0, 0, 1);
  const inverseBody = new THREE.Matrix4();
  const torsoPoint = new THREE.Vector3(), torsoNormal = new THREE.Vector3(), legNormal = new THREE.Vector3();
  const coatColor = new THREE.Vector3(), sampleA = new THREE.Vector3(), sampleB = new THREE.Vector3();
  const ringCenter = new THREE.Vector3(), radial = new THREE.Vector3();
  const torsoNormals = torso.geometry.attributes.normal, torsoColors = torso.geometry.attributes.color;
  const legColor = new THREE.Vector3().fromArray(new THREE.Color(colors.body).toArray());

  function torsoSample(attribute, near, far, side, across, along, result) {
    const next = (side + 1) % torsoSides;
    result.fromBufferAttribute(attribute, near + side)
      .lerp(sampleA.fromBufferAttribute(attribute, near + next), across);
    sampleB.fromBufferAttribute(attribute, far + side)
      .lerp(sampleA.fromBufferAttribute(attribute, far + next), across);
    return result.lerp(sampleB, along);
  }

  function shadeLegJoin(geometry, front) {
    const { position, normal, color } = geometry.attributes;
    const { start, end, profile } = torsoSurface;
    const { smoothstep, lerp } = THREE.MathUtils;
    const scale = torso.scale.y;
    const normalStart = front ? 0.025 : 0.016;
    const normalEnd = front ? 0.115 : 0.066;
    const normalStrength = front ? 0.98 : 0.94;
    // Spread the shoulder's lighting across the foreleg without widening the coat transition.
    for (let ring = 0; ring < 8; ring++) {
      const fade = 1 - smoothstep(ring, 5, 8);
      const first = ring * (tubeSides + 1);
      ringCenter.fromBufferAttribute(position, first)
        .add(radial.fromBufferAttribute(position, first + tubeSides / 2)).multiplyScalar(0.5);
      for (let side = 0; side <= tubeSides; side++) {
        const index = first + side;
        color.setXYZ(index, legColor.x, legColor.y, legColor.z);
        torsoPoint.fromBufferAttribute(position, index).applyMatrix4(inverseBody);
        const { x, z } = torsoPoint;
        if (z < profile[1].z || z >= profile[torsoRings - 1].z) continue;
        const row = torsoRings * Math.acos(1 - 2 * (z - start) / (end - start)) / Math.PI;
        const lower = THREE.MathUtils.clamp(Math.floor(row), 1, torsoRings - 2);
        const a = profile[lower], b = profile[lower + 1];
        // Rendered rings are joined by chords, so interpolate in their actual z positions.
        const along = (z - a.z) / (b.z - a.z);
        const width = lerp(a.width, b.width, along), depth = lerp(a.depth, b.depth, along);
        const across = x / width;
        const rise = ((torsoPoint.y - torsoOrigin) / scale + torsoOrigin - lerp(a.height, b.height, along)) / depth;
        const distance = Math.abs((Math.hypot(across, rise) - 1) * Math.min(width, depth));
        const normalWeight = fade * (1 - smoothstep(distance, normalStart, normalEnd));
        if (normalWeight <= 0) continue;
        const angle = Math.atan2(rise, across) * torsoSides / (Math.PI * 2) + torsoSides;
        const base = Math.floor(angle);
        const near = 1 + (lower - 1) * torsoSides, far = near + torsoSides;
        const coatWeight = front ? fade * (1 - smoothstep(distance, 0.016, 0.066)) : normalWeight;
        if (coatWeight > 0) {
          torsoSample(torsoColors, near, far, base % torsoSides, angle - base, along, coatColor);
          coatColor.lerpVectors(legColor, coatColor, coatWeight);
          color.setXYZ(index, coatColor.x, coatColor.y, coatColor.z);
        }
        torsoSample(torsoNormals, near, far, base % torsoSides, angle - base, along, torsoNormal);
        torsoNormal.y /= scale;
        torsoNormal.transformDirection(body.matrix);
        legNormal.fromBufferAttribute(normal, index);
        radial.fromBufferAttribute(position, index).sub(ringCenter);
        const currentOut = legNormal.dot(radial), torsoOut = torsoNormal.dot(radial);
        // On the inside of a flexed leg the torso can face away from the leg surface.
        const limit = torsoOut < 0 ? 0.8 * Math.max(0, currentOut) / (Math.max(0, currentOut) - torsoOut) : 1;
        legNormal.lerp(torsoNormal, Math.min(normalStrength * normalWeight, limit)).normalize();
        normal.setXYZ(index, legNormal.x, legNormal.y, legNormal.z);
      }
    }
    color.needsUpdate = true;
  }

  function shadeTailJoin() {
    const { position, normal, color } = tailGeometry.attributes;
    const { profile, start, end } = torsoSurface;
    const { clamp, lerp, smoothstep } = THREE.MathUtils;
    const scale = torso.scale.y;
    // Match the rump's coat and normal where the tail emerges, then fade to the tail's own surface.
    for (let ring = 0; ring <= 8; ring++) {
      const first = ring * (tubeSides + 1), fade = 1 - smoothstep(ring, 5, 8);
      ringCenter.fromBufferAttribute(position, first)
        .add(radial.fromBufferAttribute(position, first + tubeSides / 2)).multiplyScalar(0.5);
      for (let side = 0; side <= tubeSides; side++) {
        const index = first + side;
        torsoPoint.fromBufferAttribute(position, index).add(tail.position);
        const { x, y, z } = torsoPoint;
        const sampleZ = Math.max(z, profile[1].z);
        const row = torsoRings * Math.acos(1 - 2 * (sampleZ - start) / (end - start)) / Math.PI;
        const lower = clamp(Math.floor(row), 1, torsoRings - 2);
        const a = profile[lower], b = profile[lower + 1], along = (sampleZ - a.z) / (b.z - a.z);
        const width = lerp(a.width, b.width, along), depth = lerp(a.depth, b.depth, along);
        const across = x / width;
        const rise = ((y - torsoOrigin) / scale + torsoOrigin - lerp(a.height, b.height, along)) / depth;
        const angle = Math.atan2(rise, across) * torsoSides / (Math.PI * 2) + torsoSides;
        const base = Math.floor(angle), near = 1 + (lower - 1) * torsoSides, far = near + torsoSides;
        torsoSample(torsoNormals, near, far, base % torsoSides, angle - base, along, torsoNormal);
        torsoNormal.y /= scale;
        torsoNormal.normalize();
        const offset = (Math.hypot(across, rise) - 1) * Math.min(width, depth * scale);
        const gap = offset * Math.hypot(torsoNormal.x, torsoNormal.y) + (z - sampleZ) * torsoNormal.z;
        const weight = fade * (1 - smoothstep(gap, 0.01, 0.12));
        torsoSample(torsoColors, near, far, base % torsoSides, angle - base, along, coatColor);
        coatColor.lerpVectors(legColor, coatColor, weight);
        color.setXYZ(index, coatColor.x, coatColor.y, coatColor.z);
        legNormal.fromBufferAttribute(normal, index);
        radial.fromBufferAttribute(position, index).sub(ringCenter).normalize();
        const currentOut = Math.max(0, legNormal.dot(radial)), torsoOut = torsoNormal.dot(radial);
        const limit = torsoOut < 0 ? 0.9 * currentOut / (currentOut - torsoOut) : 1;
        legNormal.lerp(torsoNormal, Math.min(0.97 * weight, limit)).normalize();
        normal.setXYZ(index, legNormal.x, legNormal.y, legNormal.z);
      }
    }
    color.needsUpdate = true;
  }

  function writeRing(vertices, ring, depth, width) {
    for (let side = 0; side <= tubeSides; side++) {
      const [cos, sin] = ringProfile[side], a = cos * depth, b = sin * width;
      vertices.setXYZ(ring * (tubeSides + 1) + side,
        center.x + sideAxis.x * a + otherAxis.x * b,
        center.y + sideAxis.y * a + otherAxis.y * b,
        center.z + sideAxis.z * a + otherAxis.z * b);
    }
  }

  function finishTube(geometry, rings) {
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
    const normals = geometry.attributes.normal;
    for (let ring = 0; ring <= rings; ring++) {
      const first = ring * (tubeSides + 1), last = first + tubeSides;
      sideAxis.fromBufferAttribute(normals, first);
      otherAxis.fromBufferAttribute(normals, last);
      sideAxis.add(otherAxis).normalize();
      normals.setXYZ(first, sideAxis.x, sideAxis.y, sideAxis.z);
      normals.setXYZ(last, sideAxis.x, sideAxis.y, sideAxis.z);
    }
    normals.needsUpdate = true;
    // Raycasting also needs the current shape after the limb or tail bends.
    geometry.computeBoundingSphere();
  }

  const cat = species === 'cat';
  const tailHeight = cat ? 1.01 : 0.67, tailReach = cat ? 0.75 : 0.98;
  const tailTurnGain = cat ? 0.038 : 0.045, tailTurnLimit = cat ? 0.11 : 0.13;
  const restingTail = new THREE.CubicBezierCurve3(
    new THREE.Vector3(), new THREE.Vector3(0.04, 0, cat ? -0.33 : -0.29),
    new THREE.Vector3(cat ? 0.67 : 0.40, 0, cat ? -0.55 : -0.75),
    new THREE.Vector3(cat ? 0.66 : 0.59, 0, cat ? 0.30 : -0.70),
  );
  const tailCenters = Array.from({ length: 25 }, () => new THREE.Vector3());
  const standingTailCenters = cat ? tailCenters.map(() => new THREE.Vector3()) : null;
  const foldedTailCenters = cat ? tailCenters.map(() => new THREE.Vector3()) : null;
  const tailRadii = new Float64Array(tailCenters.length);
  const tailRoot = new THREE.Vector3(), tailRestPoint = new THREE.Vector3(), surfacePoint = new THREE.Vector3();
  const standingSegment = new THREE.Vector3(), foldedSegment = new THREE.Vector3();
  const segmentRotation = new THREE.Quaternion(), segmentBlend = new THREE.Quaternion();
  let tailTime = 0, tailPhase = 0, tailBend = 0, tailCurl = 0, tailTurnOffset = 0;
  function sampleTail(t) {
    const arc = t * 2.05, wave = tailPhase - t * 1.9;
    const sway = Math.sin(wave) * tailBend;
    // Keep the base nested in the rounded rump before the tail leaves the silhouette.
    const blend = Math.min(1, t / 0.32);
    const tuck = cat ? 0.034 : 0.043;
    const lift = tuck * (1 - blend * blend * (3 - 2 * blend));
    const freeTail = Math.max(0, (t - 0.18) / 0.82);
    center.set(sway * t * t + tailTurnOffset * freeTail ** 3,
      tailHeight * t * (0.12 + 0.88 * t) - lift, -tailReach * Math.sin(arc));
    tangent.set(2 * t * sway - 1.9 * Math.cos(wave) * tailBend * t * t + 3 * tailTurnOffset * freeTail ** 2 / 0.82,
      tailHeight * (0.12 + 1.76 * t) + tuck * 6 * blend * (1 - blend) / 0.32,
      -2.05 * tailReach * Math.cos(arc));
    const tip = 1 - THREE.MathUtils.smoothstep(t, 0.84, 1);
    return (cat ? 0.112 : 0.139) * (1 - 0.64 * t) * Math.sqrt(tip);
  }

  function uncurlCatTail(curl) {
    tailCenters[0].copy(standingTailCenters[0]);
    for (let ring = 1; ring < tailCenters.length; ring++) {
      standingSegment.subVectors(standingTailCenters[ring], standingTailCenters[ring - 1]);
      foldedSegment.subVectors(foldedTailCenters[ring], foldedTailCenters[ring - 1]);
      const standingLength = standingSegment.length(), foldedLength = foldedSegment.length();
      standingSegment.divideScalar(standingLength);
      foldedSegment.divideScalar(foldedLength);
      segmentRotation.setFromUnitVectors(standingSegment, foldedSegment);
      segmentBlend.identity().slerp(segmentRotation, curl);
      const length = THREE.MathUtils.lerp(standingLength, foldedLength, curl);
      tailCenters[ring].copy(tailCenters[ring - 1]).addScaledVector(standingSegment.applyQuaternion(segmentBlend), length);
    }
  }

  function bendTail(sitting) {
    const vertices = tailGeometry.attributes.position;
    if (sitting > 0) {
      const uncurl = cat && sitting < 1;
      tailRoot.copy(tail.position).applyMatrix4(body.matrix);
      for (let ring = 0; ring <= 24; ring++) {
        const t = ring / 24;
        const radius = sampleTail(t);
        restingTail.getPoint(t, tailRestPoint).add(tailRoot);
        tailRestPoint.x += tailBend * 0.20 * t * t * Math.sin(tailPhase - t);
        surfacePoint.copy(tailRestPoint).applyQuaternion(group.quaternion).add(group.position);
        const support = supportHeight(surfacePoint.x, surfacePoint.z) - group.position.y;
        tailRestPoint.y = THREE.MathUtils.lerp(tailRoot.y, support + radius + 0.035,
          THREE.MathUtils.smoothstep(t, 0, 0.86));
        tailRestPoint.applyMatrix4(inverseBody).sub(tail.position);
        const rootBlend = THREE.MathUtils.smoothstep(t, 0, 0.24);
        if (uncurl) {
          standingTailCenters[ring].copy(center);
          foldedTailCenters[ring].copy(center).lerp(tailRestPoint, rootBlend);
        } else {
          tailCenters[ring].copy(center).lerp(tailRestPoint, sitting * rootBlend);
        }
        tailRadii[ring] = radius;
      }
      // Turn each segment towards its folded direction without collapsing it.
      if (uncurl) uncurlCatTail(sitting);
    }
    for (let ring = 0; ring <= 24; ring++) {
      let radius;
      if (sitting > 0) {
        center.copy(tailCenters[ring]);
        tangent.subVectors(tailCenters[Math.min(ring + 1, 24)], tailCenters[Math.max(ring - 1, 0)]);
        radius = tailRadii[ring];
      } else radius = sampleTail(ring / 24);
      tangent.normalize();
      sideAxis.crossVectors(tangent, lateral).normalize();
      otherAxis.crossVectors(tangent, sideAxis).normalize();
      // A slight flare carries the rounded rump into the taper at the base.
      const rootFlare = 1 - THREE.MathUtils.smoothstep(ring / 24, 0.12, 0.31);
      writeRing(vertices, ring, radius + 0.011 * rootFlare, radius + 0.024 * rootFlare);
    }
    finishTube(tailGeometry, 24);
    shadeTailJoin();
  }

  const hipSide = 0.205, rearHipZ = -0.47;
  const gait = createPawGait(supportHeight), hip = new THREE.Vector3(), foot = new THREE.Vector3();
  const supportedPaws = [{}, {}, {}, {}];
  const shoreDrops = [0, 0, 0, 0];
  const direction = new THREE.Vector3(), bend = new THREE.Vector3();
  const ankle = new THREE.Vector3(), upperControl = new THREE.Vector3(), lowerControl = new THREE.Vector3();
  const upperSlope = new THREE.Vector3(), middleSlope = new THREE.Vector3(), lowerSlope = new THREE.Vector3();
  const pawForward = new THREE.Vector3(), pawSide = new THREE.Vector3();
  const groundUp = new THREE.Vector3(), pawUp = new THREE.Vector3(), footCenter = new THREE.Vector3();
  const solePoints = stoneHeightAt && Array.from({ length: solePole + 1 }, () => new THREE.Vector3());
  let lastPoseTime = 0, yawCorrection = 0, paws = gait.paws;
  let steeringLook = 0, interactionLook = 0, affection = 0, attention = 0;
  let inclineState = null, inclineHeight = 0, inclinePitch = 0, inclineRoll = 0;
  let balanceState = null, previousYaw = 0;
  let previousPoseMode = '', pursuit = null;
  let sitTurnSupport = false, stoppedTurnSupport = 0;
  let balanceX = 0, balanceZ = 0;
  const pivotLoad = new THREE.Vector3();

  function settleRump(sitting) {
    if (!sitting) return;
    const { position } = torso.geometry.attributes;
    let lowest = Infinity;
    for (let ring = 9; ring <= 19; ring += 2) {
      for (const side of [18, 21, 24]) {
        surfacePoint.fromBufferAttribute(position, 1 + (ring - 1) * torsoSides + side);
        surfacePoint.y = torso.position.y + surfacePoint.y * torso.scale.y;
        surfacePoint.applyMatrix4(body.matrix).applyQuaternion(group.quaternion).add(group.position);
        lowest = Math.min(lowest, surfacePoint.y - supportHeight(surfacePoint.x, surfacePoint.z));
      }
    }
    body.position.y += sitting * THREE.MathUtils.clamp(0.052 - lowest, -0.085, 0.18);
    body.updateMatrix();
  }

  function supportWeight(paw, time, liftedWeight) {
    if (!paw.swing) return paw.planted ? 1 : liftedWeight;
    const phase = THREE.MathUtils.clamp((time - paw.swing.time) / paw.swing.duration, 0, 1);
    return 1 - (1 - liftedWeight) * Math.sin(Math.PI * phase) ** 2;
  }

  function bodyHeading(state, paws, elapsed, reducedMotion) {
    if (elapsed < 0 || balanceState !== state) {
      yawCorrection = 0;
      sitTurnSupport = false;
      stoppedTurnSupport = 0;
    }
    const dt = Math.max(0, elapsed);
    const turn = balanceState === state ? state.yaw - previousYaw : 0;
    const logicalStep = Math.atan2(Math.sin(turn), Math.cos(turn));
    const fetching = state.mode?.startsWith('fetch');
    // Stay supported by the paws while finishing a released turn or preparing to sit.
    const brakingTurn = state.mode === 'idle' && state.manualBrake && paws.some(paw => !paw.planted);
    const preparingToSit = state.mode === 'sit' && state.sitting < 0.075
      && (state.manualBrake || paws.some(paw => !paw.planted));
    sitTurnSupport = preparingToSit && (sitTurnSupport || (dt > 0 && Math.abs(logicalStep) > 0.18 * dt));
    const trackingFeet = state.target || state.speed > 0.08 || sitTurnSupport;
    if (brakingTurn) stoppedTurnSupport = 1;
    else if (state.mode === 'idle' && !trackingFeet && !state.calling) {
      // The last planted steps still support the body after the input brake ends.
      stoppedTurnSupport *= Math.exp(-12 * dt);
      if (stoppedTurnSupport < 0.002) stoppedTurnSupport = 0;
    } else stoppedTurnSupport = 0;
    let target = 0;
    if (trackingFeet || stoppedTurnSupport) {
      let dot = 0, cross = 0;
      paws.forEach((paw, index) => {
        const leg = legs[index], side = leg.side * 0.27, fore = leg.front ? 0.49 : -0.49;
        const dx = paw.x - state.x, dz = paw.z - state.z;
        const weight = fetching ? (paw.planted ? 1 : 0.35) : supportWeight(paw, state.time, 0.35);
        dot += (dx * side + dz * fore) * weight;
        cross += (dx * fore - dz * side) * weight;
      });
      const difference = Math.atan2(cross, dot) - state.yaw;
      const headingGap = Math.atan2(Math.sin(difference), Math.cos(difference));
      const { clamp, lerp, smoothstep } = THREE.MathUtils;
      let headingLimit = 0.24;
      if (!reducedMotion && state.mode === 'walk' && state.target && dt > 0 && Math.abs(headingGap) > headingLimit) {
        const bank = -Math.min(...shoreDrops);
        const turnLoad = smoothstep(Math.abs(logicalStep) / dt, 1.2, 2.8)
          * (1 - smoothstep(state.speed, 0.015, 0.05)) * smoothstep(bank, 0.02, 0.055);
        if (turnLoad > 0) {
          const ordinaryHeading = state.yaw + clamp(headingGap, -headingLimit, headingLimit);
          const sin = Math.sin(ordinaryHeading), cos = Math.cos(ordinaryHeading);
          let rearReach = 0;
          for (let i = 2; i < legs.length; i++) {
            const paw = paws[i];
            const dx = paw.x - state.x, dz = paw.z - state.z;
            const across = dx * cos - dz * sin - legs[i].side * hipSide;
            const back = dx * sin + dz * cos - rearHipZ;
            rearReach = Math.max(rearReach, Math.hypot(across, back) * supportWeight(paw, state.time, 0.72));
          }
          // Keep following the hind paws when the next stance cannot yet catch up to the turn.
          headingLimit = lerp(headingLimit, 0.43, turnLoad * smoothstep(rearReach, 0.24, 0.35));
        }
      }
      target = clamp(headingGap, -headingLimit, headingLimit) * (trackingFeet ? 1 : stoppedTurnSupport);
    }
    const adjustment = (target - yawCorrection) * (1 - Math.exp(-10 * dt));
    // Prevent a change of supporting paw from whipping the torso around faster than the turn.
    const limit = Math.max(Math.abs(logicalStep), 3.24 * dt);
    yawCorrection += fetching ? adjustment : THREE.MathUtils.clamp(adjustment, -limit - logicalStep, limit - logicalStep);
    return state.yaw + yawCorrection;
  }

  function easePursuitHeading(state, heading, elapsed, resetPose) {
    const dt = Math.max(0, elapsed);
    if (resetPose || state.mode !== 'fetchOut') pursuit = null;
    else if (previousPoseMode === 'fetchThrow') pursuit = { startedAt: state.time - dt, heading: group.rotation.y };
    previousPoseMode = state.mode;
    if (!pursuit) return heading;
    // Ease the torso into the chase while the legs keep their existing world-space anchors.
    const remaining = 1 - THREE.MathUtils.smoothstep(state.time - pursuit.startedAt, 0.12, 0.34);
    if (!remaining) {
      pursuit = null;
      return heading;
    }
    const turn = heading - pursuit.heading;
    const lag = Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.exp(-15 * dt);
    pursuit.heading = heading - lag;
    return heading - lag * remaining;
  }

  function balanceBodyDuringTurn(state, sin, cos, elapsed, reducedMotion) {
    if (balanceState !== state || elapsed < 0) {
      balanceX = balanceZ = 0;
      pivotLoad.set(0, 0, 0);
      previousYaw = state.yaw;
      balanceState = state;
    }
    const yawChange = state.yaw - previousYaw;
    previousYaw = state.yaw;
    const turn = Math.abs(Math.atan2(Math.sin(yawChange), Math.cos(yawChange)));
    let x = 0, z = 0;
    if (state.mode === 'walk' && state.target && elapsed > 0 && turn > 0.95 * elapsed) {
      let totalWeight = 0;
      for (let i = 0; i < legs.length; i++) {
        const leg = legs[i], paw = paws[i];
        const dx = paw.x - state.x, dz = paw.z - state.z;
        // Use the shoulder pair to lead the turn and give planted paws more say.
        const weight = (leg.front ? 2 : 1) * (paw.planted ? 1 : 0.48);
        x += (cos * dx - sin * dz - leg.side * 0.27) * weight;
        z += (sin * dx + cos * dz - (leg.front ? 0.49 : -0.49)) * weight;
        totalWeight += weight;
      }
      const scale = Math.max(totalWeight, Math.hypot(x, z) / 0.075);
      x /= scale;
      z /= scale;
    }
    const blend = 1 - Math.exp(-16 * Math.max(0, elapsed));
    balanceX = THREE.MathUtils.lerp(balanceX, x, blend);
    balanceZ = THREE.MathUtils.lerp(balanceZ, z, blend);

    const { lerp, smoothstep } = THREE.MathUtils;
    let loadX = 0, loadY = 0, loadZ = 0;
    const shoreDelivery = state.mode === 'fetchDeliver' && !state.fetchBraced && shoreDrops.some(drop => drop < -0.035);
    if (!reducedMotion && shoreDelivery && elapsed > 0) {
      // Compress the stance slightly while the planted legs support the slow turn on the bank.
      const pivot = smoothstep(turn / elapsed, 0.15, 1.65) * (1 - smoothstep(state.speed, 0.035, 0.12));
      loadY = -0.026 * pivot;
    } else if (!reducedMotion && state.calling && state.mode === 'idle' && elapsed > 0) {
      // A frame can miss most of a short step. Make the load transfer subtler at that cadence.
      const motionScale = 1 - 0.55 * smoothstep(elapsed, 0.050, 0.100);
      const pivot = motionScale * smoothstep(turn / elapsed, 0.18, 1.10) * (1 - smoothstep(state.speed, 0.04, 0.12));
      if (pivot > 0) {
        let allX = 0, allZ = 0, supportedX = 0, supportedZ = 0, totalWeight = 0;
        for (const paw of paws) {
          const dx = paw.x - state.x, dz = paw.z - state.z;
          // Transfer load as the paw starts to swing, before it reaches the top of the step.
          const weight = supportWeight(paw, state.time + 0.026, 0.08);
          allX += dx;
          allZ += dz;
          supportedX += dx * weight;
          supportedZ += dz * weight;
          totalWeight += weight;
        }
        const shiftX = supportedX / totalWeight - allX / paws.length;
        const shiftZ = supportedZ / totalWeight - allZ / paws.length;
        const scale = pivot * Math.min(0.35, 0.052 / Math.max(0.052, Math.hypot(shiftX, shiftZ)));
        loadX = (cos * shiftX - sin * shiftZ) * scale;
        loadZ = (sin * shiftX + cos * shiftZ) * scale;
        loadY = -(cat ? 0.024 : 0.028) * pivot * Math.min(1, paws.length - totalWeight);
      }
    } else if (!reducedMotion && elapsed > 0 && (state.mode === 'walk' || state.manualBrake)) {
      const slowTurn = smoothstep(turn / elapsed, 0.18, 1.4) * (1 - smoothstep(state.speed, 0.035, 0.13));
      if (slowTurn > 0) {
        const foreDrop = Math.max(
          -shoreDrops[0] * supportWeight(paws[0], state.time, 0.2),
          -shoreDrops[1] * supportWeight(paws[1], state.time, 0.2),
        );
        // Yield over the loaded downhill forepaw while drawing the next step under the body.
        loadY = -0.032 * slowTurn * smoothstep(foreDrop, 0.022, 0.084);
      }
    }
    if (reducedMotion) pivotLoad.set(0, 0, 0);
    else {
      const follow = 1 - Math.exp(-22 * Math.max(0, elapsed));
      pivotLoad.set(lerp(pivotLoad.x, loadX, follow), lerp(pivotLoad.y, loadY, follow), lerp(pivotLoad.z, loadZ, follow));
      if (!loadX && !loadY && !loadZ && pivotLoad.lengthSq() < 1e-10) pivotLoad.set(0, 0, 0);
    }
  }

  function sampleStoneContact(vertices, first, paw, lift) {
    lift.fill(0);
    if (!stoneHeightAt.contains(paw.x, paw.z, 0.20)) return;
    for (let i = 0; i <= solePole; i++) {
      const index = first + i + Math.floor(i / tubeSides);
      const point = solePoints[i].fromBufferAttribute(vertices, index)
        .applyQuaternion(group.quaternion).add(group.position);
      lift[i] = Math.max(0, (stoneHeightAt(point.x, point.z) ?? -Infinity) - point.y);
    }
    const centerLimit = lift[solePole] + 0.0025;
    // A narrow bevel can rise between the pad's vertices. Share that
    // correction along the nearest face. The center of the pad yields less
    // than the rim so the side on grass can still take the pet's weight.
    for (const [a, b, c] of soleFaces) {
      const pa = solePoints[a], pb = solePoints[b], pc = solePoints[c];
      const centerFace = c === solePole;
      const samples = centerFace ? soleCenterSamples : soleSamples;
      const flexibility = centerFace ? 0.22 : 1;
      for (const [u, v, w] of samples) {
        const x = u * pa.x + v * pb.x + w * pc.x;
        const z = u * pa.z + v * pb.z + w * pc.z;
        const y = u * (pa.y + lift[a]) + v * (pb.y + lift[b]) + w * (pc.y + lift[c]);
        const shortage = (stoneHeightAt(x, z) ?? -Infinity) - y - 0.0018;
        if (shortage <= 0) continue;
        const flex = w * flexibility;
        const rimWeight = u * u + v * v;
        const thirdLift = shortage * flex / (rimWeight + w * flex);
        const applied = centerFace ? Math.min(thirdLift, centerLimit - lift[c]) : thirdLift;
        const rimLift = (shortage - w * applied) / rimWeight;
        // The pavers are less than five centimeters above the grass.
        lift[a] = Math.min(0.05, lift[a] + rimLift * u);
        lift[b] = Math.min(0.05, lift[b] + rimLift * v);
        lift[c] = Math.min(0.05, lift[c] + applied);
      }
    }
  }

  function conformSoleToStone(vertices, paw, contact) {
    if (!contact) return;
    const stride = tubeSides + 1, first = vertices.count - 3 * stride;
    const { lift } = contact;
    if (contact.x !== paw.x || contact.y !== paw.y || contact.z !== paw.z || contact.yaw !== paw.yaw) {
      sampleStoneContact(vertices, first, paw, lift);
      Object.assign(contact, { x: paw.x, y: paw.y, z: paw.z, yaw: paw.yaw });
    }
    // Keep each ring's duplicated seam and the sole's shared center together.
    for (let i = first; i < vertices.count; i++) {
      const ring = Math.floor((i - first) / stride), side = (i - first) % stride;
      const correction = lift[Math.min(ring * tubeSides + side % tubeSides, solePole)];
      if (correction > 0) vertices.setY(i, vertices.getY(i) + correction);
    }
  }

  function bendLeg(leg, yaw, paw, sitting) {
    const geometry = leg.skin.geometry, vertices = geometry.attributes.position;
    const sin = Math.sin(yaw), cos = Math.cos(yaw);
    pawForward.set(sin, 0, cos);
    pawForward.addScaledVector(pawUp, -pawForward.dot(pawUp)).normalize();
    pawSide.crossVectors(pawUp, pawForward).normalize();
    // Tilt around the planted sole, so the contact point stays fixed as the body turns.
    footCenter.copy(foot).addScaledVector(pawUp, PAW_SOLE_OFFSET);
    footCenter.y -= PAW_SOLE_OFFSET;
    ankle.copy(footCenter).addScaledVector(pawForward, -0.021).addScaledVector(pawUp, 0.112);
    direction.subVectors(ankle, hip);
    const reach = direction.length();
    direction.normalize();
    const sign = leg.front ? 1 : -1;
    bend.copy(forward).multiplyScalar(sign).addScaledVector(direction, -sign * direction.z).normalize();
    upperControl.copy(hip).lerp(ankle, 0.42).addScaledVector(bend, THREE.MathUtils.clamp(0.25 - reach * 0.17, 0.09, 0.16));
    const fold = leg.front ? 0 : sitting;
    upperControl.z += 0.40 * fold;
    lowerControl.copy(ankle).addScaledVector(pawUp, 0.134);
    upperSlope.subVectors(upperControl, hip);
    middleSlope.subVectors(lowerControl, upperControl);
    lowerSlope.subVectors(ankle, lowerControl);

    for (let ring = 0; ring <= limbRings; ring++) {
      const t = ring / limbRings, u = 1 - t;
      center.copy(hip).multiplyScalar(u ** 3).addScaledVector(upperControl, 3 * t * u * u)
        .addScaledVector(lowerControl, 3 * t * t * u).addScaledVector(ankle, t ** 3);
      tangent.copy(upperSlope).multiplyScalar(3 * u * u).addScaledVector(middleSlope, 6 * u * t)
        .addScaledVector(lowerSlope, 3 * t * t);
      if (fold > 0) {
        // Stifle forward, hock back. The ends of the curve stay on the hip
        // and ankle as the thigh folds outward under the seated body.
        const phase = Math.PI * t, arc = Math.sin(phase) ** 2;
        const twist = Math.sin(2 * phase);
        const across = (cat ? 0.086 : 0.103) * leg.side;
        const stifleBend = 0.09045;
        const curve = 0.0369 + stifleBend * twist;
        const arcRate = Math.PI * twist;
        center.x += fold * arc * across;
        center.z += fold * arc * curve;
        // Use the derivative of the deformed curve for the ring's orientation.
        tangent.x += fold * arcRate * across;
        tangent.z += fold * (arcRate * curve + arc * 2 * Math.PI * stifleBend * Math.cos(2 * phase));
      }
      tangent.normalize();
      sideAxis.crossVectors(tangent, pawSide).normalize();
      otherAxis.crossVectors(tangent, sideAxis).normalize();
      const upper = THREE.MathUtils.lerp(0.055, leg.front ? 0.112 : 0.137, THREE.MathUtils.smoothstep(t, 0, 0.30));
      const thigh = fold * (cat ? 0.030 : 0.039) * THREE.MathUtils.smoothstep(t, 0.08, 0.32)
        * (1 - THREE.MathUtils.smoothstep(t, 0.38, 0.68));
      const radius = THREE.MathUtils.lerp(upper, 0.072, THREE.MathUtils.smoothstep(t, 0.28, 0.94)) + thigh;
      const compression = 0.18 * fold * Math.sin(Math.PI * t) ** 0.7;
      writeRing(vertices, ring, radius * (1 - compression), radius);
    }
    sideAxis.copy(pawForward);
    otherAxis.copy(pawSide).negate();
    pawRings.forEach(([height, width, depth, forwardOffset], index) => {
      center.copy(footCenter).addScaledVector(pawForward, forwardOffset).addScaledVector(pawUp, height);
      writeRing(vertices, limbRings + 1 + index, depth, width);
    });
    conformSoleToStone(vertices, paw, leg.stoneContact);
    finishTube(geometry, legRings);
    shadeLegJoin(geometry, leg.front);
  }

  function update(state, reducedMotion = false) {
    const ground = petGroundHeight(state.x, state.z);
    const elapsed = state.time - lastPoseTime;
    const resetPose = balanceState !== state || elapsed < 0;
    if (resetPose) affection = attention = interactionLook = 0;
    const responseBlend = 1 - Math.exp(-12 * Math.max(0, elapsed));
    affection = THREE.MathUtils.lerp(affection, state.affection, responseBlend);
    attention = THREE.MathUtils.lerp(attention, state.attention ?? 0, responseBlend);
    paws = state.paws ?? gait.update(state);
    if (supportHeight !== petGroundHeight && (state.paws || supportUp)) {
      // Render the same foot plan on the actual support, including the garden path stones.
      for (let i = 0; i < paws.length; i++) {
        const paw = paws[i];
        const supportOffset = supportHeight(paw.x, paw.z) - petGroundHeight(paw.x, paw.z);
        if (state.paws) Object.assign(supportedPaws[i], paw, { y: paw.y + supportOffset });
        if (supportUp) shoreDrops[i] = Math.min(0, supportOffset + 0.008);
      }
      if (state.paws) paws = supportedPaws;
    }
    if (supportUp) {
      const [frontLeft, frontRight, rearLeft, rearRight] = shoreDrops;
      const front = (frontLeft + frontRight) / 2, rear = (rearLeft + rearRight) / 2;
      const left = (frontLeft + rearLeft) / 2, right = (frontRight + rearRight) / 2;
      const meanDrop = (front + rear) / 2;
      // Lower promptly as the paws enter the slope, then ease back up as they return to the grass.
      const rate = meanDrop < inclineHeight ? 22 : 9;
      const blend = inclineState === state && elapsed >= 0 ? 1 - Math.exp(-rate * elapsed) : 1;
      inclineHeight = THREE.MathUtils.lerp(inclineHeight, Math.max(-0.2, meanDrop), blend);
      inclinePitch = THREE.MathUtils.lerp(inclinePitch, THREE.MathUtils.clamp(Math.atan2(rear - front, 0.98), -0.32, 0.32), blend);
      inclineRoll = THREE.MathUtils.lerp(inclineRoll, THREE.MathUtils.clamp(Math.atan2(right - left, 0.54), -0.24, 0.24), blend);
      inclineState = state;
    }
    const previousHeading = group.rotation.y;
    const heading = easePursuitHeading(state, bodyHeading(state, paws, elapsed, reducedMotion), elapsed, resetPose);
    if (resetPose || reducedMotion || state.mode?.startsWith('fetch')) steeringLook = 0;
    lastPoseTime = state.time;
    const sin = Math.sin(heading), cos = Math.cos(heading);
    group.position.set(state.x, ground, state.z);
    group.rotation.y = heading;
    const decorative = reducedMotion ? 0 : 1;
    const breath = Math.sin(state.time * 2.3) * 0.008 * decorative;
    const stride = Math.min(1, state.speed / 1.6);
    const dip = state.fetchDip ?? 0;
    const upright = 1 - dip;
    const sitting = THREE.MathUtils.smoothstep(state.sitting, 0.005, 0.995);
    const seatedPitch = (cat ? 0.37 : 0.35) * sitting;
    balanceBodyDuringTurn(state, sin, cos, elapsed, reducedMotion);
    body.position.x = balanceX + pivotLoad.x;
    body.position.z = balanceZ + pivotLoad.z + (cat ? 0.224 : 0.216) * sitting;
    body.position.y = breath * upright - 0.145 * sitting - 0.1 * dip + pivotLoad.y +
      0.014 * Math.cos(state.distance * Math.PI * 4 / 0.95) * stride * decorative + inclineHeight * upright;
    body.rotation.x = -seatedPitch + 0.026 * stride + 0.19 * dip + inclinePitch * upright + pivotLoad.z * 0.65;
    body.rotation.z = inclineRoll * upright - pivotLoad.x * 0.82;
    torso.scale.y = 1 + breath * (0.35 / 0.36);
    body.updateMatrix();
    settleRump(sitting);
    inverseBody.copy(body.matrix).invert();
    let steeringTarget = 0, callLook = 0;
    if (!reducedMotion && state.mode === 'walk' && state.target) {
      const direction = Math.atan2(state.target.x - state.x, state.target.z - state.z);
      const turn = direction - state.yaw;
      const toward = direction - heading;
      steeringTarget = THREE.MathUtils.clamp(Math.atan2(Math.sin(turn), Math.cos(turn)) * 0.55, -0.35, 0.35);
      callLook = attention * THREE.MathUtils.clamp(Math.atan2(Math.sin(toward), Math.cos(toward)), -0.36, 0.36);
    }
    steeringLook += (steeringTarget - steeringLook) * (1 - Math.exp(-14 * Math.max(0, elapsed)));
    const { clamp, smoothstep } = THREE.MathUtils;
    const call = state.callGesture;
    let listening = 0, earTurn = 0, callerSide = 0, lookTarget = 0;
    if (!reducedMotion && call) {
      const age = state.time - call.heardAt;
      const listenTime = call.hearingUntil - call.heardAt;
      const releaseStart = Math.max(0.10, listenTime * 0.62);
      const releaseEnd = Math.max(0.31, listenTime + 0.10);
      listening = smoothstep(age, 0, 0.08) * (1 - smoothstep(age, releaseStart, releaseEnd));
      const bearing = call.bearing ?? (state.target
        ? Math.atan2(state.target.x - state.x, state.target.z - state.z) : null);
      if (bearing !== null) {
        const turn = bearing - heading;
        earTurn = Math.atan2(Math.sin(turn), Math.cos(turn));
        callerSide = Math.sin(turn);
      }
      // Hold the caller's gaze through the last paw placements and let it fall away after arriving.
      const hold = call.arrivedAt === null ? 0.84 : 1 - smoothstep(state.time - call.arrivedAt, 0.44, 1.30);
      if (!state.target && call.bearing !== null) lookTarget = clamp(earTurn, -0.46, 0.46) * hold;
      if (state.target) lookTarget = callerSide * listening * 0.48;
    }
    let comfort = 0, touchTurn = 0, earNotice = 0, touchLean = 0;
    if (!reducedMotion && Number.isFinite(state.petAt)) {
      const age = state.time - state.petAt;
      const touch = state.petGesture;
      const directed = Number.isFinite(touch?.bearing);
      if (directed) {
        // A viewer directly behind the pet should not make the response flip sides.
        touchTurn = clamp(Math.sin(touch.bearing - heading), -0.92, 0.92);
        earNotice = smoothstep(age, 0.015, 0.11) * (1 - smoothstep(age, 0.23, 0.55));
        const notice = smoothstep(age, 0.045, 0.23) * (1 - smoothstep(age, 0.61, 1.18));
        lookTarget = clamp(touchTurn * 0.55, -0.39, 0.39) * notice;
        touchLean = -0.12 * touchTurn * notice;
      }
      // Notice the touch right away, then relax the eyelids when the paws have settled.
      const settledAt = touch ? touch.settledAt : state.petAt;
      if (Number.isFinite(settledAt)) {
        const steadyAge = state.time - settledAt;
        comfort = smoothstep(steadyAge, directed ? 0.14 : 0.045, directed ? 0.31 : 0.22)
          * (1 - smoothstep(steadyAge, 0.52, 0.90));
      }
    }
    let deliveryEyeTurn = 0;
    if (!reducedMotion && state.mode === 'idle' && Number.isFinite(state.deliveryBearing)) {
      const age = state.time - state.ball.deliveredAt;
      if (age < 1.10 && state.speed < 0.08 && paws.every(paw => paw.planted)) {
        // Let the eyes move before the head. A viewer behind the pet gets a side glance.
        const side = Math.sin(state.deliveryBearing - heading);
        const easeOut = 1 - smoothstep(age, 0.46, 1.10);
        lookTarget = side * 0.43 * smoothstep(age, 0.09, 0.32) * easeOut;
        deliveryEyeTurn = side * 0.15 * smoothstep(age, 0.02, 0.16) * easeOut;
      }
    }
    // Blend out the glance when the player takes over before the pet finishes turning.
    interactionLook = reducedMotion ? 0 : THREE.MathUtils.lerp(interactionLook, lookTarget, responseBlend);
    const routeGlance = clamp(steeringLook * (1 - attention) + callLook, -0.35, 0.35);
    const glance = clamp(routeGlance * (1 - listening) + interactionLook, -0.48, 0.48);
    // Apply contact reach to this frame's pose, including the sideways offset.
    head.position.set(0, 1.08 - dip * (species === 'dog' ? 0.112 : 0.209),
      0.65 + dip * (species === 'dog' ? -0.023 : 0.077));
    head.rotation.y = (glance + Math.sin(state.time * 0.7) * 0.07 * decorative * (1 - Math.min(1, state.speed))) * upright;
    head.rotation.x = (-affection * 0.12 - attention * 0.17 - listening * 0.08 + Math.sin(state.time * 1.2) * 0.025 * decorative) * upright
      + 0.76 * dip + seatedPitch * 0.89 - pivotLoad.z * 0.26;
    // Keep the gaze steadier than the shoulders during the shift.
    head.rotation.z = (affection * 0.10 + comfort * 0.055 + touchLean) * upright + pivotLoad.x * 0.32;
    // Carry the ball below the nose. Return to the ground-contact socket while braced.
    const holdingBall = smoothstep(state.ball?.gripBlend ?? 0, 0.75, 1);
    grip.position.y = gripContactY - 0.050 * holdingBall * (1 - smoothstep(dip, 0.35, 0.82));
    meetRestingBall(state, dip);
    let opening = state.fetchRecovery && !reducedMotion ? jawOpening * Math.exp(-16 * Math.max(0, elapsed)) : 0;
    if (!reducedMotion && state.ball?.visible && (state.mode === 'fetchPickup' || state.mode === 'fetchBack' || state.mode === 'fetchDeliver')) {
      const gripWeight = state.ball.gripBlend;
      const hold = 0.26 * smoothstep(gripWeight, 0.05, 0.93);
      opening = hold;
      if (state.fetchBraced && state.mode === 'fetchPickup') {
        const reach = smoothstep(dip, 0.31, 0.89) * (1 - smoothstep(gripWeight, 0.06, 0.88));
        opening += (0.94 - hold) * reach;
      } else if (state.fetchBraced && state.mode === 'fetchDeliver') {
        opening += (0.72 - hold) * smoothstep(dip, 0.61, 0.99);
      }
    }
    if (opening !== jawOpening) {
      jawOpening = opening;
      face.setJaw(opening);
      aperture.visible = opening > 0.015;
      apertureMaterial.opacity = opening;
    }
    let eyeTurn = glance * 0.59, eyeTilt = 0;
    if (deliveryEyeTurn) eyeTurn = clamp(glance * 0.36 + deliveryEyeTurn, -0.23, 0.23);
    const trackedBall = state.ball;
    if (!reducedMotion && trackedBall?.visible && !trackedBall.carried && trackedBall.gripBlend <= 0.45 &&
        state.mode.startsWith('fetch')) {
      const { x, y, z } = trackedBall;
      const height = state.mode === 'fetchThrow' ? y : ballSupportHeight(x, z) + PET_BALL_RADIUS;
      head.worldToLocal(eyesTarget.set(x, height, z));
      if (eyesTarget.z > 0.08) {
        eyeTurn = THREE.MathUtils.clamp(Math.atan2(eyesTarget.x, eyesTarget.z) * 0.55, -0.23, 0.23);
        eyeTilt = THREE.MathUtils.clamp(-Math.atan2(eyesTarget.y, Math.hypot(eyesTarget.x, eyesTarget.z)) * 0.52, -0.14, 0.19);
      }
    }
    if (resetPose || reducedMotion) gazeYaw = gazePitch = 0;
    else {
      const settle = 1 - Math.exp(-15 * Math.max(0, elapsed));
      gazeYaw = THREE.MathUtils.lerp(gazeYaw, eyeTurn, settle);
      gazePitch = THREE.MathUtils.lerp(gazePitch, eyeTilt, settle);
    }
    const blinkPhase = state.time % 4.7;
    const blink = reducedMotion ? 1 : blinkPhase < 0.16 ? Math.max(0.08, Math.abs(blinkPhase - 0.08) / 0.08) : 1;
    for (const { eye, lid, globe, side } of eyes) {
      lid.visible = comfort > 0.91;
      eye.visible = !lid.visible;
      eye.scale.y = Math.min(blink, 1 - 0.91 * comfort);
      globe.rotation.set(gazePitch, gazeYaw - side * 0.20, 0);
    }
    ears.forEach((ear, i) => {
      const nearer = touchTurn * (i ? 1 : -1) > 0;
      const turnTowardTouch = touchTurn * earNotice * (cat ? 0.32 : 0.21) * (nearer ? 1 : 0.42);
      const hearsFirst = callerSide * (i ? 1 : -1) > 0;
      const turnTowardCall = callerSide * listening * (cat ? 0.34 : 0.25) * (hearsFirst ? 1 : 0.55);
      ear.rotation.z = (i ? -1 : 1) * (0.1 + 0.025 * Math.sin(state.time * 1.8 + i) * decorative);
      ear.rotation.x = affection * 0.15 - attention * 0.23 + comfort * 0.10 - listening * (cat ? 0.18 : 0.13)
        - earNotice * Math.abs(touchTurn) * (nearer ? 0.10 : 0.032);
      ear.rotation.y = turnTowardCall + turnTowardTouch;
    });
    tailPhase += Math.max(0, state.time - tailTime) * (2.3 + affection * 5.1);
    tailTime = state.time;
    tailBend = (0.075 + affection * 0.19) * decorative;
    if (resetPose || reducedMotion) tailTurnOffset = 0;
    else if (elapsed > 0) {
      const steppingTurn = state.mode === 'walk' || state.calling && state.mode === 'idle';
      const turn = heading - previousHeading;
      const turnRate = clamp(Math.atan2(Math.sin(turn), Math.cos(turn)) / elapsed, -3.24, 3.24);
      // In body coordinates the rearward tip lags on the side the nose is turning toward.
      const targetOffset = steppingTurn ? clamp(turnRate * tailTurnGain, -tailTurnLimit, tailTurnLimit) : 0;
      tailTurnOffset = THREE.MathUtils.damp(tailTurnOffset, targetOffset, targetOffset ? 12 : 16, elapsed);
      if (!targetOffset && Math.abs(tailTurnOffset) < 0.0001) tailTurnOffset = 0;
    }
    // The rump leads when rising. Let the curved tail uncurl behind it.
    if (resetPose || (reducedMotion && !cat) || sitting >= tailCurl) tailCurl = sitting;
    else {
      const uncurlRate = cat ? (reducedMotion ? 18 : 3.9) : 4.8;
      tailCurl = THREE.MathUtils.damp(tailCurl, sitting, uncurlRate, Math.max(0, elapsed));
      if (tailCurl - sitting < 0.001) tailCurl = sitting;
    }
    bendTail(tailCurl);
    legs.forEach((leg, i) => {
      const paw = paws[i], dx = paw.x - state.x, dz = paw.z - state.z;
      foot.set(cos * dx - sin * dz, paw.y - ground, sin * dx + cos * dz);
      if (supportUp) supportUp(paw.x, paw.z, groundUp);
      else groundUp.set(0, 1, 0);
      pawUp.set(cos * groundUp.x - sin * groundUp.z, groundUp.y, sin * groundUp.x + cos * groundUp.z);
      hip.set(leg.side * hipSide, 0.69, leg.front ? 0.44 : rearHipZ).applyMatrix4(body.matrix);
      const pawYaw = paw.yaw - heading;
      bendLeg(leg, pawYaw, paw, sitting);
      leg.paw.position.copy(foot);
      leg.paw.rotation.y = pawYaw;
    });
  }
  return { group, head, grip, update, get paws() { return paws; }, get shoreDrop() { return inclineHeight; }, unusedGeometries: earGeometry ? [earGeometry] : [] };
}
