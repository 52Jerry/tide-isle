import test from 'node:test';
import assert from 'node:assert/strict';
import {createVehicle,isBlocked,PLAYER_RADIUS,stepPointWalk,stepVehicle} from '../dist/vehicle.mjs';
import {findWalkRoute} from '../dist/walk-trail.js';

const horizontalWall=[{x:0,z:0,w:20,d:1}];
const verticalWall=[{x:0,z:0,w:1,d:20}];

test('point walking follows cleared corners and settles on the chosen ground at desktop frame rates',()=>{
 const obstacle=[{x:-2,z:7.05,w:.7,d:1.1}],target={x:.5,z:7.05};
 for(const hz of [30,60,144]){
  const car=createVehicle(),route=findWalkRoute({...car},target,obstacle).slice(1);
  assert.ok(route.length>1);
  for(let i=0;route.length&&i<12*hz;i++){
   const {x,z}=car,result=stepPointWalk(car,route[0],1/hz,obstacle,route[1]);
   assert.notEqual(result,'blocked');
   assert.ok(Math.hypot(x-car.x,z-car.z)<1.75/hz);
   assert.equal(isBlocked(car.x,car.z,obstacle),false);
   if(result==='arrived')route.shift();
  }
  assert.equal(route.length,0);
  assert.ok(Math.hypot(car.x-target.x,car.z-target.z)<.05);
  assert.equal(car.speed,0);
 }
});

test('a double-click route keeps pace through gentle waypoints and stops before sharp turns',()=>{
 const turnPoint={x:0,z:3};
 for(const hz of [30,60,144])for(const angle of [.3,Math.PI/2]){
  const dt=1/hz,car={x:0,z:0,heading:0,speed:0,turnRate:0};
  const end={x:2*Math.sin(angle),z:3+2*Math.cos(angle)};
  let arrived=false;
  for(let frame=0;frame<hz*8;frame++){
   if(stepPointWalk(car,turnPoint,dt,[],end)==='arrived'){arrived=true;break;}
  }
  assert.ok(arrived);
  assert.deepEqual({x:car.x,z:car.z},turnPoint);
  const gentle=angle<1;
  if(gentle)assert.ok(car.speed>1.2);
  else assert.equal(car.speed,0);
  stepPointWalk(car,end,dt,[]);
  if(gentle)assert.ok(Math.hypot(car.x,car.z-3)>1.2*dt);
  else assert.deepEqual({x:car.x,z:car.z},turnPoint);
  let measuredBraking=false;
  arrived=false;
  for(let frame=0;frame<hz*8;frame++){
   if(stepPointWalk(car,end,dt,[])==='arrived'){arrived=true;break;}
   if(Math.hypot(car.x-end.x,car.z-end.z)<.14&&car.speed<1.35)measuredBraking=true;
  }
  assert.ok(measuredBraking&&arrived);
  assert.deepEqual({x:car.x,z:car.z},end);
  assert.equal(car.speed,0);
 }
});

test('a point behind the avatar starts with a turn and a blocked point stops motion',()=>{
 const car=createVehicle(),origin={x:car.x,z:car.z};
 stepPointWalk(car,{x:car.x-3,z:car.z},1/60,[]);
 assert.deepEqual({x:car.x,z:car.z},origin);
 assert.notEqual(car.turnRate,0);
 Object.assign(car,createVehicle());
 const obstacle=[{x:-3,z:7.05,r:.25}];
 let result;
 for(let i=0;i<120&&result!=='blocked';i++)result=stepPointWalk(car,{x:0,z:7.05},1/60,obstacle);
 assert.equal(result,'blocked');
 assert.equal(car.speed,0);
 assert.equal(isBlocked(car.x,car.z,obstacle),false);
});

test('a diagonal step keeps the same travel along either wall at desktop frame rates',()=>{
 for(const hz of [30,60,144]){
  const cases=[
   {wall:horizontalWall,car:{x:0,z:1.28,heading:Math.PI*.75,speed:1.8},along:'x',across:'z'},
   {wall:verticalWall,car:{x:1.28,z:0,heading:-Math.PI*.25,speed:1.8},along:'z',across:'x'},
  ];
  for(const {wall,car,along,across} of cases){
   for(let frame=0;frame<hz;frame++){
    stepVehicle(car,{forward:true},1/hz,wall);
    assert.equal(isBlocked(car.x,car.z,wall),false);
   }
   assert.ok(Math.abs(car[along]-1.8/Math.sqrt(2))<1e-9,`wall travel at ${hz} Hz was ${car[along]}`);
   assert.ok(car[across]>=1.26&&car[across]<=1.28);
  }
 }
});

test('head-on contact stops and walking away responds in either direction',()=>{
 const boundary=.5+PLAYER_RADIUS,dt=1/60;
 const car={x:0,z:boundary,heading:Math.PI,speed:1.8};
 for(let frame=0;frame<60;frame++){
  stepVehicle(car,{forward:true},dt,horizontalWall);
  assert.equal(car.speed,0,'blocked motion must stop rather than coast or rebound');
  assert.equal(car.z,boundary);
  assert.equal(car.x,0);
 }
 for(let frame=0;frame<31;frame++)stepVehicle(car,{back:true},dt,horizontalWall);
 assert.ok(car.z>boundary+.35&&car.speed<0);
});

test('left and right keep their facing direction through a forward-to-backward change',()=>{
 for(const [input,sign] of [[{left:true},1],[{right:true},-1]]){
  const car={x:0,z:0,heading:0,speed:1};
  for(let frame=0;frame<40;frame++){
   const before=car.heading;
   stepVehicle(car,{back:true,...input},1/60);
   assert.ok((car.heading-before)*sign>0);
  }
  assert.ok(car.speed<0);
 }
});

test('keyboard turns ease in and stop within three degrees at desktop frame rates',()=>{
 const endings=[];
 for(const hz of [30,60,144]){
  const car={x:0,z:0,heading:0,speed:0},dt=1/hz;
  stepVehicle(car,{left:true},dt);
  assert.ok(car.turnRate>0&&car.turnRate<1);
  for(let frame=1;frame<hz;frame++)stepVehicle(car,{left:true},dt);
  assert.ok(car.turnRate>2);
  const released=car.heading;
  for(let frame=0;frame<hz;frame++)stepVehicle(car,{},dt);
  assert.ok(car.heading>released&&car.heading-released<Math.PI/60);
  assert.equal(car.turnRate,0);
  assert.equal(car.x,0);
  assert.equal(car.z,0);
  endings.push(car.heading);
 }
 assert.ok(Math.max(...endings)-Math.min(...endings)<.0001);
});

test('the shore and a rounded obstacle keep their collision boundary during a glancing step',()=>{
 const circle=[{x:0,z:0,r:1.5}];
 for(const {car,obstacles} of [
  {car:{x:1.62,z:1.62,heading:3.55,speed:1.8},obstacles:circle},
  {car:{x:23.8,z:7.2,heading:.96,speed:1.8},obstacles:[]},
 ]){
  let travel=0,touched=false;
  for(let frame=0;frame<120;frame++){
   const {x,z}=car;
   touched||=isBlocked(x+Math.sin(car.heading)*.03,z+Math.cos(car.heading)*.03,obstacles);
   stepVehicle(car,{forward:true},1/60,obstacles);
   assert.equal(isBlocked(car.x,car.z,obstacles),false);
   assert.ok((car.x-x)*Math.sin(car.heading)+(car.z-z)*Math.cos(car.heading)>=0);
   travel+=Math.hypot(car.x-x,car.z-z);
  }
  assert.ok(touched&&travel>.5,`expected a glancing pass, moved ${travel}`);
 }
});
