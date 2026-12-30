import * as THREE from './vendor/three.module.js';
import { PET_OBSTACLES, petGroundHeight } from './pet-life.mjs';
import { addDistantCoast } from './distant-coast.js';
import { SEA_LEVEL } from './shore-profile.mjs';
import { PET_TREE_SITES } from './pet-tree-sites.mjs?v=pet-tree-route';

const waterLevel = -0.17;
const seabedHeight = -0.35;
// The inner mesh follows the same oval as canPetWalk.
const lawnRadiusX = 10.6;
const lawnRadiusZ = 7.2;
const segments = 112;
const lawnRings = 26;
const shoreRings = 14;
const coastShoulder = 8 / shoreRings;
const { smoothstep, lerp } = THREE.MathUtils;

function shoreWidth(angle) {
  const width = 0.243 + 0.046 * Math.sin(angle * 3 - 0.8) + 0.025 * Math.cos(angle * 5 + 0.5)
    + 0.013 * Math.sin(angle * 9);
  // Give the narrowest banks room to descend beyond the walkable lawn.
  return width + 0.085 * (1 - smoothstep(width, 0.155, 0.29));
}

function headlandReach(angle) {
  const eastPoint = smoothstep(Math.cos(angle - 0.34), 0.78, 1);
  const westPoint = smoothstep(Math.cos(angle - 2.16), 0.72, 1);
  const northernPoint = smoothstep(Math.cos(angle - 4.55), 0.82, 1);
  return 0.28 * eastPoint + 0.29 * westPoint + 0.21 * northernPoint;
}

function shoreRadius(lawn, width, reach, shore) {
  // The feet can extend beyond the walk boundary. Keep the inner bank at its original grade.
  return lawn + shore * width + reach * smoothstep(shore, coastShoulder, 0.82);
}

function shoreHeight(angle, shore, x, z) {
  const slope = smoothstep(shore, 0, 1);
  const shelf = 0.032 * Math.sin(angle * 6 + 0.6) * Math.sin(shore * Math.PI);
  return lerp(petGroundHeight(x, z), seabedHeight, slope) + shelf;
}

export function coastalPoint(angle, shore, lawn = 1) {
  const radius = shoreRadius(lawn, shoreWidth(angle), headlandReach(angle), shore);
  const x = lawnRadiusX * Math.cos(angle) * radius;
  const z = lawnRadiusZ * Math.sin(angle) * radius;
  return { x, y: shoreHeight(angle, shore, x, z), z };
}

export function proceduralTexture(size, sample, colorSpace) {
  const data = new Uint8Array(size * size * 4);
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const index = (row * size + col) * 4;
      const shade = THREE.MathUtils.clamp(sample(col / size, row / size), 0, 255);
      data[index] = shade;
      data[index + 1] = shade;
      data[index + 2] = shade;
      data[index + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.colorSpace = colorSpace;
  texture.needsUpdate = true;
  return texture;
}

function sampleNoise(x, y, columns = 0, rows = 0) {
  const ix = Math.floor(x), iy = Math.floor(y);
  function lattice(col, row) {
    if (columns) col = THREE.MathUtils.euclideanModulo(col, columns);
    if (rows) row = THREE.MathUtils.euclideanModulo(row, rows);
    let seed = Math.imul(col + 1, 0x27d4eb2d) ^ Math.imul(row + 1, 0x85ebca77);
    seed = Math.imul(seed ^ seed >>> 16, 0x7feb352d);
    return ((seed ^ seed >>> 15) >>> 0) / 0xffffffff;
  }
  const blendX = smoothstep(x - ix, 0, 1), blendY = smoothstep(y - iy, 0, 1);
  return lerp(
    lerp(lattice(ix, iy), lattice(ix + 1, iy), blendX),
    lerp(lattice(ix, iy + 1), lattice(ix + 1, iy + 1), blendX), blendY,
  );
}

export function valueNoise(x, y, cells, rows = cells) {
  return sampleNoise(x * cells, y * rows, cells, rows);
}

export function createPetTerrain() {
  const grassShade = new THREE.Color(0x4b7772), grassSun = new THREE.Color(0x93b6a6);
  const meadowSage = new THREE.Color(0xa8c4b3), groveMoss = new THREE.Color(0x355c58);
  const paleGravel = new THREE.Color(0xa9bbc3);
  const dryGravel = new THREE.Color(0xbecacc), wetGravel = new THREE.Color(0x5f7e90);
  const slateGrit = new THREE.Color(0x879fa7), coastalShale = new THREE.Color(0x69848d);
  const land = new THREE.Color(), beach = new THREE.Color();
  const positions = [], colors = [], uv = [], triangles = [];
  const cabin = PET_OBSTACLES[0];
  function vertex({ x, y, z }, radius, shore, reach) {
    const meadow = sampleNoise(x * 0.45 + 1.6, z * 0.45 - 2.1);
    const turf = sampleNoise(x * 1.18 - 3.45, z * 1.18 + 2.8);
    const variation = meadow * 0.62 + turf * 0.38;
    const irregularity = (turf - 0.5) * 0.19;
    // Let the clearing open up between the stone path and the shaded trees.
    const clearing = 1 - smoothstep(((x - 1.4) / 5.1) ** 2 + ((z - 1.05) / 3.85) ** 2 + irregularity, 0.12, 1.45);
    let grove = 0;
    for (const tree of PET_TREE_SITES) {
      const ring = ((x - tree.x) / (1.15 + tree.spread)) ** 2 + ((z - tree.z) / (0.85 + tree.spread)) ** 2;
      grove = Math.max(grove, 1 - smoothstep(ring + irregularity, 0.14, 1.25));
    }
    const entry = ((x - cabin.x) / 1.48) ** 2 + ((z - cabin.z - cabin.radius - 0.36) / 1.48) ** 2;
    const apron = 1 - smoothstep(entry + irregularity, 0.15, 1.08);
    // Keep the walkable bank in place while letting the strip of gravel vary along it.
    const bank = (sampleNoise(x * 0.21 + 8.7, z * 0.21 - 3.4) - 0.5) * 0.20;
    const mixedEdge = radius + (meadow - 0.5) * 0.083 + (turf - 0.5) * 0.041;
    const grassEdge = smoothstep(mixedEdge, 0.93 + bank, 1.16 + bank);
    const wetness = 1 - smoothstep(y + (turf - 0.5) * 0.055, -0.19, 0.065);
    const gravelBand = Math.max(grassEdge, smoothstep(shore, 0.25 + bank, 0.59 + bank));
    const patch = smoothstep(sampleNoise(x * 0.27 + 7.4, z * 0.27 - 5.8), 0.25, 0.74);
    const exposedPoint = smoothstep(reach, 0.04, 0.24);
    const shoreline = smoothstep(shore, 0.095, 0.49);
    const slate = shoreline * Math.max(0.22 + 0.71 * patch, exposedPoint * 0.9);
    const tideEdge = 1 - smoothstep(y, -0.151, -0.074);
    const exposedGravel = Math.max(tideEdge, gravelBand * (0.32 + 0.57 * patch));
    beach.copy(dryGravel).lerp(slateGrit, turf * 0.39).lerp(coastalShale, slate).lerp(wetGravel, wetness);
    land.copy(grassShade).lerp(grassSun, variation)
      .lerp(meadowSage, clearing * (0.32 + 0.14 * meadow))
      .lerp(groveMoss, grove * (0.62 + 0.12 * turf))
      .lerp(paleGravel, apron * (0.63 + 0.13 * turf))
      .lerp(beach, lerp(gravelBand, exposedGravel, shoreline));
    positions.push(x, y, z);
    colors.push(land.r, land.g, land.b);
    uv.push(x * 0.36 + meadow * 0.13, z * 0.36 + turf * 0.082);
  }

  vertex(coastalPoint(0, 0, 0), 0, 0, 0);
  for (let ring = 1; ring <= lawnRings + shoreRings; ring++) {
    const lawn = Math.min(1, ring / lawnRings);
    const shore = Math.max(0, (ring - lawnRings) / shoreRings);
    for (let segment = 0; segment < segments; segment++) {
      const angle = segment / segments * Math.PI * 2;
      const width = shoreWidth(angle), reach = headlandReach(angle);
      const radius = shoreRadius(lawn, width, reach, shore);
      const x = lawnRadiusX * Math.cos(angle) * radius, z = lawnRadiusZ * Math.sin(angle) * radius;
      vertex({ x, y: shoreHeight(angle, shore, x, z), z }, radius, shore, reach);
      const here = 1 + (ring - 1) * segments + segment;
      const next = 1 + (ring - 1) * segments + (segment + 1) % segments;
      if (ring === 1) triangles.push(0, next, here);
      else triangles.push(here - segments, next - segments, here, next - segments, next, here);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  const grain = proceduralTexture(256, (x, y) => {
    const warpedX = x + (valueNoise(x, y, 11) - 0.5) * 0.032;
    const bladeGrain = valueNoise(warpedX, y, 86, 46);
    const fineGravel = valueNoise(x, y, 109);
    return 207 + 20 * valueNoise(x, y, 27) + 16 * bladeGrain + 12 * fineGravel;
  }, THREE.SRGBColorSpace);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    vertexColors: true, map: grain, roughness: 0.96,
  }));
  mesh.receiveShadow = true;
  return mesh;
}

export function createPetTerrainSampler(terrain) {
  const { geometry } = terrain;
  const positions = geometry.getAttribute('position');
  const indices = geometry.index.array;
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  // Index the rendered triangles by one-unit ground cells once, then sample a small local list.
  const minX = Math.floor(min.x), minZ = Math.floor(min.z);
  const columns = Math.floor(max.x) - minX + 1, rows = Math.floor(max.z) - minZ + 1;
  const cells = Array.from({ length: rows * columns }, () => []);
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i], b = indices[i + 1], c = indices[i + 2];
    const x = positions.getX(a), y = positions.getY(a), z = positions.getZ(a);
    const bx = positions.getX(b), bz = positions.getZ(b), cx = positions.getX(c), cz = positions.getZ(c);
    const abX = bx - x, abZ = bz - z, acX = cx - x, acZ = cz - z;
    const inverseArea = 1 / (abX * acZ - abZ * acX);
    const triangle = { x, y, z, abX, abZ, acX, acZ, inverseArea,
      abY: positions.getY(b) - y, acY: positions.getY(c) - y };
    for (let row = Math.floor(Math.min(z, bz, cz)) - minZ; row <= Math.floor(Math.max(z, bz, cz)) - minZ; row++) {
      for (let col = Math.floor(Math.min(x, bx, cx)) - minX; col <= Math.floor(Math.max(x, bx, cx)) - minX; col++) {
        cells[row * columns + col].push(triangle);
      }
    }
  }

  function heightAt(x, z) {
    const col = Math.floor(x) - minX, row = Math.floor(z) - minZ;
    if (col >= 0 && col < columns && row >= 0 && row < rows) {
      for (const t of cells[row * columns + col]) {
        const dx = x - t.x, dz = z - t.z;
        const u = (dx * t.acZ - dz * t.acX) * t.inverseArea;
        const v = (t.abX * dz - t.abZ * dx) * t.inverseArea;
        if (u >= -1e-8 && v >= -1e-8 && u + v <= 1 + 1e-8) return t.y + u * t.abY + v * t.acY;
      }
    }
    return seabedHeight;
  }

  function upAt(x, z, up) {
    if ((x / lawnRadiusX) ** 2 + (z / lawnRadiusZ) ** 2 < 0.985 ** 2) return up.set(0, 1, 0);
    // The foot spans more than one point. Average the grade across its contact patch.
    const halfWidth = 0.065;
    return up.set(
      heightAt(x - halfWidth, z) - heightAt(x + halfWidth, z),
      2 * halfWidth,
      heightAt(x, z - halfWidth) - heightAt(x, z + halfWidth),
    ).normalize();
  }

  return { heightAt, upAt };
}

const oceanVertexShader = `
  #include <fog_pars_vertex>
  varying vec3 vWaterPoint;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vWaterPoint = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const oceanFragmentShader = `
  #include <fog_pars_fragment>
  uniform sampler2D uShoreDepth;
  uniform vec2 uShoreHalfSize;
  uniform float uWaterTime;
  uniform vec3 uShallow;
  uniform vec3 uDeep;
  uniform vec3 uBed;
  uniform vec3 uSkyLow;
  uniform vec3 uSkyHigh;
  varying vec3 vWaterPoint;

  float visibleWave(float phase) {
    return 1.0 - smoothstep(0.20, 1.25, fwidth(phase));
  }

  void main() {
    vec2 ground = vWaterPoint.xz;
    vec2 shelfUV = ground / (uShoreHalfSize * 2.0) + vec2(0.5);
    vec3 shelf = texture2D(uShoreDepth, shelfUV).rgb;
    float depth = shelf.r;

    float warp = sin(dot(ground, vec2(0.43, 0.53)) + uWaterTime * 0.21);
    float shear = sin(dot(ground, vec2(-0.56, 0.35)) - uWaterTime * 0.18);
    float swell = dot(ground, vec2(1.71, 2.57)) + 1.94 * warp + 0.72 * shear - uWaterTime * 0.89;
    float crossWave = dot(ground, vec2(-2.24, 3.75)) + 1.46 * shear - 0.91 * warp + uWaterTime * 0.67;
    float ripple = dot(ground, vec2(4.41, -5.37)) + 0.44 * warp - uWaterTime * 1.23;
    // Remove each wave as its own crests converge at the horizon.
    float swellWeight = visibleWave(swell);
    float crossWeight = visibleWave(crossWave);
    float rippleWeight = visibleWave(ripple);
    vec2 tilt = vec2(0.022, 0.029) * swellWeight * cos(swell)
      + vec2(-0.032, 0.032) * crossWeight * cos(crossWave)
      + vec2(0.012, -0.016) * rippleWeight * cos(ripple);
    vec3 normal = normalize(vec3(tilt.x, 1.0, tilt.y));
    vec3 view = normalize(cameraPosition - vWaterPoint);
    vec3 reflected = reflect(-view, normal);
    vec3 refracted = refract(-view, normal, 0.75);
    // At grazing angles many wave slopes contribute to the same reflection footprint.
    float reflectionDetail = mix(0.18, 1.0, smoothstep(0.09, 0.59, view.y));
    float facing = clamp(mix(view.y, dot(normal, view), reflectionDetail), 0.0, 1.0);
    float skyHeight = mix(view.y, reflected.y, reflectionDetail);
    vec3 sky = mix(uSkyLow, uSkyHigh, smoothstep(0.02, 0.78, skyHeight));
    float reflection = 0.028 + 0.60 * pow(1.0 - facing, 4.35);

    // Looking through more water softens gravel and hides it below the shelf.
    float opticalDepth = depth / max(0.64, -refracted.y);
    float throughWater = 0.77 * exp(-6.4 * opticalDepth) * (1.0 - smoothstep(0.19, 0.39, depth));
    float shelfTint = depth * mix(0.87, 1.14, shelf.b);
    vec3 below = mix(uShallow, uDeep, smoothstep(0.075, 0.605, shelfTint));
    float swellLight = sin(swell), crossLight = sin(crossWave);
    float litGrains = smoothstep(0.49, 0.87, (swellLight * 0.5 + 0.5) * (crossLight * 0.5 + 0.5));
    float floorLight = 1.0 + 0.13 * litGrains * swellWeight * crossWeight * smoothstep(0.008, 0.065, depth);
    vec3 bed = uBed * mix(0.83, 1.12, shelf.g) * mix(0.85, 1.08, shelf.b) * floorLight;
    below = mix(below, bed, throughWater);
    vec3 color = mix(below, sky, reflection);
    float waveLight = swellWeight * swellLight * 0.010
      + crossWeight * crossLight * 0.016
      + rippleWeight * sin(ripple) * 0.009;
    float waveVisibility = mix(0.39, 1.0, reflectionDetail) * mix(0.45, 1.0, smoothstep(0.10, 0.68, depth));
    color *= 1.0 + waveLight * waveVisibility;
    vec3 halfLight = normalize(view + vec3(-0.38, 0.81, 0.46));
    float sunFacing = mix(halfLight.y, dot(normal, halfLight), reflectionDetail);
    float sun = pow(max(sunFacing, 0.0), 28.0);
    float glow = sun * 0.071 + sun * sun * sun * 0.042 * crossWeight;
    color = mix(color, uSkyLow, glow);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

function createShoreDepth(heightAt, halfSize) {
  const size = 128, data = new Uint8Array(size * size * 4);
  for (let row = 0; row < size; row++) {
    const z = ((row + 0.5) / size * 2 - 1) * halfSize.y;
    for (let col = 0; col < size; col++) {
      const x = ((col + 0.5) / size * 2 - 1) * halfSize.x;
      const angle = Math.atan2(z / lawnRadiusZ, x / lawnRadiusX);
      const radius = Math.hypot(x / lawnRadiusX, z / lawnRadiusZ);
      const width = shoreWidth(angle);
      const reach = headlandReach(angle);
      const outerRadius = shoreRadius(1, width, reach, 1);
      const shelf = heightAt ? heightAt(x, z) : estimatedShoreHeight(x, z, angle, radius, width, reach, outerRadius);
      // The shelf falls away more quickly beyond the exposed points than in the bays.
      const falloff = 2.8 + 1.7 * smoothstep(reach, 0.02, 0.26);
      const depth = Math.max(0, waterLevel - shelf) + falloff * Math.max(0, radius - outerRadius);
      const grit = sampleNoise(x * 2.6 + 4.2, z * 2.6 - 6.4);
      const shelfVariation = sampleNoise(x * 0.37 - 3.5, z * 0.37 + 7.1);
      const i = (row * size + col) * 4;
      data[i] = Math.round(Math.min(1, depth) * 255);
      data[i + 1] = Math.round(grit * 255);
      data[i + 2] = Math.round(shelfVariation * 255);
      data[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function estimatedShoreHeight(x, z, angle, radius, width, reach, outerRadius) {
  if (radius <= 1) return petGroundHeight(x, z);
  if (radius >= outerRadius) return seabedHeight;
  let inner = 0, outer = 1;
  for (let step = 0; step < 12; step++) {
    const middle = (inner + outer) * 0.5;
    if (shoreRadius(1, width, reach, middle) < radius) inner = middle;
    else outer = middle;
  }
  return shoreHeight(angle, (inner + outer) * 0.5, x, z);
}

function createWaterline(clock, heightAt) {
  const positions = [], foam = [], triangles = [];
  const stripeSegments = segments * 2;
  const bands = [0.008, 0.034, 0.063, 0.107, 0.169, 0.202, 0.252];
  for (let i = 0; i < stripeSegments; i++) {
    const angle = i / stripeSegments * Math.PI * 2;
    const width = shoreWidth(angle), reach = headlandReach(angle);
    let above = 0.48, below = 1;
    for (let step = 0; step < 12; step++) {
      const middle = (above + below) * 0.5;
      const point = coastalPoint(angle, middle);
      if ((heightAt ? heightAt(point.x, point.z) : point.y) > waterLevel) above = middle;
      else below = middle;
    }
    const near = smoothstep(0.62 + 0.26 * Math.sin(angle * 13 - 1) + 0.17 * Math.cos(angle * 22), 0.30, 0.85);
    const outer = smoothstep(0.48 + 0.33 * Math.cos(angle * 17 + 0.6) + 0.14 * Math.sin(angle * 29), 0.27, 0.85);
    const rayX = lawnRadiusX * Math.cos(angle), rayZ = lawnRadiusZ * Math.sin(angle);
    // Keep the chord between two sampled spokes just outboard of the curved bank.
    const edge = shoreRadius(1, width, reach, below) + 0.014 / Math.hypot(rayX, rayZ);
    const spacing = width * (1 + 0.18 * Math.sin(angle * 11));
    for (const band of bands) {
      const radius = edge + band * spacing;
      positions.push(rayX * radius, waterLevel + 0.004, rayZ * radius);
      foam.push(near, outer, band);
    }
    for (let band = 0; band < bands.length - 1; band++) {
      const here = i * bands.length + band, next = ((i + 1) % stripeSegments) * bands.length + band;
      triangles.push(here, next, here + 1, next, next + 1, here + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('foamProfile', new THREE.Float32BufferAttribute(foam, 3));
  geometry.setIndex(triangles);
  const material = new THREE.ShaderMaterial({
    fog: true, transparent: true, depthWrite: false,
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uWaterTime: clock,
      uFoamColor: { value: new THREE.Color(0xddecf1) },
    },
    vertexShader: `
      #include <fog_pars_vertex>
      attribute vec3 foamProfile;
      varying vec2 vGround;
      varying vec3 vFoam;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vGround = position.xz;
        vFoam = foamProfile;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <fog_pars_fragment>
      uniform float uWaterTime;
      uniform vec3 uFoamColor;
      varying vec2 vGround;
      varying vec3 vFoam;
      void main() {
        float spacing = 0.55 + 0.24 * sin(dot(vGround, vec2(3.28, 2.17)) - uWaterTime * 0.53)
          + 0.17 * cos(dot(vGround, vec2(-7.18, 4.83)) + uWaterTime * 0.29);
        float phase = uWaterTime * 1.23 + dot(vGround, vec2(0.77, 0.52));
        float wash = 0.019 * sin(phase) + 0.006 * sin(phase * 1.7 + dot(vGround, vec2(1.38, -0.49)));
        // Move the crest across the shelf instead of pulsing at a fixed radius.
        float crest = 1.0 - smoothstep(0.006, 0.029, abs(vFoam.z - (0.047 + wash)));
        float trace = 1.0 - smoothstep(0.003, 0.032, abs(vFoam.z - (0.188 + wash * 0.71)));
        float edge = smoothstep(0.008, 0.021, vFoam.z) * (1.0 - smoothstep(0.218, 0.252, vFoam.z));
        float opacity = edge * (0.41 * vFoam.x * crest * smoothstep(0.34, 0.77, spacing)
          + 0.15 * vFoam.y * trace * smoothstep(0.30, 0.85, spacing));
        float resolved = 1.0 - smoothstep(0.025, 0.080, fwidth(vFoam.z));
        gl_FragColor = vec4(uFoamColor, opacity * resolved);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'pet-waterline';
  return mesh;
}

export function createPetOcean(heightAt) {
  const geometry = new THREE.PlaneGeometry(180, 180, 64, 64);
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const rawX = positions.getX(i), rawZ = -positions.getY(i);
    const x = rawX * Math.abs(rawX) / 90, z = rawZ * Math.abs(rawZ) / 90;
    positions.setXY(i, x, -z);
  }
  const halfSize = new THREE.Vector2(18.8, 13.4);
  const depth = createShoreDepth(heightAt, halfSize);
  const clock = { value: 0 };
  const material = new THREE.ShaderMaterial({
    fog: true,
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uShoreDepth: { value: depth },
      uShoreHalfSize: { value: halfSize },
      uWaterTime: clock,
      uShallow: { value: new THREE.Color(0x72a8af) },
      uDeep: { value: new THREE.Color(0x34668b) },
      uBed: { value: new THREE.Color(0x859da5) },
      uSkyLow: { value: new THREE.Color(0xb4cbdb) },
      uSkyHigh: { value: new THREE.Color(0x749cc1) },
    },
    vertexShader: oceanVertexShader,
    fragmentShader: oceanFragmentShader,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'pet-ocean';
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = waterLevel;
  return {
    mesh,
    waterline: createWaterline(clock, heightAt),
    textures: [depth],
    motionTime: clock,
    update(dt) {
      clock.value += dt;
    },
  };
}

export function createPetBackdrop(mist) {
  const geometry = new THREE.SphereGeometry(78, 32, 24);
  const positions = geometry.attributes.position;
  const blue = new THREE.Color(0x769fc5), color = new THREE.Color(), shades = [];
  for (let i = 0; i < positions.count; i++) {
    color.copy(mist).lerp(blue, smoothstep(positions.getY(i) / 78, 0.025, 0.68));
    shades.push(color.r, color.g, color.b);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
  const sky = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    side: THREE.BackSide, vertexColors: true, depthWrite: false, fog: false, toneMapped: false,
  }));
  sky.renderOrder = -1;
  const distant = new THREE.Group();
  addDistantCoast(distant);
  distant.rotation.y = -0.37;
  distant.scale.set(0.35, 0.26, 0.35);
  distant.position.y = waterLevel - SEA_LEVEL * distant.scale.y;
  distant.children[0].material.color.set(0x93b3c3);
  return { sky, distant };
}
