import * as THREE from './vendor/three.module.js';
import {random} from './natural-materials.js?v=assets-v4312';
import {keepsPlantingClear,pavedGroundContains} from './island-circulation.js?v=assets-v4312';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
import {plantingObstaclesClear} from './planting-sites.mjs?v=assets-v4312';
import {landscapeWeight,pavingEdgeDistance} from './landscape-polish.mjs';
import {hallPlazaContains,HALL_SCRAPS} from './hall-stroll.mjs';
import {START,PLAYER_RADIUS} from './vehicle.mjs?v=assets-v4312';
import {STAR_POSITIONS} from './star-hunt.mjs?v=assets-v4312';

export const GRASS_CLEARANCE=.19;
const reservedGrassSpaces=[{x:START.x,z:START.z,r:PLAYER_RADIUS+.12},...STAR_POSITIONS.map(p=>({...p,r:.65})),...HALL_SCRAPS.map(p=>({...p,r:.5}))];
const clearGrassSite=(x,z,obstacles)=>!hallPlazaContains(x,z,.15)&&keepsPlantingClear(x,z,GRASS_CLEARANCE)&&plantingObstaclesClear(x,z,GRASS_CLEARANCE,obstacles)&&plantingObstaclesClear(x,z,GRASS_CLEARANCE,reservedGrassSpaces);
// Five short, curved ribbons share a rooted footprint. The existing wind
// shader bends their tips; zero-height roots never move with the breeze.
export function createGrassTuftGeometry(){
 const positions=[],colors=[],uvs=[],indices=[],roots=[];
 for(let blade=0;blade<5;blade++){
  const angle=blade*2.399963,ca=Math.cos(angle),sa=Math.sin(angle),length=[.19,.23,.16,.21,.18][blade],lean=[.035,.045,.06,.04,.055][blade],offset=.012+(blade%2)*.006,base=positions.length/3;
  for(let row=0;row<=4;row++)for(let side=0;side<2;side++){
   const t=row/4,width=(.011+(blade%2)*.002)*Math.pow(1-t,.8),across=(side*2-1)*width,forward=offset+lean*t*t;
   positions.push(ca*across+sa*forward,length*t,-sa*across+ca*forward);uvs.push(side,t);
   const light=.58+.42*Math.sqrt(t);colors.push(light*.95,light,light*.97);
   if(!row)roots.push(positions.length/3-1);
   if(row<4&&!side){const i=base+row*2;indices.push(i,i+1,i+2);if(row<3)indices.push(i+1,i+3,i+2);}
  }
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geometry.setIndex(indices);geometry.computeVertexNormals();geometry.userData.rootVertices=roots;return geometry;
}

export function planVergeGrass({height,obstacles=[]}={}){
 const rand=random(7349),result=[];
 for(let z=.7;z<=10;z+=.36)for(let x=-21;x<=-.5;x+=.36){
  const px=x+(rand()-.5)*.25,pz=z+(rand()-.5)*.25,edge=pavingEdgeDistance(px,pz);
  if(landscapeWeight(px,pz)<.6||edge<.14||edge>.75||!clearGrassSite(px,pz,obstacles))continue;
  if(rand()>.74)continue;
  result.push({x:px,z:pz,y:height(px,pz),angle:rand()*Math.PI*2,scale:.38+rand()*.3,verge:true});
 }
 return result;
}

export function planEntryVergeGrass({height,obstacles=[],baseGrass=[]}){
 const verge=[],radiusX=3.65,radiusZ=2.75,spacing=.24;
 for(const [key,seed] of [['work',4337],['garden',6173]]){
  const randomSite=random(seed),entry=ARCHITECTURE[key].entry,candidates=[];
  for(let z=-radiusZ;z<=radiusZ;z+=spacing)for(let x=-radiusX;x<=radiusX;x+=spacing){
   const px=entry.x+x+(randomSite()-.5)*.16,pz=entry.z+z+(randomSite()-.5)*.16;
   if(Math.hypot((px-entry.x)/radiusX,(pz-entry.z)/radiusZ)>1||!clearGrassSite(px,pz,obstacles))continue;
   // The ordinary meadow skips level lawns beside landmarks. Fill only the short
   // strip of that lawn with rendered paving within reach of the tuft.
   const y=height(px,pz);
   if(y>=.34||!pavedGroundContains(px,pz,.80)||baseGrass.some(site=>Math.hypot(px-site.x,pz-site.z)<.16))continue;
   if(randomSite()>.82)continue;
   candidates.push({x:px,z:pz,y,angle:randomSite()*Math.PI*2,scale:.43+randomSite()*.30,rank:randomSite()});
  }
  candidates.sort((a,b)=>a.rank-b.rank);
  verge.push(...candidates.slice(0,36).map(({rank,...plant})=>plant));
 }
 return verge;
}

export function addMeadowGrass({scene,material,height,baseGrass,obstacles=[]}){
 const rand=random(9374),verge=planVergeGrass({height,obstacles}),entryVerge=planEntryVergeGrass({height,obstacles,baseGrass}),plants=[...baseGrass,...verge,...entryVerge];
 // Interleave the verge with the rest of the meadow so the lite budget
 // retains tufts along both sides of the island.
 for(let i=plants.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[plants[i],plants[j]]=[plants[j],plants[i]];}
 const geometry=createGrassTuftGeometry();material.vertexColors=true;material.needsUpdate=true;
 const mesh=new THREE.InstancedMesh(geometry,material,plants.length),matrix=new THREE.Matrix4(),basis=new THREE.Matrix4(),position=new THREE.Vector3(),scale=new THREE.Vector3(),normal=new THREE.Vector3(),forward=new THREE.Vector3(),right=new THREE.Vector3(),quaternion=new THREE.Quaternion(),point=new THREE.Vector3(),tint=new THREE.Color(),vertices=geometry.attributes.position;
 for(const[i,p]of plants.entries()){
  const dx=(height(p.x+.04,p.z)-height(p.x-.04,p.z))/.08,dz=(height(p.x,p.z+.04)-height(p.x,p.z-.04))/.08;
  normal.set(-dx,1,-dz).normalize();forward.set(Math.sin(p.angle),dx*Math.sin(p.angle)+dz*Math.cos(p.angle),Math.cos(p.angle)).normalize();right.crossVectors(normal,forward).normalize();forward.crossVectors(right,normal).normalize();quaternion.setFromRotationMatrix(basis.makeBasis(right,normal,forward));
  position.set(p.x,height(p.x,p.z),p.z);scale.setScalar(p.scale);matrix.compose(position,quaternion,scale);
  let sink=Infinity;for(const root of geometry.userData.rootVertices){point.fromBufferAttribute(vertices,root).applyMatrix4(matrix);sink=Math.min(sink,height(point.x,point.z)-point.y-.006);}
  position.y+=sink;matrix.setPosition(position);mesh.setMatrixAt(i,matrix);
  const variation=.87+rand()*.13;tint.setRGB(variation*.97,variation,variation*.99);mesh.setColorAt(i,tint);
 }
 mesh.name='meadow-grass-blades';mesh.receiveShadow=true;mesh.castShadow=false;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;mesh.computeBoundingSphere();if(mesh.boundingSphere)mesh.boundingSphere.radius+=.06;
 mesh.userData.grass={tuftBlades:5,base:baseGrass.length,verge:verge.length,entryVerge:entryVerge.length,total:plants.length,trianglesPerTuft:geometry.index.count/3};scene.add(mesh);return mesh;
}
