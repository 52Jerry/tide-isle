import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';
import {addConnections,keepsPlantingClear,walkSurfaceHeight} from '../dist/island-circulation.js';
import {addTerrain,terrainHeight} from '../dist/natural-world.js';
import {ARCHITECTURE,CONNECTORS,COAST_ROADSIDE_LAMPS,modelObstacles} from '../dist/architecture-spec.mjs';
import {addMainRoads,innerPavingSouthEdge,mainPavingContains,PAVING_TOP} from '../dist/paving-network.js';
import {isBlocked} from '../dist/vehicle.mjs';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {createCompanion} from '../dist/companion-model.js';
import {createFootsteps} from '../dist/companion-footsteps.js';
import {architectureMaterials,createLandmark} from '../dist/landmark-models.js';
import {createFoundationGeometry,foundationOutline,foundationPavingCutouts,galleryFoundationOutline,gardenFoundationFrontZ} from '../dist/foundation-surfaces.js';
import {addPavingEdges} from '../dist/paving-edges.js';
import {createFurnitureSurface} from '../dist/street-furniture.js';

function fixture(t){const scene=new T.Scene();addConnections(scene,new T.MeshBasicMaterial());scene.updateMatrixWorld(true);t.after(()=>releaseSceneResources([scene]));return scene;}

test('furniture ground samples match the visible terrain and paving without raycasting the terrain',t=>{
 const scene=new T.Scene(),soil=new T.MeshStandardMaterial(),sand=new T.MeshStandardMaterial(),paving=new T.MeshStandardMaterial();
 t.after(()=>releaseSceneResources([scene]));
 const terrain=addTerrain({scene,material:color=>color===1?soil:sand,C:{ground:1,sand:2}});
 addMainRoads(scene,paving);
 const reference=createFurnitureSurface(scene,{paving});
 const accelerated=createFurnitureSurface(scene,{paving,terrain});
 const points=[...COAST_ROADSIDE_LAMPS,[2.3,4.4],[-5.3,3.25],[18.2,2.8],[9.1,7.6],[-12.3,5.3]];
 const expected=points.flatMap(([x,z])=>[-.055,0,.055].map(offset=>[x+offset,z,reference(x+offset,z)]));
 terrain.raycast=()=>assert.fail('furniture ray should only query built surfaces');
 for(const [x,z,height] of expected)assert.ok(Math.abs(accelerated(x,z)-height)<1e-6,`support changed at ${x}, ${z}`);
});

test('gallery pavement only loses coplanar covered faces and the foundation still receives the walk ray',t=>{
 const baseline=new T.Scene(),candidate=new T.Scene(),paving=new T.MeshBasicMaterial();
 const outline=galleryFoundationOutline();
 const before=[...addMainRoads(baseline,paving),...addConnections(baseline,paving)];
 const after=[...addMainRoads(candidate,paving,{inner:[outline]}),...addConnections(candidate,paving,{work:outline})];
 const spec=ARCHITECTURE.work,previous=globalThis.document;
 let gallery;
 try{
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
  gallery=createLandmark('work',architectureMaterials(null,{})).group;
 }finally{
  if(previous===undefined)delete globalThis.document;
  else globalThis.document=previous;
 }
 const floor=gallery.getObjectByName('gallery-foundation-floor');
 gallery.position.set(spec.x,0,spec.z);candidate.add(gallery);
 const curb=addPavingEdges(candidate,after,paving,terrainHeight,walkSurfaceHeight);
 baseline.updateMatrixWorld(true);candidate.updateMatrixWorld(true);
 t.after(()=>releaseSceneResources([baseline,candidate]));
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 function hits(meshes,x,z){
  ray.set(new T.Vector3(x,2,z),down);
  return ray.intersectObjects(meshes,false);
 }
 const covered=[[6.187,-5.513],[7.529,-5.250],[7.693,-4.671],[5.610,-1.655],[5.464,-1.703]];
 for(const [x,z]of covered){
  assert.ok(hits(before,x,z).some(hit=>Math.abs(hit.point.y-PAVING_TOP)<1e-6));
  assert.equal(hits(after,x,z).length,0);
  assert.ok(Math.abs(hits([floor],x,z)[0].point.y-walkSurfaceHeight(x,z))<1e-6);
  assert.ok(Math.abs(walkSurfaceHeight(x,z)-PAVING_TOP)<1e-6);
 }
 for(const [x,z]of [[5.25,-.95],[5.25,-6.9],[9,-4.9],[20.5,1.95]]){
  const signature=meshes=>hits(meshes,x,z).map(hit=>[hit.object.name,hit.point.y.toFixed(5)]);
  assert.ok(signature(before).length);
  assert.deepEqual(signature(after),signature(before));
 }
 for(let step=0;step<=40;step++){
  const x=spec.entry.x,z=-1.85+step*.026;
  const nearest=hits([...after,floor],x,z)[0];
  assert.ok(nearest&&Math.abs(nearest.point.y-PAVING_TOP)<1e-6,`walk ray crosses the gallery threshold at ${x}, ${z}`);
  assert.ok(Math.abs(walkSurfaceHeight(x,z)-PAVING_TOP)<1e-6);
  assert.equal(isBlocked(x,z,modelObstacles('work')),false);
 }
 const curbPosition=curb.geometry.attributes.position;
 for(let i=0;i<curbPosition.count;i++){
  const x=curbPosition.getX(i),z=curbPosition.getZ(i);
  const indoors=outline.every(([ax,az],j)=>{
   const [bx,bz]=outline[(j+1)%outline.length];
   return ((bx-ax)*(z-az)-(bz-az)*(x-ax))/Math.hypot(bx-ax,bz-az)>.003;
  });
  assert.equal(indoors,false,'an exposed paving wall must not be drawn inside the gallery cap');
 }
});

test('the garden foundation replaces the overlapping inner road without gaps or shifted tiles',t=>{
 const baseline=new T.Scene(),candidate=new T.Scene(),paving=new T.MeshBasicMaterial();
 const galleryOutline=galleryFoundationOutline(),outline=foundationOutline('garden');
 const before=addMainRoads(baseline,paving,{inner:[galleryOutline]});
 const after=addMainRoads(candidate,paving,{inner:[galleryOutline,outline]});
 const connectors=addConnections(candidate,paving,{work:galleryOutline});
 const apron=connectors[CONNECTORS.findIndex(path=>path.key==='garden')];
 const {x:gx,z:gz}=ARCHITECTURE.garden,previous=globalThis.document;
 let garden;
 try{
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
  garden=createLandmark('garden',architectureMaterials(null,{})).group;
 }finally{
  if(previous===undefined)delete globalThis.document;
  else globalThis.document=previous;
 }
 const floor=garden.getObjectByName('garden-foundation-floor');
 garden.position.set(gx,0,gz);candidate.add(garden);
 baseline.updateMatrixWorld(true);candidate.updateMatrixWorld(true);
 t.after(()=>releaseSceneResources([baseline,candidate]));
 assert.equal(after.length,before.length);
 const origin=new T.Vector3(),ray=new T.Raycaster(origin,new T.Vector3(0,-1,0));
 function hit(mesh,x,z){
  origin.set(x,2,z);
  return ray.intersectObject(mesh,false)[0];
 }
 let covered=0,exterior=0;
 for(let x=2.413;x<9.013;x+=.081)for(let z=1.631;z<8.631;z+=.081){
  const original=hit(before[0],x,z),clipped=hit(after[0],x,z);
  if(!original){assert.equal(clipped,undefined);continue;}
  const slab=hit(floor,x,z),level=slab&&Math.abs(slab.point.y-PAVING_TOP)<1e-7;
  if(level){
   covered++;
   assert.equal(clipped,undefined,'no road face across the flat garden foundation');
   assert.ok(Math.abs(walkSurfaceHeight(x,z)-slab.point.y)<1e-7);
  }else{
   exterior++;
   assert.ok(clipped&&clipped.point.distanceTo(original.point)<1e-7,'surrounding paving must stay at the same level and extent');
   assert.ok(clipped.uv.distanceTo(original.uv)<1e-6,'paving tile phase must stay aligned across clipped triangles');
  }
 }
 assert.ok(covered>1800&&exterior>400,`sample the interior (${covered}) and exterior (${exterior})`);
 for(const [x0,z0,x1,z1] of [[5.65,8.02,5.65,4.9],[2.25,6.65,5.05,6.65],[8.8,6.68,6.7,6.68]]){
  for(let step=0;step<=60;step++){
   const fraction=step/60,x=x0+(x1-x0)*fraction,z=z0+(z1-z0)*fraction;
   origin.set(x,2,z);
   const visible=ray.intersectObjects([floor,apron,after[0]],false)[0]?.point.y??terrainHeight(x,z);
   assert.ok(Math.abs(visible-walkSurfaceHeight(x,z))<1e-6,`continuous support at ${x}, ${z}`);
   assert.equal(isBlocked(x,z,modelObstacles('garden')),false);
  }
 }
});

test('remaining landmark slabs meet the approach paving at the level rim',t=>{
 const baseline=new T.Scene(),candidate=new T.Scene(),paving=new T.MeshBasicMaterial();
 const work=galleryFoundationOutline(),garden=foundationOutline('garden');
 const cutouts=foundationPavingCutouts();
 function install(scene,main,connectors){
  const routes=new Map(addMainRoads(scene,paving,main).map(road=>[road.name,road]));
  addConnections(scene,paving,connectors).forEach((path,i)=>routes.set(CONNECTORS[i].key,path));
  return routes;
 }
 const before=install(baseline,{inner:[work,garden]},{work});
 const after=install(candidate,cutouts.main,cutouts.connectors);
 t.after(()=>releaseSceneResources([baseline,candidate]));
 assert.equal(after.size,before.size);
 baseline.updateMatrixWorld(true);candidate.updateMatrixWorld(true);
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
 function hit(mesh,x,z){
  ray.ray.origin.set(x,2,z);
  return ray.intersectObject(mesh,false)[0];
 }
 for(const [place,roadIds] of [
  ['about',['main-paving-inner','about']],
  ['observatory',['main-paving-outer','main-paving-north']],
  ['lighthouse',['main-paving-outer','main-paving-east']],
  ['grove',['main-paving-outer','main-paving-west','grove']],
 ]){
  const {x:gx,z:gz,floor:{w,d,segments}}=ARCHITECTURE[place];
  const floor=new T.Mesh(createFoundationGeometry(place).translate(gx,0,gz),paving);
  candidate.add(floor);
  if(segments)assert.equal(foundationOutline(place).length,segments,'circular rim excludes the center fan and the closure duplicate');
  for(const roadId of roadIds){
   const original=before.get(roadId),clipped=after.get(roadId);
   assert.equal(clipped.material,original.material);
   assert.equal(clipped.castShadow,original.castShadow);
   assert.equal(clipped.receiveShadow,original.receiveShadow);
   let covered=0,exterior=0;
   for(let x=gx-w/2-1.16;x<gx+w/2+1.2;x+=.103){
    for(let z=gz-d/2-1.19;z<gz+d/2+1.2;z+=.103){
     const a=hit(original,x,z),b=hit(clipped,x,z);
     if(!a){assert.equal(b,undefined);continue;}
     const cap=hit(floor,x,z);
     const level=cap&&Math.abs(cap.point.y-PAVING_TOP)<1e-7&&Math.abs(a.point.y-PAVING_TOP)<1e-7;
     if(level){
      covered++;
      assert.equal(b,undefined,`${roadId} has a duplicate surface on the ${place} slab`);
      assert.ok(Math.abs(walkSurfaceHeight(x,z)-cap.point.y)<1e-7);
     }else{
      exterior++;
      assert.ok(b&&a.point.distanceTo(b.point)<1e-7,`${roadId} lost part of its adjoining edge at ${place}`);
      assert.ok(a.uv.distanceTo(b.uv)<1e-6,'the surrounding tile phase is continuous');
     }
    }
   }
   assert.ok(covered>8&&exterior>8,`tested both sides of ${roadId} at ${place}: ${covered} covered, ${exterior} exterior`);
  }
 }
 const approach=before.get('lighthouse'),retained=after.get('lighthouse');
 assert.deepEqual(retained.geometry.index.array,approach.geometry.index.array);
 assert.deepEqual(retained.geometry.attributes.position.array,approach.geometry.attributes.position.array);
 assert.deepEqual(retained.geometry.attributes.uv.array,approach.geometry.attributes.uv.array);
 assert.equal(retained.material.polygonOffsetUnits,approach.material.polygonOffsetUnits);
});

test('the lighthouse approach joins the outer walk to a clear landing in front of its door',t=>{
 const scene=fixture(t),path=scene.getObjectByName('lighthouse-entrance-path');
 const spec=CONNECTORS.find(connector=>connector.key==='lighthouse'),entry=ARCHITECTURE.lighthouse.entry;
 const end=spec.points.at(-1),ray=new T.Raycaster();
 assert.ok(mainPavingContains(...end),'the approach must pick up the outer ring');
 const position=path.geometry.attributes.position,verticesPerRow=position.count/65;
 for(let i=position.count-verticesPerRow;i<position.count;i++){
  assert.ok(mainPavingContains(position.getX(i),position.getZ(i)),'both ends of the join must sit on paved ground');
 }
 assert.equal(path.material.polygonOffset,true);
 const obstacles=[...modelObstacles('lighthouse'),{x:18.2,z:2.8,w:.77,d:1.7},
  ...COAST_ROADSIDE_LAMPS.map(([x,z])=>({x,z,r:.075}))];
 for(let i=0;i<=24;i++){
  const t=i/24,x=entry.x+(end[0]-entry.x)*t,z=entry.z+(end[1]-entry.z)*t;
  assert.equal(isBlocked(x,z,obstacles),false,'the walkway centre must stay clear');
  ray.set(new T.Vector3(x,2,z),new T.Vector3(0,-1,0));
  const hit=ray.intersectObject(path)[0];
  assert.ok(hit,'the path must continuously cover the previously grassy gap');
  assert.ok(walkSurfaceHeight(x,z)>=hit.point.y-1e-6);
 }
 for(const [x,z] of COAST_ROADSIDE_LAMPS)assert.equal(mainPavingContains(x,z,.075),false);
});

test('entrance paving faces upward and stays above the visible hill at vertices and triangle interiors',t=>{
 const scene=fixture(t);assert.equal(scene.children.length,CONNECTORS.length);
 let hillSamples=0;
 for(const mesh of scene.children){
  const positions=mesh.geometry.attributes.position,normal=mesh.geometry.attributes.normal,index=mesh.geometry.index;
  for(let i=0;i<positions.count;i++){
   const ground=terrainHeight(positions.getX(i),positions.getZ(i));if(ground>.35)hillSamples++;
   assert.ok(positions.getY(i)>ground+.001,'paving is buried in the grass');
   assert.ok(normal.getY(i)>0,'the visible top of the path faces down');
  }
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),p=new T.Vector3();
  for(let i=0;i<index.count;i+=3){
   a.fromBufferAttribute(positions,index.getX(i));b.fromBufferAttribute(positions,index.getX(i+1));c.fromBufferAttribute(positions,index.getX(i+2));
   for(const [u,v,w]of[[1/3,1/3,1/3],[.5,.25,.25],[.25,.5,.25],[.25,.25,.5]]){
    p.copy(a).multiplyScalar(u).addScaledVector(b,v).addScaledVector(c,w);
    assert.ok(p.y>terrainHeight(p.x,p.z)+.001,'a path triangle cuts through the hill between its vertices');
   }
  }
 }
 assert.ok(hillSamples>0,'the original buried hill must be covered');
});

test('walking support agrees with visible front-face paving at the original uphill defect',t=>{
 const scene=fixture(t),ray=new T.Raycaster(),samples=[[-7.7899088859558105,1.8984315395355225],[-7.7,1.5],[-8,1.1]];
 for(const [x,z]of samples){
  ray.set(new T.Vector3(x,10,z),new T.Vector3(0,-1,0));const hit=ray.intersectObjects(scene.children)[0];assert.ok(hit,'the road must be visible from above');
  assert.ok(Math.abs(walkSurfaceHeight(x,z)-hit.point.y)<1e-6,'walking must use the actual drawn road surface without a separate offset');
 }
 // Broad coverage also includes tight bends and overlapping strip triangles.
 for(const mesh of scene.children){const pos=mesh.geometry.attributes.position,index=mesh.geometry.index;
  for(let i=0;i<index.count;i+=51){const a=new T.Vector3().fromBufferAttribute(pos,index.getX(i)),b=new T.Vector3().fromBufferAttribute(pos,index.getX(i+1)),c=new T.Vector3().fromBufferAttribute(pos,index.getX(i+2)),point=a.add(b).add(c).multiplyScalar(1/3);
   ray.set(new T.Vector3(point.x,10,point.z),new T.Vector3(0,-1,0));const hit=ray.intersectObjects(scene.children)[0];assert.ok(hit);assert.ok(walkSurfaceHeight(point.x,point.z)>=hit.point.y-1e-6,'the character would stand below visible paving');
  }
 }
});

test('walkable foundation corners and bevels support feet at the height of the rendered stone',t=>{
 const scene=fixture(t),mats=architectureMaterials(null,{}),floorMeshes=[];
 scene.add(...addMainRoads(scene,new T.MeshBasicMaterial()));
 const previous=globalThis.document;
 globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,key)=>o[key]||(()=>{})})})};
 try{
  for(const [key,{x,z}] of Object.entries(ARCHITECTURE)){
   const model=createLandmark(key,mats).group;
   model.position.set(x,0,z);
   const stone=new Set();
   model.traverse(node=>{
    if(!node.isMesh)return;
    if(node.material===mats.floor||node.material.name==='lighthouse-foundation-stone'){
     floorMeshes.push(node);stone.add(node.material);
    }
   });
   assert.equal(stone.size,1);
   if(key==='lighthouse'){
    const [localFloor]=stone,connector=scene.getObjectByName('lighthouse-entrance-path').material;
    assert.notEqual(localFloor,mats.floor);
    for(const material of [localFloor,connector]){
     assert.equal(material.polygonOffset,true);
     assert.equal(material.polygonOffsetFactor,0);
    }
    assert.ok(connector.polygonOffsetUnits<localFloor.polygonOffsetUnits);
    assert.ok(localFloor.polygonOffsetUnits<mats.floor.polygonOffsetUnits);
    assert.equal(localFloor.customProgramCacheKey(),mats.floor.customProgramCacheKey());
   }else assert.ok(stone.has(mats.floor));
   scene.add(model);
  }
 }finally{globalThis.document=previous;}
 scene.updateMatrixWorld(true);
 const furnitureHeight=createFurnitureSurface(scene,{floor:mats.floor});
 const [lampX,lampZ]=COAST_ROADSIDE_LAMPS[1];
 assert.ok(terrainHeight(lampX,lampZ)<PAVING_TOP-.03);
 assert.ok(Math.abs(furnitureHeight(lampX,lampZ)-PAVING_TOP)<1e-6,'the roadside lamp must receive the biased floor');
 const paving=scene.children.filter(mesh=>mesh.isMesh),ray=new T.Raycaster(),origin=new T.Vector3(),down=new T.Vector3(0,-1,0);
 function check(x,z){
  ray.set(origin.set(x,.345,z),down);
  const hit=ray.intersectObjects([...floorMeshes,...paving],false)[0];
  const visible=Math.max(terrainHeight(x,z),hit?.point.y??-Infinity);
  assert.ok(Math.abs(walkSurfaceHeight(x,z)-visible)<.000032,`support differs from the visible surface at ${x}, ${z}`);
  return visible;
 }
 assert.ok(check(2.84,2.28)>.33,'the original garden corner is walkable stone');
 assert.equal(keepsPlantingClear(2.84,2.28,.034),false,'a plant cannot stand in the visible stone corner');
 for(const [key,{x,z,floor}] of Object.entries(ARCHITECTURE)){
  const obstacles=modelObstacles(key);
  for(let i=0;i<36;i++){
   const angle=i*Math.PI/18;
   for(const offset of [-.09,-.035,0,.045]){
    const sx=x+Math.cos(angle)*(floor.w/2+offset),sz=z+Math.sin(angle)*(floor.d/2+offset);
    if(!isBlocked(sx,sz,obstacles)&&terrainHeight(sx,sz)<=.34)check(sx,sz);
   }
  }
 }
});

test('the ribbon paths keep their approved connector widths, endpoints and horizontal outline',t=>{
 const scene=fixture(t);
 scene.children.forEach((mesh,id)=>{
  const spec=CONNECTORS[id];if(spec.key==='garden')return;
  const curve=new T.CatmullRomCurve3(spec.points.map(([x,z])=>new T.Vector3(x,0,z))),pos=mesh.geometry.attributes.position;
  for(let i=0;i<=64;i++){const p=curve.getPoint(i/64),tangent=curve.getTangent(i/64),expected=[-1,1].map(side=>({x:p.x-tangent.z*side*spec.width/2,z:p.z+tangent.x*side*spec.width/2})),stride=pos.count/65;
   for(const [j,column]of [[0,0],[1,stride-1]]){const k=i*stride+column;assert.ok(Math.hypot(pos.getX(k)-expected[j].x,pos.getZ(k)-expected[j].z)<1e-6,'the approved plan outline moved');}
  }
 });
});

test('garden apron and inner road join at one level without duplicate paving faces',t=>{
 const scene=fixture(t),garden=scene.children[CONNECTORS.findIndex(path=>path.key==='garden')];
 const inner=addMainRoads(scene,garden.material)[0];
 const {x:gx,z:gz}=ARCHITECTURE.garden;
 const floor=new T.Mesh(createFoundationGeometry('garden').translate(gx,0,gz),garden.material);
 scene.add(floor);scene.updateMatrixWorld(true);
 const origin=new T.Vector3(),ray=new T.Raycaster(origin,new T.Vector3(0,-1,0));
 function faces(x,z){ray.ray.origin.set(x,2,z);return ray.intersectObjects([garden,inner]);}
 let gardenSamples=0,roadSamples=0;
 for(let x=4.311;x<6.756;x+=.025)for(let z=6.117;z<8.521;z+=.025){
  const hits=faces(x,z);
  assert.ok(hits.length<=1,'the paved garden has more than one top face');
  if(!hits.length)continue;
  assert.ok(Math.abs(walkSurfaceHeight(x,z)-hits[0].point.y)<1e-7,'walking and rendered height differ');
  if(hits[0].object===garden){
   gardenSamples++;
   const threshold=ray.intersectObject(floor)[0];
   assert.ok(!threshold||threshold.point.y<hits[0].point.y-1e-7,'the apron overlaps the level foundation face');
  }else roadSamples++;
 }
 assert.ok(gardenSamples>3000&&roadSamples>4400,'sample both sides of the join');
 const edge=innerPavingSouthEdge(4.467,6.705),frontZ=gardenFoundationFrontZ();
 for(let i=1;i<edge.length;i++){
  const [a,b]=[edge[i-1],edge[i]],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
  if(z<=frontZ+.001)continue;
  for(const [offset,expected] of [[-.001,inner],[.001,garden]]){
   const hits=faces(x,z+offset);
   assert.equal(hits.length,1,'no horizontal or vertical gap at the border');
   assert.equal(hits[0].object,expected);
   assert.ok(Math.abs(hits[0].point.y-PAVING_TOP)<1e-7);
  }
 }
 for(const x of [5.69,5.92,6.19,6.46,6.70]){
  ray.ray.origin.set(x,2,frontZ-.001);
  assert.ok(Math.abs(ray.intersectObject(floor)[0].point.y-PAVING_TOP)<1e-7);
  assert.equal(ray.intersectObject(garden).length,0);
  ray.ray.origin.set(x,2,frontZ+.001);
  assert.ok(Math.abs(ray.intersectObject(garden)[0].point.y-PAVING_TOP)<1e-7);
  const bevel=ray.intersectObject(floor)[0];
  assert.ok(!bevel||bevel.point.y<PAVING_TOP-1e-7);
 }
 const {entry}=ARCHITECTURE.garden,obstacles=modelObstacles('garden');
 for(let i=0;i<=32;i++){
  const x=entry.x,z=entry.z-.6+i*1.4/32;
  assert.equal(isBlocked(x,z,obstacles),false);
  assert.ok(Math.abs(walkSurfaceHeight(x,z)-PAVING_TOP)<1e-7,'the centre entrance remains level and paved');
 }
 const {position,uv}=garden.geometry.attributes;
 for(let i=0;i<position.count;i++){
  assert.equal(uv.getX(i),position.getX(i)/2);
  assert.equal(uv.getY(i),position.getZ(i)/2);
 }
});

test('the real character stays supported while approaching the cottage along its sloping entrance path',t=>{
 const curve=new T.CatmullRomCurve3(CONNECTORS[0].points.map(([x,z])=>new T.Vector3(x,0,z))),model=createCompanion({groundHeight:walkSurfaceHeight}),planner=createFootsteps({groundHeight:walkSurfaceHeight});
 t.after(()=>releaseSceneResources([model.group]));const ankles=[];model.group.traverse(n=>{if(n.name==='companion-ankle')ankles.push(n);});
 let previous=null,supports=0,maxSlide=0,maxHipStep=0,lastHip=null;
 for(let i=0;i<=480;i++){
  const u=1-.75*i/480,point=curve.getPoint(u),tangent=curve.getTangent(u),car={x:point.x,z:point.z,heading:Math.atan2(-tangent.x,-tangent.z),speed:.7},distance=previous?Math.hypot(car.x-previous.car.x,car.z-previous.car.z):0,state=planner.step(1/60,distance,car);
  model.group.position.set(car.x,walkSurfaceHeight(car.x,car.z)-.06,car.z);model.group.rotation.y=car.heading;model.update(1/60,distance,i/60,false,car);model.group.updateMatrixWorld(true);
  const actual=ankles.map(n=>new T.Vector3().setFromMatrixPosition(n.matrixWorld)),hip=model.group.position.y+model.group.getObjectByName('companion-pelvis').position.y;
  state.feet.forEach((foot,j)=>{if(foot.planted){supports++;assert.ok(actual[j].distanceTo(new T.Vector3(foot.surface.x,foot.surface.y,foot.surface.z))<1e-5);if(previous?.feet[j].planted)maxSlide=Math.max(maxSlide,actual[j].distanceTo(previous.actual[j]));}});
  if(lastHip!==null)maxHipStep=Math.max(maxHipStep,Math.abs(hip-lastHip));lastHip=hip;previous={car,feet:state.feet,actual};
 }
 assert.ok(supports>480);assert.ok(maxSlide<1e-5,`support foot slid ${maxSlide}`);assert.ok(maxHipStep<.03,`body height jumped ${maxHipStep}`);
});
