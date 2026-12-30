import { DynamicDrawUsage, Matrix4, MathUtils, Vector3 } from './vendor/three.module.js';
import { PET_BALL_RADIUS, petGroundHeight, petThrowHeight } from './pet-life.mjs';

// Include the stripe that sits slightly outside the modeled ball.
const ballClearance = PET_BALL_RADIUS + 0.01;

function axisInterval(start, end, min, max) {
  const change = end - start;
  if (!change) return start >= min && start <= max ? [0, 1] : null;
  const first = (min - start) / change, last = (max - start) / change;
  const enter = Math.max(0, Math.min(first, last)), exit = Math.min(1, Math.max(first, last));
  return enter <= exit ? [enter, exit] : null;
}

function sharedPlanarInterval(start, end, min, max) {
  const x = axisInterval(start.x, end.x, min.x, max.x);
  const z = x && axisInterval(start.z, end.z, min.z, max.z);
  if (!z) return null;
  const enter = Math.max(x[0], z[0]), exit = Math.min(x[1], z[1]);
  return enter <= exit ? [enter, exit] : null;
}

export function createPetBallClearance(objects, supportMeshes = [], { driftX = 0, driftZ = 0, poseMargin = 0 } = {}) {
  const bounds = [];
  const local = new Matrix4(), world = new Matrix4();
  function addBound(box, matrix) {
    const bound = box.clone().applyMatrix4(matrix).expandByScalar(ballClearance + poseMargin);
    bound.min.x += Math.min(0, driftX);
    bound.max.x += Math.max(0, driftX);
    bound.min.z += Math.min(0, driftZ);
    bound.max.z += Math.max(0, driftZ);
    bounds.push(bound);
  }
  for (const object of objects) {
    object.updateWorldMatrix(true, true);
    object.traverse(mesh => {
      if (!mesh.isMesh) return;
      if (!mesh.geometry.boundingBox || mesh.geometry.attributes.position.usage === DynamicDrawUsage) {
        mesh.geometry.computeBoundingBox();
      }
      const box = mesh.geometry.boundingBox;
      if (mesh.isInstancedMesh) {
        for (let i = 0; i < mesh.count; i++) {
          mesh.getMatrixAt(i, local);
          world.multiplyMatrices(mesh.matrixWorld, local);
          addBound(box, world);
        }
      } else addBound(box, mesh.matrixWorld);
    });
  }

  // The default simulation floor is a sine surface of amplitude 0.025.
  let floorMin = petGroundHeight(0, 0) - 0.025, floorMax = petGroundHeight(0, 0) + 0.025;
  for (const mesh of supportMeshes) {
    mesh.updateWorldMatrix(true, false);
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const floor = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
    floorMin = Math.min(floorMin, floor.min.y);
    floorMax = Math.max(floorMax, floor.max.y);
  }

  function canThrowBall(flight) {
    const { start, end, rebound, rise } = flight;
    const landing = rebound?.touchdown ?? end;
    const peak = Math.acos(MathUtils.clamp((start.y - landing.y) / (Math.PI * rise), -1, 1)) / Math.PI;
    return bounds.every(({ min, max }) => {
      // Treat the hop and roll as a separate sweep over the rendered support.
      if (rebound && min.y <= floorMax + PET_BALL_RADIUS + rebound.height && max.y >= floorMin + PET_BALL_RADIUS
        && sharedPlanarInterval(landing, end, min, max)) return false;
      const interval = sharedPlanarInterval(start, landing, min, max);
      if (!interval) return true;
      const [enter, exit] = interval;
      // The arc is concave. On this interval only the ends and apex can bound its height.
      const low = Math.min(petThrowHeight(flight, enter), petThrowHeight(flight, exit));
      const apex = petThrowHeight(flight, MathUtils.clamp(peak, enter, exit));
      const high = rebound ? Math.max(apex, floorMax + PET_BALL_RADIUS) : apex;
      return high < min.y || low > max.y;
    });
  }

  const center = new Vector3();
  function canPlaceBall({ x, y, z }) {
    center.set(x, y, z);
    return bounds.every(box => !box.containsPoint(center));
  }

  return { canThrowBall, canPlaceBall };
}
