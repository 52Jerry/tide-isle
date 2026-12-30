import test from 'node:test';import assert from 'node:assert/strict';
import {createStarHunt,STAR_POSITIONS} from '../dist/star-hunt.mjs';
import {createFootsteps} from '../dist/companion-footsteps.js';
import {createWalkTrail,findWalkRoute} from '../dist/walk-trail.js';
import {OrthographicCamera,Scene} from '../dist/vendor/three.module.js';
import {createCameraRig} from '../dist/camera-rig.js';
import {releaseSceneResources} from '../dist/scene-resources.js';
import {ARCHITECTURE,entranceAt} from '../dist/architecture-spec.mjs';
import {createExpeditionMarkers} from '../dist/expedition-world.js';
import {memoryArrowTarget} from '../dist/games.js';

test('memory arrows stay in their row or reach an available card in the next row',()=>{
 const target=(index,key,cards)=>memoryArrowTarget(index,key,8,next=>cards.includes(next));
 assert.equal(target(0,'ArrowRight',[0,2,4]),2);
 assert.equal(target(3,'ArrowRight',[3,4]),3);
 assert.equal(target(5,'ArrowLeft',[2,5]),5);
 assert.equal(target(2,'ArrowDown',[2,5,6,7]),6);
 assert.equal(target(2,'ArrowDown',[2,5,7]),5);
 assert.equal(target(5,'ArrowUp',[2,5]),2);
 assert.equal(target(5,'ArrowDown',[2,5]),5);
 assert.equal(target(2,'ArrowDown',[]),2);
});

test('a valid position just outside the collision boundary can still obtain a route',()=>{
 const obstacles=[{x:0,z:0,w:2,d:6},{x:8,z:0,r:1}];
 for(const [start,end]of[[{x:1.7605,z:0},{x:4,z:0}],[{x:8,z:1.7605},{x:8,z:4}],[{x:-4,z:3.76},{x:4,z:3.76}]]){
  assert.equal(isBlocked(start.x,start.z,obstacles),false);const route=findWalkRoute(start,end,obstacles);assert.ok(route.length>=2,JSON.stringify(start));
  for(let j=1;j<route.length;j++)for(let t=0;t<=1;t+=.01)assert.equal(isBlocked(route[j-1].x+(route[j].x-route[j-1].x)*t,route[j-1].z+(route[j].z-route[j-1].z)*t,obstacles),false);
 }
});
import {isBlocked,stepPointWalk} from '../dist/vehicle.mjs';
test('star hunt finishes once and never collects the same star twice',()=>{const hunt=createStarHunt();hunt.start();for(const position of STAR_POSITIONS)hunt.step(position,.5);const result=hunt.snapshot();assert.equal(result.count,8);assert.equal(result.finished,true);assert.equal(result.running,false);hunt.step(STAR_POSITIONS[0],10);assert.equal(hunt.snapshot().seconds,result.seconds);hunt.start();assert.equal(hunt.snapshot().count,0);});
test('the walking route bends around a wall with no segment through the collision margin',()=>{const obstacles=[{x:0,z:0,w:2,d:6}],route=findWalkRoute({x:-4,z:0},{x:4,z:0},obstacles);assert.ok(route.length>2);for(let j=1;j<route.length;j++){const a=route[j-1],b=route[j],n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.03);for(let i=0;i<=n;i++)assert.equal(isBlocked(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,obstacles),false);}});
test('the walk controller clears an obstacle between two otherwise free grid points',()=>{
 const obstacles=[{x:.25,z:.795,r:.05}],walker={x:-2,z:0,heading:Math.PI/2,speed:0},goal={x:2,z:0};
 assert.equal(isBlocked(0,0,obstacles),false);
 assert.equal(isBlocked(.5,0,obstacles),false);
 assert.equal(isBlocked(.25,0,obstacles),true);
 const route=findWalkRoute(walker,goal,obstacles);
 let leg=1;
 assert.ok(route.length>=3);
 for(let frame=0;frame<600&&leg<route.length;frame++){
  const step=stepPointWalk(walker,route[leg],1/60,obstacles,route[leg+1]);
  assert.notEqual(step,'blocked');
  if(step==='arrived')leg++;
 }
 assert.equal(leg,route.length);
 assert.deepEqual({x:walker.x,z:walker.z},goal);
});

test('the displayed trail issues a fresh route only for its current destination',t=>{
 const scene=new Scene(),trail=createWalkTrail(scene,[],()=>.34);
 t.after(()=>releaseSceneResources([scene]));
 const start={x:0,z:0,heading:Math.PI/2},latest={x:2,z:0},target={x:8,z:0,id:'map:work'};
 assert.deepEqual(trail.routeFrom(latest,target.id),[]);
 assert.equal(trail.set(target,start),true);
 assert.deepEqual(trail.routeFrom(latest,'about'),[]);
 const before=trail.update(start,0),route=trail.routeFrom(latest,target.id);
 assert.deepEqual(route,[latest,{x:target.x,z:target.z}]);
 route[0].x=-4;route.at(-1).x=-8;
 assert.deepEqual(trail.update(start,0),before);
 assert.deepEqual(latest,{x:2,z:0});
 trail.set(null,start);
 assert.deepEqual(trail.routeFrom(latest,target.id),[]);
});

test('a planted foot keeps its world contact while the body advances',()=>{const planner=createFootsteps();let previous=null,checks=0;for(let i=0;i<120;i++){const state=planner.step(1/60,.025,{x:0,z:i*.025,heading:0,speed:1.5});if(previous)state.feet.forEach((foot,j)=>{const before=previous.feet[j];if(foot.planted&&before.planted){assert.ok(Math.hypot(foot.worldX-before.worldX,foot.worldZ-before.worldZ)<1e-8);checks++;}});previous=structuredClone(state);}assert.ok(checks>40);});

test('the live compass points along the blue path, advancing from one bend to the next',t=>{
 const scene=new Scene();
 t.after(()=>releaseSceneResources([scene]));
 const wall=[{x:0,z:0,w:2,d:6}];
 const player={x:-4,z:0,heading:Math.PI/2},target={x:4,z:0,id:'work'};
 const trail=createWalkTrail(scene,wall,()=>.3);
 const path=findWalkRoute(player,target,wall);
 assert.ok(path.length>2);
 assert.equal(trail.set(target,player),true);
 const initial=trail.update(player,0);
 const direction=(from,to)=>{
  const delta=Math.atan2(to.x-from.x,to.z-from.z)-player.heading;
  return Math.atan2(Math.sin(delta),Math.cos(delta));
 };
 assert.ok(Math.abs(initial.bearing-direction(player,path[1]))<1e-8);
 assert.ok(Math.abs(initial.bearing)>.45);
 assert.ok(initial.remainingDistance>initial.distance+1);
 assert.equal(initial.arrived,false);
 const atBend={...path[1],heading:player.heading};
 const nextPath=findWalkRoute(atBend,target,wall);
 const next=trail.update(atBend,2);
 assert.ok(Math.abs(next.bearing-direction(atBend,nextPath[1]))<1e-8);
 assert.ok(next.remainingDistance<initial.remainingDistance);
 assert.equal(trail.update({...target,heading:player.heading},4).arrived,true);
});

test('first-person navigation follows the view through a turn and keyboard takeover',t=>{
 const scene=new Scene();
 t.after(()=>releaseSceneResources([scene]));
 const player={x:0,z:0,heading:Math.PI/2},target={x:8,z:0,id:'garden'};
 const rig=createCameraRig({camera:new OrthographicCamera(),initial:player});
 const trail=createWalkTrail(scene,[],()=>.3);
 assert.equal(trail.set(target,player),true);
 rig.setMode('first');
 rig.rotate(-Math.PI/.01,0);
 const before=trail.update(player,0);
 const looked=trail.update(player,0,rig.navigationHeading(player));
 assert.equal(before.bearing,0);
 assert.ok(Math.abs(looked.bearing+Math.PI/2)<1e-8);
 assert.equal(looked.remainingDistance,before.remainingDistance);
 assert.equal(looked.arrived,false);
 rig.orientMovement(player,true);
 assert.equal(rig.snapshotLook().yaw,0);
 assert.equal(trail.update(player,0,rig.navigationHeading(player)).bearing,looked.bearing);
 rig.setMode('third');
 rig.rotate(120,0);
 assert.equal(rig.navigationHeading(player),player.heading);
});

test('a destination nearby across a thin wall is not treated as reached',t=>{
 const scene=new Scene();
 t.after(()=>releaseSceneResources([scene]));
 const player={x:-.78,z:0,heading:Math.PI/2},target={x:.78,z:0,id:'about'};
 const trail=createWalkTrail(scene,[{x:0,z:0,w:.02,d:2}],()=>.3);
 trail.set(target,player);
 const navigation=trail.update(player,1);
 assert.ok(navigation.distance<1.6,'the destination is close in a straight line');
 assert.equal(navigation.arrived,false);
 assert.equal(trail.arrivedAt(player,'about'),false);
 assert.ok(navigation.remainingDistance>navigation.distance+1);
});

test('entrance prompts and wind stamps use the six planned approaches',t=>{
 const scene=new Scene(),previousDocument=globalThis.document,previousPath=globalThis.Path2D;
 t.after(()=>releaseSceneResources([scene]));
 globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>{}})})};
 globalThis.Path2D=class {};
 let expedition;
 try{expedition=createExpeditionMarkers({scene,pickables:[],height:()=>.34});}
 finally{globalThis.document=previousDocument;globalThis.Path2D=previousPath;}
 for(const [key,{entry}] of Object.entries(ARCHITECTURE)){
  assert.equal(entranceAt(entry),key);
  assert.equal(expedition.nearest(entry)?.id,key);
  assert.equal(expedition.canCollect(key,entry),true);
 }
 const insideGarden={x:5.7,z:2.55},justOutsideGallery={x:5.25,z:1.35};
 assert.equal(entranceAt(insideGarden),null);
 assert.equal(entranceAt(justOutsideGallery),null);
 assert.equal(expedition.nearest(justOutsideGallery),null);
 assert.equal(expedition.canCollect('work',justOutsideGallery),false);
 assert.equal(expedition.canCollect('work',ARCHITECTURE.garden.entry),false);
});

test('only the current destination is actionable within its exact entrance',t=>{
 const scene=new Scene(),entry=ARCHITECTURE.garden.entry;
 t.after(()=>releaseSceneResources([scene]));
 const trail=createWalkTrail(scene,[],()=>.34);
 const outside={x:entry.x+1.4,z:entry.z};
 trail.set({...entry,id:'game:garden',place:'garden'},outside);
 assert.equal(trail.arrivedAt(outside,'game:garden'),false);
 assert.equal(trail.arrivedAt(entry,'game:garden'),true);
 assert.equal(trail.arrivedAt(entry,'map:garden'),false);
 trail.set({...entry,id:'map:garden',place:'garden'},entry);
 assert.equal(trail.arrivedAt(entry,'game:garden'),false);
 assert.equal(trail.arrivedAt(entry,'map:garden'),true);
 trail.set(null,entry);
 assert.equal(trail.arrivedAt(entry,'map:garden'),false);
});
test('a landmark route reports arrival once the walker enters its approach',t=>{
 const scene=new Scene(),side={x:6.72,z:-.45,heading:-Math.PI/2};
 t.after(()=>releaseSceneResources([scene]));
 const route=createWalkTrail(scene,[],()=>.34),entry=ARCHITECTURE.work.entry;
 route.set({...entry,id:'stamp:work',place:'work'},side);
 const outside=route.update(side,0);
 assert.equal(outside.pathAvailable,true);
 assert.ok(outside.distance<1.6);
 assert.equal(outside.arrived,false);
 assert.equal(route.update({...side,x:6.3},1).arrived,true);
});
