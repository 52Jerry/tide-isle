import * as THREE from './vendor/three.module.js';
import { createIslandPet } from './pet-model.js?v=pet-cold-modules';
import { createPetSimulation, petGroundHeight } from './pet-life.mjs';
import { releaseSceneResources } from './scene-resources.js';

const canvas = document.getElementById('pet-studio-canvas');
const message = document.getElementById('studio-message');
try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdfe9e5);
  scene.add(new THREE.HemisphereLight(0xf3fbff, 0x819888, 1.4));
  const light = new THREE.DirectionalLight(0xf4f8fa, 2.5);
  light.position.set(-3, 7, 5);
  light.castShadow = true;
  light.shadow.normalBias = 0.03;
  light.shadow.mapSize.set(1024, 1024);
  scene.add(light);
  const floorGeometry = new THREE.PlaneGeometry(30, 30, 80, 80);
  floorGeometry.rotateX(-Math.PI / 2);
  const floorVertices = floorGeometry.attributes.position;
  for (let i = 0; i < floorVertices.count; i++) floorVertices.setY(i, petGroundHeight(floorVertices.getX(i), floorVertices.getZ(i)));
  floorGeometry.computeVertexNormals();
  const floor = new THREE.Mesh(floorGeometry, new THREE.MeshStandardMaterial({ color: 0xd0ddd3, roughness: 1 }));
  floor.receiveShadow = true;
  scene.add(floor);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  let model = createIslandPet(), sim = createPetSimulation(), angle = 0, pose = 'idle', last = 0, endpoint = 1;
  scene.add(model.group);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function changePet() {
    const next = createIslandPet({ species: document.getElementById('studio-species').value, coat: document.getElementById('studio-coat').value });
    scene.remove(model.group);
    releaseSceneResources([model.group], [], model.unusedGeometries);
    model = next;
    sim = createPetSimulation();
    scene.add(model.group);
    setPose(pose);
  }
  function setPose(next) {
    pose = next;
    sim.cancel();
    if (next === 'sit') sim.sit();
    if (next === 'pet') sim.pet();
    document.querySelectorAll('[data-pose]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.pose === pose)));
  }
  document.querySelectorAll('select').forEach(select => select.addEventListener('change', changePet));
  document.querySelectorAll('[data-angle]').forEach(button => button.addEventListener('click', () => {
    angle = Number(button.dataset.angle);
    document.querySelectorAll('[data-angle]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  }));
  document.querySelectorAll('[data-pose]').forEach(button => button.addEventListener('click', () => setPose(button.dataset.pose)));
  const observer = new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  });
  observer.observe(canvas);
  renderer.setAnimationLoop(now => {
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    if (document.hidden) return;
    if (pose === 'walk' && !sim.state.target) {
      endpoint *= -1;
      sim.goTo(endpoint * 1.5, 1.3);
    }
    const steps = Math.ceil(dt * 60);
    for (let i = 0; i < steps; i++) sim.update(dt / steps);
    model.update(sim.state, reducedMotion.matches);
    const heading = sim.state.yaw + angle;
    const radius = camera.aspect < 0.8 ? 6.3 : 4.7;
    camera.position.set(sim.state.x + Math.sin(heading) * radius, 2.65, sim.state.z + Math.cos(heading) * radius);
    camera.lookAt(sim.state.x, 1.15, sim.state.z);
    renderer.render(scene, camera);
  });
  window.addEventListener('pagehide', () => {
    observer.disconnect();
    renderer.setAnimationLoop(null);
    releaseSceneResources([scene], [], model.unusedGeometries);
    renderer.dispose();
    renderer.forceContextLoss();
  }, { once: true });
  message.textContent = '可以切换动物、毛色、角度和动作。确认外形与步态后，再回到小岛体验。';
} catch {
  message.textContent = '当前浏览器暂时无法显示三维模型，可以先查看平面布局，或回到小岛编辑档案。';
}
