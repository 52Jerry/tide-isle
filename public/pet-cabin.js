import * as THREE from './vendor/three.module.js';
import { proceduralTexture, valueNoise } from './pet-coast.js?v=pet-cold-modules';

export function createPetCabin(x, y, z) {
  const house = new THREE.Group();
  house.name = 'island-cabin';
  house.position.set(x, y, z);
  const material = (color, roughness = 0.88) => new THREE.MeshStandardMaterial({ color, roughness });
  const walls = material(0xd8e4e8), stone = material(0xa0b1ba);
  const slate = material(0x435f75), seams = material(0x365367);
  const trim = material(0x829ba6), timber = material(0x294c63), boards = material(0x406981);
  const glass = material(0xb0c9ce, 0.33);
  const paintedGrain = proceduralTexture(128, (u, v) => {
    const fiber = valueNoise(u, v, 36, 7);
    return 225 + 22 * fiber + 8 * valueNoise(u, v, 83, 35);
  }, THREE.SRGBColorSpace);
  walls.map = timber.map = boards.map = paintedGrain;
  const unitBox = new THREE.BoxGeometry();

  function box(parent, color, px, py, pz, width, height, depth, casts = false) {
    const mesh = new THREE.Mesh(unitBox, color);
    mesh.scale.set(width, height, depth);
    mesh.position.set(px, py, pz);
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  const front = 1.03;
  const facade = new THREE.Shape()
    .moveTo(-1.32, 0).lineTo(1.32, 0).lineTo(1.32, 1.86)
    .lineTo(0, 2.54).lineTo(-1.32, 1.86).closePath();
  const shell = new THREE.Mesh(new THREE.ExtrudeGeometry(facade, {
    depth: front * 2, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2,
  }), walls);
  shell.position.z = -front;
  shell.castShadow = shell.receiveShadow = true;
  house.add(shell);
  box(house, stone, 0, 0.025, 0, 2.72, 0.15, 2.12, true);
  for (const side of [-1, 1]) {
    box(house, trim, side * 1.30, 0.98, front + 0.047, 0.11, 1.74, 0.10);
    for (const height of [0.30, 0.48, 0.66, 0.84, 1.54, 1.72]) {
      box(house, trim, side * 0.90, height, front + 0.036, 0.71, 0.012, 0.035);
    }
    box(house, timber, side * 0.91, 1.19, front + 0.057, 0.57, 0.53, 0.07);
    box(house, glass, side * 0.91, 1.19, front + 0.096, 0.46, 0.41, 0.025);
    box(house, trim, side * 0.91, 1.19, front + 0.117, 0.026, 0.43, 0.022);
    box(house, trim, side * 0.91, 1.19, front + 0.117, 0.46, 0.023, 0.022);
    box(house, stone, side * 0.91, 0.91, front + 0.113, 0.62, 0.06, 0.22);
  }

  const halfRoof = 1.53, rise = 0.79, eave = 1.81;
  const pitch = Math.atan2(rise, halfRoof), slope = Math.hypot(halfRoof, rise);
  for (const side of [-1, 1]) {
    const surface = box(house, slate, side * halfRoof / 2, eave + rise / 2, 0, slope, 0.10, 2.52, true);
    surface.rotation.z = -side * pitch;
    for (const seamZ of [-0.95, -0.47, 0, 0.47, 0.95]) {
      const seam = box(house, seams, side * halfRoof / 2, eave + rise / 2 + 0.059, seamZ, slope - 0.04, 0.019, 0.027);
      seam.rotation.z = surface.rotation.z;
    }
  }
  box(house, seams, 0, eave + rise + 0.044, 0, 0.13, 0.09, 2.54, true);
  box(house, stone, 0.76, 2.46, -0.52, 0.29, 0.58, 0.30, true);
  box(house, seams, 0.76, 2.77, -0.52, 0.37, 0.08, 0.37, true);

  const outline = new THREE.Shape().moveTo(-0.42, 0).lineTo(0.42, 0).lineTo(0.42, 1.03)
    .quadraticCurveTo(0.42, 1.49, 0, 1.49).quadraticCurveTo(-0.42, 1.49, -0.42, 1.03).closePath();
  const doorShape = new THREE.ShapeGeometry(outline, 12);
  const frame = new THREE.Mesh(doorShape, trim);
  frame.position.set(0, 0.118, front + 0.047);
  frame.scale.set(1.17, 1.05, 1);
  house.add(frame);
  const door = new THREE.Mesh(doorShape, timber);
  door.name = 'cabin-door';
  door.position.set(0, 0.129, front + 0.060);
  door.receiveShadow = true;
  house.add(door);
  for (const lane of [-0.21, 0, 0.21]) box(door, boards, lane, 0.57, 0.009, 0.014, 1.11, 0.014);
  box(door, boards, 0, 0.25, 0.016, 0.69, 0.06, 0.022);
  const handle = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 9), material(0xc6d7d9, 0.32));
  handle.position.set(0.25, 0.72, 0.045);
  door.add(handle);

  box(house, stone, 0, 0.057, 1.37, 1.19, 0.138, 0.67, true);
  box(house, stone, 0, 0.03, 1.94, 1.26, 0.103, 0.53);
  box(house, stone, 0, 0.012, 2.35, 1.32, 0.061, 0.32);
  return { house, door };
}
