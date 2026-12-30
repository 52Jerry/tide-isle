import test from 'node:test';
import assert from 'node:assert/strict';
import { newPetSave, normalizePetSave, loadPetSave, persistPetSave, createPetSimulation, createPawGait, canPetWalk, petGroundHeight, PAW_SOLE_OFFSET, PET_BALL_RADIUS, PET_OBSTACLES } from '../dist/pet-life.mjs';
import { createIslandPet } from '../dist/pet-model.js';
import { createPetCabin } from '../dist/pet-cabin.js';
import { createPetPath } from '../dist/pet-path.js';
import { createPetGrove } from '../dist/pet-grove.js';
import { createPetBallClearance } from '../dist/pet-ball-clearance.js';
import { createPetBallMarker } from '../dist/pet-ball-marker.js';
import { createPetCloseFraming } from '../dist/pet-close-framing.js';
import { createPetTreeVisibility } from '../dist/pet-canopy-visibility.js';
import { closeCameraField, createPetCameraClearance, createPetTrunkCameraAvoidance, PET_CAMERA_FOV } from '../dist/pet-camera-clearance.js';
import { coastalPoint, createPetOcean, createPetTerrain, createPetTerrainSampler } from '../dist/pet-coast.js';
import { releaseSceneResources } from '../dist/scene-resources.js';
import { BoxGeometry, Color, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, PerspectiveCamera, Raycaster, SphereGeometry, Triangle, Vector3 } from '../dist/vendor/three.module.js';

test('wide views reveal only foreground tree parts and restore full coverage when clear', () => {
  const wood = new InstancedMesh(new SphereGeometry(0.3), new MeshStandardMaterial(), 1);
  wood.setMatrixAt(0, new Matrix4().makeTranslation(0, 0.65, 3));
  const crowns = new InstancedMesh(new SphereGeometry(0.4), new MeshStandardMaterial(), 3);
  crowns.setMatrixAt(0, new Matrix4().makeTranslation(0, 1, 3));
  crowns.setMatrixAt(1, new Matrix4().makeTranslation(1.6, 1, 3));
  crowns.setMatrixAt(2, new Matrix4().makeTranslation(0, 1, -2));
  const visibility = createPetTreeVisibility(wood, crowns);
  const eye = new Vector3(0, 1, 6), face = new Vector3(0, 1, 0), chest = new Vector3(0, 0.5, 0);
  const coverage = crowns.geometry.getAttribute('canopyCoverage');
  visibility.update(eye, face, chest, 1 / 60, false);
  assert.ok(coverage.getX(0) > 0.16 && coverage.getX(0) < 1);
  visibility.update(eye, face, chest, 1 / 60, true);
  assert.deepEqual([...coverage.array], [Math.fround(0.16), 1, 1]);
  assert.equal(wood.geometry.getAttribute('canopyCoverage').getX(0), Math.fround(0.16));
  eye.x = face.x = chest.x = -3;
  for (let i = 0; i < 24; i++) visibility.update(eye, face, chest, 1 / 20, false);
  assert.deepEqual([...coverage.array], [1, 1, 1]);
  eye.x = face.x = chest.x = 0;
  visibility.update(eye, face, chest, 1 / 60, true);
  visibility.reset();
  assert.deepEqual([...coverage.array], [1, 1, 1]);
  releaseSceneResources([wood, crowns]);
});

test('a close view reveals a paw hidden by a trunk beside the face and chest', () => {
  const wood = new InstancedMesh(new BoxGeometry(0.2, 0.6, 0.2), new MeshStandardMaterial(), 2);
  wood.setMatrixAt(0, new Matrix4().makeTranslation(0.8, 0.66, 3));
  wood.setMatrixAt(1, new Matrix4().makeTranslation(1.87, -0.06, -1));
  wood.setColorAt(0, new Color(0x698197));
  wood.castShadow = true;
  const crowns = new InstancedMesh(new SphereGeometry(0.2), new MeshStandardMaterial(), 1);
  crowns.setMatrixAt(0, new Matrix4().makeTranslation(2, 2, 3));
  const visibility = createPetTreeVisibility(wood, crowns);
  const eye = new Vector3(0, 1.2, 6), face = new Vector3(0, 1, 0), chest = new Vector3(0, 0.7, 0);
  const woodCoverage = wood.geometry.getAttribute('canopyCoverage').array;
  const paw = new Vector3(1.6, 0.12, 0);
  visibility.update(eye, face, chest, 1 / 30, true);
  assert.deepEqual([...woodCoverage], [1, 1]);
  assert.equal(wood.children.length, 0);
  visibility.update(eye, face, chest, 1 / 30, true, [paw]);
  assert.deepEqual([...woodCoverage], [Math.fround(0.16), 1]);
  assert.equal(crowns.geometry.getAttribute('canopyCoverage').getX(0), 1);
  assert.equal(wood.children.length, 1);
  const [faded] = wood.children;
  const originalMatrix = new Matrix4();
  wood.getMatrixAt(0, originalMatrix);
  assert.equal(faded.geometry, wood.geometry);
  assert.deepEqual(faded.matrix.toArray(), originalMatrix.toArray());
  assert.equal(faded.visible, true);
  assert.equal(faded.material.transparent, true);
  assert.equal(faded.material.depthWrite, false);
  assert.equal(faded.material.opacity, woodCoverage[0]);
  assert.equal(faded.material.color.getHex(), 0x698197);
  assert.equal(wood.castShadow, true);
  assert.equal(faded.castShadow, false);
  wood.updateMatrixWorld();
  const ray = new Raycaster(eye, paw.clone().sub(eye).normalize(), 0, eye.distanceTo(paw));
  const hits = ray.intersectObject(wood, true);
  assert.ok(hits.some(hit => hit.object === wood && hit.instanceId === 0));
  assert.ok(hits.every(hit => hit.object === wood));
  visibility.update(eye, face, chest, 0.15, true);
  assert.deepEqual([...woodCoverage], [1, 1]);
  assert.equal(faded.visible, false);
  visibility.update(eye, face, chest, 1 / 30, true, [paw]);
  assert.equal(wood.children.length, 1);
  assert.ok(wood.children[0] === faded && faded.visible);
  visibility.reset();
  assert.equal(faded.visible, false);
  assert.deepEqual(releaseSceneResources([wood, crowns]), { instances: 2, geometries: 2, textures: 0, materials: 3 });
});

test('the ball marker follows occluded on-screen positions and clears without stale coverage', () => {
  const camera = new PerspectiveCamera(60, 1.6, 0.1, 100);
  camera.position.set(0, 1, 8);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld(true);
  const tree = new InstancedMesh(new BoxGeometry(2, 2, 1), new MeshStandardMaterial(), 1);
  tree.setMatrixAt(0, new Matrix4().makeTranslation(0, 1, 4));
  const coverage = new InstancedBufferAttribute(new Float32Array([1]), 1);
  tree.geometry.setAttribute('canopyCoverage', coverage);
  const element = { hidden: true, dataset: {}, style: {} };
  const marker = createPetBallMarker(element, [tree]);
  const blocked = new Vector3(0, 1, 0), clear = new Vector3(3, 1, 0);

  marker.update(clear, camera, 100);
  assert.equal(element.hidden, true);
  marker.update(blocked, camera, 150);
  assert.equal(element.hidden, false);
  assert.equal(element.dataset.mode, 'occluded');
  assert.deepEqual(element.style, { left: '50%', top: '50%' });
  marker.update(new Vector3(0.2, 1, 0), camera, 165);
  assert.ok(parseFloat(element.style.left) > 50);

  coverage.setX(0, 0.16);
  marker.update(blocked, camera, 250);
  assert.equal(element.hidden, true);
  coverage.setX(0, 1);
  marker.update(blocked, camera, 300);
  assert.equal(element.hidden, false);
  marker.update(new Vector3(25, 1, 0), camera, 301);
  assert.equal(element.hidden, true);
  marker.update(blocked, camera, 302);
  assert.equal(element.hidden, false);
  marker.hide();
  assert.equal(element.hidden, true);
  releaseSceneResources([tree]);
});

test('short close framing keeps the grounded ball and paws above the returning action bar', t => {
  const previous = globalThis.ResizeObserver;
  globalThis.ResizeObserver = class { observe() {} disconnect() {} };
  t.after(() => { globalThis.ResizeObserver = previous; });
  const width = 864, height = 360;
  let fetching = true;
  const actionBar = {
    getBoundingClientRect: () => ({
      left: 237, right: 627, top: 265, bottom: 325,
      width: fetching ? 0 : 390, height: fetching ? 0 : 60,
    }),
  };
  const canvas = { clientWidth: width, clientHeight: height, ownerDocument: { querySelectorAll: () => [actionBar] } };
  const framing = createPetCloseFraming(canvas, () => {});
  t.after(() => framing.dispose());
  const pet = new Mesh(new BoxGeometry(1.1, 1.75, 0.8), new MeshStandardMaterial());
  pet.position.set(0, 0.875, 0.08);
  const ball = new Mesh(new SphereGeometry(0.14), new MeshStandardMaterial());
  ball.position.set(-0.35, 0.14, 1.28);
  t.after(() => releaseSceneResources([pet, ball]));
  const baseField = 38, distance = 4.8;
  const camera = new PerspectiveCamera(baseField, width / height, 0.1, 100);
  const eye = new Vector3(0, 2.6, distance);
  camera.position.copy(eye);
  camera.lookAt(0, 1.1, 0);
  camera.updateMatrixWorld();
  const paw = new Vector3(0, 0, 0.48);
  const lowBall = new Vector3(ball.position.x, 0, ball.position.z);
  const projectedY = point => height * (1 - point.clone().project(camera).y) / 2;
  assert.ok(projectedY(paw) > 265 && projectedY(lowBall) > 265);

  framing.update(pet, camera, baseField, distance, 1 / 60, null, fetching);
  fetching = false;
  framing.update(pet, camera, baseField, distance, 1 / 60, ball, fetching);
  assert.ok(projectedY(paw) <= 255 && projectedY(lowBall) <= 255);
  assert.deepEqual(camera.position.toArray(), eye.toArray());

  framing.update(pet, camera, baseField, Infinity, 1 / 60, ball, fetching);
  assert.equal(camera.fov, baseField);
  assert.equal(camera.view?.enabled, false);
});

test('desktop close framing holds both subjects when the ball travels past the frame', t => {
  const previous = globalThis.ResizeObserver;
  globalThis.ResizeObserver = class { observe() {} disconnect() {} };
  t.after(() => { globalThis.ResizeObserver = previous; });
  const width = 1120, height = 720;
  const canvas = { clientWidth: width, clientHeight: height, ownerDocument: { querySelectorAll: () => [] } };
  const framing = createPetCloseFraming(canvas, () => {});
  t.after(() => framing.dispose());
  const pet = new Mesh(new BoxGeometry(1.1, 1.5, 0.8), new MeshStandardMaterial());
  pet.position.y = 0.75;
  const ball = new Mesh(new SphereGeometry(0.14), new MeshStandardMaterial());
  ball.position.set(4.6, 0.14, 1.1);
  t.after(() => releaseSceneResources([pet, ball]));
  const camera = new PerspectiveCamera(38, width / height, 0.1, 100);
  const eye = new Vector3(0, 2.6, 4.8);
  camera.position.copy(eye);
  camera.lookAt(0, 1.1, 0);
  camera.updateMatrixWorld();
  assert.ok(ball.position.clone().project(camera).x > 1);

  framing.update(pet, camera, 38, 5, 1 / 60, null, true, ball);
  for (const subject of [ball.position, new Vector3(-0.55, 0, 0.4), new Vector3(0.55, 1.5, 0.4)]) {
    const projected = subject.clone().project(camera);
    assert.ok(Math.abs(projected.x) < 0.98 && Math.abs(projected.y) < 0.98);
  }
  assert.deepEqual(camera.position.toArray(), eye.toArray());

  const pursuitFov = camera.fov;
  framing.update(pet, camera, 38, 5, 1 / 60, null, true);
  assert.ok(camera.fov > 38 && camera.fov < pursuitFov);
  for (let frame = 0; frame < 180; frame++) framing.update(pet, camera, 38, 5, 1 / 60, null, false);
  assert.equal(camera.fov, 38);
  assert.equal(camera.view?.enabled, false);
});

test('the grounded ball marker responds to a moving blocker', () => {
  const camera = new PerspectiveCamera(60, 1.6, 0.1, 100);
  camera.position.set(0, 1, 4.8);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld(true);
  const pet = new Mesh(new BoxGeometry(0.8, 0.8, 0.9), new MeshStandardMaterial());
  pet.position.set(0, 1, 0.5);
  pet.updateMatrixWorld(true);
  const ball = new Vector3(0, 1, -0.96);
  const element = { hidden: true, dataset: {}, style: {} };
  const marker = createPetBallMarker(element, []);
  marker.update(ball, camera, 10);
  assert.equal(element.hidden, true);
  marker.update(ball, camera, 60, pet);
  assert.equal(element.hidden, false);

  pet.scale.y = 0.21;
  pet.updateMatrixWorld(true);
  marker.update(ball, camera, 115, pet);
  assert.equal(element.hidden, true, 'the exposed top and bottom of the ball need no marker');

  pet.position.x = 1.8;
  pet.updateMatrixWorld(true);
  marker.update(ball, camera, 170, pet);
  assert.equal(element.hidden, true);
  releaseSceneResources([pet]);
});

test('a lost ball points in the correct direction behind the camera and clears when visible again', () => {
  const width = 390, height = 844;
  const camera = new PerspectiveCamera(60, width / height, 0.1, 100);
  camera.position.set(0, 1, 8);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld(true);
  const control = { left: 354, right: 390, top: 330, bottom: 465, width: 36, height: 135 };
  const element = {
    hidden: true,
    dataset: {},
    style: { setProperty(key, value) { this[key] = value; } },
    ownerDocument: {
      defaultView: { innerWidth: width, innerHeight: height },
      querySelectorAll: () => [{ getBoundingClientRect: () => control }],
    },
  };
  const marker = createPetBallMarker(element, []);
  const behindRight = new Vector3(2, 1.25, 9);
  marker.update(behindRight, camera, 1, null, true);
  assert.equal(element.dataset.mode, 'edge');
  assert.equal(element.hidden, false);
  const angle = parseFloat(element.style['--fetch-marker-angle']);
  assert.ok(angle > 0 && angle < Math.PI / 2);
  const left = parseFloat(element.style.left) / 100 * width;
  assert.ok(left > width / 2 && left <= control.left - 30);

  const partlyVisible = new Vector3(1.015 * 8 / camera.projectionMatrix.elements[0], 1, 0);
  marker.update(partlyVisible, camera, 2, null, true);
  assert.equal(element.hidden, true);
  assert.equal(element.dataset.mode, undefined);

  marker.update(new Vector3(0, 1, 9), camera, 3, null, true);
  assert.equal(element.dataset.mode, 'edge');
  assert.equal(parseFloat(element.style['--fetch-marker-angle']), Math.PI);
  marker.hide();
  assert.equal(element.hidden, true);
});

test('sustained HUD coverage points toward the ball from a clear spot and resets on pause', () => {
  const width = 864, height = 650;
  const camera = new PerspectiveCamera(60, width / height, 0.1, 100);
  camera.position.set(0, 1, 8);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld(true);
  const bounds = (left, top, right, bottom) => ({ left, top, right, bottom, width: right - left, height: bottom - top });
  const card = bounds(370, 270, 510, 390);
  const hiddenReminder = {
    checkVisibility: () => false,
    getBoundingClientRect: () => bounds(0, 0, width, height),
  };
  const emptyFeedback = {
    id: 'world-feedback',
    textContent: '',
    getBoundingClientRect: () => bounds(0, 0, width, height),
  };
  const element = {
    hidden: true,
    dataset: {},
    style: { setProperty(key, value) { this[key] = value; } },
    ownerDocument: {
      defaultView: { innerWidth: width, innerHeight: height },
      querySelectorAll: () => [{ getBoundingClientRect: () => card }, hiddenReminder, emptyFeedback],
    },
  };
  const marker = createPetBallMarker(element, []);
  const hidden = new Vector3(0, 1, 0);
  const visible = new Vector3(3, 1, 0);
  const partial = new Vector3((card.left + 1 - width / 2) * 16 / (camera.projectionMatrix.elements[0] * width), 1, 0);
  const update = (point, time, tracking = true) => marker.update(point, camera, time, null, tracking);
  update(partial, 10);
  update(partial, 160);
  assert.equal(element.hidden, true);
  update(hidden, 181);
  update(hidden, 241);
  assert.equal(element.hidden, true);
  update(hidden, 301);
  assert.equal(element.dataset.mode, 'hud');
  const left = parseFloat(element.style.left) / 100 * width;
  const top = parseFloat(element.style.top) / 100 * height;
  const direction = Math.atan2(width / 2 - left, top - height / 2);
  assert.ok(top <= card.top - 30 + 1e-9);
  assert.ok(Math.abs(parseFloat(element.style['--fetch-marker-angle']) - direction) < 1e-9);
  update(visible, 302);
  assert.equal(element.hidden, true);
  update(hidden, 350);
  marker.hide();
  update(hidden, 500);
  assert.equal(element.hidden, true);
  update(hidden, 620);
  assert.equal(element.dataset.mode, 'hud');
  update(hidden, 621, false);
  assert.equal(element.hidden, true);
});

test('both pet torso surfaces are closed and use consistently wound faces', () => {
  for (const species of ['cat', 'dog']) {
    const rig = createIslandPet({ species });
    const { index, attributes } = rig.group.getObjectByName('pet-torso').geometry;
    const connections = new Map();
    for (let i = 0; i < index.count; i += 3) {
      const triangle = [index.getX(i), index.getX(i + 1), index.getX(i + 2)];
      assert.equal(new Set(triangle).size, 3);
      for (let vertex = 0; vertex < 3; vertex++) {
        const a = triangle[vertex], b = triangle[(vertex + 1) % 3];
        const key = Math.min(a, b) * attributes.position.count + Math.max(a, b);
        const edge = connections.get(key) ?? { count: 0, winding: 0 };
        edge.count++;
        edge.winding += Math.sign(b - a);
        connections.set(key, edge);
      }
    }
    assert.ok([...connections.values()].every(edge => edge.count === 2 && edge.winding === 0));
    assert.equal(attributes.position.count - connections.size + index.count / 3, 2);
    assert.equal(attributes.color.count, attributes.position.count);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
});

test('cat ear bevels share light directions across seams and keep both caps flat', () => {
  const rig = createIslandPet({ species: 'cat' });
  const left = rig.group.getObjectByName('pet-ear-left').children[0];
  const right = rig.group.getObjectByName('pet-ear-right').children[0];
  assert.equal(left.geometry, right.geometry);
  const { position, normal } = left.geometry.attributes;
  const { min, max } = left.geometry.boundingBox;
  const seen = new Map();
  let bevel = 0;
  for (let index = 0; index < position.count; index++) {
    const depth = position.getZ(index);
    const key = [position.getX(index), position.getY(index), depth].join('/');
    const direction = [normal.getX(index), normal.getY(index), normal.getZ(index)];
    assert.ok(Math.abs(Math.hypot(...direction) - 1) < 1e-6);
    if (seen.has(key)) assert.deepEqual(direction, seen.get(key));
    else seen.set(key, direction);
    if (depth === min.z || depth === max.z) {
      assert.deepEqual(direction, [0, 0, depth === min.z ? -1 : 1]);
    } else if (Math.abs(direction[2]) > 0.1 && Math.abs(direction[2]) < 0.9) {
      bevel++;
    }
  }
  assert.ok(seen.size < position.count);
  assert.ok(bevel > 0);
  releaseSceneResources([rig.group], [], rig.unusedGeometries);
});

test('coat and eye textures are held by each rig and released on pet replacement', () => {
  const cat = createIslandPet({ species: 'cat', coat: 'frost' });
  const dog = createIslandPet({ species: 'dog', coat: 'silver' });
  const names = ['pet-face', 'pet-torso', 'front-left-leg', 'front-right-leg', 'rear-left-leg', 'rear-right-leg', 'pet-tail'];
  const catMap = cat.group.getObjectByName('pet-face').material.bumpMap;
  const dogMap = dog.group.getObjectByName('pet-face').material.bumpMap;
  assert.notEqual(catMap, dogMap);
  assert.equal(catMap.image.data, dogMap.image.data);
  assert.equal(dogMap.image.data.length, 128 ** 2);
  const catTorso = cat.group.getObjectByName('pet-torso');
  const catMarkings = catTorso.material.map;
  assert.ok(catMarkings.isDataTexture);
  assert.equal(catMarkings.channel, 1);
  assert.equal(catTorso.geometry.attributes.uv1.count, catTorso.geometry.attributes.position.count);
  assert.equal(catTorso.material.bumpMap, catMap);
  assert.equal(dog.group.getObjectByName('pet-torso').material.map, null);
  for (const name of names) {
    const { geometry, material } = dog.group.getObjectByName(name);
    assert.equal(material.bumpMap, dogMap);
    assert.equal(geometry.attributes.uv.count, geometry.attributes.position.count);
  }
  const tail = dog.group.getObjectByName('pet-tail');
  const sim = createPetSimulation();
  dog.update(sim.update(1 / 60));
  const uv = tail.geometry.attributes.uv.array.slice();
  const pose = tail.geometry.attributes.position.array.slice();
  sim.pet();
  for (let i = 0; i < 30; i++) dog.update(sim.update(1 / 60));
  assert.deepEqual(tail.geometry.attributes.uv.array, uv);
  assert.notDeepEqual(tail.geometry.attributes.position.array, pose);

  const eyeMap = (pet, side) => pet.group.getObjectByName('pet-cornea-' + side).material.map;
  const catEye = eyeMap(cat, 'left'), dogEye = eyeMap(dog, 'left');
  assert.equal(catEye, eyeMap(cat, 'right'));
  assert.equal(dogEye, eyeMap(dog, 'right'));
  assert.notEqual(catEye, dogEye);
  let catDisposals = 0, dogDisposals = 0;
  let catEyeDisposals = 0, dogEyeDisposals = 0, catMarkingsDisposals = 0;
  catMap.addEventListener('dispose', () => catDisposals++);
  dogMap.addEventListener('dispose', () => dogDisposals++);
  catEye.addEventListener('dispose', () => catEyeDisposals++);
  dogEye.addEventListener('dispose', () => dogEyeDisposals++);
  catMarkings.addEventListener('dispose', () => catMarkingsDisposals++);
  assert.equal(releaseSceneResources([cat.group], [], cat.unusedGeometries).textures, 3);
  assert.deepEqual([catDisposals, catEyeDisposals, catMarkingsDisposals, dogDisposals, dogEyeDisposals], [1, 1, 1, 0, 0]);
  assert.equal(releaseSceneResources([dog.group], [], dog.unusedGeometries).textures, 2);
  assert.deepEqual([catDisposals, catEyeDisposals, catMarkingsDisposals, dogDisposals, dogEyeDisposals], [1, 1, 1, 1, 1]);
});

test('the face shell keeps pupils and closed eyelid curves visible from the front', () => {
  for (const species of ['cat', 'dog']) {
    const rig = createIslandPet({ species });
    rig.update(createPetSimulation().state);
    rig.group.updateMatrixWorld(true);
    const skin = rig.group.getObjectByName('pet-face');
    const eyeView = rig.head.localToWorld(new Vector3(0, 0.10, 4.8));
    for (const side of ['left', 'right']) {
      const eye = rig.group.getObjectByName('pet-cornea-' + side);
      const pupil = eye.localToWorld(new Vector3(0, 0, 1));
      const lid = rig.group.getObjectByName('pet-eyelid-' + side);
      const eyelid = lid.localToWorld(lid.geometry.parameters.path.getPoint(0.5));
      for (const target of [pupil, eyelid]) {
        const direction = target.clone().sub(eyeView);
        const distance = direction.length() - 0.001;
        const ray = new Raycaster(eyeView, direction.normalize(), 0, distance);
        assert.equal(ray.intersectObject(skin).length, 0, species + ' ' + side);
      }
    }
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
});

test('sea color uses the rendered shelf and the waterline shares its clock', () => {
  const terrain = createPetTerrain(), sample = createPetTerrainSampler(terrain);
  const ocean = createPetOcean(sample.heightAt);
  const { uShoreDepth, uShoreHalfSize, uWaterTime } = ocean.mesh.material.uniforms;
  const { width, height, data } = uShoreDepth.value.image;
  const shelf = coastalPoint(0, 0.84);
  const x = Math.floor((shelf.x / uShoreHalfSize.value.x + 1) * width / 2);
  const y = Math.floor((shelf.z / uShoreHalfSize.value.y + 1) * height / 2);
  const worldX = ((x + 0.5) / width * 2 - 1) * uShoreHalfSize.value.x;
  const worldZ = ((y + 0.5) / height * 2 - 1) * uShoreHalfSize.value.y;
  const depth = ocean.mesh.position.y - sample.heightAt(worldX, worldZ);
  assert.ok(depth > 0 && depth < 0.18, 'test point is on the submerged shelf');
  assert.equal(data[(y * width + x) * 4], Math.round(depth * 255));
  assert.equal(ocean.waterline.material.uniforms.uWaterTime, uWaterTime);
  const surface = ocean.mesh.geometry.getAttribute('position');
  const prior = surface.version;
  ocean.update(0.47);
  assert.equal(uWaterTime.value, 0.47);
  assert.equal(surface.version, prior);
  const released = releaseSceneResources([ocean.mesh, ocean.waterline, terrain], ocean.textures);
  assert.equal(released.textures, 2);
});

test('the cottage path is embedded and samples its visible surface for support', () => {
  const ground = createPetTerrainSampler(createPetTerrain()).heightAt;
  const path = createPetPath(PET_OBSTACLES[0], ground);
  assert.equal(path.placements.length, 12);
  path.stones.updateMatrixWorld(true);
  const geometry = path.stones.geometry, positions = geometry.attributes.position, indices = geometry.index.array;
  const edges = new Map();
  for (let start = 0; start < indices.length; start += 3) {
    for (let side = 0; side < 3; side++) {
      const a = indices[start + side], b = indices[start + (side + 1) % 3];
      const key = Math.min(a, b) * positions.count + Math.max(a, b);
      edges.set(key, (edges.get(key) ?? 0) + 1);
    }
  }
  const rim = new Set();
  for (const [key, count] of edges) {
    if (count !== 1) continue;
    rim.add(Math.floor(key / positions.count));
    rim.add(key % positions.count);
  }
  assert.ok(rim.size > 200);
  for (const i of rim) {
    assert.ok(positions.getY(i) < ground(positions.getX(i), positions.getZ(i)) - 0.010);
  }
  const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
  for (const { x, z, width } of path.placements) {
    assert.ok(canPetWalk(x, z));
    assert.ok(path.heightAt(x, z) - ground(x, z) > 0.036);
    assert.ok(path.heightAt(x, z) - ground(x, z) < 0.045);
    for (let row = -5; row <= 5; row++) for (let col = -5; col <= 5; col++) {
      const sx = x + col * (width + 0.06) / 5, sz = z + row * (width + 0.06) / 5;
      ray.ray.origin.set(sx, 2, sz);
      const hits = ray.intersectObject(path.stones);
      const surface = Math.max(ground(sx, sz), hits[0]?.point.y ?? -Infinity);
      assert.ok(Math.abs(path.heightAt(sx, sz) - surface) < 0.000001, `support mismatch at ${sx}, ${sz}`);
    }
  }
});

test('the path contact shadow follows the visible terrain and fades outside the stones', () => {
  const ground = createPetTerrainSampler(createPetTerrain()).heightAt;
  const path = createPetPath(PET_OBSTACLES[0], ground);
  const { position, color } = path.contact.geometry.attributes;
  let feathered = 0, visibleShoulder = 0;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i), offset = position.getY(i) - ground(x, z);
    assert.ok(Math.abs(offset - 0.004) < 0.000001);
    if (path.heightAt(x, z) >= position.getY(i)) continue;
    const alpha = color.getW(i);
    if (alpha === 0) feathered++;
    if (alpha > 0.05 && alpha < 0.15) visibleShoulder++;
  }
  assert.ok(feathered > 200);
  assert.ok(visibleShoulder > 100);
});

test('the grove clearance volumes enclose the rendered crowns', () => {
  const { wood, foliage, volumes } = createPetGrove(petGroundHeight);
  const matrix = new Matrix4(), vertex = new Vector3();
  assert.equal(volumes.length, foliage.count);
  const positions = foliage.geometry.getAttribute('position');
  for (let instance = 0; instance < foliage.count; instance++) {
    foliage.getMatrixAt(instance, matrix);
    const { center, size } = volumes[instance];
    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i).applyMatrix4(matrix).sub(center).divide(size);
      assert.ok(vertex.lengthSq() <= 1 + 1e-5);
    }
  }
  releaseSceneResources([wood, foliage]);
});

test('grove bark uses the same lighting normal on both sides of each wrap seam', () => {
  const { wood, foliage } = createPetGrove(petGroundHeight);
  const { parameters, attributes } = wood.geometry;
  const length = parameters.radialSegments + 1;
  const start = new Vector3(), end = new Vector3();
  for (let row = 0; row <= parameters.heightSegments; row++) {
    start.fromBufferAttribute(attributes.normal, row * length);
    end.fromBufferAttribute(attributes.normal, row * length + length - 1);
    assert.ok(start.distanceTo(end) < 1e-6);
    assert.ok(Math.abs(start.length() - 1) < 1e-6);
  }
  releaseSceneResources([wood, foliage]);
});

test('the close camera eases around a tree trunk before a hard collision', () => {
  const tree = { x: 0, z: 1.5, radius: 0.125 };
  const avoidance = createPetTrunkCameraAvoidance([tree]);
  const target = new Vector3(0.44, 1.1, 0);
  const eye = new Vector3();
  let previousBearing = 0;
  let turned = false;

  function place() {
    eye.set(target.x, 2.6, 4.8);
    avoidance.place(target, eye, 1 / 60);
    const bearing = Math.atan2(eye.x - target.x, eye.z - target.z);
    assert.ok(Math.abs(bearing - previousBearing) <= 1.8 / 60 + 1e-10);
    assert.ok(Math.abs(bearing) <= 0.42 + 1e-10);
    assert.equal(eye.y, 2.6);
    assert.ok(Math.abs(Math.hypot(eye.x - target.x, eye.z - target.z) - 4.8) < 1e-10);
    previousBearing = bearing;
    return bearing;
  }

  for (let step = 0; step <= 100; step++) {
    target.x = 0.44 - step * 0.006;
    const bearing = place();
    const separation = Math.abs((tree.x - target.x) * Math.cos(bearing) - tree.z * Math.sin(bearing));
    assert.ok(separation > tree.radius);
    turned ||= bearing > 0.08;
  }
  assert.ok(turned);
  target.x = -1.6;
  for (let step = 0; step < 60; step++) place();
  assert.equal(eye.x, target.x);
  assert.equal(eye.z, 4.8);
});

test('close camera eases away from off-axis foliage and returns along the same orbit bearing', () => {
  const center = new Vector3(1.5, 1.01, 4);
  const clearance = createPetCameraClearance([{ center, size: new Vector3(0.75, 0.75, 0.8) }]);
  const target = new Vector3();
  const eye = new Vector3();
  let previous = 5;
  for (let i = 0; i <= 90; i++) {
    center.x = 1.5 * Math.max(0, 1 - i / 30);
    eye.set(0, 0, 5);
    clearance.place(target, eye, 5, 1 / 60);
    assert.equal(eye.x, 0);
    assert.equal(eye.y, 0);
    assert.ok(previous - eye.z <= 5 / 60 + 1e-8);
    previous = eye.z;
  }
  assert.ok(eye.z < 4.6);
  center.x = 4;
  eye.set(0, 0, 5);
  clearance.place(target, eye, 5, 1 / 60);
  assert.ok(eye.z - previous > 0 && eye.z - previous <= 3 / 60 + 1e-8);
  for (let i = 0; i < 120; i++) {
    eye.set(0, 0, 5);
    clearance.place(target, eye, 5, 1 / 60);
  }
  assert.equal(eye.z, 5);
  assert.equal(closeCameraField(5), PET_CAMERA_FOV);
  assert.ok(closeCameraField(3.6) > PET_CAMERA_FOV);
  assert.equal(closeCameraField(3), closeCameraField(0.5));
});

test('hard scenery distance clamps faster than the comfort movement can react', () => {
  const clearance = createPetCameraClearance([]);
  const target = new Vector3();
  const eye = new Vector3(0, 0, 5);
  clearance.place(target, eye, 5, 1 / 60);
  clearance.place(target, eye, 2.2, 1 / 60);
  assert.equal(eye.z, 2.2);
  clearance.reset();
  eye.set(0, 0, 5);
  clearance.place(target, eye, 5, 1 / 60);
  assert.equal(eye.z, 5);
});

test('pet archives reject incompatible and corrupt input before replacing a valid archive', () => {
  const baseline = newPetSave();
  const memory = new Map();
  const storage = { getItem: key => memory.get(key), setItem: (key, text) => memory.set(key, text) };
  assert.equal(persistPetSave(storage, baseline), true);
  for (const bad of [{ ...baseline, version: 2 }, { ...baseline, pet: { ...baseline.pet, species: 'fox' } }, { ...baseline, counts: { pets: -1 } }, { ...baseline, pet: { ...baseline.pet, name: '🐈'.repeat(21) } }]) {
    assert.throws(() => normalizePetSave(bad));
    assert.equal(persistPetSave(storage, bad), false);
    assert.deepEqual(loadPetSave(storage).save, baseline);
  }
  assert.equal(persistPetSave({ setItem() { throw new Error('quota'); } }, baseline), false);
  assert.ok(loadPetSave({ getItem() { throw new Error('blocked'); } }).warning);
});

test('a completed fetch can be the first interaction in a saved visit', () => {
  const save = newPetSave();
  save.firstPlaySaved = true;
  assert.equal(normalizePetSave(save).firstPlaySaved, undefined);
  save.counts.fetches = 1;
  let text = null;
  const storage = { getItem: () => text, setItem: (key, value) => { text = value; } };
  assert.ok(persistPetSave(storage, save));
  assert.deepEqual(loadPetSave(storage).save, save);
});

test('fetch delivers exactly one reward after return and cancellation never awards one', () => {
  let rewards = 0;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  const start = { x: sim.state.x, z: sim.state.z };
  assert.equal(sim.fetch(), true);
  assert.equal(sim.fetch(), false);
  for (let i = 0; i < 1800; i++) sim.update(1 / 60);
  assert.equal(rewards, 1);
  assert.ok(Math.hypot(sim.state.x - start.x, sim.state.z - start.z) < 0.2);
  const returned = sim.state.ball;
  const location = { x: returned.x, y: returned.y, z: returned.z, deliveredAt: returned.deliveredAt };
  for (const action of [() => sim.goTo(1, 2.7), () => sim.pet(), () => sim.sit(), () => sim.call()]) {
    action();
    for (let i = 0; i < 240; i++) sim.update(1 / 60);
    assert.equal(sim.state.ball, returned);
    assert.equal(returned.visible, true);
    assert.deepEqual({ x: returned.x, y: returned.y, z: returned.z, deliveredAt: returned.deliveredAt }, location);
  }
  assert.equal(sim.fetch(() => false), false);
  assert.equal(sim.state.ball, returned);
  assert.equal(sim.fetch(), true);
  assert.notEqual(sim.state.ball, returned);
  assert.equal(sim.state.ball.deliveredAt, undefined);
  for (let i = 0; i < 100; i++) sim.update(1 / 60);
  sim.pet();
  for (let i = 0; i < 1800; i++) sim.update(1 / 60);
  assert.equal(rewards, 1);
  assert.equal(sim.state.ball.visible, false);
});


test('the guided fetch prefers a nearby landing and keeps the ordinary and selected choices', () => {
  const dt = 1 / 60;
  const options = { preferNearby: true };
  const range = ({ origin, end }) => Math.hypot(end.x - origin.x, end.z - origin.z);
  const ordinary = createPetSimulation();
  assert.ok(ordinary.fetch());
  assert.ok(range(ordinary.state.ball) > 3.2);

  let rewards = 0;
  const guided = createPetSimulation({ onFetch: () => rewards++ });
  guided.sit();
  for (let frame = 0; frame < 100; frame++) guided.update(dt);
  assert.ok(guided.fetch(undefined, null, petGroundHeight, undefined, null, options));
  assert.equal(guided.state.mode, 'fetchPrepare');
  for (let frame = 0; frame < 60 && guided.state.mode === 'fetchPrepare'; frame++) guided.update(dt);
  assert.equal(guided.state.mode, 'fetchThrow');
  assert.ok(Math.abs(range(guided.state.ball) - 2.35) < 1e-6);
  assert.equal(rewards, 0);
  for (let frame = 0; frame < 1200 && !rewards; frame++) guided.update(dt);
  assert.equal(rewards, 1);

  const fallback = createPetSimulation();
  const clearsFlight = flight => Math.abs(range(flight) - 2.35) > 1e-6;
  assert.ok(fallback.fetch(clearsFlight, null, petGroundHeight, undefined, null, options));
  assert.deepEqual(fallback.state.ball, ordinary.state.ball);
  const selected = createPetSimulation();
  const { x, z } = selected.state;
  const landing = { x, z: z - 1.45 };
  assert.ok(selected.fetch(undefined, null, petGroundHeight, landing, null, options));
  assert.ok(selected.state.ball.selectedLanding);
  assert.deepEqual({ x: selected.state.ball.end.x, z: selected.state.ball.end.z }, landing);
});

test('guided fetch lifts and sets down the ball without a sharp change in vertical speed', () => {
  const dt = 1 / 60;
  for (const species of ['cat', 'dog']) {
    let completed = false;
    const sim = createPetSimulation({ onFetch: () => { completed = true; } });
    const rig = createIslandPet({ species, coat: 'frost' });
    const grip = new Vector3();
    const heights = { fetchPickup: [], fetchDeliver: [] };
    assert.ok(sim.fetch(undefined, null, petGroundHeight, undefined, null, { preferNearby: true }));
    for (let frame = 0; frame < 1200 && !completed; frame++) {
      const state = sim.update(dt);
      rig.update(state);
      const samples = heights[state.mode];
      if (!samples) continue;
      const { x, z, gripBlend } = state.ball;
      const resting = petGroundHeight(x, z) + PET_BALL_RADIUS;
      rig.grip.getWorldPosition(grip);
      grip.lerp(new Vector3(x, resting, z), 1 - gripBlend);
      const support = petGroundHeight(grip.x, grip.z) + PET_BALL_RADIUS;
      samples.push(Math.max(grip.y, support));
    }
    assert.ok(completed);
    for (const [phase, limit] of [['fetchPickup', 0.75], ['fetchDeliver', 0.48]]) {
      const samples = heights[phase];
      assert.ok(samples.length > 2);
      const peak = Math.max(...samples.slice(2).map((y, i) => Math.abs(y - 2 * samples[i + 1] + samples[i]) / dt));
      assert.ok(peak < limit, `${species} ${phase} changed vertical speed by ${peak} m/s in one frame`);
    }
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
});

test('ending fetch during ball contact lets the pet rise over planted paws before walking', () => {
  const dt = 1 / 60;
  for (const species of ['dog', 'cat']) {
    for (const phase of ['fetchPickup', 'fetchDeliver']) {
      let rewards = 0;
      const sim = createPetSimulation({ onFetch: () => rewards++ });
      const rig = createIslandPet({ species });
      assert.equal(sim.fetch(), true);
      for (let i = 0; i < 900; i++) {
        rig.update(sim.update(dt));
        if (sim.state.mode === phase && sim.state.fetchDip > 0.99) break;
      }
      assert.equal(sim.state.mode, phase);
      const { x, z, fetchDip, paws } = sim.state;
      assert.ok(fetchDip > 0.99);
      const stance = paws.map(paw => [paw.x, paw.y, paw.z]);
      const before = rig.grip.getWorldPosition(new Vector3());
      sim.cancel();
      assert.equal(sim.state.mode, 'idle');
      assert.equal(sim.state.ball.visible, false);
      assert.equal(sim.state.fetchDip, fetchDip);
      assert.equal(sim.goTo(0, 3.6), true);
      rig.update(sim.update(dt));
      const first = rig.grip.getWorldPosition(new Vector3());
      assert.ok(first.distanceTo(before) < 0.04, `${species} ${phase} rises without a snap`);
      for (let i = 0; sim.state.fetchDip > 0 && i < 40; i++) {
        assert.equal(sim.state.x, x);
        assert.equal(sim.state.z, z);
        assert.ok(sim.state.paws.every(paw => paw.planted));
        assert.deepEqual(sim.state.paws.map(paw => [paw.x, paw.y, paw.z]), stance);
        rig.update(sim.update(dt));
      }
      assert.equal(sim.state.fetchDip, 0);
      assert.equal(sim.state.fetchBraced, false);
      const start = sim.state.distance;
      for (let i = 0; i < 100; i++) sim.update(dt);
      assert.ok(sim.state.distance > start + 0.2);
      assert.equal(rewards, 0);
      releaseSceneResources([rig.group], [], rig.unusedGeometries);
    }
  }
});

test('a seated or recovering pet prepares one throw and keeps the selected landing', () => {
  const dt = 1 / 60;
  for (const posture of ['seated', 'recovering']) {
    let rewards = 0;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    if (posture === 'seated') {
      sim.sit();
      for (let i = 0; i < 100; i++) sim.update(dt);
      assert.ok(sim.state.sitting > 0.99);
    } else {
      assert.ok(sim.fetch());
      for (let i = 0; i < 900 && sim.state.fetchDip < 0.99; i++) sim.update(dt);
      assert.ok(sim.state.fetchDip > 0.99);
      sim.cancel();
      assert.ok(sim.state.fetchRecovery);
    }
    const { x, z } = sim.state;
    const requested = { x, z: z - 1.39 };
    const original = { ...requested };
    let flightChecks = 0;
    const checks = () => {
      flightChecks++;
      assert.ok(sim.state.sitting <= 0.05);
      assert.equal(sim.state.fetchRecovery, null);
      assert.ok(sim.state.paws.every(paw => paw.planted));
      return true;
    };
    assert.ok(sim.fetch(checks, null, petGroundHeight, requested));
    assert.equal(sim.state.mode, 'fetchPrepare');
    assert.equal(sim.state.ball.visible, false);
    assert.equal(flightChecks, 0);
    assert.equal(sim.fetch(), false);
    requested.x += 3;
    for (let frame = 0; frame < 60 && sim.state.mode === 'fetchPrepare'; frame++) sim.update(dt);
    assert.equal(sim.state.mode, 'fetchThrow');
    assert.ok(flightChecks > 0);
    assert.deepEqual(sim.state.ball.origin, { x, z });
    assert.deepEqual({ x: sim.state.ball.end.x, z: sim.state.ball.end.z }, original);
    assert.equal(rewards, 0);
    for (let frame = 0; frame < 1200 && !rewards; frame++) sim.update(dt);
    assert.equal(rewards, 1);
  }
});

test('a throw requested during a walk waits for braking and paw contact before release', () => {
  const dt = 1 / 60;
  for (const move of ['ground click', 'held direction', 'settling paw']) {
    let completed = 0, checks = 0;
    const sim = createPetSimulation({ onFetch: () => completed++ });
    if (move === 'ground click') assert.ok(sim.goTo(4, 1.3));
    const manual = move === 'ground click' ? null : { x: 1, z: 0 };
    for (let i = 0; i < 12; i++) sim.update(dt, manual);
    if (move === 'settling paw') {
      for (let i = 0; i < 9; i++) sim.update(dt);
      assert.equal(sim.state.speed, 0);
    } else {
      assert.ok(sim.state.speed > 0.2, move);
    }
    assert.ok(sim.state.paws.some(paw => !paw.planted), move);

    assert.ok(sim.fetch(() => { checks++; return true; }));
    assert.equal(sim.state.mode, 'fetchPrepare', move);
    assert.equal(sim.state.ball.visible, false);
    assert.equal(checks, 0);
    for (let i = 0; i < 60 && sim.state.mode === 'fetchPrepare'; i++) sim.update(dt);
    assert.equal(sim.state.mode, 'fetchThrow', move);
    assert.equal(sim.state.speed, 0);
    assert.equal(sim.state.manualBrake, false);
    assert.ok(sim.state.paws.every(paw => paw.planted));
    assert.deepEqual(sim.state.ball.origin, { x: sim.state.x, z: sim.state.z });
    assert.ok(checks > 0);
    assert.equal(completed, 0);

    for (let i = 0; i < 1200 && !completed; i++) sim.update(dt);
    assert.equal(completed, 1, move);
  }
});

test('a canceled preparation does not launch or credit a throw', () => {
  const dt = 1 / 60;
  const sim = createPetSimulation({ onFetch: () => assert.fail('canceled throw was credited') });
  sim.sit();
  for (let i = 0; i < 100; i++) sim.update(dt);
  assert.equal(sim.fetch(() => assert.fail('canceled throw was planned')), true);
  sim.cancel();
  for (let i = 0; i < 80; i++) sim.update(dt);
  assert.equal(sim.state.mode, 'idle');
  assert.equal(sim.state.ball.visible, false);
});

test('an obstructed prepared throw restores the previous ball and lets the player aim again', () => {
  const dt = 1 / 60, failures = [];
  let rewards = 0;
  const sim = createPetSimulation({ onFetch: () => rewards++, onFetchBlocked: reason => failures.push(reason) });
  assert.ok(sim.fetch());
  for (let i = 0; i < 900 && !rewards; i++) sim.update(dt);
  assert.equal(rewards, 1);
  const returned = sim.state.ball;
  sim.sit();
  for (let i = 0; i < 100; i++) sim.update(dt);
  const landing = { x: sim.state.x, z: sim.state.z - 1.39 };
  assert.equal(sim.fetch(() => false, null, petGroundHeight, landing), true);
  assert.equal(returned.visible, false);
  for (let i = 0; i < 80; i++) sim.update(dt);
  assert.equal(sim.state.mode, 'idle');
  assert.equal(sim.state.ball, returned);
  assert.equal(returned.visible, true);
  assert.deepEqual(failures, [{ retryAim: true }]);
  assert.equal(rewards, 1);
});

test('the first throw starts in clear air beside either pet', () => {
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation();
    const rig = createIslandPet({ species });
    rig.update(sim.update(1 / 60));
    const { canPlaceBall, canThrowBall } = createPetBallClearance([rig.group]);
    const origin = { x: sim.state.x, z: sim.state.z };
    assert.ok(sim.fetch(canThrowBall));
    assert.ok(canPlaceBall(sim.state.ball), `${species} launch clearance`);
    assert.ok(canThrowBall(sim.state.ball), `${species} flight clearance`);
    const { start, end, rebound } = sim.state.ball;
    assert.deepEqual(sim.state.ball.origin, origin);
    assert.ok(rebound);
    const { touchdown } = rebound;
    assert.ok(Math.abs((end.x - start.x) * (touchdown.z - start.z) -
      (end.z - start.z) * (touchdown.x - start.x)) < 1e-9);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
});

test('a throw near the cabin or a grove tree reaches a clear spot and returns once', () => {
  const terrain = createPetTerrain();
  const surface = createPetTerrainSampler(terrain);
  const [{ x, z }] = PET_OBSTACLES;
  const { house } = createPetCabin(x, petGroundHeight(x, z), z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const { canThrowBall } = createPetBallClearance([house, wood, foliage]);
  for (const [point, formerLanding] of [
    [null, { x: 5.5, z: 3.2 }],
    [{ x: -8, z: -4 }, { x: 5.5, z: 3.2 }],
    [{ x: 10, z: 1 }, { x: 1.8, z: 3.2 }],
  ]) {
    let rewards = 0;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    if (point) {
      assert.ok(sim.goTo(point.x, point.z));
      for (let i = 0; i < 1200 && sim.state.mode !== 'idle'; i++) sim.update(1 / 60);
      assert.equal(sim.state.mode, 'idle');
    }
    const start = { x: sim.state.x, z: sim.state.z, y: petGroundHeight(sim.state.x, sim.state.z) + 0.55 };
    const oldEnd = { ...formerLanding, y: petGroundHeight(formerLanding.x, formerLanding.z) + PET_BALL_RADIUS };
    assert.equal(canThrowBall({ start, end: oldEnd, rise: 1.6 }), !point);
    assert.ok(sim.fetch(canThrowBall));
    for (let i = 0; i < 60 && sim.state.mode === 'fetchPrepare'; i++) sim.update(1 / 60);
    assert.equal(sim.state.mode, 'fetchThrow');
    const { end, origin } = sim.state.ball;
    if (!point) assert.deepEqual(end, oldEnd);
    assert.ok(canThrowBall(sim.state.ball));
    assert.ok(Math.hypot(end.x - origin.x, end.z - origin.z) <= 6);
    for (let frame = 0; frame < 1200 && !rewards; frame++) sim.update(1 / 60);
    assert.equal(rewards, 1);
    assert.ok(Math.hypot(sim.state.x - origin.x, sim.state.z - origin.z) < 0.2);
  }
  releaseSceneResources([terrain, house, wood, foliage]);
});

test('returned balls rest clear of the cabin steps after automatic and directed throws', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const cabin = PET_OBSTACLES[0], path = createPetPath(cabin, surface.heightAt);
  const { house } = createPetCabin(cabin.x, petGroundHeight(cabin.x, cabin.z), cabin.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const clearance = createPetBallClearance([house, wood, foliage], [terrain, path.stones]);
  const triangle = new Triangle(), closest = new Vector3();
  for (const [walk, landing] of [
    [[-4.7, -1.4], undefined],
    [[-3.65, -1.55], { x: -0.693585495963882, z: -2.774586983568287 }],
  ]) {
    let rewards = 0;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    assert.ok(sim.goTo(...walk));
    for (let i = 0; i < 900; i++) {
      const state = sim.update(1 / 60);
      if (state.mode === 'idle' && state.speed < 0.015) break;
    }
    assert.ok(sim.fetch(clearance.canThrowBall, () => true, path.ballSupportHeightAt, landing, clearance.canPlaceBall));
    for (let i = 0; i < 1200 && !rewards; i++) sim.update(1 / 60);
    assert.equal(rewards, 1);
    const { x, y, z } = sim.state.ball;
    const center = new Vector3(x, y, z);
    assert.equal(y, path.ballSupportHeightAt(x, z) + PET_BALL_RADIUS);
    let gap = Infinity;
    house.traverse(mesh => {
      if (!mesh.isMesh) return;
      const positions = mesh.geometry.attributes.position, indices = mesh.geometry.index;
      for (let i = 0; i < (indices?.count ?? positions.count); i += 3) {
        triangle.a.fromBufferAttribute(positions, indices ? indices.getX(i) : i).applyMatrix4(mesh.matrixWorld);
        triangle.b.fromBufferAttribute(positions, indices ? indices.getX(i + 1) : i + 1).applyMatrix4(mesh.matrixWorld);
        triangle.c.fromBufferAttribute(positions, indices ? indices.getX(i + 2) : i + 2).applyMatrix4(mesh.matrixWorld);
        gap = Math.min(gap, triangle.closestPointToPoint(center, closest).distanceTo(center) - PET_BALL_RADIUS);
      }
    });
    assert.ok(gap > 0.01, `returned ball has ${gap.toFixed(3)}m cabin clearance`);
  }
  releaseSceneResources([terrain, path.stones, path.contact, house, wood, foliage]);
});

test('a fetch with no clear release point ends without a ball beneath the pet', () => {
  let rewards = 0, blocked = 0;
  const sim = createPetSimulation({ onFetch: () => rewards++, onFetchBlocked: () => blocked++ });
  assert.equal(sim.fetch(undefined, null, petGroundHeight, undefined, () => false), true);
  for (let i = 0; i < 1200 && !blocked; i++) sim.update(1 / 60);
  assert.equal(blocked, 1);
  assert.equal(rewards, 0);
  assert.equal(sim.state.mode, 'idle');
  assert.equal(sim.state.ball.visible, false);
});

test('a selected landing is the ball’s exact resting point, including on a paver', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const { canThrowBall: clear } = createPetBallClearance([house, wood, foliage], [terrain, path.stones]);
  for (const target of [{ x: 2.9, z: -2 }, { x: -2.1, z: 0.41 }]) {
    let rewards = 0;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    const start = { x: sim.state.x, z: sim.state.z };
    const expected = { ...target, y: path.heightAt(target.x, target.z) + PET_BALL_RADIUS };
    assert.equal(sim.fetch(clear, null, path.heightAt, target), true);
    assert.equal(sim.state.ball.selectedLanding, true);
    assert.deepEqual(sim.state.ball.end, expected);
    assert.ok(clear(sim.state.ball));
    for (let step = 0; step < 90 && sim.state.mode === 'fetchThrow'; step++) sim.update(1 / 60);
    assert.equal(sim.state.mode, 'fetchOut');
    assert.ok(Math.hypot(sim.state.ball.x - target.x, sim.state.ball.z - target.z) < 1e-9);
    assert.equal(sim.state.ball.y, expected.y);
    for (let step = 0; step < 1400; step++) sim.update(1 / 60);
    assert.equal(rewards, 1);
    assert.ok(Math.hypot(sim.state.x - start.x, sim.state.z - start.z) < 0.2);
  }
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact]);
});

test('an automatic throw settles on the ball footprint above a paver and along its edge', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const { canThrowBall: clear } = createPetBallClearance([house, wood, foliage], [terrain, path.stones]);
  const radius = PET_BALL_RADIUS;
  for (const [x, z, rebounds] of [[-7.96, -2.08, false], [-7.9, -2.1, true]]) {
    let rewards = 0, raisedByBevel = false;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    assert.ok(sim.goTo(x, z));
    for (let frame = 0; frame < 600; frame++) sim.update(1 / 60);
    // Exercise both landing paths even if this wider release lane permits a bounce.
    const flightIsClear = flight => (rebounds || !flight.rebound) && clear(flight);
    assert.ok(sim.fetch(flightIsClear, null, path.ballSupportHeightAt));
    const ball = sim.state.ball;
    assert.equal(Boolean(ball.rebound), rebounds);
    assert.equal(ball.end.y, path.ballSupportHeightAt(ball.end.x, ball.end.z) + radius);
    for (let frame = 0; frame < 90 && sim.state.mode === 'fetchThrow'; frame++) {
      sim.update(1 / 60);
      if (!ball.reboundProgress || ball.reboundProgress < 0.85) continue;
      raisedByBevel ||= ball.y - radius - path.heightAt(ball.x, ball.z) > 0.018;
      for (const fraction of [0.39, 0.52, 0.65, 0.73]) {
        const distance = radius * fraction;
        const lowerHalf = Math.sqrt(radius ** 2 - distance ** 2);
        for (let spoke = 0; spoke < 60; spoke++) {
          const angle = spoke * Math.PI / 30;
          const height = path.heightAt(ball.x + Math.cos(angle) * distance, ball.z + Math.sin(angle) * distance);
          assert.ok(height + lowerHalf - ball.y < 0.003, 'the curved underside clears the paver');
        }
      }
    }
    assert.equal(sim.state.mode, 'fetchOut');
    assert.ok(Math.abs(ball.y - ball.end.y) < 1e-9);
    if (rebounds) assert.ok(raisedByBevel);
    for (let frame = 0; frame < 1200 && !rewards; frame++) sim.update(1 / 60);
    assert.equal(rewards, 1);
    assert.equal(ball.y, path.ballSupportHeightAt(ball.x, ball.z) + radius);
  }
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact]);
});

test('invalid selected throws keep the current state and never choose another target', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const start = { x: 6, z: 3 }, target = { x: 10.02, z: 2.07 };
  const blocker = new Mesh(new BoxGeometry(0.44, 0.58, 0.44), new MeshStandardMaterial());
  blocker.position.set(target.x, path.heightAt(target.x, target.z) + 0.15, target.z);
  const { canThrowBall: clear } = createPetBallClearance([house, wood, foliage, blocker], [terrain, path.stones]);
  let rewards = 0;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  const withoutScenery = createPetSimulation();
  Object.assign(sim.state, start);
  Object.assign(withoutScenery.state, start);
  assert.equal(withoutScenery.fetch(() => true, null, path.heightAt, target), true);
  assert.equal(clear(withoutScenery.state.ball), false);
  const untouched = structuredClone(sim.state);
  for (const invalid of [target, start, { x: -1, z: 3 }, { x: 11.5, z: 3 }, { x: NaN, z: 0 }]) {
    assert.equal(sim.fetch(clear, null, path.heightAt, invalid), false);
    assert.deepEqual(sim.state, untouched);
    assert.equal(rewards, 0);
  }
  assert.equal(sim.fetch(clear, null, path.heightAt), true);
  assert.equal(sim.state.ball.selectedLanding, undefined);
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact, blocker]);
});

test('a selected short throw by the cabin shore is put down at muzzle reach', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const { canThrowBall: clear } = createPetBallClearance([house, wood, foliage], [terrain, path.stones]);
  const start = { x: -4.421894101831397, z: -6.530725664877359, yaw: Math.PI * 0.75 };
  const landing = { x: start.x + 1.35, z: start.z };
  for (const species of ['cat', 'dog']) {
    let rewards = 0, groundedRelease = false;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    const rig = createIslandPet({ species }, path.heightAt, surface.upAt, path.stoneHeightAt);
    const grip = new Vector3(), floor = new Vector3();
    Object.assign(sim.state, start);
    assert.equal(sim.fetch(clear, null, path.heightAt, landing), true);
    for (let step = 0; step < 1800 && !rewards; step++) {
      const state = sim.update(1 / 60);
      rig.update(state);
      if (state.mode !== 'fetchDeliver' || state.fetchDip < 0.99) continue;
      const { x, z } = state.ball;
      assert.ok(Math.hypot(x - state.x, z - state.z) > 0.9);
      assert.ok(rig.paws.every(paw => paw.planted));
      floor.set(x, path.heightAt(x, z) + PET_BALL_RADIUS, z);
      assert.ok(rig.grip.getWorldPosition(grip).distanceTo(floor) < 0.01, species);
      groundedRelease = true;
    }
    assert.equal(rewards, 1);
    assert.ok(groundedRelease);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact]);
});

test('a full fetch lowers both rigs to the ball and credits a round after the ball returns to the ground', () => {
  for (const species of ['cat', 'dog']) {
    let rewards = 0, pickupContact = false, releaseContact = false;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    const rig = createIslandPet({ species, coat: 'frost' }), grip = new Vector3();
    const noseCenter = new Vector3(0, -0.1, species === 'dog' ? 0.55 : 0.4);
    const phases = new Set();
    const dt = 1 / 60;
    let carryHeading = null, carryRate = null, peakCarryRateChange = 0, carrySamples = 0;
    let launchYawRate = null;
    sim.fetch();
    for (let frame = 0; frame < 1200 && !rewards; frame++) {
      const previousMode = sim.state.mode, previousHeading = rig.group.rotation.y;
      const state = sim.update(dt);
      phases.add(state.mode);
      rig.update(state);
      if (previousMode === 'fetchThrow' && state.mode === 'fetchOut') {
        const turn = rig.group.rotation.y - previousHeading;
        launchYawRate = Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn))) / dt;
      }
      if (state.mode === 'fetchBack' && state.ball.carried) {
        assert.equal(rig.head.position.x, 0, `${species} returns from its sideways reach`);
        assert.ok(rig.grip.position.distanceTo(noseCenter) > PET_BALL_RADIUS, `${species} holds the ball below its nose`);
        const heading = rig.group.rotation.y;
        if (carryHeading !== null) {
          const change = heading - carryHeading;
          const rate = Math.atan2(Math.sin(change), Math.cos(change)) / dt;
          if (carryRate !== null) {
            peakCarryRateChange = Math.max(peakCarryRateChange, Math.abs(rate - carryRate));
            carrySamples++;
          }
          carryRate = rate;
        }
        carryHeading = heading;
      }
      if (state.fetchDip > 0.97 && state.ball.gripBlend > 0.1 && state.ball.gripBlend < 0.9) {
        rig.grip.getWorldPosition(grip);
        assert.ok(Math.hypot(grip.x - state.ball.x, grip.y - state.ball.y, grip.z - state.ball.z) < 0.055, species);
        if (state.mode === 'fetchPickup') pickupContact = true;
        if (state.mode === 'fetchDeliver') releaseContact = true;
        assert.equal(rewards, 0);
      }
    }
    assert.deepEqual([...phases], ['fetchThrow', 'fetchOut', 'fetchPickup', 'fetchBack', 'fetchDeliver', 'idle']);
    assert.ok(launchYawRate !== null && launchYawRate < 1, `${species} started pursuit at ${launchYawRate} rad/s`);
    assert.ok(carrySamples > 0 && peakCarryRateChange < 2, `${species} carry turn rate changed by ${peakCarryRateChange} rad/s`);
    assert.ok(pickupContact && releaseContact);
    assert.equal(rewards, 1);
    const ball = sim.state.ball;
    assert.ok(ball.visible && canPetWalk(ball.x, ball.z));
    assert.equal(ball.gripBlend, 0);
    assert.equal(ball.y, petGroundHeight(ball.x, ball.z) + PET_BALL_RADIUS);
    assert.equal(rig.head.position.x, 0, `${species} returns to a centered pose after delivery`);
    for (let frame = 0; frame < 100; frame++) sim.update(1 / 60);
    assert.equal(ball.visible, true);
    assert.equal(rewards, 1);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
});

test('pickup and shore delivery ease into a planted turn before lowering the muzzle', () => {
  const dt = 1 / 60;
  for (const route of ['clearing', 'shore']) {
    let rewards = 0;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    if (route === 'shore') {
      assert.equal(sim.goTo(-2.732, 6.919), true);
      for (let frame = 0; frame < 7 * 60; frame++) sim.update(dt);
    }
    const { state } = sim;
    assert.equal(sim.fetch(), true);
    let yaw = state.yaw, yawRate = 0;
    const turned = new Set();
    for (let frame = 0; frame < 18 * 60 && !rewards; frame++) {
      sim.update(dt);
      const turn = state.yaw - yaw;
      const rate = Math.atan2(Math.sin(turn), Math.cos(turn)) / dt;
      if (state.mode === 'fetchPickup' || state.mode === 'fetchDeliver') {
        assert.ok(Math.abs(rate - yawRate) <= 16 * dt + 1e-8, `${route} ${state.mode} accelerates smoothly`);
        if (Math.abs(rate) > 0.1) turned.add(state.mode);
        if (state.fetchDip > 0) {
          assert.ok(Math.abs(rate) <= 0.08);
          assert.ok(state.paws.every(paw => paw.planted));
        }
      }
      yaw = state.yaw;
      yawRate = rate;
    }
    assert.ok(turned.has('fetchPickup'), route);
    if (route === 'shore') assert.ok(turned.has('fetchDeliver'));
    assert.equal(rewards, 1, route);
  }
});

test('a downhill forepaw steps toward the turning body before shore delivery', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const { canThrowBall: clear } = createPetBallClearance([house, wood, foliage], [terrain, path.stones]);
  const rig = createIslandPet({ species: 'dog', coat: 'silver' },
    path.heightAt, surface.upAt, path.stoneHeightAt, path.ballSupportHeightAt);
  const front = ['front-left-leg', 'front-right-leg'].map(name => rig.group.getObjectByName(name).geometry.attributes.position);
  const shoulder = new Vector3(), vertex = new Vector3();
  let rewards = 0, reach = 0;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  assert.ok(sim.goTo(-2.732, 6.919));
  for (let frame = 0; frame < 480; frame++) rig.update(sim.update(1 / 60));
  assert.ok(sim.fetch(clear, null, path.ballSupportHeightAt));
  for (let frame = 0; frame < 1200 && !rewards; frame++) {
    const state = sim.update(1 / 60);
    rig.update(state);
    if (state.fetchDip > 0) assert.ok(rig.paws.every(paw => paw.planted));
    if (state.mode !== 'fetchDeliver' || state.fetchDip > 0) continue;
    for (const positions of front) {
      shoulder.set(0, 0, 0);
      for (let i = 0; i < 12; i++) shoulder.add(vertex.fromBufferAttribute(positions, i));
      const length = shoulder.divideScalar(12).distanceTo(vertex.fromBufferAttribute(positions, positions.count - 1));
      reach = Math.max(reach, length);
    }
  }
  assert.equal(rewards, 1);
  assert.ok(reach > 0 && reach < 0.82, `shore foreleg reached ${reach} m`);
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact, rig.group], [], rig.unusedGeometries);
});

test('a shore delivery turn yields under load instead of extending the rear legs', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const { canThrowBall: clear } = createPetBallClearance([house, wood, foliage], [terrain, path.stones]);
  const rig = createIslandPet({ species: 'dog', coat: 'silver' },
    path.heightAt, surface.upAt, path.stoneHeightAt, path.ballSupportHeightAt);
  const rear = ['rear-left-leg', 'rear-right-leg'].map(name => rig.group.getObjectByName(name).geometry.attributes.position);
  const hip = new Vector3(), vertex = new Vector3();
  let rewards = 0, reach = 0, displayTime = 100;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  function frame(draw = false) {
    const previous = displayTime;
    displayTime += 1000 / 60;
    const dt = (displayTime - previous) / 1000;
    const steps = Math.ceil(dt * 60);
    for (let i = 0; i < steps; i++) sim.update(dt / steps);
    if (draw || sim.state.mode === 'idle') rig.update(sim.state);
  }
  for (let i = 0; i < 90; i++) frame();
  assert.ok(sim.goTo(-2.735431464006778, 6.909077683221586));
  for (let i = 90; i < 496; i++) frame();
  assert.ok(sim.fetch(clear, null, path.ballSupportHeightAt));
  for (let i = 0; i < 1200 && !rewards; i++) {
    frame(true);
    if (sim.state.fetchDip > 0) assert.ok(rig.paws.every(paw => paw.planted));
    if (sim.state.mode !== 'fetchDeliver' || sim.state.fetchDip > 0) continue;
    for (const positions of rear) {
      hip.set(0, 0, 0);
      for (let j = 0; j < 12; j++) hip.add(vertex.fromBufferAttribute(positions, j));
      reach = Math.max(reach, hip.divideScalar(12).distanceTo(vertex.fromBufferAttribute(positions, positions.count - 1)));
    }
  }
  assert.equal(rewards, 1);
  assert.ok(reach > 0 && reach < 0.835, `shore rear leg reached ${reach} m`);
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact, rig.group], [], rig.unusedGeometries);
});

test('a completed fetch prompts a brief look toward the player without disturbing support', () => {
  for (const [species, side] of [['cat', -1], ['dog', 1]]) {
    let reads = 0, rewards = 0;
    const sim = createPetSimulation({
      getDeliveryBearing() {
        reads++;
        assert.equal(sim.state.mode, 'idle');
        assert.ok(sim.state.ball.visible && !sim.state.ball.carried);
        assert.ok(sim.state.paws.every(paw => paw.planted));
        return sim.state.yaw + side * 0.95;
      },
      onFetch() { rewards++; },
    });
    const rig = createIslandPet({ species, coat: 'silver' });
    const baseline = createIslandPet({ species, coat: 'silver' });
    const reference = { ...sim.state };
    assert.equal(sim.fetch(), true);
    for (let frame = 0; frame < 1200 && !rewards; frame++) sim.update(1 / 60);
    assert.equal(reads, 1);
    assert.equal(rewards, 1);
    const ball = sim.state.ball;
    const resting = [ball.x, ball.y, ball.z];
    const pose = () => {
      rig.update(sim.state);
      Object.assign(reference, sim.state, { deliveryBearing: null });
      baseline.update(reference);
    };
    pose();
    for (let frame = 0; frame < 32; frame++) {
      sim.update(1 / 60);
      pose();
    }
    const turn = (rig.head.rotation.y - baseline.head.rotation.y) * side;
    assert.ok(turn > 0.25 && turn < 0.47, species);
    assert.equal(rig.group.rotation.y, baseline.group.rotation.y);
    assert.ok(rig.paws.every(paw => paw.planted));
    assert.deepEqual([ball.x, ball.y, ball.z], resting);
    rig.update(sim.state, true);
    baseline.update(reference, true);
    assert.equal(rig.head.rotation.y, baseline.head.rotation.y);
    assert.equal(sim.goTo(1, 2.7), true);
    assert.equal(sim.state.deliveryBearing, null);
    assert.equal(sim.state.ball, ball);
    assert.equal(reads, 1);
    releaseSceneResources([rig.group, baseline.group], [], [...rig.unusedGeometries, ...baseline.unusedGeometries]);
  }
});

test('the muzzle meets the rendered ground when leaving the ball on a cottage paver', () => {
  const terrain = createPetTerrain();
  const support = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, support.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(support.heightAt);
  const { canThrowBall: throwIsClear } = createPetBallClearance([house, wood, foliage]);
  for (const species of ['cat', 'dog']) {
    const rig = createIslandPet({ species, coat: 'frost' }, path.heightAt, support.upAt, path.stoneHeightAt);
    const grip = new Vector3(), floor = new Vector3();
    let rewards = 0, touchingRaisedStone = false;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    const { x, z } = path.placements[3];
    Object.assign(sim.state, { x, z, yaw: 1.2 });
    assert.equal(sim.fetch(throwIsClear), true);
    for (let step = 0; step < 1800 && !rewards; step++) {
      const state = sim.update(1 / 60);
      rig.update(state);
      if (state.mode !== 'fetchDeliver' || state.fetchDip <= 0.99) continue;
      const { x, z } = state.ball;
      const height = path.heightAt(x, z);
      if (height - support.heightAt(x, z) <= 0.02) continue;
      assert.ok(rig.paws.every(paw => paw.planted));
      floor.set(x, height + PET_BALL_RADIUS, z);
      assert.ok(rig.grip.getWorldPosition(grip).distanceTo(floor) < 0.0001, species);
      touchingRaisedStone = true;
    }
    assert.equal(rewards, 1);
    assert.ok(touchingRaisedStone, species);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact]);
});

test('a shore fetch steps in before a displaced foreleg braces for delivery', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0], path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const rig = createIslandPet({ species: 'cat' }, path.heightAt, surface.upAt);
  const { canThrowBall: throwIsClear } = createPetBallClearance([house, wood, foliage]);
  const shoulder = new Vector3(), point = new Vector3(), grip = new Vector3();
  const leg = rig.group.getObjectByName('front-right-leg');
  let rewards = 0, shoreStep = false, bracedFeet = null;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  assert.ok(sim.goTo(-2.732, 6.919));
  for (let step = 0; step < 320; step++) sim.update(1 / 60);
  assert.equal(sim.state.mode, 'idle');
  assert.ok(sim.fetch(throwIsClear, (_, point) =>
    Math.abs(Math.atan2(Math.sin(point.yaw - 4.41), Math.cos(point.yaw - 4.41))) < 0.29));
  for (let frame = 0; frame < 1200 && !rewards; frame++) {
    const state = sim.update(1 / 60);
    rig.update(state, true);
    if (state.mode !== 'fetchDeliver') continue;
    if (!state.fetchDip && !state.paws[1].planted) shoreStep = true;
    if (state.fetchDip <= 0.99) continue;
    assert.ok(shoreStep);
    assert.ok(rig.paws.every(paw => paw.planted));
    const feet = rig.paws.map(({ x, y, z }) => [x, y, z]);
    if (!bracedFeet) bracedFeet = feet;
    else assert.deepEqual(feet, bracedFeet);
    const positions = leg.geometry.getAttribute('position');
    shoulder.set(0, 0, 0);
    for (let side = 0; side < 12; side++) shoulder.add(point.fromBufferAttribute(positions, side));
    const reach = shoulder.divideScalar(12).distanceTo(point.fromBufferAttribute(positions, positions.count - 1));
    assert.ok(reach < 0.65, `shore foreleg extended to ${reach}`);
    const ball = state.ball;
    point.set(ball.x, path.heightAt(ball.x, ball.z) + PET_BALL_RADIUS, ball.z);
    assert.ok(rig.grip.getWorldPosition(grip).distanceTo(point) < 0.002);
  }
  assert.ok(bracedFeet);
  assert.equal(rewards, 1);
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact, rig.group], [], rig.unusedGeometries);
});

test('a shore forepaw can step around its planted neighbor before releasing the ball', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const site = PET_OBSTACLES[0];
  const path = createPetPath(site, surface.heightAt);
  const { house } = createPetCabin(site.x, petGroundHeight(site.x, site.z), site.z);
  const { wood, foliage } = createPetGrove(surface.heightAt);
  const { canThrowBall: throwIsClear } = createPetBallClearance([house, wood, foliage]);
  const rig = createIslandPet({ species: 'cat' }, path.heightAt, surface.upAt);
  const frontLegs = ['front-left-leg', 'front-right-leg'].map(name => rig.group.getObjectByName(name).geometry.attributes.position);
  const shoulder = new Vector3(), point = new Vector3();
  const dropHeading = 0.12860894925633215 + 3.0473448739820994;
  let rewards = 0, bracedFeet = null, peakPivotReach = 0;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  Object.assign(sim.state, { x: 1.3581403702936348, z: 7.13339654917088, yaw: 2.3999632297286535 });
  assert.ok(sim.fetch(throwIsClear, (_, point) => {
    const turn = point.yaw - dropHeading;
    return Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn))) < Math.PI / 3;
  }));
  for (let frame = 0; frame < 1200 && !rewards; frame++) {
    const state = sim.update(1 / 60);
    rig.update(state, true);
    if (state.mode !== 'fetchDeliver') continue;
    const [left, right] = state.paws;
    assert.ok(Math.hypot(left.x - right.x, left.z - right.z) >= 0.22);
    if (state.fetchDip === 0) {
      for (const leg of frontLegs) {
        shoulder.set(0, 0, 0);
        for (let side = 0; side < 12; side++) shoulder.add(point.fromBufferAttribute(leg, side));
        const reach = shoulder.divideScalar(12).distanceTo(point.fromBufferAttribute(leg, leg.count - 1));
        peakPivotReach = Math.max(peakPivotReach, reach);
      }
    }
    if (state.fetchDip <= 0.8) continue;
    assert.ok(state.paws.every(paw => paw.planted));
    const feet = state.paws.map(({ x, y, z }) => [x, y, z]);
    if (!bracedFeet) bracedFeet = feet;
    else assert.deepEqual(feet, bracedFeet);
    const sin = Math.sin(state.yaw), cos = Math.cos(state.yaw);
    const homeX = state.x - 0.27 * cos + 0.49 * sin;
    const homeZ = state.z + 0.27 * sin + 0.49 * cos;
    const reach = Math.hypot(left.x - homeX, left.z - homeZ);
    assert.ok(reach <= 0.26, `shore forepaw left ${reach} from its nominal landing`);
  }
  assert.ok(bracedFeet);
  assert.equal(rewards, 1);
  assert.ok(peakPivotReach > 0 && peakPivotReach < 1.0, `shore foreleg extended to ${peakPivotReach} during the turn`);
  releaseSceneResources([terrain, house, wood, foliage, path.stones, path.contact, rig.group], [], rig.unusedGeometries);
});

test('cancelling during either contact phase clears the ball and allows another round', () => {
  for (const phase of ['fetchPickup', 'fetchDeliver']) {
    let rewards = 0;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    sim.fetch();
    for (let frame = 0; frame < 1200 && sim.state.mode !== phase; frame++) sim.update(1 / 60);
    assert.equal(sim.state.mode, phase);
    sim.cancel();
    assert.equal(sim.state.mode, 'idle');
    assert.equal(sim.state.fetchDip, 0);
    assert.equal(sim.state.ball.gripBlend, 0);
    assert.equal(sim.state.ball.visible, false);
    assert.equal(rewards, 0);
    assert.equal(sim.fetch(), true);
    for (let frame = 0; frame < 1200; frame++) sim.update(1 / 60);
    assert.equal(rewards, 1);
  }
});

test('a fetch waits for all four planted paws before each dip and holds them through contact', () => {
  const starts = [
    [0, 1.3, -2.7, 0.9], [-5, -1.3, 2.35, 0.9], [8, 4.5, -Math.PI, 0.9], [-8.6, -3.8, -1.3, 0.9],
    [-2.83101344208477, -2.69, 3 * Math.PI / 4, 1.2],
    [-4.421894101831397, -6.530725664877359, 3 * Math.PI / 4, 0],
  ];
  for (const dt of [1 / 60, 1 / 30]) {
    for (const [x, z, yaw, speed] of starts) {
      let rewards = 0;
      const sim = createPetSimulation({ onFetch: () => rewards++ });
      Object.assign(sim.state, { x, z, yaw, speed });
      assert.equal(sim.fetch(), true);
      const braces = new Map();
      for (let i = 0; i < 30 / dt && !rewards; i++) {
        const state = sim.update(dt);
        if (state.fetchDip <= 0.05) continue;
        assert.equal(state.fetchBraced, true);
        assert.equal(state.speed, 0);
        assert.ok(state.paws.every(paw => paw.planted));
        const feet = state.paws.map(paw => [paw.x, paw.y, paw.z, paw.yaw]);
        if (braces.has(state.mode)) assert.deepEqual(feet, braces.get(state.mode));
        else braces.set(state.mode, feet);
      }
      assert.deepEqual([...braces.keys()], ['fetchPickup', 'fetchDeliver']);
      assert.equal(rewards, 1);
      assert.equal(sim.state.fetchBraced, false);
      for (let i = 0; i < 2 / dt; i++) sim.update(dt);
      for (let i = 0; i < 0.5 / dt; i++) {
        assert.ok(sim.update(dt).paws.every(paw => paw.planted));
      }
    }
  }
});

test('delivery from an outward-facing shore stays on the lawn', () => {
  for (const [x, z, yaw] of [[-9.5, 3, 0], [8, 4.5, -Math.PI], [-8.6, -3.8, -1.3]]) {
    let rewards = 0;
    const sim = createPetSimulation({ onFetch: () => rewards++ });
    Object.assign(sim.state, { x, z, yaw });
    assert.ok(canPetWalk(x, z));
    sim.fetch();
    for (let frame = 0; frame < 1800 && !rewards; frame++) sim.update(1 / 60);
    assert.equal(rewards, 1);
    assert.ok(canPetWalk(sim.state.ball.x, sim.state.ball.z), JSON.stringify(sim.state.ball));
    assert.ok(Math.hypot(sim.state.ball.x - sim.state.x, sim.state.ball.z - sim.state.z) > 0.9);
  }
});

test('a visible delivery stance turns before planting and keeps the ball at the grounded muzzle', () => {
  const candidates = [], rig = createIslandPet({ species: 'dog', coat: 'frost' });
  const grip = new Vector3();
  let rewards = 0, contact = false;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  assert.ok(sim.fetch(() => true, (state, point) => {
    candidates.push({ point, turn: point.yaw - state.yaw });
    assert.ok(canPetWalk(point.x, point.z));
    return candidates.length === 2;
  }));
  for (let i = 0; i < 1200 && !rewards; i++) {
    const state = sim.update(1 / 60);
    rig.update(state);
    if (state.mode !== 'fetchDeliver' || state.fetchDip < 0.97 || state.ball.gripBlend < 0.1 || state.ball.gripBlend > 0.9) continue;
    assert.ok(state.paws.every(paw => paw.planted));
    rig.grip.getWorldPosition(grip);
    assert.ok(grip.distanceTo(new Vector3(state.ball.x, state.ball.y, state.ball.z)) < 0.055);
    contact = true;
  }
  assert.equal(rewards, 1);
  assert.ok(contact);
  assert.equal(candidates[0].turn, 0);
  assert.ok(Math.abs(candidates[1].turn - 0.55) < 1e-9);
  assert.equal(sim.state.ball.x, candidates[1].point.x);
  assert.equal(sim.state.ball.z, candidates[1].point.z);
  assert.equal(sim.state.ball.y, petGroundHeight(sim.state.ball.x, sim.state.ball.z) + PET_BALL_RADIUS);
  releaseSceneResources([rig.group], [], rig.unusedGeometries);
});

test('fetch replans around the cottage when a slow turn reaches an obstacle', () => {
  let rewards = 0;
  const sim = createPetSimulation({ onFetch: () => rewards++ });
  for (const [x, z] of [[-7.04, -1.38], [-7.8, -2.3]]) {
    assert.equal(sim.goTo(x, z), true);
    for (let i = 0; i < 1200 && sim.state.mode !== 'idle'; i++) sim.update(1 / 60);
    assert.equal(sim.state.mode, 'idle');
  }
  const start = { x: sim.state.x, z: sim.state.z };
  sim.fetch();
  for (let i = 0; i < 1200 && sim.state.mode !== 'idle'; i++) {
    sim.update(1 / 60);
    assert.ok(canPetWalk(sim.state.x, sim.state.z));
  }
  assert.equal(rewards, 1);
  assert.ok(Math.hypot(sim.state.x - start.x, sim.state.z - start.z) < 0.2);
  assert.equal(sim.state.mode, 'idle');
});

test('a call moves the animal toward the player or perks its head when already nearby', () => {
  const sim = createPetSimulation(), pet = createIslandPet({ species: 'cat', coat: 'silver' });
  assert.equal(sim.call(), 'walk');
  assert.equal(sim.state.mode, 'walk');
  for (let i = 0; i < 480; i++) sim.update(1 / 60);
  assert.equal(sim.state.mode, 'idle');
  assert.ok(Math.hypot(sim.state.x, sim.state.z - 3.6) < 0.2);
  pet.update(sim.state, true);
  const headAtRest = pet.head.rotation.x;
  assert.equal(sim.call(), 'near');
  assert.equal(sim.state.target, null);
  for (let i = 0; i < 10; i++) sim.update(1 / 60);
  pet.update(sim.state, true);
  assert.ok(pet.head.rotation.x < headAtRest - 0.08);
  for (let i = 0; i < 210; i++) sim.update(1 / 60);
  pet.update(sim.state, true);
  assert.ok(Math.abs(pet.head.rotation.x - headAtRest) < 0.001);
});

test('a travelling call acknowledges arrival once after settling and stays silent if interrupted', () => {
  let arrivals = 0;
  const sim = createPetSimulation({ onCallInterrupted: () => assert.fail('a completed call was not interrupted'), onCallArrived() {
    arrivals++;
    assert.ok(sim.state.paws.every(paw => paw.planted));
    assert.ok(sim.state.speed < 0.05);
    assert.ok(Math.hypot(sim.state.x, sim.state.z - 3.6) < 0.25);
  } });
  Object.assign(sim.state, { x: 8.2, z: 2.8 });
  assert.equal(sim.call(), 'walk');
  for (let i = 0; i < 120; i++) sim.update(1 / 60);
  assert.equal(arrivals, 0);
  assert.equal(sim.state.calling, true);
  for (let i = 0; i < 480; i++) sim.update(1 / 60);
  assert.equal(arrivals, 1);
  assert.equal(sim.state.calling, false);
  assert.equal(sim.call(), 'near');
  assert.equal(arrivals, 1);

  const interruptions = [
    s => s.update(1 / 60, { x: -1, z: 0 }),
    s => assert.ok(s.goTo(3.2, 4.7)),
    s => s.sit(),
    s => s.pet(),
    s => s.fetch(),
  ];
  for (const stop of interruptions) {
    let interruptionCount = 0;
    const interrupted = createPetSimulation({
      onCallArrived: () => assert.fail('canceled call should not arrive'),
      onCallInterrupted() {
        interruptionCount++;
        assert.equal(interrupted.state.calling, false);
        assert.equal(interrupted.state.callGesture, null);
      },
    });
    assert.equal(interrupted.call(), 'walk');
    for (let i = 0; i < 12; i++) interrupted.update(1 / 60);
    stop(interrupted);
    assert.equal(interrupted.state.calling, false);
    assert.equal(interruptionCount, 1);
    for (let i = 0; i < 600; i++) interrupted.update(1 / 60);
    assert.equal(interruptionCount, 1);
  }
});

test('manual movement ends a nearby call even if the pet has just been asked to sit', () => {
  const sim = createPetSimulation();
  Object.assign(sim.state, { x: 0, z: 3.6 });
  sim.sit();
  assert.equal(sim.call(), 'near');
  assert.ok(sim.state.callGesture);
  assert.equal(sim.update(1 / 60, { x: 1, z: 0 }).mode, 'walk');
  assert.equal(sim.state.callGesture, null);
});

test('a south-side call listens, steps into view and reports one settled arrival', () => {
  const bearing = 0.35, dt = 1 / 60;
  let arrivals = 0;
  const sim = createPetSimulation({ onCallArrived() {
    arrivals++;
    const difference = bearing - sim.state.yaw;
    assert.ok(Math.abs(Math.atan2(Math.sin(difference), Math.cos(difference))) < 0.2);
    assert.ok(sim.state.paws.every(paw => paw.planted));
    assert.ok(sim.state.speed < 0.05);
  } });
  assert.equal(sim.goTo(0, 6.1), true);
  for (let i = 0; i < 360; i++) sim.update(dt);
  const { x, z, yaw } = sim.state;
  assert.equal(sim.call(bearing), 'walk');
  const call = sim.state.callGesture;
  for (let i = 0; i < 8; i++) sim.update(dt);
  assert.ok(Math.hypot(sim.state.x - x, sim.state.z - z) < 0.001);
  assert.equal(sim.state.yaw, yaw);
  assert.equal(sim.call(bearing + Math.PI), 'walk');
  assert.equal(sim.state.callGesture, call);
  assert.equal(call.bearing, bearing);
  let moved = false, plantingTurn = false;
  for (let i = 0; i < 480; i++) {
    const state = sim.update(dt);
    assert.ok(canPetWalk(state.x, state.z));
    assert.ok(state.paws.filter(paw => paw.planted).length >= 2);
    moved ||= state.speed > 0.3;
    plantingTurn ||= state.calling && state.mode === 'idle' && state.paws.some(paw => !paw.planted);
  }
  assert.ok(moved && plantingTurn);
  assert.equal(arrivals, 1);
  assert.equal(sim.state.callGesture, null);
  assert.equal(sim.state.calling, false);
  assert.ok(Math.hypot(sim.state.x, sim.state.z - 3.6) < 0.2);
});

test('a standing pet looks toward the caller before taking its first step', () => {
  const dt = 1 / 60;
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation();
    const pet = createIslandPet({ species });
    const tick = frames => {
      for (let i = 0; i < frames; i++) pet.update(sim.update(dt));
    };
    tick(30);
    const { x, z, yaw } = sim.state;
    const headBefore = pet.head.rotation.y;
    const left = pet.group.getObjectByName('pet-ear-left');
    const right = pet.group.getObjectByName('pet-ear-right');
    assert.equal(sim.call(0.92), 'walk');
    tick(13);
    assert.deepEqual([sim.state.x, sim.state.z, sim.state.yaw], [x, z, yaw]);
    assert.ok(pet.paws.every(paw => paw.planted));
    assert.ok(pet.head.rotation.y > headBefore + 0.15);
    assert.ok(right.rotation.y > left.rotation.y + 0.035);
    tick(30);
    assert.ok(Math.hypot(sim.state.x - x, sim.state.z - z) > 0.12);
  }
});

test('a failed call replan clears the pending response and reports no arrival', () => {
  const events = [];
  const sim = createPetSimulation({
    onCallInterrupted: () => events.push('interrupted'),
    onCallBlocked: () => events.push('blocked'),
    onCallArrived: () => assert.fail('a blocked call cannot arrive'),
  });
  assert.equal(sim.call(), 'walk');
  const cabin = PET_OBSTACLES[0];
  Object.assign(sim.state, { x: cabin.x, z: cabin.z });
  sim.update(1 / 60);
  assert.deepEqual(events, ['interrupted', 'blocked']);
  assert.equal(sim.state.calling, false);
  assert.equal(sim.state.callGesture, null);
  assert.equal(sim.state.target, null);
  sim.update(1 / 60);
  assert.deepEqual(events, ['interrupted', 'blocked']);
});

test('a nearby seated pet acknowledges the call without standing or moving its paws', () => {
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation({ onCallArrived: () => assert.fail('nearby calls do not arrive again') });
    const pet = createIslandPet({ species });
    const tick = count => {
      for (let i = 0; i < count; i++) pet.update(sim.update(1 / 60));
    };
    assert.equal(sim.goTo(0, 3.6), true);
    tick(240);
    sim.sit();
    tick(150);
    assert.ok(sim.state.sitting > 0.999);
    const contact = () => pet.paws.map(({ x, y, z, yaw, planted }) => [x, y, z, yaw, planted]);
    const before = contact(), headBefore = pet.head.rotation.y;
    const ear = pet.group.getObjectByName('pet-ear-left');
    assert.equal(sim.call(0.48), 'near');
    tick(6);
    assert.ok(ear.rotation.x < -0.12);
    assert.ok(pet.head.rotation.y > headBefore + 0.10);
    tick(135);
    assert.equal(sim.state.mode, 'sit');
    assert.ok(sim.state.sitting > 0.999);
    assert.deepEqual(contact(), before);
    assert.equal(sim.state.callGesture, null);
    releaseSceneResources([pet.group], [], pet.unusedGeometries);
  }
});

test('click routes reach both sides of the cottage while avoiding the shore and solid house', () => {
  for (const target of [{ x: -8, z: -4 }, { x: -3, z: -6 }, { x: 0, z: -6 }, { x: 7.8, z: 2 }]) {
    const sim = createPetSimulation();
    assert.equal(sim.goTo(target.x, target.z), true);
    for (let i = 0; i < 3600; i++) {
      sim.update(1 / 60);
      assert.ok(canPetWalk(sim.state.x, sim.state.z));
    }
    assert.ok(Math.hypot(sim.state.x - target.x, sim.state.z - target.z) < 0.2, JSON.stringify({ target, state: sim.state }));
    assert.equal(sim.state.mode, 'idle');
  }
});

test('ground targets behind coastal trunks remain reachable by walking around them', () => {
  for (const [x, z, trunkX, trunkZ, clearance] of [[10.05, 1.4, 8.6, 1.4, 0.925], [1.533, -7.12, 1.4, -6.2, 0.905]]) {
    const sim = createPetSimulation();
    assert.equal(sim.goTo(trunkX, trunkZ), false);
    assert.equal(sim.goTo(x, z), true);
    for (let i = 0; i < 1200; i++) {
      const state = sim.update(1 / 60);
      assert.ok(canPetWalk(state.x, state.z));
      assert.ok(Math.hypot(state.x - trunkX, state.z - trunkZ) >= clearance - 1e-8);
    }
    assert.equal(sim.state.mode, 'idle');
    assert.ok(Math.hypot(sim.state.x - x, sim.state.z - z) < 0.16);
  }
});

test('a ground destination survives detours and retires when walking changes or ends', () => {
  const sim = createPetSimulation();
  assert.ok(sim.goTo(6, -5.5));
  const firstWaypoint = sim.state.target;
  const firstDestination = sim.state.walkDestination;
  assert.deepEqual(firstDestination, { x: 6, z: -5.5 });
  assert.notEqual(firstWaypoint, firstDestination);

  for (let i = 0; i < 1200 && sim.state.target === firstWaypoint; i++) sim.update(1 / 60);
  assert.ok(sim.state.target);
  assert.notEqual(sim.state.target, firstWaypoint);
  assert.equal(sim.state.walkDestination, firstDestination);

  assert.ok(sim.goTo(6, -5.5));
  assert.notEqual(sim.state.walkDestination, firstDestination);
  sim.update(1 / 60, { x: -1, z: 0 });
  assert.equal(sim.state.walkDestination, null);

  assert.ok(sim.goTo(6, -5.5));
  const nextDestination = sim.state.walkDestination;
  assert.equal(sim.call(), 'walk');
  assert.notEqual(sim.state.walkDestination, nextDestination);
  for (let i = 0; i < 1200 && sim.state.target; i++) sim.update(1 / 60);
  assert.equal(sim.state.walkDestination, null);
});

test('holding into a trunk brakes before the muzzle reaches it and leaves room to turn back', () => {
  const sim = createPetSimulation();
  Object.assign(sim.state, { x: 6.5, z: 1.4, yaw: Math.PI / 2 });
  for (let i = 0; i < 180; i++) sim.update(1 / 60, { x: 1, z: 0 });
  const stopped = sim.state.x;
  assert.ok(stopped > 7.1 && 8.6 - stopped >= 1.375);
  assert.equal(sim.state.mode, 'idle');
  assert.ok(sim.state.paws.every(paw => paw.planted));
  for (let i = 0; i < 150; i++) sim.update(1 / 60, { x: -1, z: 0 });
  assert.ok(sim.state.x < stopped - 1);
});

test('a click near the coastal trunk stops with room for the muzzle', () => {
  const sim = createPetSimulation();
  assert.equal(sim.goTo(7.65, 1.4), true);
  for (let i = 0; i < 900; i++) sim.update(1 / 60);
  assert.equal(sim.state.mode, 'idle');
  assert.ok(sim.state.x > 7.1 && 8.6 - sim.state.x >= 1.36);
  assert.ok(sim.state.paws.every(paw => paw.planted));
});

test('held keyboard movement eases to a planted stop at the shore and cottage', () => {
  const approaches = [
    { x: 0, z: 1.3, yaw: 0, direction: 1, boundary: 7.2 },
    { x: -5.1, z: 0, yaw: Math.PI, direction: -1, boundary: -1.4 },
  ];
  for (const hz of [30, 60, 120]) {
    for (const { x, z, yaw, direction, boundary } of approaches) {
      const sim = createPetSimulation();
      Object.assign(sim.state, { x, z, yaw });
      for (let i = 0; i < hz * 6; i++) {
        const previousSpeed = sim.state.speed;
        const state = sim.update(1 / hz, { x: 0, z: direction });
        assert.ok(canPetWalk(state.x, state.z));
        assert.ok(previousSpeed - state.speed < 5.7 / hz, 'the body should slow over several steps');
      }
      const stopped = sim.state.z;
      assert.ok(Math.abs(stopped - boundary) < 0.03);
      assert.equal(sim.state.speed, 0);
      assert.ok(sim.state.paws.every(paw => paw.planted));
      for (let i = 0; i < hz; i++) sim.update(1 / hz, { x: 0, z: direction });
      assert.equal(sim.state.z, stopped);
      for (let i = 0; i < hz * 2; i++) sim.update(1 / hz, { x: 0, z: -direction });
      assert.ok((stopped - sim.state.z) * direction > 1);
      assert.ok(canPetWalk(sim.state.x, sim.state.z));
    }
  }
});

test('resting during a walk waits for the body and paws to stop and can be interrupted', () => {
  for (const hz of [30, 60, 120]) {
    for (const personality of ['calm', 'curious']) {
      const dt = 1 / hz, sim = createPetSimulation({ personality });
      assert.ok(sim.goTo(-3.8, 1.3));
      for (let i = 0; i < Math.round(1.03 * hz); i++) sim.update(dt);
      assert.ok(sim.state.speed > 1);
      const start = { x: sim.state.x, z: sim.state.z };
      sim.sit();
      let sawSupportStep = false;
      for (let i = 0; i < 2 * hz; i++) {
        const state = sim.update(dt);
        const planted = state.paws.every(paw => paw.planted);
        sawSupportStep ||= !planted;
        if (state.sitting > 0) {
          assert.equal(state.speed, 0);
          assert.equal(state.manualBrake, false);
          assert.ok(planted);
        }
      }
      assert.ok(sawSupportStep);
      assert.ok(sim.state.sitting > 0.98);
      assert.ok(Math.hypot(sim.state.x - start.x, sim.state.z - start.z) < 0.12);
      sim.sit();
      assert.equal(sim.state.mode, 'idle');
      for (let i = 0; i < hz; i++) sim.update(dt, { x: 1, z: 0 });
      assert.equal(sim.state.mode, 'walk');
      assert.ok(sim.state.sitting < 0.01);
      sim.sit();
      const switched = sim.update(dt, { x: 1, z: 0 });
      assert.equal(switched.mode, 'walk');
    }
  }
});

test('rapid keyboard direction changes use bounded yaw acceleration and still complete turns', () => {
  const shortAngle = angle => Math.atan2(Math.sin(angle), Math.cos(angle));
  for (const hz of [30, 60, 120]) {
    const dt = 1 / hz, sim = createPetSimulation();
    let previousYaw = sim.state.yaw, previousRate = 0;
    const walk = (input, seconds, acceleration = 16) => {
      for (let i = 0; i < Math.round(seconds * hz); i++) {
        const state = sim.update(dt, input);
        const rate = shortAngle(state.yaw - previousYaw) / dt;
        assert.ok(Math.abs(rate) <= 2.8 + 1e-8);
        assert.ok(Math.abs(rate - previousRate) <= acceleration * dt + 1e-8);
        assert.ok(state.paws.filter(paw => paw.planted).length >= 2);
        assert.ok(canPetWalk(state.x, state.z));
        previousYaw = state.yaw;
        previousRate = rate;
      }
    };
    walk({ x: 0, z: 1 }, 0.75);
    for (const x of [1, -1, 1, -1]) walk({ x, z: 0 }, 0.12);
    walk({ x: -1, z: 0 }, 1.2);
    assert.ok(Math.abs(shortAngle(sim.state.yaw + Math.PI / 2)) < 0.02);
    walk({ x: 1, z: 0 }, 1.65);
    assert.ok(Math.abs(shortAngle(sim.state.yaw - Math.PI / 2)) < 0.02);
    walk({ x: 0, z: -1 }, 0.35);
    walk(null, 0.8, 24);
    assert.equal(previousRate, 0);
    assert.equal(sim.state.speed, 0);
    assert.ok(sim.state.paws.every(paw => paw.planted));
  }
});

test('an inland keyboard reversal plants a new step where the turning body will be', () => {
  const dt = 1 / 60, bearing = 2.53;
  const wrap = angle => Math.atan2(Math.sin(angle), Math.cos(angle));
  const input = heading => ({ x: Math.sin(heading), z: Math.cos(heading) });
  const stance = [[-0.27, 0.49], [0.27, 0.49], [-0.27, -0.49], [0.27, -0.49]];
  for (const { personality, forwardTicks, turnTicks, turn } of [
    { personality: 'calm', forwardTicks: 36, turnTicks: 18, turn: -Math.PI / 2 },
    { personality: 'curious', forwardTicks: 60, turnTicks: 14, turn: Math.PI / 2 },
  ]) {
    const sim = createPetSimulation({ personality });
    for (let i = 0; i < forwardTicks; i++) sim.update(dt, input(bearing + Math.PI));
    for (let i = 0; i < turnTicks; i++) sim.update(dt, input(bearing + turn));
    const heading = bearing - turn, reverse = input(heading);
    let step;
    for (let i = 0; i < 10 && !step; i++) {
      const oldYaw = sim.state.yaw;
      const { paws, time, yaw } = sim.update(dt, reverse);
      if (wrap(yaw - oldYaw) * wrap(heading - yaw) >= 0) continue;
      const pawIndex = paws.findIndex(paw => paw.swing?.time === time);
      if (pawIndex >= 0) step = { pawIndex, swing: paws[pawIndex].swing };
    }
    assert.ok(step, `${personality} takes a new step while braking the old turn`);
    const { pawIndex, swing } = step;
    for (let i = 0; i < 20 && sim.state.paws[pawIndex].swing === swing; i++) sim.update(dt, reverse);
    const { x, z, yaw, paws } = sim.state;
    assert.notEqual(paws[pawIndex].swing, swing);
    assert.ok(Math.abs(wrap(yaw - swing.landingYaw)) < 0.075, `${personality} lands facing the new stance`);
    const [side, front] = stance[pawIndex];
    const offsetX = Math.cos(yaw) * side + Math.sin(yaw) * front;
    const offsetZ = -Math.sin(yaw) * side + Math.cos(yaw) * front;
    assert.ok(Math.hypot(swing.to.x - x - offsetX, swing.to.z - z - offsetZ) < 0.06,
      `${personality} lands near the stance at touchdown`);
  }
});

test('repeated ground targets preserve angular momentum and settle without sliding planted paws', () => {
  for (const hz of [30, 60, 120]) {
    const sim = createPetSimulation();
    const dt = 1 / hz;
    let lastRate = 0, previousPaws = [], right = false, left = false;
    for (let tick = 0; tick < 7 * hz; tick++) {
      if (tick === 0) assert.ok(sim.goTo(3, 3.5));
      if (tick === Math.floor(0.25 * hz)) assert.ok(sim.goTo(-3, 3.5));
      const yaw = sim.state.yaw;
      const { yaw: nextYaw, paws } = sim.update(dt);
      const rate = (nextYaw - yaw) / dt;
      assert.ok(Math.abs(rate - lastRate) <= 16 * dt + 1e-9);
      lastRate = rate;
      right ||= rate > 1;
      left ||= rate < -1;
      assert.ok(paws.filter(paw => paw.planted).length >= 2);
      for (const [i, paw] of paws.entries()) {
        const before = previousPaws[i];
        if (before?.planted && paw.planted) {
          assert.deepEqual([paw.x, paw.z, paw.yaw], [before.x, before.z, before.yaw]);
        }
      }
      previousPaws = paws.map(paw => ({ ...paw }));
    }
    assert.ok(right && left);
    assert.equal(sim.state.mode, 'idle');
    assert.ok(Math.hypot(sim.state.x + 3, sim.state.z - 3.5) < 0.22);
    assert.equal(lastRate, 0);
    assert.ok(sim.state.paws.every(paw => paw.planted));
  }
});

test('the west shore retarget reduces forepaw reach without extending the rear legs', () => {
  const terrain = createPetTerrain(), support = createPetTerrainSampler(terrain);
  const path = createPetPath(PET_OBSTACLES[0], support.heightAt);
  const target = { x: -1.1696281770709902, z: -1.6461032892111689 };
  const retargetTick = 46;
  const socket = new Vector3(), vertex = new Vector3();
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation({ personality: 'calm' });
    Object.assign(sim.state, { x: -9.171948675066233, z: 2.8234005108242854, yaw: 0.06858005764038877 });
    const pet = createIslandPet({ species }, path.heightAt, support.upAt);
    const legs = ['front-left-leg', 'front-right-leg', 'rear-left-leg', 'rear-right-leg'].map(name =>
      pet.group.getObjectByName(name).geometry.attributes.position);
    assert.ok(sim.goTo(5.9928009391296655, 2.7209127345122397));
    let before = [], foreReach = 0, rearReach = 0;
    for (let tick = 0; tick < 18 * 60; tick++) {
      if (tick === retargetTick) assert.ok(sim.goTo(target.x, target.z));
      const state = sim.update(1 / 60);
      assert.ok(canPetWalk(state.x, state.z));
      assert.ok(state.paws.filter(paw => paw.planted).length >= 2);
      for (const [i, paw] of state.paws.entries()) {
        if (before[i]?.planted && paw.planted) {
          assert.deepEqual([paw.x, paw.z, paw.yaw], [before[i].x, before[i].z, before[i].yaw]);
        }
      }
      before = state.paws.map(paw => ({ ...paw }));
      if (tick % 2 === 0) continue;
      pet.update(state);
      if (tick >= retargetTick && tick < retargetTick + 108) {
        for (const [index, leg] of legs.entries()) {
          socket.set(0, 0, 0);
          for (let i = 0; i < 12; i++) socket.add(vertex.fromBufferAttribute(leg, i));
          const reach = socket.divideScalar(12).distanceTo(vertex.fromBufferAttribute(leg, leg.count - 1));
          if (index < 2) foreReach = Math.max(foreReach, reach);
          else rearReach = Math.max(rearReach, reach);
        }
      }
      if (tick > retargetTick + 108 && state.mode === 'idle' && state.speed < 0.005 && state.paws.every(paw => paw.planted)) break;
    }
    assert.ok(foreReach > 0 && foreReach < 0.75, `foreleg reached ${foreReach} m`);
    assert.ok(rearReach > 0 && rearReach < 0.79, `rear leg reached ${rearReach} m`);
    assert.equal(sim.state.mode, 'idle');
    assert.ok(Math.hypot(sim.state.x - target.x, sim.state.z - target.z) < 0.2);
    assert.ok(sim.state.paws.every(paw => paw.planted));
    releaseSceneResources([pet.group], [], pet.unusedGeometries);
  }
  releaseSceneResources([terrain]);
});

test('reversing from a blocked shore keeps the turning steps active before moving inland', () => {
  const outward = { x: Math.sin(0.18), z: Math.cos(0.18) };
  const inward = { x: -outward.x, z: -outward.z };
  const sim = createPetSimulation();
  for (let i = 0; i < 360; i++) sim.update(1 / 60, outward);
  const { x, z } = sim.state;
  assert.equal(sim.state.mode, 'idle');
  assert.ok(sim.state.paws.every(paw => paw.planted));
  let steps = 0;
  for (let i = 0; i < 35; i++) {
    const state = sim.update(1 / 60, inward);
    assert.equal(state.mode, 'walk');
    assert.ok(state.target);
    assert.ok(state.paws.filter(paw => paw.planted).length >= 2);
    if (state.paws.some(paw => !paw.planted)) steps++;
  }
  assert.ok(steps > 20);
  assert.ok(Math.hypot(sim.state.x - x, sim.state.z - z) < 0.005);
  for (let i = 0; i < 120; i++) sim.update(1 / 60, inward);
  assert.ok(sim.state.z < z - 1);
});

test('the cabin door is the first surface from the landing and occluded from behind', () => {
  const x = -5.1, z = -4, ground = petGroundHeight(x, z);
  const { house, door } = createPetCabin(x, ground, z);
  house.updateMatrixWorld(true);
  const from = (side, direction) => new Raycaster(
    new Vector3(x, ground + 0.75, z + side), new Vector3(0, 0, direction),
  ).intersectObject(house, true)[0]?.object;
  const frontHit = from(5, -1), backHit = from(-5, 1);
  assert.ok(frontHit === door || frontHit?.parent === door);
  assert.ok(backHit && backHit !== door && backHit.parent !== door);
  assert.equal(door.getWorldPosition(new Vector3()).x, x);
  assert.ok(canPetWalk(x, -1.2));
  releaseSceneResources([house]);
});

test('the continuous terrain meets planted paws and renders a sloping coast beyond walkable grass', () => {
  const terrain = createPetTerrain();
  const surface = createPetTerrainSampler(terrain);
  const origin = new Vector3(), ray = new Raycaster(origin, new Vector3(0, -1, 0));
  function height(x, z) {
    origin.set(x, 3, z);
    return ray.intersectObject(terrain)[0]?.point.y;
  }
  let walked = 0;
  for (let i = 0; i < 72; i++) {
    const angle = (i + 0.37) / 72 * Math.PI * 2;
    for (const lawn of [0.16, 0.54, 0.79, 0.96, 0.997]) {
      const { x, y, z } = coastalPoint(angle, 0, lawn);
      if (canPetWalk(x, z)) walked++;
      assert.ok(Math.abs(height(x, z) - y) < 0.002);
      assert.ok(Math.abs(surface.heightAt(x, z) - height(x, z)) < 1e-7);
    }
    const slope = coastalPoint(angle, 0.5), submerged = coastalPoint(angle, 0.93);
    assert.equal(canPetWalk(slope.x, slope.z), false);
    assert.ok(Math.abs(height(slope.x, slope.z) - slope.y) < 0.014);
    assert.ok(Math.abs(surface.heightAt(slope.x, slope.z) - height(slope.x, slope.z)) < 1e-7);
    assert.ok(height(submerged.x, submerged.z) < -0.17);
  }
  assert.ok(walked > 305);
  releaseSceneResources([terrain]);
});

test('planted soles and their uphill rims match the shoreline without moving the paw plan', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const vertex = new Vector3();
  const names = ['front-left-leg', 'front-right-leg', 'rear-left-leg', 'rear-right-leg'];
  let acrossSlope = 0;
  for (const species of ['cat', 'dog']) {
    const pet = createIslandPet({ species }, surface.heightAt, surface.upAt);
    for (let i = 0; i < 16; i++) {
      const angle = (i + 0.31) * Math.PI / 8;
      const { x, z } = coastalPoint(angle, 0, 0.997);
      for (let yaw = 0; yaw < 2 * Math.PI; yaw += Math.PI / 4) {
        const sim = createPetSimulation();
        Object.assign(sim.state, { x, z, yaw });
        pet.update(sim.update(1 / 60), true);
        pet.group.updateMatrixWorld(true);
        for (const [index, name] of names.entries()) {
          const paw = pet.paws[index];
          assert.equal(paw.planted, true);
          assert.equal(paw.x, sim.state.paws[index].x);
          assert.equal(paw.z, sim.state.paws[index].z);
          const leg = pet.group.getObjectByName(name);
          const vertices = leg.geometry.getAttribute('position');
          for (let n = vertices.count - 3 * 13; n < vertices.count; n++) {
            vertex.fromBufferAttribute(vertices, n).applyMatrix4(leg.matrixWorld);
            const gap = vertex.y - surface.heightAt(vertex.x, vertex.z);
            assert.ok(gap > -0.004, `${species} ${name} rim crossed the slope by ${-gap}`);
            if (n === vertices.count - 1) {
              assert.ok(gap < 0.004, `${species} ${name} sole clearance ${gap}`);
              if ((vertex.x / 10.6) ** 2 + (vertex.z / 7.2) ** 2 > 1.005 ** 2) acrossSlope++;
            }
          }
        }
      }
    }
    releaseSceneResources([pet.group], [], pet.unusedGeometries);
  }
  assert.ok(acrossSlope > 250);
  releaseSceneResources([terrain]);
});

test('a paw stopping across a stepping stone rests on its edge without sliding', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const path = createPetPath(PET_OBSTACLES[0], surface.heightAt);
  const vertex = new Vector3();
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation();
    const rig = createIslandPet({ species }, path.heightAt, surface.upAt, path.stoneHeightAt);
    assert.ok(sim.goTo(-4.48033, -0.46164));
    for (let i = 0; i < 360; i++) rig.update(sim.update(1 / 60));
    assert.ok(rig.paws.every(paw => paw.planted));
    const plantedHeights = rig.paws.map(({ y }) => y);
    rig.update(sim.update(1 / 60));
    assert.ok(rig.paws.every(({ y }, i) => Math.abs(y - plantedHeights[i]) < 1e-7));
    assert.deepEqual(rig.paws.map(({ x, z }) => [x, z]), sim.state.paws.map(({ x, z }) => [x, z]));
    rig.group.updateMatrixWorld(true);
    let contactsAcrossAnEdge = 0;
    for (const name of ['front-left-leg', 'front-right-leg', 'rear-left-leg', 'rear-right-leg']) {
      const leg = rig.group.getObjectByName(name);
      const vertices = leg.geometry.getAttribute('position');
      let overGrass = false, closeToStone = false;
      for (let i = vertices.count - 3 * 13; i < vertices.count; i++) {
        vertex.fromBufferAttribute(vertices, i).applyMatrix4(leg.matrixWorld);
        const stone = path.heightAt(vertex.x, vertex.z), grass = surface.heightAt(vertex.x, vertex.z);
        const gap = vertex.y - stone;
        assert.ok(gap > -0.004, `${species} ${name} penetrates the support by ${-gap}`);
        overGrass ||= stone - grass < 0.001;
        closeToStone ||= stone - grass > 0.015 && gap < 0.004;
      }
      if (name === 'front-right-leg') {
        // The inner rim meets stone while the center remains supported by grass.
        const grass = surface.heightAt(vertex.x, vertex.z);
        assert.ok(path.heightAt(vertex.x, vertex.z) - grass < 0.001);
        assert.ok(Math.abs(vertex.y - grass) < 0.004);
      }
      if (overGrass && closeToStone) contactsAcrossAnEdge++;
    }
    assert.ok(contactsAcrossAnEdge > 0);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
  releaseSceneResources([terrain, path.stones, path.contact]);
});

test('the south bank keeps the standing stance shallow while the body follows the slope', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const pet = createIslandPet({ species: 'dog' }, surface.heightAt, surface.upAt);
  const sim = createPetSimulation(), hip = new Vector3(), point = new Vector3();
  assert.equal(sim.goTo(-2.732, 6.919), true);
  for (let i = 0; i < 780; i++) pet.update(sim.update(1 / 60), true);
  assert.equal(sim.state.mode, 'idle');
  assert.ok(pet.paws.every(paw => paw.planted));
  const pitch = pet.head.parent.rotation.x;
  const heights = pet.paws.map(paw => paw.y);
  assert.ok(pitch > 0.06 && pitch < 0.14);
  assert.ok(pet.shoreDrop < -0.025 && pet.shoreDrop > -0.075);
  assert.ok(Math.max(...heights) - Math.min(...heights) < 0.16);
  for (const name of ['front-left-leg', 'front-right-leg']) {
    const vertices = pet.group.getObjectByName(name).geometry.getAttribute('position');
    hip.set(0, 0, 0);
    for (let i = 0; i < 12; i++) hip.add(point.fromBufferAttribute(vertices, i));
    const length = hip.divideScalar(12).distanceTo(point.fromBufferAttribute(vertices, vertices.count - 1));
    assert.ok(length < 0.82, `${name} extended to ${length} on the shore`);
  }
  releaseSceneResources([pet.group], [], pet.unusedGeometries);
  releaseSceneResources([terrain]);
});

test('the body follows a downhill pivot without overextending the front leg', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const pet = createIslandPet({ species: 'dog', coat: 'silver' }, surface.heightAt, surface.upAt);
  const sim = createPetSimulation(), hip = new Vector3(), point = new Vector3();
  const { x, z } = coastalPoint(1.95, 0, 0.978);
  const outward = Math.atan2(x / 10.6 ** 2, z / 7.2 ** 2), tangent = outward + Math.PI / 2;
  const along = { x: Math.sin(tangent), z: Math.cos(tangent) };
  const across = { x: Math.sin(outward), z: Math.cos(outward) };
  Object.assign(sim.state, { x, z, yaw: tangent });
  const vertices = pet.group.getObjectByName('front-left-leg').geometry.getAttribute('position');
  let greatestReach = 0;
  for (let tick = 0; tick < 160; tick++) {
    const steer = tick < 24 ? along : tick < 65 ? across : null;
    pet.update(sim.update(1 / 60, steer), true);
    assert.ok(pet.paws.filter(paw => paw.planted).length >= 2);
    if (tick < 24 || tick >= 65) continue;
    hip.set(0, 0, 0);
    for (let i = 0; i < 12; i++) hip.add(point.fromBufferAttribute(vertices, i));
    const reach = hip.divideScalar(12).distanceTo(point.fromBufferAttribute(vertices, vertices.count - 1));
    greatestReach = Math.max(greatestReach, reach);
  }
  assert.ok(greatestReach < 0.85, `downhill pivot extended the foreleg to ${greatestReach}`);
  assert.ok(pet.paws.every(paw => paw.planted));
  releaseSceneResources([pet.group], [], pet.unusedGeometries);
  releaseSceneResources([terrain]);
});

test('a nearly stationary shore reversal keeps both pairs of legs within their reach', t => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const pet = createIslandPet({ species: 'dog', coat: 'silver' }, surface.heightAt, surface.upAt);
  t.after(() => {
    releaseSceneResources([pet.group], [], pet.unusedGeometries);
    releaseSceneResources([terrain]);
  });
  const sim = createPetSimulation(), hip = new Vector3(), point = new Vector3();
  const legs = ['front-left-leg', 'front-right-leg', 'rear-left-leg', 'rear-right-leg'].map(name =>
    pet.group.getObjectByName(name).geometry.getAttribute('position'));
  Object.assign(sim.state, { x: -2.7, z: 6.8, yaw: 0 });
  const peak = [0, 0];
  let previous;
  for (let tick = 0; tick < 136; tick++) {
    const steer = tick < 12 ? { x: 0, z: 1 } : tick < 24 ? { x: 1, z: -1 }
      : tick < 56 ? { x: -1, z: -1 } : null;
    pet.update(sim.update(1 / 60, steer));
    assert.ok(pet.paws.filter(paw => paw.planted).length >= 2);
    if (tick === 33 || tick === 55) {
      const lift = Math.max(...pet.paws.map(paw => paw.y - surface.heightAt(paw.x, paw.z) - PAW_SOLE_OFFSET));
      assert.ok(lift > 0.06 && lift <= 0.09, `turning step lifted ${lift} at tick ${tick + 1}`);
    }
    pet.paws.forEach((paw, index) => {
      if (previous?.[index].planted && paw.planted) {
        for (const field of ['x', 'y', 'z', 'yaw']) assert.equal(paw[field], previous[index][field]);
      }
    });
    previous = pet.paws.map(paw => ({ ...paw }));
    for (const [index, vertices] of legs.entries()) {
      hip.set(0, 0, 0);
      for (let side = 0; side < 12; side++) hip.add(point.fromBufferAttribute(vertices, side));
      const reach = hip.divideScalar(12).distanceTo(point.fromBufferAttribute(vertices, vertices.count - 1));
      peak[index >> 1] = Math.max(peak[index >> 1], reach);
    }
  }
  assert.ok(peak[0] < 0.795, `foreleg reached ${peak[0]} during the shore reversal`);
  assert.ok(peak[1] < 0.81, `rear leg reached ${peak[1]} during the shore reversal`);
  assert.equal(sim.state.speed, 0);
  assert.ok(pet.paws.every(paw => paw.planted));
});


test('a late rear step on the north shore stays within reach during a slow turn', t => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const path = createPetPath(PET_OBSTACLES[0], surface.heightAt);
  const pet = createIslandPet({ species: 'cat' }, path.heightAt, surface.upAt, path.stoneHeightAt);
  t.after(() => releaseSceneResources([pet.group, terrain, path.stones, path.contact], [], pet.unusedGeometries));

  const sim = createPetSimulation(), hip = new Vector3(), point = new Vector3();
  Object.assign(sim.state, { x: -2.7, z: -6.8, yaw: Math.PI + 0.8 });
  const rear = pet.group.getObjectByName('rear-left-leg').geometry.attributes.position;
  let maxReach = 0, previousPaw;
  for (let tick = 0; tick < 136; tick++) {
    const steer = tick < 12 ? { x: 0, z: -1 } : tick < 24 ? { x: -1, z: 1 }
      : tick < 56 ? { x: 1, z: 1 } : null;
    pet.update(sim.update(1 / 60, steer));
    const paw = pet.paws[2];
    assert.ok(pet.paws.filter(paw => paw.planted).length >= 2);
    if (previousPaw?.planted && paw.planted) {
      assert.deepEqual([paw.x, paw.y, paw.z], [previousPaw.x, previousPaw.y, previousPaw.z]);
    }
    previousPaw = { ...paw };
    hip.set(0, 0, 0);
    for (let side = 0; side < 12; side++) hip.add(point.fromBufferAttribute(rear, side));
    const reach = hip.divideScalar(12).distanceTo(point.fromBufferAttribute(rear, rear.count - 1));
    maxReach = Math.max(maxReach, reach);
  }
  assert.ok(maxReach > 0.70 && maxReach < 0.785, `rear-left leg reached ${maxReach} m`);
  assert.equal(sim.state.speed, 0);
  assert.ok(pet.paws.every(paw => paw.planted));
});

test('the body stays supported through the last step of a shore reversal', t => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const path = createPetPath(PET_OBSTACLES[0], surface.heightAt);
  const pet = createIslandPet({ species: 'cat' }, path.heightAt, surface.upAt, path.stoneHeightAt);
  t.after(() => releaseSceneResources([pet.group, terrain, path.stones, path.contact], [], pet.unusedGeometries));
  const sim = createPetSimulation(), hip = new Vector3(), vertex = new Vector3();
  Object.assign(sim.state, { x: -2.7, z: 6.8, yaw: -0.4 });
  const front = ['front-left-leg', 'front-right-leg'].map(name =>
    pet.group.getObjectByName(name).geometry.attributes.position);
  let previous, releaseReach = 0;
  for (let tick = 0; tick < 94; tick++) {
    const steer = tick < 12 ? { x: 0, z: 1 } : tick < 24 ? { x: 1, z: -1 }
      : tick < 56 ? { x: -1, z: -1 } : null;
    pet.update(sim.update(1 / 60, steer));
    assert.ok(pet.paws.filter(paw => paw.planted).length >= 2);
    pet.paws.forEach((paw, index) => {
      const before = previous?.[index];
      if (before?.planted && paw.planted) assert.deepEqual([paw.x, paw.y, paw.z, paw.yaw],
        [before.x, before.y, before.z, before.yaw]);
    });
    previous = pet.paws.map(paw => ({ ...paw }));
    if (tick < 56) continue;
    for (const vertices of front) {
      hip.set(0, 0, 0);
      for (let side = 0; side < 12; side++) hip.add(vertex.fromBufferAttribute(vertices, side));
      const reach = hip.divideScalar(12).distanceTo(vertex.fromBufferAttribute(vertices, vertices.count - 1));
      releaseReach = Math.max(releaseReach, reach);
    }
  }
  assert.ok(releaseReach < 0.77, `foreleg reached ${releaseReach} after releasing the turn`);
  assert.equal(sim.state.speed, 0);
  assert.ok(pet.paws.every(paw => paw.planted));
});

test('the torso eases out of a manual shore turn after the brake finishes', t => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const path = createPetPath(PET_OBSTACLES[0], surface.heightAt);
  const pet = createIslandPet({ species: 'cat', coat: 'silver' }, path.heightAt, surface.upAt, path.stoneHeightAt);
  t.after(() => releaseSceneResources([pet.group, terrain, path.stones, path.contact], [], pet.unusedGeometries));
  const sim = createPetSimulation();
  Object.assign(sim.state, { x: -2.7, z: 6.8, yaw: 0.8 });
  const dt = 1 / 60;
  const wrap = angle => Math.atan2(Math.sin(angle), Math.cos(angle));
  const frontLegs = ['front-left-leg', 'front-right-leg'].map(name =>
    pet.group.getObjectByName(name).geometry.attributes.position);
  const socket = new Vector3(), point = new Vector3();
  let previous, brakeExitRate = null, loadedReach = 0;
  for (let frame = 0; frame < 150; frame++) {
    const movement = frame < 12 ? { x: 0, z: 1 } : frame < 24 ? { x: -1, z: -1 }
      : frame < 56 ? { x: 1, z: -1 } : null;
    const state = sim.update(dt, movement);
    pet.update(state);
    if (state.manualBrake && state.speed < 0.04) {
      frontLegs.forEach((vertices, index) => {
        if (!pet.paws[index].planted) return;
        socket.set(0, 0, 0);
        for (let side = 0; side < 12; side++) socket.add(point.fromBufferAttribute(vertices, side));
        socket.divideScalar(12);
        const reach = socket.distanceTo(point.fromBufferAttribute(vertices, vertices.count - 1));
        loadedReach = Math.max(loadedReach, reach);
      });
    }
    if (previous?.braking && !state.manualBrake) {
      assert.equal(state.speed, 0);
      assert.equal(state.yaw, previous.yaw);
      brakeExitRate = Math.abs(wrap(pet.group.rotation.y - previous.heading)) / dt;
    }
    previous = { braking: state.manualBrake, yaw: state.yaw, heading: pet.group.rotation.y };
  }
  assert.ok(brakeExitRate !== null && brakeExitRate < 0.8, `torso rotated ${brakeExitRate} rad/s after the brake`);
  assert.ok(loadedReach > 0.6 && loadedReach < 0.755, `downhill support foreleg reached ${loadedReach} m`);
  assert.equal(sim.state.mode, 'idle');
  assert.ok(pet.paws.every(paw => paw.planted));
  assert.ok(Math.abs(wrap(pet.group.rotation.y - sim.state.yaw)) < 0.001);
});

test('four paws remain in the same world position throughout stance during travel and turning', () => {
  const sim = createPetSimulation(), gait = createPawGait();
  let previous = null, checked = 0;
  sim.goTo(5, 3);
  for (let i = 0; i < 1000; i++) {
    if (i === 300) sim.goTo(-2, -2);
    sim.update(1 / 60);
    const paws = gait.update(sim.state);
    paws.forEach((paw, index) => {
      if (previous?.[index].planted && paw.planted) {
        assert.ok(Math.hypot(paw.x - previous[index].x, paw.z - previous[index].z) < 1e-10);
        assert.equal(paw.yaw, previous[index].yaw);
        checked++;
      }
      assert.ok(paw.y >= petGroundHeight(paw.x, paw.z) + 0.0649);
    });
    previous = paws.map(paw => ({ ...paw }));
  }
  assert.ok(checked > 1500);
});

test('shoreline turns bring the shoulders over the paws and settle without moving planted feet', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const pet = createIslandPet({ species: 'dog' }, surface.heightAt, surface.upAt);
  const sim = createPetSimulation({ personality: 'calm' });
  const front = ['front-left-leg', 'front-right-leg'].map(name => pet.group.getObjectByName(name).geometry.getAttribute('position'));
  const hip = new Vector3(), point = new Vector3();
  assert.equal(sim.goTo(-2.732, 6.919), true);
  for (let tick = 0, settled = 0; tick < 900 && settled < 84; tick++) {
    pet.update(sim.update(1 / 60), true);
    settled = sim.state.mode === 'idle' && pet.paws.every(paw => paw.planted) ? settled + 1 : 0;
  }
  assert.equal(sim.state.mode, 'idle');
  assert.equal(sim.goTo(-0.441, 7.162), true);
  let maxSpread = 0, previousYaw = sim.state.yaw, previousPaws = [];
  for (let tick = 0; tick < 360; tick++) {
    const state = sim.update(1 / 60);
    pet.update(state, true);
    assert.ok(pet.paws.filter(paw => paw.planted).length >= 2);
    pet.paws.forEach((paw, i) => {
      const before = previousPaws[i];
      if (before?.planted && paw.planted) assert.deepEqual([paw.x, paw.z], [before.x, before.z]);
    });
    previousPaws = pet.paws.map(paw => ({ ...paw }));
    const yawChange = state.yaw - previousYaw;
    previousYaw = state.yaw;
    if (Math.abs(Math.atan2(Math.sin(yawChange), Math.cos(yawChange))) < 1.05 / 60) continue;
    for (const vertices of front) {
      hip.set(0, 0, 0);
      for (let i = 0; i < 12; i++) hip.add(point.fromBufferAttribute(vertices, i));
      hip.divideScalar(12);
      point.fromBufferAttribute(vertices, vertices.count - 1);
      maxSpread = Math.max(maxSpread, Math.hypot(hip.x - point.x, hip.z - point.z));
    }
  }
  assert.ok(maxSpread > 0 && maxSpread < 0.35, `shoulder to sole horizontal distance reached ${maxSpread}`);
  assert.ok(pet.paws.every(paw => paw.planted));
  assert.ok(Math.hypot(pet.head.parent.position.x, pet.head.parent.position.z) < 1e-8);
  releaseSceneResources([pet.group], [], pet.unusedGeometries);
  releaseSceneResources([terrain]);
});

test('releasing a movement key settles without walking to the last steering point', () => {
  const sim = createPetSimulation();
  for (let i = 0; i < 60; i++) sim.update(1 / 60, { x: 0, z: 1 });
  const releasedAt = sim.state.z;
  for (let i = 0; i < 60; i++) {
    const state = sim.update(1 / 60);
    assert.ok(state.paws.filter(paw => paw.planted).length >= 2);
    if (i === 14) assert.ok(state.speed < 0.05);
  }
  assert.equal(sim.state.target, null);
  assert.equal(sim.state.mode, 'idle');
  assert.ok(sim.state.z - releasedAt < 0.11);
  assert.equal(sim.state.speed, 0);
  assert.ok(sim.state.paws.every(paw => paw.planted));
});

test('sharp turns maintain support and the paws return to a balanced pose at rest', () => {
  const surface = (x, z) => petGroundHeight(x, z) + 0.025;
  const stance = [[-0.27, 0.49], [0.27, 0.49], [-0.27, -0.49], [0.27, -0.49]];
  for (const dt of [1 / 60, 1 / 30]) {
    const sim = createPetSimulation(), gait = createPawGait(surface);
    let paws;
    for (let i = 0; i < 5 / dt; i++) {
      const manual = i * dt < 1.12 ? { x: 0, z: 1 } : i * dt < 2.65 ? { x: 0, z: -1 } : null;
      paws = gait.update(sim.update(dt, manual));
      const contact = paws.filter(paw => paw.planted);
      assert.ok(contact.length >= 2);
      for (const paw of contact) {
        assert.ok(Math.abs(paw.y - surface(paw.x, paw.z) - PAW_SOLE_OFFSET) < 1e-8);
      }
    }
    const { yaw, x, z } = sim.state;
    const sin = Math.sin(yaw), cos = Math.cos(yaw);
    for (let i = 0; i < stance.length; i++) {
      const [side, forward] = stance[i];
      assert.ok(paws[i].planted);
      assert.ok(Math.hypot(paws[i].x - (x + cos * side + sin * forward), paws[i].z - (z - sin * side + cos * forward)) <= 0.10);
    }
  }
});

test('a restarted simulation replants the same rig and its paw soles meet the lawn', () => {
  const pet = createIslandPet({ species: 'dog', coat: 'silver' }), first = createPetSimulation();
  for (let index = 0; index < 98; index++) {
    const input = index < 45 ? { x: 0, z: 1 } : { x: -1, z: 0 };
    pet.update(first.update(1 / 60, input));
  }
  const next = createPetSimulation();
  pet.update(next.state);
  pet.group.updateMatrixWorld(true);
  const left = pet.paws[0], part = pet.group.getObjectByName('front-left-leg');
  assert.equal(left.planted, true);
  assert.equal(left.yaw, next.state.yaw);
  assert.ok(Math.abs(left.x - (next.state.x - 0.27)) < 1e-10);
  assert.ok(Math.abs(left.z - (next.state.z + 0.49)) < 1e-10);
  assert.ok(!pet.group.getObjectByName('front-left-paw').isMesh);
  const position = part.geometry.attributes.position, vertex = new Vector3();
  let lowest = Infinity;
  for (let index = 0; index < position.count; index++) {
    vertex.fromBufferAttribute(position, index).applyMatrix4(part.matrixWorld);
    lowest = Math.min(lowest, vertex.y);
  }
  assert.ok(Math.abs(lowest - (left.y - 0.07)) < 1e-7);
  assert.ok(lowest >= petGroundHeight(left.x, left.z) - 1e-7);
});

test('a stroke briefly closes both eyes without lifting a paw or restarting on another tap', () => {
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation();
    const pet = createIslandPet({ species });
    const eyes = ['left', 'right'].map(side => pet.group.getObjectByName('pet-eye-' + side));
    const lids = ['left', 'right'].map(side => pet.group.getObjectByName('pet-eyelid-' + side));
    const stance = () => pet.paws.map(paw => [paw.x, paw.y, paw.z, paw.yaw, paw.planted]);
    for (let tick = 0; tick < 72; tick++) pet.update(sim.update(1 / 60));
    const planted = stance();
    assert.ok(eyes.every(eye => eye.visible && eye.scale.y === 1));
    assert.ok(lids.every(lid => !lid.visible));

    const headAtRest = pet.head.rotation.clone();
    sim.pet();
    const started = sim.state.petAt;
    for (let tick = 0; tick < 20; tick++) {
      pet.update(sim.update(1 / 60));
      if (tick === 0) assert.ok(Math.hypot(pet.head.rotation.x - headAtRest.x, pet.head.rotation.z - headAtRest.z) < 0.06);
      assert.deepEqual(stance(), planted);
    }
    assert.ok(eyes.every(eye => !eye.visible));
    assert.ok(lids.every(lid => lid.visible));
    sim.pet();
    assert.equal(sim.state.petAt, started);
    pet.update(sim.update(1 / 60));
    assert.ok(lids.every(lid => lid.visible));

    pet.update(sim.state, true);
    assert.ok(eyes.every(eye => eye.visible && eye.scale.y === 1));
    assert.ok(lids.every(lid => !lid.visible));
    for (let tick = 0; tick < 45; tick++) pet.update(sim.update(1 / 60));
    assert.ok(eyes.every(eye => eye.visible && eye.scale.y === 1));
    assert.ok(lids.every(lid => !lid.visible));
    assert.deepEqual(stance(), planted);
    assert.equal(sim.fetch(), true);
    assert.equal(sim.state.petAt, null);
    releaseSceneResources([pet.group], [], pet.unusedGeometries);
  }
});

test('a seated pet reacts to touch while keeping its seat and its paws, then follows a stand command', () => {
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation();
    const rig = createIslandPet({ species });
    const lids = ['left', 'right'].map(side => rig.group.getObjectByName('pet-eyelid-' + side));
    const stance = () => rig.paws.map(paw => [paw.x, paw.y, paw.z, paw.yaw, paw.planted]);
    const frame = (movement, reducedMotion = false) => rig.update(sim.update(1 / 60, movement), reducedMotion);
    sim.sit();
    for (let tick = 0; tick < 90; tick++) frame();
    const seated = sim.state.sitting, planted = stance();
    assert.ok(seated > 0.99);
    sim.pet(Math.PI / 2);
    const started = sim.state.petAt;
    for (let tick = 0; tick < 26; tick++) {
      frame();
      assert.equal(sim.state.mode, 'sit');
      assert.ok(sim.state.sitting >= seated);
      assert.deepEqual(stance(), planted);
    }
    assert.ok(lids.every(lid => lid.visible));
    sim.pet(-Math.PI / 2);
    assert.equal(sim.state.petAt, started);
    assert.equal(sim.state.petGesture.bearing, Math.PI / 2);
    frame(null, true);
    assert.ok(lids.every(lid => !lid.visible));
    for (let tick = 0; tick < 190; tick++) frame();
    assert.equal(sim.state.petGesture, null);
    assert.equal(sim.state.mode, 'sit');
    assert.deepEqual(stance(), planted);

    sim.pet();
    sim.sit();
    assert.equal(sim.state.mode, 'idle');
    assert.equal(sim.state.petGesture, null);
    const distance = sim.state.distance;
    for (let tick = 0; tick < 9; tick++) frame({ x: 0, z: 1 });
    assert.equal(sim.state.distance, distance);
    assert.deepEqual(stance(), planted);
    for (let tick = 0; tick < 42; tick++) frame({ x: 0, z: 1 });
    assert.ok(sim.state.distance - distance > 0.55);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
});

test('a call makes the head lead toward the route while the body is still turning', () => {
  const sim = createPetSimulation();
  sim.state.yaw = Math.PI / 2;
  const pet = createIslandPet();
  pet.update(sim.update(1 / 60));
  const eyes = ['left', 'right'].map(side => pet.group.getObjectByName('pet-cornea-' + side));
  const neutral = eyes.map(eye => eye.rotation.y);
  assert.equal(sim.call(), 'walk');
  for (let i = 0; i < 9; i++) pet.update(sim.update(1 / 60));
  assert.ok(sim.state.yaw > Math.PI / 4);
  assert.ok(pet.head.rotation.y < -0.1 && pet.head.rotation.y > -0.36);
  const gaze = eyes.map((eye, index) => eye.rotation.y - neutral[index]);
  assert.ok(gaze.every(angle => angle < -0.025 && angle > -0.23));
  assert.ok(Math.abs(gaze[0] - gaze[1]) < 1e-9);
  pet.update(sim.state, true);
  assert.equal(pet.head.rotation.y, 0);
  assert.deepEqual(eyes.map(eye => eye.rotation.y), neutral);
  releaseSceneResources([pet.group], [], pet.unusedGeometries);
});

test('a walking reversal leads with the head and bounds the rendered torso turn', () => {
  const sim = createPetSimulation({ personality: 'calm' });
  const pet = createIslandPet({ species: 'dog' });
  const dt = 1 / 60;
  for (let i = 0; i < 48; i++) pet.update(sim.update(dt, { x: 0, z: 1 }));
  let renderedYaw = pet.group.rotation.y, ledTurn = false;
  for (let i = 0; i < 96; i++) {
    const before = sim.state.yaw;
    pet.update(sim.update(dt, { x: 0, z: -1 }));
    const rotation = pet.group.rotation.y - renderedYaw;
    const step = Math.atan2(Math.sin(rotation), Math.cos(rotation));
    assert.ok(Math.abs(step) <= 3.24 * dt + 1e-9);
    renderedYaw = pet.group.rotation.y;
    if (i < 22 && Math.sign(sim.state.yaw - before) * pet.head.rotation.y > 0.18) ledTurn = true;
  }
  assert.ok(ledTurn);
  pet.update(sim.state, true);
  assert.equal(pet.head.rotation.y, 0);
  releaseSceneResources([pet.group], [], pet.unusedGeometries);
});

test('the seated body settles over its planted paws and rises before stepping forward', () => {
  const terrain = createPetTerrain(), surface = createPetTerrainSampler(terrain);
  const vertex = new Vector3(), tip = new Vector3();
  for (const species of ['cat', 'dog']) {
    const sim = createPetSimulation();
    const rig = createIslandPet({ species }, surface.heightAt, surface.upAt);
    Object.assign(sim.state, { x: 3.2, z: -0.4, yaw: 0 });
    rig.update(sim.update(1 / 60), true);
    const planted = rig.paws.map(({ x, y, z }) => [x, y, z]);
    sim.sit();
    for (let i = 0; i < 135; i++) rig.update(sim.update(1 / 60), true);
    assert.ok(sim.state.sitting > 0.99 && rig.paws.every(paw => paw.planted));
    assert.deepEqual(rig.paws.map(({ x, y, z }) => [x, y, z]), planted);
    rig.group.updateMatrixWorld(true);
    const torso = rig.group.getObjectByName('pet-torso');
    const tail = rig.group.getObjectByName('pet-tail');
    let rumpClearance = Infinity;
    const points = torso.geometry.attributes.position;
    for (let i = 0; i < points.count; i++) {
      vertex.fromBufferAttribute(points, i);
      if (vertex.z > -0.40) continue;
      vertex.applyMatrix4(torso.matrixWorld);
      rumpClearance = Math.min(rumpClearance, vertex.y - surface.heightAt(vertex.x, vertex.z));
    }
    assert.ok(rumpClearance > 0.015 && rumpClearance < 0.11);
    assert.ok(torso.parent.rotation.x < -0.29);
    const tailPoints = tail.geometry.attributes.position;
    tip.fromBufferAttribute(tailPoints, tailPoints.count - 1).applyMatrix4(tail.matrixWorld);
    const tipClearance = tip.y - surface.heightAt(tip.x, tip.z);
    assert.ok(tipClearance > 0.015 && tipClearance < 0.09);
    assert.equal(sim.goTo(3.2, 2.2), true);
    const seatedDistance = sim.state.distance;
    for (let i = 0; i < 42; i++) {
      const wasSeated = sim.state.sitting > 0.28;
      rig.update(sim.update(1 / 60), true);
      if (wasSeated) {
        assert.equal(sim.state.distance, seatedDistance);
        assert.ok(rig.paws.every(paw => paw.planted));
      }
    }
    assert.ok(sim.state.distance - seatedDistance > 0.55);
    assert.ok(Math.abs(torso.parent.rotation.x) < 0.08);
    releaseSceneResources([rig.group], [], rig.unusedGeometries);
  }
  releaseSceneResources([terrain]);
});

test('the tail uncurls behind the rising torso and reaches its standing pose', t => {
  for (const [species, reducedMotion] of [['cat', false], ['cat', true], ['dog', false]]) {
    const sim = createPetSimulation(), pet = createIslandPet({ species });
    t.after(() => releaseSceneResources([pet.group], [], pet.unusedGeometries));
    const tail = pet.group.getObjectByName('pet-tail');
    const torso = pet.group.getObjectByName('pet-torso');
    const points = tail.geometry.attributes.position;
    const vertex = new Vector3(), base = new Vector3();
    const previousRing = new Vector3(), currentRing = new Vector3();
    const curveLength = () => {
      let length = 0;
      for (let i = 0; i < points.count; i += 13) {
        currentRing.fromBufferAttribute(points, i).add(vertex.fromBufferAttribute(points, i + 6)).multiplyScalar(0.5);
        if (i) length += currentRing.distanceTo(previousRing);
        previousRing.copy(currentRing);
      }
      return length;
    };
    const height = () => {
      pet.group.updateMatrixWorld(true);
      base.fromBufferAttribute(points, 0).add(vertex.fromBufferAttribute(points, 6)).multiplyScalar(0.5);
      vertex.fromBufferAttribute(points, points.count - 1);
      return vertex.applyMatrix4(tail.matrixWorld).y - base.applyMatrix4(tail.matrixWorld).y;
    };
    const tick = count => {
      for (let i = 0; i < count; i++) pet.update(sim.update(1 / 60), reducedMotion);
    };
    tick(1);
    const standing = height();
    sim.sit();
    tick(120);
    const seated = height();
    const foldedLength = curveLength();
    sim.sit();
    tick(18);
    // The chest is nearly upright while the tip is still passing through its arc.
    assert.ok(Math.abs(torso.parent.rotation.x) < 0.04);
    if (!reducedMotion) assert.ok((height() - seated) / (standing - seated) < 0.75);
    assert.ok(pet.paws.every(paw => paw.planted));
    // In the curl-to-upright transition the cat's tail keeps the length of its curve.
    if (species === 'cat') assert.ok(curveLength() >= foldedLength - 0.01);
    tick(120);
    assert.ok(Math.abs(height() - standing) < 0.002);
  }
});

test('the tail tip follows opposed turns without bending its root and settles after stopping', t => {
  for (const species of ['cat', 'dog']) {
    const runs = [-1, 1].map(side => {
      const pet = createIslandPet({ species });
      const state = createPetSimulation().state;
      const points = pet.group.getObjectByName('pet-tail').geometry.attributes.position;
      t.after(() => releaseSceneResources([pet.group], [], pet.unusedGeometries));
      pet.update(state);
      return { pet, state, points, side };
    });
    const tick = (frame, turning) => {
      for (const { pet, state, side } of runs) {
        state.time = frame / 60;
        state.yaw = side * Math.min(frame, 20) * 0.050;
        state.mode = turning ? 'walk' : 'idle';
        pet.update(state);
      }
    };
    for (let frame = 1; frame <= 20; frame++) tick(frame, true);
    const [left, right] = runs.map(run => run.points);
    assert.deepEqual(left.array.slice(0, 5 * 13 * 3), right.array.slice(0, 5 * 13 * 3));
    const tip = left.count - 1;
    assert.ok(right.getX(tip) - left.getX(tip) > 0.14, species);
    for (let frame = 21; frame <= 61; frame++) tick(frame, false);
    assert.deepEqual(left.array, right.array);
    for (const { pet, state, side } of runs) {
      state.time += 1 / 60;
      state.yaw += side * 0.05;
      state.mode = 'walk';
      pet.update(state, true);
    }
    assert.deepEqual(left.array, right.array);
  }
});

test('both animal rigs remain finite through locomotion, sit and affection and release independently', () => {
  for (const species of ['cat', 'dog']) {
    const pet = createIslandPet({ species, coat: 'silver' }), sim = createPetSimulation();
    let checked = 0;
    sim.goTo(2, 2);
    for (let i = 0; i < 360; i++) {
      if (i === 120) sim.sit();
      if (i === 240) sim.pet();
      sim.update(1 / 60);
      pet.update(sim.state);
      pet.group.updateMatrixWorld(true);
      if (i === 0) {
        for (const [name, ring] of [['pet-tail', 12], ['rear-left-leg', 6], ['front-left-leg', 6]]) {
          const geometry = pet.group.getObjectByName(name).geometry;
          const center = new Vector3();
          for (let side = 0; side < 12; side++) center.add(new Vector3().fromBufferAttribute(geometry.attributes.position, ring * 13 + side));
          center.multiplyScalar(1 / 12);
          for (let side = 0; side < 12; side++) {
            const index = ring * 13 + side;
            const radial = new Vector3().fromBufferAttribute(geometry.attributes.position, index).sub(center);
            assert.ok(radial.dot(new Vector3().fromBufferAttribute(geometry.attributes.normal, index)) > 0);
          }
        }
      }
      ['front-left-paw', 'front-right-paw', 'rear-left-paw', 'rear-right-paw'].forEach((name, index) => {
        const center = pet.group.getObjectByName(name).getWorldPosition(new Vector3());
        assert.ok(center.distanceTo(new Vector3(pet.paws[index].x, pet.paws[index].y, pet.paws[index].z)) < 1e-9);
      });
      pet.group.traverse(object => {
        assert.ok(object.matrixWorld.elements.every(Number.isFinite));
        if (object.geometry) {
          const positions = object.geometry.attributes.position.array;
          assert.ok(positions.every(Number.isFinite));
          checked++;
        }
      });
    }
    assert.ok(checked > 1000);
    assert.ok(releaseSceneResources([pet.group], [], pet.unusedGeometries).geometries > 0);
  }
});
