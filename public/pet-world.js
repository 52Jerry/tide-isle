import * as THREE from './vendor/three.module.js';
import { createIslandPet } from './pet-model.js?v=pet-cold-modules';
import { petGroundHeight, canPetWalk, PAW_SOLE_OFFSET, PET_BALL_RADIUS, PET_OBSTACLES } from './pet-life.mjs';
import { coastalPoint, createPetTerrain, createPetTerrainSampler, createPetOcean, createPetBackdrop } from './pet-coast.js?v=pet-cold-modules';
import { createPetMeadow } from './pet-meadow.js?v=pet-meadow-breeze';
import { createPetCabin } from './pet-cabin.js?v=pet-cabin';
import { createPetPath } from './pet-path.js?v=pet-cold-modules';
import { createPetGrove } from './pet-grove.js?v=pet-layered-grove';
import { createPetBallClearance } from './pet-ball-clearance.js?v=pet-cold-modules';
import { createPetBallMarker } from './pet-ball-marker.js?v=pet-cold-modules';
import { createPetTreeVisibility } from './pet-canopy-visibility.js?v=pet-readable-grove';
import { closeCameraField, createPetCameraClearance, createPetTrunkCameraAvoidance, PET_CAMERA_FOV } from './pet-camera-clearance.js?v=pet-tree-camera';
import { createPetCloseFraming } from './pet-close-framing.js';
import { createCameraCollision } from './camera-obstruction.js';
import { releaseSceneResources } from './scene-resources.js';

const smoothRenderScale = 0.55;
const dragThreshold = 8;
const deliveryFramingSeconds = 1.5;

function storedDisplayQuality() {
  try {
    if (localStorage.getItem('blue-isle-pet-display-quality') === 'smooth') return 'smooth';
  } catch { /* Auto also works without a saved browser preference. */ }
  return 'auto';
}

function createTerrainShade(terrain, cabin, crowns, sun) {
  const { position, color } = terrain.geometry.attributes;
  let unshaded, shaded;
  return enabled => {
    if (!unshaded) {
      unshaded = color.array.slice();
      shaded = unshaded.slice();
      const directionX = -sun.position.x / sun.position.y;
      const directionZ = -sun.position.z / sun.position.y;
      const sources = [...crowns, {
        center: cabin.position.clone().add(new THREE.Vector3(0, 1.1, 0)),
        size: new THREE.Vector3(1.63, 0.9, 1.22),
      }];
      // Bake soft crown and cabin shade into the existing ground colors once.
      for (let i = 0; i < position.count; i++) {
        const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
        if (y <= -0.1) continue;
        let shadow = 0;
        for (const { center, size } of sources) {
          const height = Math.max(0, center.y - y);
          const dx = (x - center.x - directionX * height) / (size.x + Math.abs(directionX) * size.y);
          const dz = (z - center.z - directionZ * height) / (size.z + Math.abs(directionZ) * size.y);
          shadow = Math.max(shadow, 1 - THREE.MathUtils.smoothstep(dx * dx + dz * dz, 0.30, 1.35));
        }
        const shade = 1 - shadow * 0.27 * THREE.MathUtils.smoothstep(y, -0.1, 0.2);
        for (let channel = i * 3; channel < i * 3 + 3; channel++) shaded[channel] *= shade;
      }
    }
    color.array.set(enabled ? shaded : unshaded);
    color.needsUpdate = true;
  };
}

function createGroundContact(heightAt, pawCount) {
  // Batch the body, paw and ball contact shadows in one transparent draw.
  const disk = new THREE.RingGeometry(0, 1, 24, 3);
  const shape = disk.attributes.position;
  const ballIndex = 1 + pawCount, patchCount = ballIndex + 1;
  const indicesPerPatch = disk.index.count;
  const vertexCount = shape.count * patchCount;
  const positions = new THREE.BufferAttribute(new Float32Array(vertexCount * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const colors = new THREE.BufferAttribute(new Float32Array(vertexCount * 4).fill(1), 4).setUsage(THREE.DynamicDrawUsage);
  const indices = new Uint16Array(indicesPerPatch * patchCount);
  const falloff = Float32Array.from({ length: shape.count }, (_, i) =>
    Math.max(0, 1 - Math.hypot(shape.getX(i), shape.getY(i))));
  for (let patch = 0; patch < patchCount; patch++) {
    for (let i = 0; i < shape.count; i++) colors.setW(patch * shape.count + i, 0);
    for (let i = 0; i < indicesPerPatch; i++) {
      indices[patch * indicesPerPatch + i] = patch * shape.count + disk.index.getX(i);
    }
  }
  disk.dispose();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', positions);
  geometry.setAttribute('color', colors);
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.setDrawRange(0, indicesPerPatch * ballIndex);
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 2);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    color: 0x263d44, vertexColors: true, transparent: true, depthWrite: false,
  }));
  mesh.name = 'pet-contact-shadow';
  const patches = Array.from({ length: patchCount }, () => ({ opacity: 0 }));
  let positionsChanged = false, colorsChanged = false, ballShadowVisible = false;

  function updatePatch(index, x, z, yaw, width, depth, opacity, offset) {
    const patch = patches[index], first = index * shape.count;
    if (opacity > 0 && (x !== patch.x || z !== patch.z || yaw !== patch.yaw ||
        width !== patch.width || depth !== patch.depth)) {
      const sin = Math.sin(yaw), cos = Math.cos(yaw);
      for (let i = 0; i < shape.count; i++) {
        const u = shape.getX(i) * width, v = shape.getY(i) * depth;
        const worldX = x + u * cos - v * sin, worldZ = z - u * sin - v * cos;
        positions.setXYZ(first + i, worldX, heightAt(worldX, worldZ) + offset, worldZ);
      }
      Object.assign(patch, { x, z, yaw, width, depth });
      positionsChanged = true;
    }
    if (opacity !== patch.opacity) {
      for (let i = 0; i < shape.count; i++) colors.setW(first + i, falloff[i] * opacity);
      patch.opacity = opacity;
      colorsChanged = true;
    }
  }

  function update({ x, z, yaw }, paws, ball) {
    positionsChanged = colorsChanged = false;
    updatePatch(0, x, z, yaw, 0.55, 0.78, 0.25, 0.008);
    for (let i = 0; i < paws.length; i++) {
      const paw = paws[i];
      // Let the contact soften through toe-off and landing instead of switching at the gait phase boundary.
      const lift = Math.max(0, paw.y - PAW_SOLE_OFFSET - heightAt(paw.x, paw.z));
      const opacity = 0.37 * (1 - THREE.MathUtils.smoothstep(lift, 0.008, 0.095));
      const spread = 1 + lift * 2;
      updatePatch(i + 1, paw.x + Math.sin(paw.yaw) * 0.012, paw.z + Math.cos(paw.yaw) * 0.012, paw.yaw,
        0.155 * spread, 0.185 * spread, opacity, 0.006);
    }
    const ballLift = ball ? ball.y - PET_BALL_RADIUS - heightAt(ball.x, ball.z) : 1;
    const ballFade = THREE.MathUtils.smoothstep(ballLift, 0.02, 0.68);
    const ballSize = PET_BALL_RADIUS * (1.45 + ballFade * 0.8);
    const ballOpacity = 0.32 * (1 - ballFade);
    updatePatch(ballIndex, ball?.x, ball?.z, 0, ballSize, ballSize, ballOpacity, 0.007);
    if ((ballOpacity > 0) !== ballShadowVisible) {
      ballShadowVisible = ballOpacity > 0;
      geometry.setDrawRange(0, indicesPerPatch * (ballShadowVisible ? patchCount : ballIndex));
    }
    const bounds = geometry.boundingSphere;
    bounds.radius = ballShadowVisible ? Math.max(2, Math.hypot(ball.x - x, ball.z - z) + ballSize + 0.4) : 2;
    if (positionsChanged) {
      positions.needsUpdate = true;
      bounds.center.set(x, heightAt(x, z), z);
    }
    if (colorsChanged) colors.needsUpdate = true;
  }
  return { mesh, update };
}

function createRingPlacement(mesh, outline, heightAt, lift) {
  const geometry = mesh.geometry;
  const positions = geometry.attributes.position;
  return ({ x, z }, floor = heightAt(x, z)) => {
    mesh.position.set(x, floor + lift, z);
    // Fit both edges of the ring to the same rendered surface the pet stands on.
    for (let i = 0; i < positions.count; i++) {
      const dx = outline.getX(i), dz = outline.getZ(i);
      positions.setXYZ(i, dx, heightAt(x + dx, z + dz) - floor, dz);
    }
    positions.needsUpdate = true;
    geometry.computeBoundingSphere();
  };
}

function createLandingRing(heightAt) {
  const ink = new THREE.Color(0x173c47), mint = new THREE.Color(0xbaf7e6);
  const profile = [
    [0.265, ink, 0], [0.285, ink, 0.88], [0.315, ink, 0.94],
    [0.338, mint, 0.96], [0.439, mint, 0.96],
    [0.462, ink, 0.94], [0.501, ink, 0.88], [0.522, ink, 0],
  ];
  const geometry = new THREE.RingGeometry(1, 2, 48, profile.length - 1);
  const positions = geometry.attributes.position;
  const outline = new THREE.Float32BufferAttribute(positions.array.slice(), 3);
  const colors = new THREE.Float32BufferAttribute(new Float32Array(positions.count * 4), 4);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i);
    const length = Math.hypot(x, y);
    const [radius, color, opacity] = profile[Math.round((length - 1) * (profile.length - 1))];
    outline.setXYZ(i, x * radius / length, 0, -y * radius / length);
    colors.setXYZW(i, color.r, color.g, color.b, opacity);
  }
  geometry.setAttribute('color', colors);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, toneMapped: false,
  }));
  mesh.name = 'selected-ball-landing';
  mesh.visible = false;
  const place = createRingPlacement(mesh, outline, heightAt, 0.035);
  const markAt = point => place(point, point.y - PET_BALL_RADIUS);
  return { mesh, markAt };
}

export function createPetWorld(canvas, {
  pet, simulation, onGround, onPet, onCabin, onAimLanding, onReplayBall, onFrame, onReady = () => {}, onUnavailable, reaction, ballMarker, initialRenderScale = 1,
  displayQuality = storedDisplayQuality(), viewState = null,
}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const gl = renderer.getContext();
  const parallelShaders = gl.getExtension('KHR_parallel_shader_compile');
  let preparingFirstFrame = Boolean(parallelShaders);
  let shadersQueued = false, shaderPreparationDeadline = Infinity;
  const fullPixelRatio = Math.min(devicePixelRatio, 1.5);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc4dce7);
  scene.fog = new THREE.Fog(0xc4dce7, 28, 74);
  const { sky, distant } = createPetBackdrop(scene.fog.color);
  scene.add(sky, distant);
  const camera = new THREE.PerspectiveCamera(PET_CAMERA_FOV, 1, 0.1, 130);
  const lookAt = new THREE.Vector3(0, 0.5, 0);
  const restoringView = viewState !== null;
  let view = 'follow', orbit = viewState?.orbit ?? 0.35, disposed = false;
  let closeOrbit = viewState?.closeOrbit ?? 0.18, closeElevation = viewState?.closeElevation ?? 0;
  let renderedOrbit = orbit, renderedRadius = 12, renderedHeight = 7.5;
  const currentFlight = simulation().state.ball;
  const recoveredFlight = viewState?.flight === currentFlight && currentFlight.visible ? currentFlight : null;
  let manualContactBall = viewState?.manualOrbit ? recoveredFlight : null;
  let manualElevationBall = viewState?.manualElevation ? recoveredFlight : null;
  let contactPhase = '', contactSide = 0;
  let deliveryProbeAt = 0, deliveryOffset = 0, deliveryShift = 0;
  let carryStartedAt = null, carrySide = 0;
  const closeSafetyEye = new THREE.Vector3();
  const deliveryEye = new THREE.Vector3();
  const deliverySightEye = new THREE.Vector3();
  const dropSightTarget = new THREE.Vector3();
  const hemisphere = new THREE.HemisphereLight(0xe5f4ff, 0x788f89, 1.78);
  scene.add(hemisphere);
  const sun = new THREE.DirectionalLight(0xeaf4ff, 1.88);
  sun.position.set(-8, 17, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 11, bottom: -11, far: 50 });
  // The sky softens broad cast shadows. The ground decals keep paw and ball contact defined.
  sun.shadow.radius = 2.25;
  sun.shadow.intensity = 0.78;
  sun.shadow.normalBias = 0.025;
  sun.shadow.bias = -0.00015;
  scene.add(sun);
  const mat = color => new THREE.MeshStandardMaterial({ color, roughness: 0.92 });
  const unitSphere = new THREE.SphereGeometry(1, 18, 12);
  function oval(parent, material, x, y, z, sx, sy, sz) {
    const object = new THREE.Mesh(unitSphere, material);
    object.position.set(x, y, z);
    object.scale.set(sx, sy, sz);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }
  const terrain = createPetTerrain();
  const terrainSurface = createPetTerrainSampler(terrain);
  const ocean = createPetOcean(terrainSurface.heightAt);
  scene.add(ocean.mesh, ocean.waterline, terrain);

  const cabinSite = PET_OBSTACLES[0];
  const { house, door } = createPetCabin(cabinSite.x, petGroundHeight(cabinSite.x, cabinSite.z), cabinSite.z);
  scene.add(house);
  const path = createPetPath(cabinSite, terrainSurface.heightAt);
  scene.add(path.stones, path.contact);
  const pawSupportHeight = path.heightAt;
  const ballSupportHeight = path.ballSupportHeightAt;
  let model = createIslandPet(pet, pawSupportHeight, terrainSurface.upAt, path.stoneHeightAt, ballSupportHeight);
  scene.add(model.group);
  let drawnModel = null;

  const { wood, foliage, volumes } = createPetGrove(terrainSurface.heightAt);
  scene.add(wood, foliage);
  const shadeTerrain = createTerrainShade(terrain, house, volumes, sun);
  const fetchMarker = ballMarker && createPetBallMarker(ballMarker, [house, wood, foliage]);
  let ballClearance;
  function clearance() {
    return ballClearance ??= createPetBallClearance([house, wood, foliage], [terrain, path.stones]);
  }
  function prepareThrow() {
    const state = simulation().state;
    model.update(state, media.matches);
    const coast = state.speed / 8;
    const { canThrowBall: clearsPet } = createPetBallClearance([model.group], [], {
      driftX: Math.sin(state.yaw) * coast, driftZ: Math.cos(state.yaw) * coast,
      poseMargin: 0.07 + Math.max(state.sitting, state.fetchDip) * 0.20,
    });
    const { canThrowBall: clearsScene } = clearance();
    return flight => clearsPet(flight) && clearsScene(flight);
  }
  // Sweep thin branches against their actual meshes; the crown volumes ease the camera in earlier.
  const closeCollision = createCameraCollision([house, foliage, wood]);
  const closeClearance = createPetCameraClearance(volumes);
  const closeTrunks = createPetTrunkCameraAvoidance(PET_OBSTACLES.slice(1));
  const treeVisibility = createPetTreeVisibility(wood, foliage);
  const petFace = new THREE.Vector3(), petChest = new THREE.Vector3();
  const meadow = createPetMeadow(terrainSurface.heightAt, (x, z) => canPetWalk(x, z)
    && path.keepsGrassClear(x, z), ocean.motionTime);
  scene.add(meadow);
  const rockColors = [0x6d8288, 0x828f93, 0x9ca7a3].map(color => new THREE.Color(color));
  const rockMaterial = mat(0xffffff);
  const rockGroups = [0.19, 0.71, 1.10, 1.68, 2.67, 3.18, 3.97, 4.70, 5.46];
  const rockPose = new THREE.Object3D();
  const rocks = rockGroups.map((center, groupIndex) => {
    // Keep each cluster local so the close camera can still cull distant rocks.
    const batch = new THREE.InstancedMesh(unitSphere, rockMaterial, 3);
    batch.castShadow = batch.receiveShadow = true;
    for (let i = 0; i < 3; i++) {
      const angle = center + (i - 1) * 0.039;
      const { x, z } = coastalPoint(angle, 0.36 + (i % 2) * 0.12 + (groupIndex % 3) * 0.055);
      const size = (i === 1 ? 1 : 0.58) * (0.78 + (groupIndex % 4) * 0.13);
      rockPose.position.set(x, terrainSurface.heightAt(x, z) + 0.02, z);
      rockPose.scale.set(0.44 * size, 0.25 * size, 0.35 * size);
      rockPose.rotation.set(0.09 * Math.sin(center), angle + 1.1, 0.14 * Math.cos(center));
      rockPose.updateMatrix();
      batch.setMatrixAt(i, rockPose.matrix);
      batch.setColorAt(i, rockColors[(groupIndex + i) % rockColors.length]);
    }
    scene.add(batch);
    return batch;
  });
  const trees = [wood, foliage];
  const groundSurfaces = [terrain, path.stones];
  const ballCover = [path.stones, ...rocks];
  const walkRingGeometry = new THREE.RingGeometry(0.22, 0.255, 48, 2).rotateX(-Math.PI / 2);
  const ring = new THREE.Mesh(walkRingGeometry, new THREE.MeshBasicMaterial({
    color: 0xeefaf6, transparent: true, opacity: 0.85, side: THREE.DoubleSide,
  }));
  ring.name = 'pet-walk-target';
  ring.visible = false;
  const placeWalkRing = createRingPlacement(ring, walkRingGeometry.attributes.position.clone(), pawSupportHeight, 0.014);
  let markedWalkDestination = null;
  scene.add(ring);
  const landingRing = createLandingRing(pawSupportHeight);
  let markedFlight = null;
  scene.add(landingRing.mesh);
  const groundContact = createGroundContact(pawSupportHeight, model.paws.length);
  scene.add(groundContact.mesh);
  const ball = oval(scene, mat(0x397ba6), 4.5, 0.5, 2, PET_BALL_RADIUS, PET_BALL_RADIUS, PET_BALL_RADIUS);
  ball.name = 'pet-fetch-ball';
  const gripPosition = new THREE.Vector3();
  const ballUp = new THREE.Vector3(0, 1, 0);
  const rollAxis = new THREE.Vector3();
  let renderedFlight = null, lastGripHeading = null, lastReboundProgress = 0;
  const ballStripe = new THREE.Mesh(new THREE.TorusGeometry(0.983, 0.035, 8, 24), mat(0xe2f4fa));
  ball.add(ballStripe);
  ball.visible = false;
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
  const events = new AbortController(), media = matchMedia('(prefers-reduced-motion: reduce)');
  const desiredLook = new THREE.Vector3();
  const reactionAnchor = new THREE.Vector3();
  const drawingSize = new THREE.Vector2();
  let activeReaction = null;
  let pointerStart = null, lastFrame = 0, lastRendered = 0, paused = false;
  let aiming = false;
  let manualSmooth = displayQuality === 'smooth', smoothShadows = false;
  let slowFrames = 0, renderScale = manualSmooth ? smoothRenderScale : initialRenderScale;
  let healthySeconds = 0, restoreAfter = 0, lastRestore = -Infinity;
  let settleTime = 0, resizePending = true;
  function useSmoothShadows(smooth) {
    if (smooth === smoothShadows) return;
    smoothShadows = smooth;
    sun.castShadow = !smooth;
    shadeTerrain(smooth);
  }
  if (manualSmooth) useSmoothShadows(true);
  function invalidate() {
    // Give paused camera changes time to ease and clear nearby scenery.
    settleTime = 2;
  }
  const closeFraming = createPetCloseFraming(canvas, invalidate);
  function queueResize() {
    resizePending = true;
    invalidate();
  }
  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return false;
    resizePending = false;
    const pixelRatio = Math.min(fullPixelRatio, Math.max(fullPixelRatio * renderScale, 320 / Math.min(width, height)));
    renderer.getSize(drawingSize);
    if (width === drawingSize.x && height === drawingSize.y &&
        pixelRatio === renderer.getPixelRatio() && camera.aspect === width / height) return true;
    renderer.setDrawingBufferSize(width, height, pixelRatio);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    return true;
  }
  const resizeObserver = new ResizeObserver(queueResize);
  resizeObserver.observe(canvas);
  media.addEventListener('change', invalidate, { signal: events.signal });
  function clearPointer() {
    const active = pointerStart;
    pointerStart = null;
    if (active && canvas.hasPointerCapture(active.id)) canvas.releasePointerCapture(active.id);
  }
  function setAiming(next) {
    if (next === aiming) return;
    aiming = next;
    clearPointer();
    canvas.style.cursor = aiming ? 'crosshair' : '';
    if (aiming) ring.visible = false;
  }
  function pointRay(event) {
    if (!lastRendered) return false;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1);
    if (Math.abs(pointer.x) > 1 || Math.abs(pointer.y) > 1) return false;
    raycaster.setFromCamera(pointer, camera);
    return true;
  }
  function sceneTarget() {
    const ground = raycaster.intersectObjects(groundSurfaces, false)[0];
    const pet = raycaster.intersectObject(model.group, true)[0];
    const cabin = raycaster.intersectObject(house, true)[0];
    const toy = replayBallAvailable() ? raycaster.intersectObject(ball)[0] : null;
    const nearest = Math.min(ground?.distance ?? Infinity, pet?.distance ?? Infinity, cabin?.distance ?? Infinity);
    if (!toy && !Number.isFinite(nearest)) return null;
    const treeDistance = nearestCoverDistance(trees);
    if (toy && toy.distance < nearest && toy.distance <= treeDistance && toy.distance <= nearestCoverDistance(ballCover)) {
      return { kind: 'ball', returned: renderedFlight };
    }
    if (treeDistance < nearest) return null;
    if (cabin && cabin.distance < Math.min(ground?.distance ?? Infinity, pet?.distance ?? Infinity)) {
      return { kind: cabin.object === door || cabin.object.parent === door ? 'door' : 'cabin' };
    }
    if (pet && (!ground || pet.distance < ground.distance)) return { kind: 'pet' };
    if (ground && canPetWalk(ground.point.x, ground.point.z)) return { kind: 'ground', point: ground.point };
    return null;
  }
  function nearestCoverDistance(objects) {
    const hit = raycaster.intersectObjects(objects, false).find(hit => {
      const coverage = hit.object.geometry.getAttribute('canopyCoverage');
      return !coverage || coverage.getX(hit.instanceId) >= 0.6;
    });
    return hit?.distance ?? Infinity;
  }
  function cabinAvailable() {
    return Boolean(onCabin) && !paused && !simulation().state.mode.startsWith('fetch');
  }
  function replayBallAvailable() {
    if (!onReplayBall || paused || aiming || !ball.visible) return false;
    const current = simulation().state.ball;
    return current === renderedFlight && current.deliveredAt !== undefined;
  }
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointerStart || paused) return;
    pointerStart = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      orbit: renderedOrbit, elevation: closeElevation,
      dragged: false, horizontalDrag: false, verticalDrag: false,
    };
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(event.pointerId);
  }, { signal: events.signal });
  canvas.addEventListener('pointermove', event => {
    if (!pointerStart && event.pointerType === 'mouse') {
      if (aiming) {
        canvas.style.cursor = 'crosshair';
        return;
      }
      const mayOpen = cabinAvailable(), mayReplay = replayBallAvailable();
      const hit = (mayOpen || mayReplay) && pointRay(event) &&
        ((mayOpen && raycaster.intersectObject(door, true).length) || (mayReplay && raycaster.intersectObject(ball).length));
      const target = hit ? sceneTarget()?.kind : null;
      canvas.style.cursor = target === 'door' || target === 'ball' ? 'pointer' : '';
      return;
    }
    if (event.pointerId !== pointerStart?.id) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    const beganDrag = !pointerStart.dragged;
    if (beganDrag) {
      if (Math.hypot(dx, dy) <= dragThreshold) return;
      pointerStart.dragged = true;
      // Re-grab the visible bearing while the previous orbit is still easing.
      if (view !== 'close') pointerStart.orbit = renderedOrbit;
    }
    canvas.style.cursor = '';
    const angle = pointerStart.orbit - dx * 0.005;
    if (view === 'close') {
      const horizontal = Math.abs(dx), vertical = Math.abs(dy);
      // Start both axes for a diagonal gesture and ignore small cross-axis drift.
      pointerStart.horizontalDrag ||= horizontal > dragThreshold || (beganDrag && horizontal >= vertical / 2);
      pointerStart.verticalDrag ||= vertical > dragThreshold || (beganDrag && vertical >= horizontal / 2);
      const activeBall = simulation().state.ball;
      if (pointerStart.horizontalDrag) {
        if (activeBall.visible) manualContactBall = activeBall;
        closeOrbit = angle;
      }
      if (pointerStart.verticalDrag) {
        if (activeBall.visible) manualElevationBall = activeBall;
        closeElevation = THREE.MathUtils.clamp(pointerStart.elevation + dy * 0.012, -0.8, 1.4);
      }
    } else orbit = angle;
  }, { signal: events.signal });
  canvas.addEventListener('pointerleave', () => { canvas.style.cursor = ''; }, { signal: events.signal });
  function cancelPointer(event) {
    if (event.pointerId === pointerStart?.id) clearPointer();
  }
  canvas.addEventListener('pointercancel', cancelPointer, { signal: events.signal });
  canvas.addEventListener('lostpointercapture', cancelPointer, { signal: events.signal });
  window.addEventListener('blur', clearPointer, { signal: events.signal });
  canvas.addEventListener('pointerup', event => {
    if (event.pointerId !== pointerStart?.id) return;
    const { x, y, dragged } = pointerStart;
    clearPointer();
    if (dragged || Math.hypot(event.clientX - x, event.clientY - y) > dragThreshold || paused || !pointRay(event)) return;
    const target = sceneTarget();
    if (aiming) {
      onAimLanding?.(target?.kind === 'ground' ? target.point : null);
    } else if (target?.kind === 'ball') {
      canvas.style.cursor = '';
      onReplayBall(target.returned);
    } else if (target?.kind === 'door' && cabinAvailable()) {
      onCabin();
    } else if (target?.kind === 'pet') {
      onPet();
    } else if (target?.kind === 'ground') {
      const point = target.point;
      if (onGround(point.x, point.z) === false) return;
      markedWalkDestination = simulation().state.walkDestination;
      placeWalkRing(point);
      ring.visible = true;
    }
  }, { signal: events.signal });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    fail();
  }, { signal: events.signal });

  function replacePet(profile) {
    const next = createIslandPet(profile, pawSupportHeight, terrainSurface.upAt, path.stoneHeightAt, ballSupportHeight);
    scene.remove(model.group);
    // Keep the last drawn rig's shader references through the replacement draw.
    if (model !== drawnModel) releaseSceneResources([model.group], [], model.unusedGeometries);
    model = next;
    scene.add(model.group);
    shadersQueued = false;
    invalidate();
  }
  function cuePet(kind) {
    if (!reaction) return;
    if (kind) {
      const state = simulation().state;
      reaction.dataset.reaction = kind;
      // Match the cue to the time spent playing this gesture, including after a pause.
      activeReaction = { state, until: state.time + 1.45 };
    } else {
      activeReaction = null;
      reaction.hidden = true;
      delete reaction.dataset.reaction;
    }
  }
  function updateReaction(state) {
    if (!activeReaction) return;
    if (activeReaction.state !== state || state.time >= activeReaction.until) {
      cuePet(null);
      return;
    }
    reactionAnchor.setFromMatrixPosition(model.head.matrixWorld);
    reactionAnchor.y += 0.55;
    reactionAnchor.project(camera);
    const { x, y, z } = reactionAnchor;
    reaction.hidden = paused || Math.abs(x) > 0.94 || Math.abs(y) > 0.85 || z < -1 || z > 1;
    if (reaction.hidden) return;
    reaction.style.left = `${(x * 0.5 + 0.5) * 100}%`;
    reaction.style.top = `${(0.5 - y * 0.5) * 100}%`;
  }
  function setView(next) {
    if (view === next) return;
    clearPointer();
    if (view === 'close' || next === 'close') {
      // Match the stored view to its closest turn around the current bearing.
      const delta = (next === 'close' ? closeOrbit : orbit) - renderedOrbit;
      const destination = renderedOrbit + Math.atan2(Math.sin(delta), Math.cos(delta));
      if (next === 'close') closeOrbit = destination;
      else orbit = destination;
    }
    view = next;
    invalidate();
  }
  function captureView() {
    const flight = simulation().state.ball;
    const manualOrbit = flight.visible && manualContactBall === flight;
    const manualElevation = flight.visible && manualElevationBall === flight;
    return {
      orbit, closeOrbit, closeElevation, manualOrbit, manualElevation,
      flight: manualOrbit || manualElevation ? flight : null,
    };
  }
  function screenMovement(x, z) {
    const bearing = view === 'close' && lastRendered
      ? Math.atan2(camera.position.x - lookAt.x, camera.position.z - lookAt.z) : renderedOrbit;
    const sin = Math.sin(bearing), cos = Math.cos(bearing);
    return { x: x * cos + z * sin, z: z * cos - x * sin };
  }
  function callBearing() {
    return lastRendered ? Math.atan2(camera.position.x - lookAt.x, camera.position.z - lookAt.z) : renderedOrbit;
  }
  function petBearing() {
    const { x, z } = simulation().state;
    return lastRendered ? Math.atan2(camera.position.x - x, camera.position.z - z) : renderedOrbit;
  }
  function closeContactWeight(state, showingDelivery) {
    let phase = '', weight = 0;
    if (!state.ball.visible) manualContactBall = manualElevationBall = null;
    if (view === 'close' && ball.visible && !media.matches) {
      const { mode } = state;
      if (mode === 'fetchOut' || mode === 'fetchPickup') {
        const distance = Math.hypot(ball.position.x - state.x, ball.position.z - state.z);
        weight = mode === 'fetchPickup' ? 1 : 1 - THREE.MathUtils.smoothstep(distance, 1.12, 2.2);
        phase = weight ? 'pickup' : '';
      } else if (mode === 'fetchBack' || showingDelivery) {
        const origin = state.ball.origin;
        const distance = origin ? Math.hypot(origin.x - state.x, origin.z - state.z) : 0;
        weight = mode === 'fetchBack' ? 1 - THREE.MathUtils.smoothstep(distance, 0.25, 1.35) : 1;
        phase = weight ? 'delivery' : '';
      }
    }
    if (contactPhase !== phase) {
      contactPhase = phase;
      contactSide = 0;
      deliveryProbeAt = deliveryOffset = deliveryShift = 0;
    }
    return weight;
  }
  function cameraEye(out, bearing, radius, height) {
    return out.set(lookAt.x + Math.sin(bearing) * radius, height, lookAt.z + Math.cos(bearing) * radius);
  }
  function closeMeshDistance(target, eye) {
    return closeCollision.adjust(target, closeSafetyEye.copy(eye)).distanceTo(target);
  }
  function closeHardDistance(target, eye) {
    return closeClearance.hardDistance(target, eye, closeMeshDistance(target, eye));
  }
  function deliveryAngleClear(bearing, radius, height) {
    cameraEye(deliveryEye, bearing, radius, height);
    closeCollision.adjust(lookAt, deliveryEye);
    return deliveryEye.distanceTo(lookAt) >= 2.75 &&
      closeCollision.adjust(petFace, deliverySightEye.copy(deliveryEye)).equals(deliveryEye) &&
      closeCollision.adjust(ball.position, deliverySightEye.copy(deliveryEye)).equals(deliveryEye);
  }

  function canSeeDrop(state, point) {
    if (view !== 'close' || (!media.matches && manualContactBall !== state.ball)) return true;
    const { x, z } = camera.position;
    const bearing = Math.atan2(x - state.x, z - state.z);
    // The low close view needs a side angle to see the ground beyond the muzzle.
    if (Math.cos(point.yaw - bearing) < -0.25) return false;
    dropSightTarget.set(point.x, point.y, point.z);
    return closeCollision.adjust(dropSightTarget, deliverySightEye.copy(camera.position)).equals(camera.position);
  }

  function closeCarryOffset(state, contactWeight) {
    if (state.mode !== 'fetchBack' || !state.ball.carried) {
      carryStartedAt = null;
      return 0;
    }
    const automatic = view === 'close' && !media.matches &&
      manualContactBall !== state.ball && manualElevationBall !== state.ball;
    if (carryStartedAt === null) {
      carryStartedAt = state.time;
      const fromBall = closeOrbit - Math.atan2(ball.position.x - state.x, ball.position.z - state.z);
      const relative = Math.atan2(Math.sin(fromBall), Math.cos(fromBall));
      // Stay on the pickup side through the turn instead of switching sides behind the pet.
      carrySide = automatic && Math.abs(relative) > 0.85 ? -Math.sign(relative) : 0;
    }
    if (!automatic || !carrySide) return 0;
    const age = state.time - carryStartedAt;
    const entry = THREE.MathUtils.smoothstep(age, 0, 0.23);
    const exit = 1 - THREE.MathUtils.smoothstep(age, 0.42, 1.0);
    return carrySide * 0.66 * entry * exit * (1 - contactWeight);
  }

  function closeContactOrbit(state, weight, radius, height, now, dt) {
    if (!weight || manualContactBall === state.ball || pointerStart?.horizontalDrag) return closeOrbit;
    const ballBearing = Math.atan2(ball.position.x - state.x, ball.position.z - state.z);
    const fromBall = closeOrbit - ballBearing;
    const angle = Math.atan2(Math.sin(fromBall), Math.cos(fromBall));
    const rearLimit = 2.04;
    let bearing = closeOrbit;
    if (Math.abs(angle) > rearLimit) {
      // Stay on the same side when the sight line crosses directly behind the pet.
      if (!contactSide || Math.abs(angle) < Math.PI - 0.24) contactSide = Math.sign(angle);
      const sideAngle = contactSide * rearLimit - angle;
      bearing += Math.atan2(Math.sin(sideAngle), Math.cos(sideAngle)) * weight;
    }
    if (contactPhase !== 'delivery') return bearing;
    if (weight >= 0.35 && now >= deliveryProbeAt) {
      deliveryProbeAt = now + 90;
      model.head.getWorldPosition(petFace);
      // Prefer a front-side view of the drop when it leaves the head and ball clear of scenery.
      const relative = bearing - ballBearing;
      const side = Math.atan2(Math.sin(relative), Math.cos(relative));
      const towardMouth = (side > 0 ? -1 : 1) * 0.42;
      const forward = -Math.sign(side) * THREE.MathUtils.clamp(Math.abs(side) - 1.34, 0, 0.68);
      if (deliveryAngleClear(bearing + forward * weight, radius, height)) {
        deliveryOffset = forward;
      } else if (!deliveryOffset || !deliveryAngleClear(bearing + deliveryOffset * weight, radius, height)) {
        deliveryOffset = [0, towardMouth, -towardMouth]
          .find(offset => deliveryAngleClear(bearing + offset * weight, radius, height)) ?? 0;
      }
    }
    deliveryShift += THREE.MathUtils.clamp(deliveryOffset * weight - deliveryShift, -dt * 1.1, dt * 1.1);
    return bearing + deliveryShift;
  }
  function setDisplayQuality(value) {
    const smooth = value === 'smooth';
    if (smooth === manualSmooth) return;
    manualSmooth = smooth;
    shadersQueued = false;
    slowFrames = healthySeconds = 0;
    restoreAfter = performance.now() + 8000;
    if (smooth) {
      renderScale = smoothRenderScale;
      useSmoothShadows(true);
      queueResize();
    } else invalidate();
  }
  function adjustRenderScale(now, elapsed) {
    if (manualSmooth || paused || elapsed <= 0) return;
    if (elapsed > 0.08) {
      healthySeconds = 0;
      if (smoothShadows) return;
      slowFrames += 1;
      if (slowFrames < 6) return;
      if (renderScale <= 0.6) {
        renderScale = smoothRenderScale;
        useSmoothShadows(true);
      } else renderScale = renderScale === 1 ? 0.8 : 0.6;
      queueResize();
      slowFrames = 0;
      // Give a failed quality increase more time before trying it again.
      restoreAfter = now + (now - lastRestore < 3000 ? 24000 : 8000);
      return;
    }
    slowFrames = 0;
    // Wait for sustained headroom after a downgrade before raising quality one step.
    if ((!smoothShadows && renderScale === 1) || now < restoreAfter || elapsed > 0.036) {
      healthySeconds = 0;
      return;
    }
    healthySeconds += elapsed;
    if (healthySeconds < 1.5) return;
    if (smoothShadows) {
      renderScale = 0.6;
      useSmoothShadows(false);
    } else renderScale = renderScale === 0.6 ? 0.8 : 1;
    queueResize();
    healthySeconds = 0;
    lastRestore = now;
  }
  function waitingForFirstFrameShaders(now) {
    if (!preparingFirstFrame) return false;
    if (gl.isContextLost()) {
      fail();
      return true;
    }
    try {
      // Keep the first-frame budget even when a new pet or quality setting queues other shaders.
      if (now < shaderPreparationDeadline) {
        if (!shadersQueued) {
          renderer.compile(scene, camera);
          gl.flush();
          shadersQueued = true;
          shaderPreparationDeadline = Math.min(shaderPreparationDeadline, now + 1500);
          return true;
        }
        // Poll live Three.js programs in the loop that owns the visible canvas.
        if (renderer.info.programs.some(({ program }) =>
          program && !gl.getProgramParameter(program, parallelShaders.COMPLETION_STATUS_KHR))) return true;
      }
    } catch {
      // The normal renderer still handles diagnostics and its existing recovery path.
    }
    preparingFirstFrame = false;
    return false;
  }
  function frame(now) {
    if (disposed) return;
    if (document.hidden || canvas.hidden) {
      lastFrame = 0;
      slowFrames = 0;
      healthySeconds = 0;
      return;
    }
    if (paused && lastRendered && settleTime <= 0 && !resizePending) {
      lastFrame = 0;
      return;
    }
    const elapsed = lastFrame ? (now - lastFrame) / 1000 : 0;
    const dt = Math.min(elapsed, 0.1);
    try {
      adjustRenderScale(now, elapsed);
      // Keep the previous raster until the callback that draws its replacement.
      if ((resizePending && !resize()) || waitingForFirstFrameShaders(now)) {
        lastFrame = 0;
        return;
      }
    } catch (error) {
      fail(error);
      return;
    }
    lastFrame = now;
    if (!paused) onFrame(dt);
    if (!paused && !media.matches) ocean.update(dt);
    const state = simulation().state;
    model.update(state, media.matches);
    const ground = petGroundHeight(state.x, state.z);
    if (ring.visible && (state.walkDestination !== markedWalkDestination
        || Math.hypot(state.x - ring.position.x, state.z - ring.position.z) < 0.3)) {
      ring.visible = false;
      markedWalkDestination = null;
    }
    const seekingBall = state.mode === 'fetchThrow' || state.mode === 'fetchOut' || state.mode === 'fetchPickup';
    const selected = seekingBall && state.ball.selectedLanding && !state.ball.carried ? state.ball : null;
    if (selected !== markedFlight) {
      markedFlight = selected;
      landingRing.mesh.visible = Boolean(selected);
      if (selected) landingRing.markAt(selected.end);
    }
    ball.visible = state.ball.visible;
    if (ball.visible) {
      const flight = state.ball;
      if (renderedFlight !== flight) {
        renderedFlight = flight;
        lastGripHeading = null;
        lastReboundProgress = 0;
        ball.rotation.set(0, 0, 0);
      }
      const airborne = state.mode === 'fetchThrow';
      const floor = ballSupportHeight(flight.x, flight.z) + PET_BALL_RADIUS;
      ball.position.set(flight.x, airborne ? Math.max(flight.y, floor) : floor, flight.z);
      if (flight.gripBlend > 0) {
        ball.position.lerp(model.grip.getWorldPosition(gripPosition), flight.gripBlend);
        ball.position.y = Math.max(ball.position.y, ballSupportHeight(ball.position.x, ball.position.z) + PET_BALL_RADIUS);
      }
      if (flight.reboundProgress > lastReboundProgress) {
        const landing = flight.rebound.touchdown;
        rollAxis.set(flight.end.z - landing.z, 0, landing.x - flight.end.x);
        const travel = rollAxis.length() * (flight.reboundProgress - lastReboundProgress);
        ball.rotateOnWorldAxis(rollAxis.normalize(), travel / PET_BALL_RADIUS);
        lastReboundProgress = flight.reboundProgress;
      } else if (!paused && airborne && flight.reboundProgress === undefined) {
        ball.rotateX(dt * 7);
      }
      const gripHeading = flight.gripBlend === 1 ? model.group.rotation.y : null;
      // Keep the stripe angle at pickup and release, and let it turn gently with the head.
      if (lastGripHeading !== null && gripHeading !== null) ball.rotateOnWorldAxis(ballUp, gripHeading - lastGripHeading);
      lastGripHeading = gripHeading;
    }
    const near = view === 'close', following = view === 'follow';
    desiredLook.set(near || following ? state.x : -0.3, near ? 1.1 + model.shoreDrop : 0.45, near || following ? state.z : -0.25);
    const showingDelivery = state.mode === 'fetchDeliver' || (state.mode === 'idle'
      && state.time - (state.ball.deliveredAt ?? -Infinity) <= deliveryFramingSeconds);
    const contactWeight = closeContactWeight(state, showingDelivery);
    const framePursuit = near && seekingBall && ball.visible && !media.matches &&
      manualContactBall !== state.ball && manualElevationBall !== state.ball && !pointerStart?.dragged;
    let pursuitWeight = 0;
    if (framePursuit) {
      // Lead the airborne ball toward its landing so the camera has time to open up.
      const lead = state.mode === 'fetchThrow' ? 0.45 : 0;
      const dx = THREE.MathUtils.lerp(ball.position.x, state.ball.end.x, lead) - state.x;
      const dz = THREE.MathUtils.lerp(ball.position.z, state.ball.end.z, lead) - state.z;
      pursuitWeight = THREE.MathUtils.smoothstep(Math.hypot(dx, dz), 1.2, 4.6) * (1 - contactWeight);
      desiredLook.x += dx * 0.43 * pursuitWeight;
      desiredLook.z += dz * 0.43 * pursuitWeight;
    }
    if (contactWeight) {
      desiredLook.x += (ball.position.x - state.x) * contactWeight * 0.24;
      desiredLook.z += (ball.position.z - state.z) * contactWeight * 0.24;
      desiredLook.y = THREE.MathUtils.lerp(desiredLook.y, ground + 0.66, contactWeight);
    }
    if (restoringView && !lastRendered) lookAt.copy(desiredLook);
    else lookAt.lerp(desiredLook, 1 - Math.exp(-4 * Math.max(dt, 0.001)));
    const narrow = camera.aspect < 0.8;
    const radius = near ? (narrow ? 6.5 : 4.8) + 2.8 * pursuitWeight : following ? (narrow ? 14 : 12) : narrow ? 34 : 24.5;
    const normalHeight = near ? (narrow ? 3 : 2.6) + 0.7 * pursuitWeight : following ? 7.5 : narrow ? 28 : 19;
    const baseHeight = THREE.MathUtils.lerp(normalHeight, ground + 1.25, contactWeight);
    // Give pickup and delivery their own height unless the player adjusts it in this round.
    const elevationWeight = manualElevationBall === state.ball ? 1 : 1 - contactWeight;
    const height = near ? Math.max(ground + 0.75, baseHeight + closeElevation * elevationWeight) : baseHeight;
    const blend = lastRendered ? 1 - Math.exp(-5 * dt) : 1;
    const carryOffset = closeCarryOffset(state, contactWeight);
    const bearing = near ? closeContactOrbit(state, contactWeight, radius, height, now, dt) + carryOffset : orbit;
    const orbitBlend = carryOffset ? 1 - Math.exp(-8 * dt) : blend;
    renderedOrbit = THREE.MathUtils.lerp(renderedOrbit, bearing, orbitBlend);
    renderedRadius = THREE.MathUtils.lerp(renderedRadius, radius, blend);
    renderedHeight = THREE.MathUtils.lerp(renderedHeight, height, blend);
    cameraEye(camera.position, renderedOrbit, renderedRadius, renderedHeight);
    let distance = Infinity;
    if (near) {
      const safe = closeTrunks.place(lookAt, camera.position, dt, closeHardDistance, closeClearance.distance)
        ?? closeMeshDistance(lookAt, camera.position);
      distance = closeClearance.place(lookAt, camera.position, safe, dt);
    } else {
      closeTrunks.reset();
      closeClearance.reset();
    }
    camera.lookAt(lookAt);
    const fetching = state.mode.startsWith('fetch');
    const returnedBall = near && ball.visible && state.ball.deliveredAt !== undefined &&
      Math.hypot(ball.position.x - state.x, ball.position.z - state.z) < 1.65 ? ball : null;
    closeFraming.update(model.group, camera, closeCameraField(distance), distance, dt, returnedBall, fetching,
      framePursuit ? ball : null);
    if (markedFlight) {
      const distance = camera.position.distanceTo(landingRing.mesh.position);
      landingRing.mesh.material.opacity = THREE.MathUtils.lerp(0.60, 1, THREE.MathUtils.smoothstep(distance, 7, 17));
    }
    model.head.getWorldPosition(petFace);
    petChest.set(state.x, ground + 0.65, state.z);
    treeVisibility.update(camera.position, petFace, petChest, dt, media.matches, near ? model.paws : null);
    sky.position.copy(camera.position);
    try {
      groundContact.update(state, model.paws, smoothShadows && ball.visible ? ball.position : null);
      renderer.render(scene, camera);
    } catch (error) {
      fail(error);
      return;
    }
    if (renderer.getContext().isContextLost()) {
      fail();
      return;
    }
    if (drawnModel !== model) {
      if (drawnModel) releaseSceneResources([drawnModel.group], [], drawnModel.unusedGeometries);
      drawnModel = model;
    }
    updateReaction(state);
    const groundedDelivery = !state.ball.carried && showingDelivery;
    if (!paused && ball.visible && (groundedDelivery || fetching)) {
      const petMightHideBall = groundedDelivery || state.ball.carried || state.ball.gripBlend > 0;
      fetchMarker?.update(ball.position, camera, now, petMightHideBall ? model.group : null, fetching);
    }
    else fetchMarker?.hide();
    settleTime = Math.max(0, settleTime - dt);
    const firstFrame = !lastRendered;
    lastRendered = now;
    if (firstFrame) onReady();
  }
  function fail(error) {
    if (disposed) return;
    dispose();
    onUnavailable(error);
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    cuePet(null);
    fetchMarker?.hide();
    clearPointer();
    events.abort();
    resizeObserver.disconnect();
    closeFraming.dispose();
    renderer.setAnimationLoop(null);
    if (drawnModel && drawnModel !== model) {
      releaseSceneResources([drawnModel.group], [], drawnModel.unusedGeometries);
    }
    releaseSceneResources([scene], ocean.textures, model.unusedGeometries);
    renderer.dispose();
    renderer.forceContextLoss();
    scene.clear();
  }
  renderer.setAnimationLoop(frame);
  return {
    replacePet, dispose, cuePet, setView, captureView, setDisplayQuality, setAiming, screenMovement, callBearing, petBearing, canSeeDrop, invalidate,
    prepareThrow,
    canPlaceBall: point => clearance().canPlaceBall(point), ballSupportHeight,
    setPaused(next) {
      paused = next;
      lastFrame = 0;
      slowFrames = 0;
      healthySeconds = 0;
      if (paused) {
        clearPointer();
        if (reaction) reaction.hidden = true;
        fetchMarker?.hide();
        canvas.style.cursor = '';
      }
    },
    snapshot() { return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, view }; },
  };
}
