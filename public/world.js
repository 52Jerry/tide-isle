import {createGpuFrameQueue} from './gpu-frame-queue.mjs';
import {createFootfallDetector} from './island-audio.js';
import {createDisplayCadence} from './display-cadence.mjs';
import {createCentralFountain} from './central-fountain.js';
import {observeMotionPreference} from './motion-preference.mjs?v=assets-v4312';
import {initializeResources} from './resource-initialization.mjs?v=assets-v4312';
import {createQualityPreparation} from './quality-preparation.js?v=assets-v4312';
import {prepareSceneShaders} from './shader-preparation.js?v=assets-v4312';
import {observeSceneWork} from './scene-work.mjs?v=assets-v4312';
import {labelOcclusionBoxes} from './label-occlusion.js?v=assets-v4312';
import {captureRenderedFrame,retainRenderedFrame} from './frame-capture.js?v=assets-v4312';
import {RELEASE} from './release-info.js?v=assets-v4312';
import {releaseSceneResources} from './scene-resources.js?v=assets-v4312';
import {createSeatMotion,COAST_SEAT} from './seat-motion.mjs?v=assets-v4312';
import {findWalkRoute} from './walk-trail.js?v=assets-v4312';
import {createContactShadow} from './companion-grounding.js?v=assets-v4312';
import {createCompanionShade,createSunVisibilitySampler} from './companion-shade.js';
import {sceneKeyAction,preservesGuidedWalk} from './scene-input.mjs?v=assets-v4312';
import {createExpeditionMarkers} from './expedition-world.js?v=assets-v4312';
import {hallPlazaContains} from './hall-stroll.mjs';
import {createRemotePlayers} from './remote-players.js';
import {createHallIslandWorld} from './hall-island-world.js';
import {createCoopRoundWorld} from './coop-round-world.js';
import * as THREE from './vendor/three.module.js';
import {createAssetLoader} from './asset-loader.js?v=assets-v4312';
import {addSampleDistrict} from './sample-district.js?v=assets-v4312';
import {createWalkTrail} from './walk-trail.js?v=assets-v4312';
import {ARCHITECTURE,entranceAt,modelObstacles,PLAZA_ROADSIDE_LAMPS} from './architecture-spec.mjs?v=assets-v4312';
import {createLandmark,architectureMaterials} from './landmark-models.js?v=assets-v4312';
import {addConnections,walkSurfaceHeight,keepsCirculationClear} from './island-circulation.js?v=assets-v4312';
import {addMainRoads,applyWorldPavingUVs} from './paving-network.js?v=assets-v4312';
import {foundationPavingCutouts} from './foundation-surfaces.js';
import {addPavingEdges} from './paving-edges.js';
import {applyPavingShoulders} from './paving-shoulders.js';
import {shorePoint,WATERLINE_STATION,PIER_LANDING} from './shore-profile.mjs';
import {createCoastalSailboat} from './coastal-sailboat.js';
import {batchStaticChildren} from './static-mesh-batch.js?v=assets-v4312';
import {addRestArea} from './rest-surfaces.js?v=assets-v4312';
import {createFurnitureSurface,createStreetBench,createStreetLamp} from './street-furniture.js?v=assets-v4312';
import {planIslandPlantings} from './planting-sites.mjs?v=assets-v4312';
import {treePolishWeight} from './coast-polish.mjs';
import {createSceneQuality} from './scene-quality.js?v=assets-v4312';
import {createVehicle,isBlocked,stepVehicle,stepPointWalk,START} from './vehicle.mjs?v=assets-v4312';
import {createCompanion} from './companion-model.js?v=assets-v4312';
import {createStarHunt,STAR_POSITIONS} from './star-hunt.mjs?v=assets-v4312';
import {normalizeRoamingPose} from './hall-return.mjs';
import {createStarTrail} from './star-trail.mjs';
import {createStarPickupFeedback} from './star-pickup.js';
import {LANDMARKS,WORLD_BOUNDS} from './island-data.mjs?v=assets-v4312';
import {addOutskirts} from './outskirts.js?v=assets-v4312';
import {createCameraRig} from './camera-rig.js?v=assets-v4312';
import {WORLD_COLORS,foliageColor,addFlowerMeadows} from './world-colors.js?v=assets-v4312';
import {loadDaylight} from './daylight.js?v=assets-v4312';
import {addGroundDetails} from './ground-details.js?v=assets-v4312';
import {roundedBox,roundedSlab} from './soft-geometry.js?v=assets-v4312';
import {createNaturalMaterials} from './natural-materials.js?v=assets-v4312';
import {groundHeight,terrainHeight,addTerrain,createNaturalTree,addAtmosphere,addNaturalDetails} from './natural-world.js?v=assets-v4312';

// Time for standard shaders and the first draw on a slower desktop.
const STANDARD_STARTUP_RESERVE_MS=12_000;

export async function startWorld({exhibitCards=[],hallMode=false,hallState=null,onHallAction=()=>{},onHallGameChange=()=>{},audio=null,canvas,onVisit,onNearby,onSpeed,isPaused,onFailure,onMap=()=>{},quality='standard',onHuntChange=()=>{},onSurprise=()=>{},onContextChange=()=>{},onNavigation=()=>{},getVenueAction=()=>null,onVenueAction=()=>false,onInteract=()=>{},onSeatChange=()=>{},getRequestedQuality=()=>quality,onQualityState=()=>{},signal,isCurrent=()=>true,remainingMs=()=>Infinity,onProgress=()=>{}}){
  onProgress({phase:'transfer'});if(signal?.aborted||!isCurrent())throw new DOMException('Cancelled','AbortError');const assets=createAssetLoader({signal,onProgress});await assets.prepare();if(signal?.aborted||!isCurrent()){assets.release();throw new DOMException('Cancelled','AbortError');}
  const events=new AbortController(),activeCaptures=new Set();let disposed=false,needsRender=true,pendingCaptures=[],readyResolve,readyReject,lastInteraction=-Infinity,cooperativeFrames=0,cooperativeYielding=false,qualityPreparing=0,qualityReady=false,qualityPreparation,qualityFrame=null,resizePending=false;const ready=new Promise((resolve,reject)=>{readyResolve=resolve;readyReject=reject;});ready.catch(()=>{});
  let pendingSceneInteraction=null;
  function wake(){needsRender=true;lastInteraction=performance.now()}
  function on(target,type,listener,options={}){target.addEventListener(type,event=>{wake();listener(event);},{...options,signal:events.signal});}
  onProgress({phase:'context'});if(!isCurrent()){assets.release();throw new DOMException('Cancelled','AbortError');}
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  const frameQueue=createGpuFrameQueue(renderer.getContext()),displayCadence=createDisplayCadence();
  on(window,'focus',()=>{displayCadence.reset();frameQueue.resetTiming();});
  renderer.setPixelRatio(Math.min(devicePixelRatio,quality==='lite'?1:1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.90;
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xd7e2e5,90,300);
  let camera=new THREE.OrthographicCamera(-30,30,20,-20,.1,600);
  camera.name='island-camera';
  const ambient=new THREE.HemisphereLight(0xe4edf2,0x8a8e74,1.05);scene.add(ambient);
  const sun=new THREE.DirectionalLight(0xffe5c4,2.65);sun.position.set(-32,40,22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-38;sun.shadow.camera.right=38;sun.shadow.camera.top=34;sun.shadow.camera.bottom=-34;sun.shadow.camera.near=.5;sun.shadow.camera.far=120;sun.shadow.normalBias=.04;sun.shadow.bias=-.0002;sun.shadow.radius=4;scene.add(sun);
  const fill=new THREE.DirectionalLight(0xb0d0e6,.5);fill.position.set(15,15,-16);scene.add(fill);
  const C=WORLD_COLORS;
  let naturalMaterials,daylight,atmosphere,cooperation,qualityControl,remotePlayers,pathShoulders;const retainedGeometries=[];
  function releaseQualityFrame(){qualityFrame?.release();qualityFrame=null;}
  function dispose(){if(disposed)return;disposed=true;cancelSceneInteraction();cooperativeYielding=false;frameQueue.dispose();remotePlayers?.dispose();cooperation?.dispose();qualityControl?.dispose();qualityPreparation?.dispose();releaseQualityFrame();events.abort();assets.release();renderer.setAnimationLoop(null);activeCaptures.forEach(p=>p.reject(new Error('Scene disposed')));pendingCaptures.length=0;readyReject(new DOMException('Scene disposed','AbortError'));releaseSceneResources([scene],[scene.background,scene.environment,pathShoulders],retainedGeometries);naturalMaterials?.dispose();atmosphere?.dispose();daylight?.dispose();renderer.dispose();renderer.forceContextLoss();scene.clear();}
  cooperation=observeSceneWork({signal,onChange:()=>{needsRender=true}});
  signal?.addEventListener('abort',dispose,{once:true});
  const motion=observeMotionPreference({signal:events.signal,onChange:wake}),getReducedMotion=motion.reduced;
  onProgress({phase:'assets',complete:0,total:23,failed:0});if(disposed||!isCurrent()){dispose();throw new DOMException('Cancelled','AbortError');}
  try{[naturalMaterials,daylight]=await initializeResources([()=>createNaturalMaterials(C,{assets}),()=>loadDaylight({scene,renderer,sun,ambient,fill,assets})],{signal,isCurrent:()=>!disposed&&isCurrent()});assets.release();if(signal?.aborted){naturalMaterials.dispose();daylight?.dispose();dispose();throw signal.reason||new DOMException('Aborted','AbortError');}}catch(error){dispose();throw error;}
  // Restore a little broad sky fill after loading daylight so the island's
  // lighting stays in world space even when the player orbits the camera.
  ambient.intensity+=.18;
  fill.intensity+=.08;
  const material=naturalMaterials.material,plain=naturalMaterials.plain;onProgress({phase:'building'});if(disposed||!isCurrent()){dispose();throw new DOMException('Cancelled','AbortError');}
  atmosphere=addAtmosphere({scene,renderer,daylight});
  const pickables=[],obstacles=[],pendingPlants=[];
  function mesh(geometry,color,parent=scene){const object=new THREE.Mesh(geometry,typeof color==='number'?material(color):color);object.castShadow=true;object.receiveShadow=true;parent.add(object);return object;}
  function box(w,h,d,color,x=0,y=0,z=0,parent=scene){const geometry=color===C.road?new THREE.BoxGeometry(w,h,d):w>2&&d>2&&h<.6?roundedSlab(w,h,d):roundedBox(w,h,d,undefined,Math.min(w,h,d)<.18?2:3);const m=mesh(geometry,color,parent);m.position.set(x,y,z);return m;}
  function cylinder(rt,rb,h,color,x,y,z,segments=24,parent=scene){const m=mesh(new THREE.CylinderGeometry(rt,rb,h,segments),color,parent);m.position.set(x,y,z);return m;}
  function sphere(r,color,x,y,z,parent=scene){const m=mesh(new THREE.SphereGeometry(r,24,16),color,parent);m.position.set(x,y,z);return m;}
  function stationGroup(key,x,z){const g=new THREE.Group();g.position.set(x,0,z);g.userData.place=key;g.userData.cameraObstacle=true;scene.add(g);pickables.push(g);return g;}
  function labelTexture(text,color='#2c67ab',bg='#f4fbff',size=512){const c=document.createElement('canvas');c.width=size;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,size,128);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='500 42px Arial, "Microsoft YaHei", sans-serif';ctx.fillText(text,size/2,67);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex;}
  function sign(text,w,h,x,y,z,parent){const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:labelTexture(text)}),parent);m.position.set(x,y,z);return m;}
  function tree(x,z,scale=1,color=C.leaf){if(!keepsCirculationClear(x,z,scale*.38)||Object.values(ARCHITECTURE).some(p=>Math.hypot(Math.max(0,Math.abs(x-p.x)-p.width/2),Math.max(0,Math.abs(z-p.z)-p.depth/2))<scale*1.35))return null;pendingPlants.push({x,z,scale,color,shrub:false});return null;}
  function shrub(x,z,scale=1,color=C.leaf){if(!keepsCirculationClear(x,z,scale*.22))return null;pendingPlants.push({x,z,scale,color,shrub:true});return null;}
  function lamp(x,z){obstacles.push({x,z,r:.075});const g=createStreetLamp({x,z,surfaceHeight:furnitureSurface,metal:material(C.steel),white:material(C.white),blue:material(C.blue)});scene.add(g);return g;}
  function bench(x,z,rotation=0){const g=createStreetBench({x,z,rotation,surfaceHeight:furnitureSurface,timber:architectMats.timber,metal:material(C.steel)});scene.add(g);if(Math.abs(x-18.2)<.05&&Math.abs(z-2.8)<.05){g.userData.interaction='seat:coast';pickables.push(g);}obstacles.push({x,z,w:Math.abs(Math.cos(rotation))*1.7+Math.abs(Math.sin(rotation))*.77,d:Math.abs(Math.sin(rotation))*1.7+Math.abs(Math.cos(rotation))*.77});return g;}
  // The island is a softly bevelled, original geometric miniature.
  const terrain=addTerrain({scene,material,C,coastalTime:atmosphere.coastalTime});
  const {main,connectors}=foundationPavingCutouts();
  const roads=addMainRoads(scene,material(C.road),main);
  // Models were developed against the standalone plan and sketch sheets.
  const architecture={},architectMats=architectureMaterials(naturalMaterials,C);
  for(const [key,spec]of Object.entries(ARCHITECTURE)){const model=createLandmark(key,architectMats,exhibitCards);model.group.position.set(spec.x,0,spec.z);scene.add(model.group);pickables.push(model.group);obstacles.push(...modelObstacles(key));architecture[key]=model;}
  const house=architecture.about.group,gallery=architecture.work.group,garden=architecture.garden.group;
  roads.push(...addConnections(scene,material(C.road),connectors));
  roads.push(addRestArea(scene,'garden',material(C.road)),addRestArea(scene,'coast',material(C.road)));
  const furnitureSurface=createFurnitureSurface(scene,{paving:material(C.road),floor:architectMats.floor,terrain});
  bench(2.3,4.4,Math.PI/2);tree(-10.3,-4.6,1.3,C.light);tree(-10.7,-1.9,.9,C.white);tree(9.1,-6.6,1.1,C.white);tree(9.4,-3.4,.85,C.light);tree(9.8,2.45,1.05,C.light);tree(9.5,6.15,.8,C.white);
  // A central fountain, benches, stones, lamps and a tiny pier.
  const fountain=createCentralFountain({white:material(C.white),stone:material(C.light),blue:material(C.blue),waterReflection:atmosphere.waterReflection});scene.add(fountain.group,fountain.spray);obstacles.push({x:-1.7,z:.8,r:1.85});
  bench(-5.3,3.25,-.15);bench(.9,-.1,-Math.PI/2);
  for(const [x,z] of PLAZA_ROADSIDE_LAMPS)lamp(x,z);
  for(const [x,z,s,col]of[[-12.1,-1,1.2,C.white],[-10.8,6.8,.8,C.leaf],[-6,9.4,.75,C.white],[1.6,10.1,.7,C.light],[11.5,-1,.8,C.leaf],[-4.2,-8.8,.8,C.light],[3,-9.6,.75,C.white]])tree(x,z,s,col);
  for(const [x,z]of[[-8,5],[-3,-6.2],[2,2.7],[11,4],[-12,-5],[.5,8.9]]){shrub(x,z,.8,C.light);shrub(x+.6,z+.2,.6,C.white);}
  const pier=new THREE.Group();pier.position.set(PIER_LANDING.x,.34,PIER_LANDING.z);pier.name='coastal-landing';scene.add(pier);
  const pierEnd=shorePoint(-Math.PI/2,WATERLINE_STATION).z+1-pier.position.z;
  const planks=Math.ceil(pierEnd/.43);
  for(let i=0;i<=planks;i++)box(PIER_LANDING.width,.15,.38,C.wood,0,0,i*.43,pier);
  for(const x of[-.9,.9])for(const z of[.1,pierEnd*.5,pierEnd-.18]){
    cylinder(.07,.09,3.9,C.steel,x,-1.60,z,8,pier);
  }
  batchStaticChildren(pier);
  const sailboat=createCoastalSailboat({
    dock:{x:pier.position.x+PIER_LANDING.width*.43,y:pier.position.y+.075,z:pier.position.z+(planks-1)*.43},
    deckMaterial:architectMats.timber,metalMaterial:architectMats.metal,
  });
  scene.add(sailboat.group);
  const outskirts=addOutskirts({scene,material,C,tree,shrub,lamp,bench,obstacles,height:terrainHeight,waterReflection:atmosphere.waterReflection});
  pathShoulders=applyPavingShoulders(terrain,roads,scene.children.flatMap(object=>object.userData.groundContacts??[]));
  for(const p of planIslandPlantings(pendingPlants,obstacles)){
    if(hallMode&&hallPlazaContains(p.x,p.z,p.shrub?.4:p.scale*1.25))continue;
    const blossom=p.color===C.white,color=foliageColor(p.x,p.z,blossom);
    const g=createNaturalTree({
      x:p.x,z:p.z,scale:p.scale*(p.shrub?.25:1),color,bark:naturalMaterials.bark,
      leafMaterial:naturalMaterials.foliage(color,{crown:!p.shrub}),blossom,
      blossomMaterial:plain(0xe8edf4),polish:p.shrub?0:treePolishWeight(p.x,p.z),scene,
    });
    if(p.shrub){g.position.y-=.28;g.userData.cameraObstacle=false;}
    else obstacles.push({x:p.x,z:p.z,r:.12*p.scale});
  }
  const flowerMeadows=addFlowerMeadows({scene,C,material,flowerMaterial:plain,leafMaterial:naturalMaterials.foliage(0x5e7a65),obstacles});
  addNaturalDetails({scene,C,material,box,cylinder,house,gallery,garden,obstacles,grassMaterial:naturalMaterials.grass});
  addGroundDetails(scene);addSampleDistrict(scene,{obstacles});
  // All paving uses one world-space tile phase, including rotated ring planes.
  applyWorldPavingUVs(scene,material(C.road));
  addPavingEdges(scene,roads,material(C.road),terrainHeight,walkSurfaceHeight);
  const contactShadow=createContactShadow(scene,walkSurfaceHeight);
  const footfalls=createFootfallDetector();
  let lastShoreUpdate=-Infinity;
  function updateAudio(speed,elapsed,paused){
   if(paused||!audio?.canPlay()){footfalls.reset();lastShoreUpdate=-Infinity;return;}
   if(elapsed-lastShoreUpdate>.18){
    const angle=Math.atan2(-car.z/WORLD_BOUNDS.radiusZ,car.x/WORLD_BOUNDS.radiusX);
    const coast=shorePoint(angle,WATERLINE_STATION);
    audio.setShoreDistance(Math.hypot(car.x-coast.x,car.z-coast.z));
    lastShoreUpdate=elapsed;
   }
   const feet=car.seatFeet?null:companion.group.userData.footContacts;
   footfalls.update(feet,speed,(foot,level)=>{
    const paved=walkSurfaceHeight(foot.x,foot.z)-terrainHeight(foot.x,foot.z)>.009;
    audio.footstep(paved?'stone':'grass',speed,level);
   });
  }
  const companion=createCompanion({getReducedMotion,groundHeight:walkSurfaceHeight,detail:quality});scene.add(companion.group);companion.group.userData.place='companion';pickables.push(companion.group);
  const hunt=createStarHunt();let lastHuntTenth=-1,pendingHuntResult=null,huntOrigin=null;
  const huntActive=()=>pendingHuntResult!==null||hunt.isRunning();
  const starShape=new THREE.Shape();for(let i=0;i<10;i++){const angle=Math.PI/2+i*Math.PI/5,r=i%2?.25:.55;const x=Math.cos(angle)*r,y=Math.sin(angle)*r;i?starShape.lineTo(x,y):starShape.moveTo(x,y);}starShape.closePath();
  const starGeometry=new THREE.ExtrudeGeometry(starShape,{depth:.16,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2,steps:1});starGeometry.center();
  const starMaterial=material(0xe7aa2f,.45);
  const stars=STAR_POSITIONS.map((p,i)=>{const star=mesh(starGeometry,starMaterial);star.name=`hunt-star-${i+1}`;star.position.set(p.x,1.35+groundHeight(p.x,p.z)-.28,p.z);star.visible=false;const ring=mesh(new THREE.RingGeometry(.6,.74,30),new THREE.MeshBasicMaterial({color:0xe3b554,transparent:true,opacity:.5,toneMapped:false}));ring.name=`hunt-star-ring-${i+1}`;ring.rotation.x=-Math.PI/2;ring.position.set(p.x,.37+groundHeight(p.x,p.z)-.28,p.z);ring.visible=false;ring.castShadow=false;return {star,ring};});
  const starPickup=createStarPickupFeedback(stars),starPickupTarget=new THREE.Vector3();
  let hudBoxes=[],lastHudLayout=-Infinity;const hudElements=[...document.querySelectorAll('.intro,.topbar,.stroll-card,.stroll-launch,.camera-toolbar,.hunt-hud,.view-hint,.bottom-left,.bottom-right,.context-action,.shared-island-panel')];
  const car=createVehicle(),keys=new Set(),touches=new Map(),pointers=new Map();const seatMotion=createSeatMotion({getReducedMotion,isSettled:()=>companion.isSettled()});let accessibleStepUntil=0,accessibleDirection=null,seated=false,context=null,near=null,lastTime=null,elapsed=0,lastHud=0,width=1,height=1,drag=null,gesture=null;
  const meadowVisitors=[car];let activeFlowerContacts=0;
  const trail=createWalkTrail(scene,obstacles,walkSurfaceHeight);
  const starTrail=createStarTrail(trail);
  const hallIsland=hallMode?createHallIslandWorld({scene,pickables,obstacles,height:walkSurfaceHeight,paving:material(C.road),terrainMaterial:terrain.material,getReducedMotion,onChange:onHallGameChange}):null;let hallGuided=false,hallTarget='';
  if(hallState)hallIsland?.sync(hallState);
  const coopRound=hallMode?createCoopRoundWorld({scene,pickables,height:walkSurfaceHeight,getReducedMotion}):null;let coopGuided=false,coopTarget='';
  const expedition=createExpeditionMarkers({scene,pickables,height:walkSurfaceHeight,getReducedMotion});
  const staticBlockers=scene.children.filter(object=>object.userData.cameraObstacle||object.userData.portraitObstacle);
  const sampleSunVisibility=createSunVisibilitySampler(staticBlockers,sun);
  const companionShade=createCompanionShade(companion,sampleSunVisibility);
  if(hallMode)remotePlayers=createRemotePlayers({scene,height:walkSurfaceHeight,getReducedMotion,sampleSunVisibility});
  qualityPreparation=createQualityPreparation({renderer,scene,getCamera:()=>rig.getCamera(),signal,isDisposed:()=>disposed||!isCurrent(),onPreparing:active=>{
   qualityPreparing+=active?1:-1;releaseQualityFrame();
   if(active){renderer.render(scene,rig.getCamera());try{qualityFrame=retainRenderedFrame(canvas);}catch{}}
   else{finishPreparingFrame();}
  }});
  qualityControl=createSceneQuality({renderer,scene,sun,canvas,initial:quality,onChange:value=>companion.setDetail(value),prepareMode:(mode,options)=>{
   if(!qualityReady)return;
   const primary=qualityPreparation.prepare(mode,options);
   if(mode==='standard'&&qualityControl.diagnostics().requested==='auto')return primary?.then?primary.then(()=>qualityPreparation.prepare('lite',options)):qualityPreparation.prepare('lite',options);
   return primary;
  },onTransition:state=>{if(qualityReady)onQualityState({...state,preference:qualityControl.diagnostics().requested,effective:qualityControl.get(),adaptation:qualityControl.diagnostics().adaptation.reason});}});
  let activeGuideTarget=null;
  const labels=Object.entries(ARCHITECTURE).map(([key,spec])=>({key,el:document.querySelector(`[data-label="${key}"]`),position:new THREE.Vector3(spec.x,spec.labelY,spec.z)}));
  const guideMarker=document.createElement('div');
  guideMarker.id='guide-entrance-marker';
  guideMarker.className='world-label guide-entrance-marker';
  guideMarker.setAttribute('aria-hidden','true');
  document.getElementById('labels').append(guideMarker);
  events.signal.addEventListener('abort',()=>guideMarker.remove(),{once:true});
  const guideLabel={el:guideMarker,position:new THREE.Vector3()};
  let markerTarget=null,markerText='';
  const toolbar=document.getElementById('camera-toolbar');
  const getViewportInsets=({width})=>{
    if(!hallMode||width<=900)return {};
    const panel=document.querySelector('.shared-island-panel'),rect=panel?.getBoundingClientRect();
    return rect?.width>0?{right:width-rect.left+12}:{};
  };
  const rig=createCameraRig({camera,initial:car,getReducedMotion,getViewportInsets,cameraBlockers:staticBlockers,onChange:({mode,zoom})=>{
    naturalMaterials.setCanopyView(mode);
    canvas.dataset.view=mode;document.body.dataset.cameraView=mode;canvas.dataset.zoom=zoom.toFixed(2);
    document.getElementById('view-hint').textContent=seated?'坐下看海 · E 起身':mode==='portrait'?'人物展示 · 方向键开始散步':mode==='rest'?'坐下看海 · 方向键可起身':mode==='first'?'第一人称 · 拖动看四周':mode==='third'?'第三人称 · 从身后跟着雾汐走':'';
    for(const output of document.querySelectorAll('[data-view-scale]'))output.textContent=`${Math.round(zoom*100)}%`;
    document.querySelectorAll('button[data-view]').forEach(button=>{const active=button.dataset.view===mode;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  }});
  toolbar.hidden=false;
  function returnPointerToScene(event){
    if(event.detail>0&&toolbar.contains(event.currentTarget))canvas.focus({preventScroll:true});
  }
  document.querySelectorAll('button[data-view]').forEach(button=>on(button,'click',event=>{clearInput({preserveGuide:preservesGuidedWalk(button)});rig.selectMode(button.dataset.view);returnPointerToScene(event);}));
  document.querySelectorAll('[data-camera-zoom]').forEach(button=>on(button,'click',event=>{rig.zoomBy(Number(button.dataset.cameraZoom));returnPointerToScene(event);}));
  function finishPreparingFrame(){lastTime=null;needsRender=true;if(!qualityPreparing&&resizePending&&!disposed&&isCurrent())resize();}
  function measureLabel(label){
    const {width,height}=label.el.getBoundingClientRect();
    label.width=width;
    label.height=height;
  }
  function resize(){if(qualityPreparing){resizePending=true;return;}resizePending=false;width=innerWidth;height=innerHeight;renderer.setSize(width,height);rig.resize(width,height);for(const label of labels)measureLabel(label);measureLabel(guideLabel);}resize();on(window,'resize',resize);
  const pointMarker=mesh(new THREE.RingGeometry(.19,.25,32),new THREE.MeshBasicMaterial({color:0x2f76ba,side:THREE.DoubleSide}));
  pointMarker.rotation.x=-Math.PI/2;pointMarker.castShadow=pointMarker.receiveShadow=pointMarker.visible=false;
  let pointRoute=[],groundClicks=0,guideWalkId=null;
  function guideIsSettling(){
   return guideWalkId!==null&&pointRoute.length===0;
  }
  function stopPointWalk(){
   pointRoute.length=0;
   pointMarker.visible=false;
   guideWalkId=null;
   delete canvas.dataset.pointerWalk;
   delete canvas.dataset.routeWalk;
  }
  function clearInput({dialogOpening=false,preserveGuide=false}={}){
   cancelSceneInteraction();
   // Help and Settings pause an explicitly started guide. The modal still
   // clears held controls and prevents movement while it is open.
   if(!preserveGuide||!guideWalkId)stopPointWalk();
   groundClicks=0;keys.clear();touches.clear();pointers.clear();drag=null;gesture=null;accessibleStepUntil=0;accessibleDirection=null;document.querySelectorAll('[data-drive]').forEach(b=>b.classList.remove('pressed'));car.speed=0;car.turnRate=0;onSpeed(0);
   if(dialogOpening){expedition.setReadyStamp(null,car);wake();}
  }
  function beginPointWalk(route,id=null){
   clearInput();
   pointRoute=route.slice(1);
   guideWalkId=id;
   rig.orientMovement(car,true);
   if(id){
    canvas.dataset.routeWalk='active';
    if(routeDefersInteraction()){
     updateContext();
     if(near){near=null;onNearby(null);}
    }
   }
   else{
    const end=route.at(-1);
    pointMarker.position.set(end.x,walkSurfaceHeight(end.x,end.z)+.034,end.z);
    pointMarker.visible=true;
    canvas.dataset.pointerWalk='active';
   }
   wake();
  }
  function setRouteTarget(target){
   if(hallMode)return;
   if(activeGuideTarget?.id!==target?.id)cancelSceneInteraction();
   if(guideWalkId&&guideWalkId!==target?.id)stopPointWalk();
   activeGuideTarget=target;
   if(!huntActive()){
    needsRender=true;
    trail.set(target,car);
   }
  }
  function arrivedAtRoute(id){
   return !hallMode&&!huntActive()&&!seated&&!seatMotion.get().busy&&!isPaused()&&
    !guideWalkId&&activeGuideTarget?.id===id&&trail.arrivedAt(car,id);
  }
  function routeDefersInteraction(){
   return guideIsSettling()||Boolean(guideWalkId&&activeGuideTarget?.gameVenue);
  }
  function venueAction(){
   const target=activeGuideTarget;
   return target?.gameVenue&&arrivedAtRoute(target.id)?getVenueAction(target.place):null;
  }
  function startRouteWalk(id){
   if(!id||activeGuideTarget?.id!==id||hallMode||huntActive()||seated||seatMotion.get().busy||isPaused())return false;
   const route=trail.routeFrom(car,id);
   if(route.length<2)return false;
   beginPointWalk(route,id);
   return true;
  }
  function stopRouteWalk(){
   cancelSceneInteraction();
   if(!guideWalkId)return;
   stopPointWalk();
   wake();
  }
  function getRoamingPose(){
    const {mode,zoom}=rig.getState();
    const resting=seated||seatMotion.get().busy;
    const {x,z,heading}=resting?{...COAST_SEAT,x:COAST_SEAT.approachX}:car;
    const look=rig.snapshotLook();
    return {x,z,heading,view:mode==='rest'?'third':mode,zoom,...(look&&{look})};
  }
  function updateCompanion(dt,distance,time,paused,speed){
    car.y=walkSurfaceHeight(car.x,car.z)-.28;
    companion.group.position.set(car.x,.22+car.y,car.z);
    companion.group.rotation.y=car.heading;
    companion.update(dt,distance,time,paused,{heading:car.heading,speed,x:car.x,z:car.z,pose:seated?'sit':'idle',seatBlend:car.seatBlend||0,seatFeet:car.seatFeet});
  }
  function publishRoamingPosition(){
    canvas.dataset.playerX=car.x.toFixed(3);
    canvas.dataset.playerZ=car.z.toFixed(3);
    canvas.dataset.motion=companion.group.userData.motion;
  }
  function restoreRoamingPose(pose){
    if(hallMode||isBlocked(pose.x,pose.z,obstacles))return false;
    reset(pose);
    rig.setMode(pose.view,{zoom:pose.zoom,look:pose.look});
    return true;
  }
  function reset({x,z,heading}=START){
    wake();
    clearInput();
    seated=false;
    seatMotion.reset();
    car.seatBlend=0;
    car.seatFeet=null;
    onSeatChange(false);
    companion.resetMotion();
    companionShade.reset();
    naturalMaterials.grassContacts.reset();
    footfalls.reset();
    lastShoreUpdate=-Infinity;
    Object.assign(car,{x,z,heading});
    // A result dialog can pause the scene before its next regular pose update.
    updateCompanion(0,0,motion.advance(0),false,0);
    if(rig.getState().mode==='rest')rig.setMode('third');
    rig.reset(car);
    canvas.dataset.heading=car.heading.toFixed(4);
    publishRoamingPosition();
    onNearby(null);
    near=null;
  }
  function restoreHuntOrigin(){
    const origin=huntOrigin;
    huntOrigin=null;
    return origin?restoreRoamingPose(origin):false;
  }
  function publishHunt(state){
    const returnedToWalk=state.finished&&restoreHuntOrigin();
    onHuntChange({...state,guide:starTrail.snapshot(),returnedToWalk});
  }
  function applyHuntState(state,guide=starTrail.snapshot().enabled){
    pendingHuntResult=null;
    starPickup.reset(state.running);
    for(const index of state.collected)starPickup.collect(index,true);
    if(starTrail.snapshot().enabled!==guide)starTrail.toggle(state,car);
    else starTrail.refresh(state,car,true);
    lastHuntTenth=-1;
    publishHunt(state);
  }
  function startHunt(){
    if(!hallMode)huntOrigin=getRoamingPose();
    reset();
    if(rig.getState().mode==='portrait')rig.setMode('third');
    applyHuntState(hunt.start());
  }
  function snapshotHunt(){
    if(!huntActive())return null;
    const {seconds,collected}=pendingHuntResult??hunt.snapshot();
    return {seconds,collected,guide:starTrail.snapshot().enabled,origin:huntOrigin};
  }
  function resumeHunt(value){
    const state=hunt.restore(value);
    if(!state)return false;
    huntOrigin=hallMode?null:normalizeRoamingPose(value.origin);
    applyHuntState(state,value.guide!==false);
    return state.running;
  }
  function stopHunt(){
    pendingHuntResult=null;
    const state=hunt.stop();
    starPickup.reset();
    starTrail.refresh(state,car);
    const returnedToWalk=restoreHuntOrigin();
    publishHunt(state);
    return returnedToWalk;
  }
  function toggleHuntGuide(){
    const state=hunt.snapshot();
    if(!state.running)return;
    wake();
    starTrail.toggle(state,car);
    publishHunt(state);
  }
  function leaveSeat(){if(!seated)return;clearInput();const pose=seatMotion.stand();Object.assign(car,pose);seated=false;onSeatChange(false);if(pose.phase==='idle'){companion.resetMotion();rig.setResting(false);}}

  const greetingEye=new THREE.Vector3();
  function greetingCameraAim(){
    const x=camera.position.x-car.x,z=camera.position.z-car.z;
    if(Math.hypot(x,z)<.12)return 0;
    companion.getEyePosition(greetingEye);
    const eyeDistance=Math.hypot(camera.position.x-greetingEye.x,camera.position.z-greetingEye.z);
    return {yaw:Math.atan2(x,z)-car.heading,pitch:Math.atan2(camera.position.y-greetingEye.y,eyeDistance)};
  }

  function greet(){wake();if(getReducedMotion()){onSurprise('雾汐向你微笑。');return true;}const accepted=companion.pet(greetingCameraAim);onSurprise(accepted?(Math.abs(car.speed)>.06?'等你停稳，雾汐就挥手回应。':'雾汐看向你，笑着挥了挥手。'):'雾汐正在回应你。');return accepted;}
  function useAction(action){
    if(action?.startsWith('coop:shell:')){const slot=Number(action.split(':')[2]);if(seated||seatMotion.get().busy||!coopRound?.canCollect(slot,car))return false;clearInput();onHallAction({type:'round-shell',slot});return true;}
    if(action?.startsWith('hall:')){if(seated||seatMotion.get().busy||!hallIsland)return false;const [,kind,number]=action.split(':'),index=Number(number);if(kind==='scrap'&&hallIsland.collect(index,car)){onHallAction({type:'scrap',index});return true;}if(kind==='lamp'&&hallIsland.canLight(index,car)){clearInput();onHallAction({type:'light',slot:index});return true;}return false;}
    if(action==='seat:stand'){leaveSeat();return true;}
    if(action==='seat:coast'){if(seatMotion.get().busy)return false;if(Math.hypot(car.x-18.2,car.z-2.8)>2.8){onSurprise('走近海边长椅，再坐下看一会儿海。');return false;}const route=findWalkRoute(car,{x:COAST_SEAT.approachX,z:COAST_SEAT.z},obstacles);if(!route.length){onSurprise('先走到长椅前侧，再坐下看海。');return false;}clearInput();const pose=seatMotion.start(car,route.slice(1));Object.assign(car,pose);if(pose.seated){seated=true;rig.setResting(true);onSeatChange(true);}return true;}
    if(action?.startsWith('venue:')){
      if(venueAction()?.id!==action)return false;
      clearInput();return onVenueAction(action.slice(6));
    }
    if(action?.startsWith('stamp:')){const place=action.split(':')[1];if(!expedition.canCollect(place,car))return false;onInteract({type:'stamp',place});return true;}
    if(action?.startsWith('exhibit:')){
      const index=Number(action.split(':')[1]);
      if(!exhibitCards[index])return false;
      onInteract({type:'exhibit',index});
      return true;
    }
    return false;
  }
  function inGalleryExhibitRange(){
    return exhibitCards.length>0&&Math.abs(car.x-ARCHITECTURE.work.x)<2.3&&car.z>-5.4&&car.z<-1.65;
  }
  function nearbyExhibit(){
    if(!inGalleryExhibitRange())return null;
    const x=car.x-ARCHITECTURE.work.x;
    let index=0,distance=Infinity;
    for(const [i,art] of architecture.work.exhibits.entries()){
      const gap=Math.abs(art.position.x-x);
      if(gap<distance){index=i;distance=gap;}
    }
    return {id:'exhibit:'+index,label:'查看 · '+exhibitCards[index].title};
  }
  function contextAtPlayer(){
    if(seatMotion.get().busy||routeDefersInteraction())return null;
    if(seated)return {id:'seat:stand',label:'起身，继续散步'};
    const activity=coopRound?.context(car)??hallIsland?.context(car)??venueAction();
    if(activity)return activity;
    const stamp=expedition.nearest(car);
    const observation=stamp&&{id:'stamp:'+stamp.id,label:'观察风景 · '+stamp.place};
    if(observation&&expedition.guide())return observation;
    if(Math.hypot(car.x-18.2,car.z-2.8)<2.8)return {id:'seat:coast',label:'坐下看海'};
    return nearbyExhibit()??observation;
  }
  function updateContext(){
    const next=contextAtPlayer();
    expedition.setReadyStamp(!isPaused()&&!huntActive()&&next?.id.startsWith('stamp:')?next.id.slice(6):null,car);
    if(next?.id===context?.id&&next?.label===context?.label)return;
    lastHudLayout=-Infinity;context=next;onContextChange(context);
  }
  function sceneInteractionAtPlayer(action){
    if(action)return action.id;
    const entrance=entranceAt(car);
    return entrance?'place:'+entrance:null;
  }
  function runSceneInteraction(action){
    if(!action.startsWith('place:'))return useAction(action);
    onVisit(action.slice(6));
    return true;
  }
  function sceneFeetPlanted(){
    const feet=companion.group.userData.footContacts;
    return feet?.length===2&&feet.every(foot=>foot.planted);
  }
  function cancelSceneInteraction(){
    if(!pendingSceneInteraction)return;
    clearTimeout(pendingSceneInteraction.fallback);
    pendingSceneInteraction=null;
  }
  function finishSceneInteraction(){
    const action=pendingSceneInteraction?.action;
    cancelSceneInteraction();
    if(action&&!isPaused()&&sceneInteractionAtPlayer(contextAtPlayer())===action)runSceneInteraction(action);
  }
  function interact(){
    if(isPaused()||seatMotion.get().busy||routeDefersInteraction()||pendingSceneInteraction)return false;
    updateContext();
    const action=sceneInteractionAtPlayer(context);
    if(!action)return false;
    const opensPlace=action.startsWith('stamp:')||action.startsWith('exhibit:')||action.startsWith('place:');
    if(!opensPlace||getReducedMotion()||sceneFeetPlanted())return runSceneInteraction(action);
    // Stop translation now and let the current foot contact land before a modal pauses the scene.
    clearInput();
    pendingSceneInteraction={action,fallback:setTimeout(finishSceneInteraction,550)};
    wake();
    return true;
  }
  on(window,'keydown',event=>{if(isPaused())return;const action=sceneKeyAction(event,canvas);if(!action)return;event.preventDefault();if(action.type==='drive'){if(pendingSceneInteraction&&event.repeat)return;cancelSceneInteraction();if(guideWalkId)stopRouteWalk();if(seated&&action.key!=='Space')leaveSeat();keys.add(action.key);}else if(action.type==='reset')reset();else if(action.type==='greet')greet();else if(action.type==='map')onMap();else if(action.type==='interact')interact();else if(action.type==='zoom')rig.zoomBy(action.amount);else rig[action.type](...action.delta);});
  on(window,'keyup',event=>keys.delete(event.code));
  on(document,'focusin',({target})=>{
   if(target!==canvas&&target.id!=='stroll-follow'&&!target.closest('[data-drive]'))clearInput({preserveGuide:preservesGuidedWalk(target)});
  });
  on(window,'blur',clearInput);on(document,'visibilitychange',()=>{lastTime=null;if(document.hidden)clearInput();});
  document.querySelectorAll('[data-drive]').forEach(button=>{on(button,'pointerdown',event=>{event.preventDefault();button.setPointerCapture(event.pointerId);cancelSceneInteraction();if(seated)leaveSeat();touches.set(event.pointerId,button.dataset.drive);button.classList.add('pressed');});const release=event=>{touches.delete(event.pointerId);button.classList.remove('pressed');};on(button,'pointerup',release);on(button,'pointercancel',release);on(button,'lostpointercapture',release);on(button,'click',event=>{if(event.detail!==0||isPaused())return;cancelSceneInteraction();if(seated)leaveSeat();accessibleDirection=button.dataset.drive;accessibleStepUntil=performance.now()+450;});});
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
  const walkableMeshes=[terrain,...roads,gallery.getObjectByName('gallery-foundation-floor'),garden.getObjectByName('garden-foundation-floor')];
  function pick(event){pointer.set(event.clientX/width*2-1,-event.clientY/height*2+1);raycaster.setFromCamera(pointer,camera);for(const hit of raycaster.intersectObjects(pickables.filter(object=>object.visible!==false&&(object!==companion.group||companion.group.visible)),true)){let node=hit.object;while(node&&!node.userData.place&&!node.userData.interaction)node=node.parent;if(node)return node.userData.interaction||node.userData.place;}return null;}
  on(canvas,'contextmenu',event=>event.preventDefault());
  on(canvas,'pointerdown',event=>{canvas.focus({preventScroll:true});canvas.setPointerCapture(event.pointerId);pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});drag={id:event.pointerId,x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,moved:false,pan:event.shiftKey||event.button===2};if(pointers.size>1){drag.moved=true;const [a,b]=[...pointers.values()];gesture={distance:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};}});
  on(canvas,'pointermove',event=>{
    if(pointers.has(event.pointerId))pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size>1){const [a,b]=[...pointers.values()],next={distance:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};if(gesture){const mode=rig.getState().mode;if(mode==='portrait'||mode==='first'||mode==='third')rig.rotate(next.x-gesture.x,next.y-gesture.y);else rig.pan(next.x-gesture.x,next.y-gesture.y);if(gesture.distance>5&&next.distance>5)rig.zoomBy(Math.log(next.distance/gesture.distance));}gesture=next;if(drag)drag.moved=true;return;}
    if(drag&&event.pointerId===drag.id){const dx=event.clientX-drag.x,dy=event.clientY-drag.y;if(Math.hypot(event.clientX-drag.startX,event.clientY-drag.startY)>5)drag.moved=true;if(drag.moved){if(drag.pan||event.shiftKey)rig.pan(dx,dy);else rig.rotate(dx,dy);}drag.x=event.clientX;drag.y=event.clientY;}else if(event.pointerType==='mouse')canvas.style.cursor=pick(event)?'pointer':'grab';
  });
  on(canvas,'pointerup',event=>{
    if(drag&&drag.id===event.pointerId&&!drag.moved){
     const place=pick(event);
     groundClicks=!place&&!drag.pan&&event.pointerType==='mouse'&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.altKey?groundClicks+1:0;
     if(place)cancelSceneInteraction();
     if(place?.includes(':'))useAction(place);else if(place==='companion')greet();else if(place)onVisit(place);
    }else groundClicks=0;
    pointers.delete(event.pointerId);drag=null;gesture=null;
  });
  on(canvas,'dblclick',event=>{
   const clean=groundClicks>=2;groundClicks=0;
   if(!clean||hallMode||huntActive()||seated||seatMotion.get().busy||isPaused()||pick(event))return;
   const hit=raycaster.intersectObjects(walkableMeshes,false)[0]?.point;
   if(!hit)return;
   const route=findWalkRoute(car,{x:hit.x,z:hit.z},obstacles);
   if(route.length<2){onSurprise('换一处能走到的地面试试。');return;}
   beginPointWalk(route);
  });
  on(canvas,'pointercancel',event=>{groundClicks=0;pointers.delete(event.pointerId);drag=null;gesture=null;});on(canvas,'lostpointercapture',event=>{pointers.delete(event.pointerId);if(!pointers.size){drag=null;gesture=null;}});
  on(canvas,'wheel',event=>{event.preventDefault();rig.zoomBy(-event.deltaY*.001);},{passive:false});
  on(canvas,'webglcontextlost',event=>{event.preventDefault();dispose();onFailure('context-lost');});
  scene.updateMatrixWorld(true);const labelOccluders=labelOcclusionBoxes(scene);
  const labelRay=new THREE.Ray(),labelDirection=new THREE.Vector3(),labelHit=new THREE.Vector3();
  function overlapsLabel(a,b,gap=0){
    return a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap;
  }
  function drawWorldLabel(label,boxes,keepAnchor=false,guideBox=null){
    projected.copy(label.position).project(camera);
    const sx=(projected.x*.5+.5)*width,sy=(-projected.y*.5+.5)*height;
    const half=(label.width||120)/2,h=label.height||44;
    const x=keepAnchor?sx:THREE.MathUtils.clamp(sx,half+8,width-half-8);
    const rect={left:x-half-4,right:x+half+4,top:sy-h-4,bottom:sy+5};
    let visible=projected.z<=1&&projected.z>=-1&&Math.abs(projected.x)<=1.04&&Math.abs(projected.y)<=1.04&&sy>h+8;
    if(keepAnchor)visible=visible&&rect.left>=4&&rect.right<=width-4&&rect.bottom<=height-4;
    if(visible&&camera.isPerspectiveCamera){
      labelDirection.subVectors(label.position,camera.position);
      const distance=labelDirection.length();
      labelRay.set(camera.position,labelDirection.normalize());
      visible=!labelOccluders.some(box=>labelRay.intersectBox(box,labelHit)&&labelHit.distanceTo(camera.position)<distance-.1);
    }
    if(visible)visible=!hudBoxes.some(box=>overlapsLabel(rect,box,6));
    if(visible&&camera.isPerspectiveCamera)visible=!boxes.some(box=>overlapsLabel(rect,box));
    if(visible&&!camera.isPerspectiveCamera&&guideBox)visible=!overlapsLabel(rect,guideBox);
    if(visible){
      label.el.style.left=`${x}px`;
      label.el.style.top=`${sy}px`;
      label.el.style.opacity='1';
      boxes.push(rect);
    }
    label.el.style.visibility=visible?'visible':'hidden';
    return visible;
  }
  function drawGuideMarker(boxes){
    if(markerTarget!==activeGuideTarget){
      markerTarget=activeGuideTarget;
      markerText=markerTarget?.label||ARCHITECTURE[markerTarget?.place]?.name||'';
      guideMarker.textContent=markerText;
      if(markerTarget&&markerText){
        guideMarker.dataset.guideTarget=markerTarget.id;
        const {x,z}=markerTarget;
        guideLabel.position.set(x,walkSurfaceHeight(x,z)+2.4,z);
        measureLabel(guideLabel);
      }else delete guideMarker.dataset.guideTarget;
    }
    if(!markerTarget||!markerText||canvas.dataset.view==='portrait'){
      guideMarker.style.visibility='hidden';
      return false;
    }
    return drawWorldLabel(guideLabel,boxes,true);
  }
  const projected=new THREE.Vector3();
  let preparation;
  async function prepareInitialPreference(){
   for(;;){
    qualityControl.set(getRequestedQuality());let selected;
    onProgress({phase:'shaders'});
    // Prepare the profile the first frame will use. Quality transitions
    // prepare their target profile before switching the running scene.
    preparation=await prepareSceneShaders({renderer,scene,camera:rig.getCamera(),signal,isDisposed:()=>disposed||!isCurrent(),probeContention:true,onPreparing:(active,coordination)=>{
      qualityPreparing+=active?1:-1;
      if(active){
        qualityControl.set(getRequestedQuality(),{
          startupContended:coordination.contended,
          startupConstrained:remainingMs()<STANDARD_STARTUP_RESERVE_MS,
        });
        selected=qualityControl.get();
      }else finishPreparingFrame();
    }});
    qualityPreparation.markPrepared(selected);
    if(disposed||!isCurrent())throw new DOMException('Cancelled','AbortError');
    if(getRequestedQuality()===qualityControl.diagnostics().requested)return;
   }
  }
  try{await prepareInitialPreference();}catch(error){dispose();throw error;}
  onProgress({phase:'first-frame'});if(disposed||!isCurrent()){dispose();throw new DOMException('Cancelled','AbortError');}
  renderer.setAnimationLoop(time=>{
    if(disposed)return;const reduced=getReducedMotion();if(qualityPreparing){lastTime=null;frameQueue.resetTiming();return;}cooperativeYielding=false;if(document.hidden){lastTime=null;frameQueue.resetTiming();return;}if(isPaused()&&canvas.dataset.ready&&!needsRender&&!pendingCaptures.length){lastTime=time;frameQueue.resetTiming();return;}if(canvas.dataset.ready&&cooperation.pending()>0&&!needsRender&&!pendingCaptures.length&&!keys.size&&!touches.size&&!pointers.size&&!pointRoute.length&&!guideWalkId&&(!accessibleDirection||time>=accessibleStepUntil)&&Math.abs(car.speed)<.02&&!seatMotion.get().busy&&!huntActive()&&!['wave','celebrate'].includes(companion.group.userData.motion)&&time-lastInteraction>2000){cooperativeYielding=true;cooperativeFrames++;lastTime=null;frameQueue.resetTiming();qualityControl.update(car,0,true);return;}const refreshHUD=needsRender||elapsed-lastHudLayout>.25;needsRender=false;try{const frameDt=lastTime===null?0:Math.max(0,(time-lastTime)/1000),realDt=Math.min(frameDt,.25),dt=Math.min(realDt,.035);lastTime=time;if(!isPaused())elapsed+=dt;const decorativeTime=motion.advance(dt,isPaused());
    const oldX=car.x,oldZ=car.z,paused=isPaused(),wasGuideSettling=guideIsSettling();
    const seatBefore=seatMotion.get();if(!paused&&seatBefore.phase!=='idle'){const pose=seatMotion.step(dt);Object.assign(car,pose);if(pose.phase==='lower'&&seatBefore.phase!=='lower')rig.setResting(true);if(pose.phase==='exit'&&seatBefore.phase!=='exit')rig.setResting(false);if(seated!==pose.seated){seated=pose.seated;onSeatChange(seated);}}
    if(!paused&&!seated&&!seatBefore.busy){const touch=new Set(touches.values());if(accessibleDirection&&performance.now()<accessibleStepUntil)touch.add(accessibleDirection);else accessibleDirection=null;
     if((pointRoute.length||guideWalkId)&&(keys.size||touch.size))stopPointWalk();
     if(pointRoute.length){
      const result=stepPointWalk(car,pointRoute[0],dt,obstacles,pointRoute[1]);
      if(result==='arrived'){
       pointRoute.shift();
       if(!pointRoute.length&&!guideWalkId)stopPointWalk();
      }else if(result==='blocked')stopPointWalk();
     }else{
      const forward=keys.has('ArrowUp')||keys.has('KeyW')||touch.has('forward'),back=keys.has('ArrowDown')||keys.has('KeyS')||touch.has('back');rig.orientMovement(car,forward||back);stepVehicle(car,{forward,back,left:keys.has('ArrowLeft')||keys.has('KeyA')||touch.has('left'),right:keys.has('ArrowRight')||keys.has('KeyD')||touch.has('right'),brake:keys.has('Space')},dt,obstacles);}}
    remotePlayers?.update(dt,decorativeTime,paused,qualityControl.get()==='lite');meadowVisitors.length=1;remotePlayers?.appendContactPoints(meadowVisitors);activeFlowerContacts=flowerMeadows.update(dt,meadowVisitors,paused,reduced,decorativeTime);hallIsland?.update(decorativeTime);coopRound?.update(decorativeTime);if(coopGuided){const target=coopRound?.target(car),key=target?target.slot:'';if(key!==coopTarget){coopTarget=key;trail.set(target?{...target,id:'coop-guide'}:null,car);}}if(hallGuided&&!coopRound?.active()){const target=hallIsland?.snapshot().target,key=target?target.x+','+target.z:'';if(key!==hallTarget){hallTarget=key;trail.set(target?{...target,z:target.z-(hallIsland.snapshot().phase==='deliver'?1.35:0),id:'hall-guide'}:null,car);}}
    const walkDistance=Math.hypot(car.x-oldX,car.z-oldZ);
    const walkSpeed=dt>0&&!seatBefore.busy?Math.sign(car.speed)*walkDistance/dt:car.speed;
    // Only the stopped companion catches up on slow frames. The world and its
    // movement keep their regular simulation step.
    const companionDt=pendingSceneInteraction?Math.min(realDt,.08):dt;
    updateCompanion(companionDt,walkDistance,decorativeTime,paused,walkSpeed);
    // Wait for the final planned contacts before exposing an action that can
    // pause the scene and freeze a raised shoe behind a dialog.
    const settledGuide=guideIsSettling()&&!paused&&companion.isSettled();
    if(settledGuide)stopPointWalk();
    naturalMaterials.grassContacts.update(dt,car.seatFeet?null:companion.group.userData.footContacts,paused,reduced);
    updateAudio(walkSpeed,elapsed,paused);
    if(hunt.isRunning()&&!paused){
      const {state,pickups}=hunt.step(car,realDt);
      for(const i of pickups){starPickup.collect(i,reduced);audio?.collect();}
      if(pickups.length||state.finished)starTrail.refresh(state,car);
      const tenth=Math.floor(state.seconds*10);
      if(state.finished&&!reduced){
        pendingHuntResult=state;
        publishHunt({...state,running:true,finished:false,settling:true});
      }else if(pickups.length||state.finished||tenth!==lastHuntTenth){
        lastHuntTenth=tenth;
        publishHunt(state);
      }
    }
    starPickupTarget.set(car.x,2.6+car.y,car.z);
    const pickupPlaying=starPickup.step(dt,{paused,reduced,target:starPickupTarget});
    if(pendingHuntResult&&!paused&&!pickupPlaying){
      const state=pendingHuntResult;
      pendingHuntResult=null;
      publishHunt(state);
    }
    for(let i=0;i<stars.length;i++){const star=stars[i].star;if(star.visible&&!reduced&&!paused&&!starPickup.has(i)){star.rotation.y+=dt*.9;star.position.y=1.35+groundHeight(STAR_POSITIONS[i].x,STAR_POSITIONS[i].z)-.28+Math.sin(decorativeTime*2+i)*.16;}}
    sailboat.update(decorativeTime);
    const entrance=routeDefersInteraction()?null:entranceAt(car);
    if(entrance!==near){near=entrance;onNearby(near);}
    canvas.dataset.heading=car.heading.toFixed(4);canvas.dataset.expression=companion.group.userData.expression;const reactionState=companion.getReaction();canvas.dataset.reaction=reactionState.phase;canvas.dataset.reactionKind=reactionState.kind??'';canvas.dataset.reactionAge=reactionState.age.toFixed(3);canvas.dataset.reactionYaw=reactionState.yaw.toFixed(3);canvas.dataset.reactionAmount=reactionState.amount.toFixed(3);
    if(remotePlayers){const peers=remotePlayers.diagnostics();canvas.dataset.remoteCount=String(peers.length);canvas.dataset.remotePlayers=JSON.stringify(peers);}
    if(settledGuide||wasGuideSettling!==guideIsSettling()||elapsed-lastHud>.12){lastHud=elapsed;onSpeed(seated?'sit':car.speed===0?0:walkSpeed);updateContext();const navigation=trail.update(car,elapsed,rig.navigationHeading(car));if(huntActive())starTrail.observe(navigation);else if(navigation)onNavigation({...navigation,following:guideWalkId===navigation.id});publishRoamingPosition();canvas.dataset.flowerContacts=String(activeFlowerContacts);canvas.dataset.hallLabels=hallIsland?JSON.stringify(hallIsland.labelDiagnostics()):'[]';canvas.dataset.cameraActors=JSON.stringify(rig.getState().actorAvoidance);canvas.dataset.sitting=String(seated);canvas.dataset.posture=seatMotion.get().phase;}
    // Exhibit selection follows this frame's position, including the frame that leaves the gallery.
    else if(inGalleryExhibitRange()||context?.id.startsWith('exhibit:'))updateContext();
    for(const model of Object.values(architecture))model.update(dt,reduced,paused);fountain.update(decorativeTime);naturalMaterials.update(decorativeTime,false);atmosphere.update(decorativeTime,reduced);outskirts.update(decorativeTime);expedition.update(decorativeTime,!huntActive()&&!seated);rig.setActors(remotePlayers?.getCameraActors()??[]);rig.update(dt,car);camera=rig.getCamera();companion.group.visible=rig.getState().mode!=='first';
    if(companion.group.visible&&!paused)companionShade.update(dt);
    contactShadow.update(car,car.seatFeet||companion.group.userData.footContacts,qualityControl.get()==='lite',seated);
    camera.updateMatrixWorld();
    if(refreshHUD){hudBoxes=hudElements.map(el=>el.getBoundingClientRect()).filter(b=>b.width&&b.height);lastHudLayout=elapsed;}
    const labelBoxes=[];
    const markedEntrance=drawGuideMarker(labelBoxes);
    const guideBox=markedEntrance?labelBoxes[0]:null;
    const orderedLabels=camera.isPerspectiveCamera?[...labels].sort((a,b)=>camera.position.distanceToSquared(a.position)-camera.position.distanceToSquared(b.position)):labels;
    for(const label of orderedLabels){
      if(markedEntrance&&label.key===markerTarget.place)label.el.style.visibility='hidden';
      else drawWorldLabel(label,labelBoxes,false,guideBox);
    }
    if(hallIsland)labelBoxes.push(...hallIsland.frameLabels(camera,width,height,hudBoxes,labelBoxes));
    remotePlayers?.frameLabels(camera,width,height,hudBoxes,labelBoxes);
    if(pendingSceneInteraction&&(reduced||sceneFeetPlanted()))finishSceneInteraction();
    qualityControl.setBackground(!document.hasFocus()&&!keys.size&&!touches.size&&!pointers.size&&Math.abs(car.speed)<.02&&!seatMotion.get().busy);
    const draw=displayCadence.shouldRender(time,{focused:document.hasFocus(),interactive:keys.size>0||touches.size>0||pointers.size>0||Math.abs(car.speed)>.02||seatMotion.get().busy,force:!canvas.dataset.ready||pendingCaptures.length>0});
    if(displayCadence.isLimited())frameQueue.resetTiming();
    if(!draw)return;
    if(!frameQueue.render(displayDt=>{qualityControl.update(car,displayDt,paused||displayCadence.isLimited());renderer.render(scene,camera);},{time,paused})){needsRender=true;return;}displayCadence.submitted(time);canvas.dataset.ready='true';readyResolve();if(pendingCaptures.length){const requests=pendingCaptures.splice(0);captureRenderedFrame(canvas,{signal:events.signal}).then(blob=>requests.forEach(p=>p.resolve(blob)),error=>requests.forEach(p=>p.reject(error)));}
    }catch(error){readyReject(error);dispose();onFailure('render-failed');}
  });
  await ready;if(disposed)throw new DOMException('Scene disposed','AbortError');
  try{if(getRequestedQuality()!==qualityControl.diagnostics().requested){await prepareInitialPreference();onProgress({phase:'first-frame'});renderer.render(scene,camera);if(disposed||!isCurrent())throw new DOMException('Cancelled','AbortError');}}catch(error){dispose();throw error;}
  qualityReady=true;
  function captureView(){return new Promise((resolve,reject)=>{
    if(disposed||signal?.aborted)return reject(new Error('Scene unavailable'));
    const started=performance.now();let settled=false;const finish=(error,blob)=>{if(settled)return;if(!error&&performance.now()-started>=5000)error=new Error('Capture timeout');settled=true;clearTimeout(timer);activeCaptures.delete(request);error?reject(error):resolve(blob);};
    const request={resolve:blob=>finish(null,blob),reject:error=>finish(error)},timer=setTimeout(()=>{const index=pendingCaptures.indexOf(request);if(index>=0)pendingCaptures.splice(index,1);request.reject(new Error('Capture timeout'));},5000);
    activeCaptures.add(request);if(qualityPreparing&&qualityFrame)qualityFrame.capture({signal:events.signal}).then(request.resolve,request.reject);else{pendingCaptures.push(request);needsRender=true;}
  });}
  return {greet,acknowledgeCollection:()=>{wake();return companion.react('collected');},setCoopRound:state=>{wake();coopRound?.sync(state);const active=coopRound?.active();hallIsland?.suspend(active);if(active){hallGuided=false;if(!coopGuided)trail.set(null,car);}else if(coopGuided){coopGuided=false;coopTarget='';trail.set(null,car);}},guideCoopRound:()=>{if(!coopRound?.target(car))return false;coopGuided=true;coopTarget='';wake();return true;},setRemotePlayers:state=>{wake();remotePlayers?.sync(state);},getRoamingPose,restoreRoamingPose,getHallPresencePoint:()=>({x:car.x,z:car.z,heading:car.heading,seatBlend:car.seatBlend||0}),setHallSpawn:point=>reset(point),waveSelf:()=>{wake();companion.pet();},setHallIslandState:state=>{wake();hallIsland?.sync(state);},guideHall:()=>{if(coopRound?.active()||!hallIsland?.snapshot().target)return false;hallGuided=true;hallTarget='';wake();return true;},getHallGame:()=>hallIsland?.snapshot()??null,setExpeditionState:state=>{needsRender=true;expedition.setState(state);},canCollectStamp:id=>!seated&&!seatMotion.get().busy&&expedition.canCollect(id,car),claimStamp:id=>{if(seated||seatMotion.get().busy||!expedition.canCollect(id,car))return false;expedition.collect(id);updateContext();needsRender=true;return true;},getDiagnostics:()=>({release:RELEASE,grass:{...scene.getObjectByName('meadow-grass-blades')?.userData.grass,visible:scene.getObjectByName('meadow-grass-blades')?.count??0},flowerContacts:flowerMeadows.diagnostics(),companion:{expression:companion.group.userData.expression,reaction:companion.getReaction(),sunVisibility:companionShade.visibility()},contactShadow:contactShadow.diagnostics(),coop:coopRound?.snapshot()??null,hall:hallIsland?.snapshot()??null,hallLabels:hallIsland?.labelDiagnostics()??[],remotePlayers:remotePlayers?.diagnostics()??[],assets:assets.diagnostics(),preparation,qualityPreparation:qualityPreparation.diagnostics(),cooperation:{...cooperation.diagnostics(),yielding:cooperativeYielding,skippedRenderCallbacks:cooperativeFrames},player:{x:car.x,z:car.z,heading:car.heading,posture:seatMotion.get().phase},reducedMotion:getReducedMotion(),quality:qualityControl.diagnostics(),render:{calls:renderer.info.render.calls,triangles:renderer.info.render.triangles},gpuQueue:frameQueue.diagnostics(),displayCadence:displayCadence.diagnostics(),memory:{...renderer.info.memory},viewport:{width,height,pixelRatio:renderer.getPixelRatio()},camera:rig.getState().mode,cameraState:rig.getState()}),dispose,reset,clearInput,startHunt,stopHunt,snapshotHunt,resumeHunt,toggleHuntGuide,setView:mode=>{wake();rig.setMode(mode)},setQuality:mode=>{wake();return qualityControl.set(mode)},setRouteTarget,arrivedAtRoute,startRouteWalk,stopRouteWalk,interact,captureView};
}
