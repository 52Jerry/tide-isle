import {treeLeafGeometry,blossomGeometry} from './plant-geometry.js?v=assets-v4312';
import * as THREE from './vendor/three.module.js';
import {WORLD_BOUNDS} from './island-data.mjs?v=assets-v4312';
import {roundedBox} from './soft-geometry.js?v=assets-v4312';
import {createCoastalRockProfiles} from './coastal-rocks.js';
import {random} from './natural-materials.js?v=assets-v4312';
import {createSkyMaterial} from './atmosphere-sky.js?v=assets-v4312';
import {addDistantCoast} from './distant-coast.js';
import {createEnvironmentMap} from './environment-map.js?v=assets-v4312';
import {createTerrainSurface} from './terrain-surface.mjs?v=assets-v4312';
import {keepsPlantingClear} from './island-circulation.js?v=assets-v4312';
import {addMeadowGrass,GRASS_CLEARANCE} from './meadow-grass.js';
import {POND_TERRAIN_DETAIL,pondDepthAt} from './pond-site.mjs';
import {coastRadius,shorePoint,shoreHeight,createShoreGeometry,blendSandIntoTurf,createWetShoreMaterial,createShoreStoneMaterial,SHORE_PROFILE_GLSL,SHORE_WASH_GLSL,SHORE_SEGMENTS,SEA_LEVEL,WATERLINE_STATION,PIER_LANDING,DEEP_WATER_RATIO,WATER_DETAIL_RADIUS} from './shore-profile.mjs';

const smooth=(a,b,v)=>THREE.MathUtils.smoothstep(v,a,b);
// The paths and building foundations stay level; the meadows gently roll between them.
export function groundHeight(x,z){
  const inner=Math.sqrt((x/11.2)**2+(z/7.02)**2),outer=Math.sqrt((x/21.8)**2+(z/15.55)**2);
  let mask=smooth(.15,.29,Math.abs(inner-1))*smooth(.09,.18,Math.abs(outer-1));
  for(const [px,pz,r] of [[-7,-3.25,4.6],[5.25,-4.05,4.9],[5.7,4.5,4.3],[-1.7,.8,3.2],[20,-2.5,3.7],[-19,1.5,3.8],[0,-15,4.2],[7,12,4.8],[18.2,2.8,2.3]])mask*=smooth(r,r+1.7,Math.hypot(x-px,z-pz));
  const edge=Math.sqrt((x/WORLD_BOUNDS.radiusX)**2+(z/WORLD_BOUNDS.radiusZ)**2);
  mask*=1-smooth(.83,.93,edge);
  // Cross-island paths and their junctions are kept accessible.
  const eastWest=smooth(10.5,11.5,Math.abs(x)),northSouth=smooth(6.5,7.5,Math.abs(z));
  mask*=1-eastWest*(1-smooth(1.6,2.6,Math.abs(z)));
  mask*=1-northSouth*(1-smooth(1.6,2.6,Math.abs(x)));
  return .28+mask*(.18+.26*Math.sin(x*.29+z*.21)**2+.18*Math.cos(z*.48-x*.13)**2)-pondDepthAt(x,z);
}
export function meadowContains(x,z,radius=0){const a=Math.atan2(-z/WORLD_BOUNDS.radiusZ,x/WORLD_BOUNDS.radiusX);return Math.hypot(x/WORLD_BOUNDS.radiusX,z/WORLD_BOUNDS.radiusZ)+radius/Math.min(WORLD_BOUNDS.radiusX,WORLD_BOUNDS.radiusZ)<coastRadius(a)*.925;}
let terrainSurface;
function getTerrainSurface(){return terrainSurface??=createTerrainSurface({radiusX:WORLD_BOUNDS.radiusX,radiusZ:WORLD_BOUNDS.radiusZ,segments:SHORE_SEGMENTS,coastRadius,sampleHeight:groundHeight,detail:POND_TERRAIN_DETAIL});}
export function terrainHeight(x,z){return getTerrainSurface().height(x,z);}
export function addTerrain({scene,material,C,coastalTime}){
  const {positions,uvs,indices}=getTerrainSurface();
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.BufferAttribute(uvs,2));geo.setIndex(new THREE.BufferAttribute(indices,1));geo.computeVertexNormals();
  const terrain=new THREE.Mesh(geo,material(C.ground));terrain.name='rolling-grass-terrain';terrain.receiveShadow=true;scene.add(terrain);
  const sand=material(C.sand);
  blendSandIntoTurf(terrain.material,sand);
  const shore=new THREE.Mesh(createShoreGeometry(geo),createWetShoreMaterial(sand,coastalTime));
  shore.name='sloping-coastal-sand';shore.receiveShadow=true;scene.add(shore);
  return terrain;
}

// Shared tapered limbs keep the rooted base while avoiding sawn-off tips.
const branchGeo=new THREE.CylinderGeometry(.12,1,1,8,1);
const MAIN_LIMBS=8,FORKS_PER_LIMB=2;
export function createNaturalTree({x,z,scale,color,bark,leafMaterial,blossom=false,blossomMaterial,polish=0,scene}){
  const seed=Math.round((x+80)*193+(z+80)*547),rand=random(seed),forkRand=random(seed^0x5be0cd19);
  const g=new THREE.Group();g.position.set(x,terrainHeight(x,z)-.12,z);g.scale.setScalar(scale);g.userData.cameraObstacle=true;g.name='branching-tree';scene.add(g);
  polish=THREE.MathUtils.clamp(polish,0,1);g.userData.landscapePolish=polish;
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),p=new THREE.Vector3(),s=new THREE.Vector3(),leafNormal=new THREE.Vector3(),leafAxis=new THREE.Vector3(0,0,1),leafRotation=new THREE.Quaternion(),leafTwist=new THREE.Quaternion();
  const branches=new THREE.InstancedMesh(branchGeo,bark,1+MAIN_LIMBS*(1+FORKS_PER_LIMB));
  branches.name='tree-limbs';branches.castShadow=branches.receiveShadow=true;
  branches.userData.fullCount=branches.count;branches.userData.primaryCount=1+MAIN_LIMBS;g.add(branches);
  function limb(i,a,b,r){p.copy(a).add(b).multiplyScalar(.5);const d=b.clone().sub(a);q.setFromUnitVectors(up,d.clone().normalize());s.set(r,d.length(),r*.86);m.compose(p,q,s);branches.setMatrixAt(i,m);}
  limb(0,new THREE.Vector3(0,0,0),new THREE.Vector3(.08,2.8,.03),.12);
  const centers=[],forks=[];
  for(let i=0;i<MAIN_LIMBS;i++){
    const angle=i*2.399+rand()*.4,r=.45+rand()*.52,y=1.95+rand()*1.1;
    const base=new THREE.Vector3(.05,1.2+i*.09,0),end=new THREE.Vector3(Math.cos(angle)*r,y,Math.sin(angle)*r);
    const radius=.035+rand()*.03;
    limb(i+1,base,end,radius);centers.push(end);
    for(const side of [-1,1]){
      const root=base.clone().lerp(end,.66+forkRand()*.17),angleOut=angle+side*(.64+forkRand()*.48);
      const reach=.22+forkRand()*.24;
      const tip=end.clone().add(new THREE.Vector3(Math.cos(angleOut)*reach,.10+forkRand()*.29,Math.sin(angleOut)*reach));
      limb(1+MAIN_LIMBS+forks.length,root,tip,radius*(.34+forkRand()*.12));forks.push({root,tip});
    }
  }
  const leafMat=leafMaterial||new THREE.MeshStandardMaterial({color,roughness:.94}),count=520,leaves=new THREE.InstancedMesh(treeLeafGeometry,leafMat,count);leaves.castShadow=leaves.receiveShadow=true;leaves.name='individual-foliage';
  const tint=new THREE.Color();for(let i=0;i<count;i++){
    // Interleave sprigs so the shorter foliage list in lite mode still has
    // foliage on each fork instead of removing a whole side of the crown.
    const sprig=forks[i%forks.length],a=rand()*Math.PI*2,r=Math.cbrt(rand())*.31,v=rand()*2-1,rr=Math.sqrt(1-v*v)*r;
    p.copy(sprig.root).lerp(sprig.tip,.40+.60*forkRand());
    p.x+=Math.cos(a)*rr;p.y+=v*r*.78;p.z+=Math.sin(a)*rr;
    const pitch=rand(),yaw=rand(),roll=rand();q.setFromEuler(new THREE.Euler(.7+pitch*1.0,yaw*6,roll*1.5));
    if(polish>0){const radial=Math.sqrt(1-v*v)*.8;leafNormal.set(Math.cos(a)*radial,.28+v*.55+pitch*.12,Math.sin(a)*radial).normalize();leafRotation.setFromUnitVectors(leafAxis,leafNormal).multiply(leafTwist.setFromAxisAngle(leafAxis,yaw*Math.PI*2));q.slerp(leafRotation,polish);}
    const size=(.115+rand()*.05)*(1+.10*polish);s.set(size*1.15,size*.95,size*.75);m.compose(p,q,s);leaves.setMatrixAt(i,m);
    // A broad crown gradient and darker cluster interiors retain volume when
    // real-time shadows are disabled. Tinting is independent of placement.
    const crownLight=.86+.14*smooth(1.55,3.45,p.y);
    const clusterLight=.87+.13*smooth(0,.31,r);
    tint.setRGB(.7+rand()*.35,.8+rand()*.2,.65+rand()*.3).multiplyScalar(crownLight*clusterLight);
    if(polish>0){const brightness=(.78+.22*smooth(1.6,3.3,p.y))*(.82+.18*smooth(.04,.31,r));tint.lerp(new THREE.Color(brightness*.91,brightness,brightness*.96),polish);}
    leaves.setColorAt(i,tint);
  }
  if(blossom){const flowerMat=blossomMaterial?blossomMaterial.clone():new THREE.MeshStandardMaterial({color:0xe8edf4,roughness:.9});flowerMat.side=THREE.DoubleSide;const blooms=new THREE.InstancedMesh(blossomGeometry,flowerMat,36);blooms.name='tree-blossoms';blooms.userData.fullCount=36;for(let i=0;i<36;i++){const c=centers[i%centers.length],a=rand()*Math.PI*2;p.set(c.x+Math.cos(a)*.36,c.y+.12+rand()*.23,c.z+Math.sin(a)*.36);q.setFromEuler(new THREE.Euler(.3+rand()*.6,a,(rand()-.5)*.8));s.setScalar(.8+rand()*.35);m.compose(p,q,s);blooms.setMatrixAt(i,m);}blooms.instanceMatrix.needsUpdate=true;blooms.computeBoundingSphere();g.add(blooms);}
  branches.instanceMatrix.needsUpdate=true;leaves.instanceMatrix.needsUpdate=true;leaves.instanceColor.needsUpdate=true;g.add(leaves);return g;
}

export function addAtmosphere({scene,renderer,daylight={}}){
  const skyMat=createSkyMaterial({texture:daylight.skyTexture,rotation:daylight.rotation});
  // The dome supplies the background once, including its horizon haze.
  // Keeping scene.background would also draw the panorama underneath it.
  if(daylight.skyTexture&&scene.background===daylight.skyTexture)scene.background=null;
  // Fill the untouched depth buffer after opaque objects. The sky vertex
  // shader pins its depth behind even the most distant ocean geometry.
  const sky=new THREE.Mesh(new THREE.SphereGeometry(420,32,18),skyMat);sky.name='natural-sky';sky.frustumCulled=false;sky.renderOrder=10;scene.add(sky);
  // A small, locally generated sky map gives glazing and metal a coherent reflection.
  const c=document.createElement('canvas');c.width=512;c.height=256;const ctx=c.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,256);grad.addColorStop(0,'#6d9ec2');grad.addColorStop(.48,'#e1e7dd');grad.addColorStop(.53,'#94ab8e');grad.addColorStop(1,'#536b52');ctx.fillStyle=grad;ctx.fillRect(0,0,512,256);
  const tex=new THREE.CanvasTexture(c);tex.mapping=THREE.EquirectangularReflectionMapping;tex.colorSpace=THREE.SRGBColorSpace;
  let fallbackEnvironment=null;
  try{
    if(!daylight.environmentReady){
      fallbackEnvironment=createEnvironmentMap(renderer,tex);
      scene.environment=fallbackEnvironment.texture;
    }
  }catch(error){tex.dispose();throw error;}
  const waterMat=new THREE.ShaderMaterial({uniforms:{time:{value:0},skyMap:{value:daylight.skyTexture||tex},skyRotation:{value:daylight.rotation||0}},vertexShader:`uniform float time;varying vec3 vWorld;varying vec3 vNormal;void main(){vec3 p=position;float a=p.x*.28+p.y*.19+time*.6,b=p.x*.67-p.y*.41+time*.9;p.z+=sin(a)*.06+sin(b)*.025;vec3 normalLocal=normalize(vec3(-cos(a)*.0168-cos(b)*.01675,-cos(a)*.0114+cos(b)*.01025,1.));vNormal=normalize(mat3(modelMatrix)*normalLocal);vWorld=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:/* glsl */`
    uniform float time;
    uniform sampler2D skyMap;
    uniform float skyRotation;
    varying vec3 vWorld;
    varying vec3 vNormal;
    ${SHORE_PROFILE_GLSL}
    ${SHORE_WASH_GLSL}
    void main(){
      vec3 eye=normalize(cameraPosition-vWorld);
      float w1=vWorld.x*.51+vWorld.z*.33+time*.75,w2=vWorld.x*1.15-vWorld.z*.72+time*1.2;
      float w3=vWorld.x*2.37+vWorld.z*1.94-time*1.8,w4=vWorld.x*.22-vWorld.z*.49-time*.4;
      vec3 n=normalize(vNormal+vec3(sin(w1)*.015+sin(w2)*.008+sin(w3)*.004+sin(w4)*.009,0.,cos(w1)*.010-cos(w2)*.005+cos(w3)*.003-cos(w4)*.015));
      float fresnel=pow(1.-max(dot(eye,n),0.),3.);
      vec3 color=vec3(.035,.18,.24);
      float a=0.;
      vec2 shoreOffset=vec2(1.,32.);
      vec2 normalizedWater=vWorld.xz/shoreScale;
      float radiusSquared=dot(normalizedWater,normalizedWater);
      // Keep nearby derivative samples on the full path at the boundary.
      if(radiusSquared<=${WATER_DETAIL_RADIUS**2}+fwidth(radiusSquared)){
        a=shoreAngle(vWorld.xz);
        float r=shoreRatio(vWorld.xz,a),width=shoreWidth(a);
        shoreOffset=shoreWaterOffset(vWorld.xz,a,r,width);
        float shoal=smoothstep(-.014,0.,shoreOffset.x)*(1.-smoothstep(.008,.067,shoreOffset.x));
        float deep=smoothstep(1.22,${DEEP_WATER_RATIO},r);
        color=mix(mix(vec3(.10,.31,.27),vec3(.19,.39,.39),shoal),color,deep);
      }
      vec3 reflection=reflect(-eye,n);
      float angle=-skyRotation;
      reflection=vec3(cos(angle)*reflection.x+sin(angle)*reflection.z,reflection.y,-sin(angle)*reflection.x+cos(angle)*reflection.z);
      vec2 skyUV=vec2(atan(reflection.z,reflection.x)/6.2831853+.5,asin(clamp(reflection.y,-1.,1.))/3.1415927+.5);
      vec3 skyColor=texture2D(skyMap,skyUV,3.).rgb;
      color=mix(color,skyColor,(.08+.82*fresnel));
      vec3 light=normalize(vec3(-.58,.72,.4));
      float sparkle=pow(max(dot(reflect(-light,n),eye),0.),85.);
      color+=vec3(1.,.88,.67)*sparkle*.6;
      // Filter thin foam at a distance. Positive time moves crests toward
      // smaller stations; the cove and headlands break up each wavefront.
      float waveDetail=shoreWaveDetail(shoreOffset.y);
      float shoaling=smoothstep(-.01,.004,shoreOffset.x)*(1.-smoothstep(.071,.153,shoreOffset.x));
      if(shoaling*waveDetail>.001){
        float bend=shoreWaveBend(a);
        float phase=shoreWavePhase(shoreOffset.y,bend,time);
        float swell=sin(phase);
        float breakOnShallows=1.-smoothstep(.021,.082,shoreOffset.x);
        float windVariation=.72+.28*sin(a*13.+shoreOffset.x*19.);
        color+=vec3(.029,.045,.053)*swell*shoaling*waveDetail*windVariation;
        float foam=shoreWaveFoam(a,phase,bend,time)*shoaling*breakOnShallows*waveDetail;
        color=mix(color,vec3(.70,.87,.92),foam*.47);
      }
      float mist=smoothstep(80.,290.,length(vWorld.xz));
      color=mix(color,vec3(.72,.83,.85),mist);
      gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`});
  const water=new THREE.Mesh(new THREE.PlaneGeometry(800,800,160,160),waterMat);water.name='animated-coastal-water';water.rotation.x=-Math.PI/2;water.position.y=SEA_LEVEL;scene.add(water);
  addDistantCoast(scene);
  const birds=new THREE.Group();birds.name='distant-gulls';scene.add(birds);
  const birdMat=new THREE.MeshStandardMaterial({color:0xf5f1e4,roughness:.85,side:THREE.DoubleSide});
  for(let i=0;i<5;i++){const g=new THREE.Group();for(const side of[-1,1]){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,side*.75,.18,-.13,side*.15,0,.14],3));geo.computeVertexNormals();const wing=new THREE.Mesh(geo,birdMat);wing.userData.side=side;g.add(wing);}birds.add(g);}
  let disposed=false;
  return {coastalTime:waterMat.uniforms.time,waterReflection:{skyMap:waterMat.uniforms.skyMap,skyRotation:waterMat.uniforms.skyRotation},dispose(){if(disposed)return;disposed=true;tex.dispose();fallbackEnvironment?.dispose();},update(time,reduced){waterMat.uniforms.time.value=time;skyMat.uniforms.skyTime.value=time;birds.children.forEach((b,i)=>{const a=time*.07+i*1.2;b.position.set(Math.cos(a)*(39+i*2),12+Math.sin(a*2+i),Math.sin(a)*(30+i));b.rotation.y=-a;for(const w of b.children)w.rotation.z=(reduced?0:Math.sin(time*2.2+i))*.15*w.userData.side;});}};
}

export function addNaturalDetails({scene,C,material,box,cylinder,house,gallery,garden,obstacles,grassMaterial}){
  const rand=random(8931),d=new THREE.Object3D(),rockCount=100;
  const stone=createShoreStoneMaterial(material(0x8d9084)),rockGroup=new THREE.Group();
  rockGroup.name='coastal-rocks';
  const profiles=createCoastalRockProfiles();
  const batches=profiles.map(({name,geometry},i)=>{
    const batch=new THREE.InstancedMesh(geometry,stone,Math.ceil((rockCount-i)/profiles.length));
    batch.name='coastal-rock-'+name;
    batch.castShadow=batch.receiveShadow=true;
    rockGroup.add(batch);
    return batch;
  });
  for(let i=0;i<rockCount;i++){
    const a=(i+rand()*.8+.43*Math.sin(i*1.4))/rockCount*Math.PI*2;
    const station=.012+rand()*(WATERLINE_STATION-.018);
    d.rotation.set(rand(),rand()*6,rand());
    const s=.25+rand()*.60;
    let point=shorePoint(a,station);
    const dockSide=point.x-PIER_LANDING.x,reach=s*1.68;
    if(point.z+reach>PIER_LANDING.z-.2&&Math.abs(dockSide)<PIER_LANDING.width/2+reach){
      point=shorePoint(a+(dockSide<0?-.15:.15),station);
    }
    d.position.set(point.x,shoreHeight(station)-s*.15,point.z);
    d.scale.set(s*1.6,s*.75,s);d.updateMatrix();
    batches[i%profiles.length].setMatrixAt(Math.floor(i/profiles.length),d.matrix);
  }
  scene.add(rockGroup);
  // Grass blades are restricted to clear meadows, away from roads, foundations and game routes.
  const positions=[];for(let i=0;i<7600;i++){const x=(rand()-.5)*49,z=(rand()-.5)*37,h=groundHeight(x,z);if(h<.34||obstacles.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+1:Math.abs(x-o.x)<o.w/2+1&&Math.abs(z-o.z)<o.d/2+1))continue;positions.push({x,z,y:terrainHeight(x,z)-.012});}
  const grassData=positions.map(p=>({...p,angle:rand()*Math.PI*2,scale:.28+rand()*.45})).filter(p=>keepsPlantingClear(p.x,p.z,GRASS_CLEARANCE));
  addMeadowGrass({scene,material:grassMaterial||new THREE.MeshStandardMaterial({color:0x537649,roughness:1,side:THREE.DoubleSide}),height:terrainHeight,baseGrass:grassData,obstacles});
}
