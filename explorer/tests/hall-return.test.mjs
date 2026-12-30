import test from 'node:test';
import assert from 'node:assert/strict';
import {rememberHallReturn,takeHallReturn,rememberRoundReload,takeRoundReload,rememberGuestScene,takeGuestScene} from '../dist/hall-return.mjs';

import {readMemoryRound} from '../dist/memory-round.mjs';
import {createRoutePuzzle,rotateTile,restoreRouteRound,puzzleStatus} from '../dist/route-puzzle.mjs';
import {createStarHunt,STAR_POSITIONS} from '../dist/star-hunt.mjs';

const pose = {x:-2.4,z:7.05,heading:1.25,view:'first',zoom:1.3};
const storage = () => {
  const entries = new Map();
  return {
    getItem: key => entries.get(key),
    setItem: (key,value) => entries.set(key,value),
    removeItem: key => entries.delete(key),
  };
};

test('returning from the hall restores the solo pose once', () => {
  const tab = storage();
  rememberHallReturn(tab,{...pose,speed:1.8});
  assert.deepEqual(takeHallReturn(tab,'?from=hall'),{pose,rounds:null});
  assert.equal(takeHallReturn(tab,'?from=hall'),null);
});

test('camera framing survives both hall return and refresh, alongside legacy poses',()=>{
  const tab=storage(),scope={entry:'/explore',workspace:null,generation:'legacy'};
  const composed={...pose,look:{yaw:-.67,pitch:.23}};
  rememberHallReturn(tab,composed,scope);
  assert.deepEqual(takeHallReturn(tab,'?from=hall',scope),{pose:composed,rounds:null});
  rememberRoundReload(tab,composed,null,scope);
  assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose:composed,rounds:null});
  for(const look of [{yaw:0,pitch:1},{yaw:null,pitch:0},{x:4,z:6,azimuth:0,elevation:.8}]){
    rememberHallReturn(tab,{...pose,look},scope);
    assert.deepEqual(takeHallReturn(tab,'?from=hall',scope),{pose,rounds:null});
  }
});

test('ordinary entries and a shared island do not consume the solo pose', () => {
  const tab = storage();
  rememberHallReturn(tab,pose);
  assert.equal(takeHallReturn(tab,''),null);
  assert.equal(takeHallReturn(tab,'?hall=friend&from=hall',{back:true}),null);
  assert.deepEqual(takeHallReturn(tab,'',{back:true}),{pose,rounds:null});
});

test('invalid destinations and zoom values clear a previous pose', () => {
  const tab = storage();
  for (const change of [
    {x:28},{z:20},{x:23,z:18},{heading:Infinity},{view:'rest'},{zoom:0},{zoom:2.6},
  ]) {
    rememberHallReturn(tab,pose);
    rememberHallReturn(tab,{...pose,...change});
    assert.equal(takeHallReturn(tab,'?from=hall'),null);
  }
  rememberHallReturn(tab,pose);
  rememberHallReturn(tab,null);
  assert.equal(takeHallReturn(tab,'?from=hall'),null);
});

test('a damaged record or unavailable browser storage falls back to the spawn', () => {
  const tab = storage();
  rememberHallReturn(tab,pose);
  const bad = {...tab,getItem:()=>'{"x":'};
  assert.equal(takeHallReturn(bad,'?from=hall'),null);
  assert.equal(takeHallReturn(tab,'?from=hall'),null);
  const denied = {getItem(){throw Error('denied');},setItem(){throw Error('denied');}};
  assert.doesNotThrow(()=>rememberHallReturn(denied,pose));
  assert.equal(takeHallReturn(denied,'?from=hall'),null);
  assert.equal(takeHallReturn(undefined,'?from=hall'),null);
});


const memory={deck:['fox','rabbit','whale','bird','fox','rabbit','whale','bird'],matched:[0,4],flipped:[6],moves:3};

test('the guest return keeps its own pose and round beside an account reload snapshot',()=>{
  const tab=storage(),scope={entry:'/explore.html',workspace:'account',generation:'account-save'};
  rememberGuestScene(tab,pose,{memory},'guest-save');
  rememberRoundReload(tab,pose,{route:{moves:2}},scope);
  assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose,rounds:{route:{moves:2}}});
  assert.deepEqual(takeGuestScene(tab,'guest-save'),{pose,rounds:{memory}});
  assert.equal(takeGuestScene(tab,'guest-save'),null);
  rememberGuestScene(tab,pose,null,'guest-save');
  assert.deepEqual(takeGuestScene(tab,'guest-save'),{pose,rounds:{}});
  rememberGuestScene(tab,pose,{memory},'guest-save');
  assert.equal(takeGuestScene(tab,'imported-guest-save'),null);
  assert.equal(takeGuestScene(tab,'guest-save'),null);
});

test('a reload snapshot is consumed once by the same entry, workspace and save generation',()=>{
  const tab=storage(),scope={entry:'/explore.html?puzzle=12345',workspace:'account',generation:'first'};
  const origin={x:1.5,z:6,heading:0,view:'third',zoom:1.49};
  const rounds={memory,hunt:{seconds:4.75,collected:[0],guide:false,origin}};
  for (const change of [
    {reload:false}, {entry:'/explore.html?puzzle=67890'}, {workspace:null}, {generation:'replacement'},
  ]) {
    rememberRoundReload(tab,pose,rounds,scope);
    assert.equal(takeRoundReload(tab,{...scope,reload:true,...change}),null);
    assert.equal(takeRoundReload(tab,{...scope,reload:true}),null);
  }
  rememberHallReturn(tab,pose);
  rememberRoundReload(tab,pose,rounds,scope);
  assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose,rounds});
  assert.equal(takeRoundReload(tab,{...scope,reload:true}),null);
  assert.deepEqual(takeHallReturn(tab,'?from=hall'),{pose,rounds:null});
});

test('an ordinary walk resumes once on reload without a game, in the same entry and workspace',()=>{
  const tab=storage(),scope={entry:'/explore.html',workspace:null,generation:'current'};
  for(const change of [{reload:false},{generation:'new-save'},{workspace:'account'},{entry:'/explore.html?puzzle=12345'}]){
    rememberRoundReload(tab,pose,null,scope);
    assert.equal(takeRoundReload(tab,{...scope,reload:true,...change}),null);
  }
  rememberRoundReload(tab,pose,null,scope);
  assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose,rounds:null});
  assert.equal(takeRoundReload(tab,{...scope,reload:true}),null);
});

test('same-tab reload keeps the chosen activity with the right save, and rejects an unknown activity',()=>{
 const tab=storage(),scope={entry:'/explore.html',workspace:'account',generation:'save'};
 for(const activity of ['memory','route','hunt','hub','roaming']){
  rememberRoundReload(tab,pose,{memory},scope,{activity});
  assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose,rounds:{memory},activity});
 }
 rememberRoundReload(tab,null,null,scope,{activity:'hub'});
 assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose:null,rounds:null,activity:'hub'});
 rememberRoundReload(tab,pose,{memory},scope,{activity:'account'});
 assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose,rounds:{memory}});
 rememberRoundReload(tab,pose,{memory},scope,{activity:'memory'});
 assert.equal(takeRoundReload(tab,{...scope,reload:true,generation:'other'}),null);
});

test('empty scenes clear the reload snapshot and invalid pose does not block the board',()=>{
  const tab=storage(),scope={entry:'/explore.html',workspace:null,generation:'legacy'};
  rememberRoundReload(tab,{...pose,zoom:0},{memory},scope);
  assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose:null,rounds:{memory}});
  rememberRoundReload(tab,pose,{memory},scope);
  rememberRoundReload(tab,null,null,scope);
  assert.equal(takeRoundReload(tab,{...scope,reload:true}),null);
});

test('a single same-tab return brings back the three rounds only for their own workspace',()=>{
  const tab=storage(),rounds={memory,route:{moves:2},hunt:{seconds:4.75,collected:[0],guide:false}};
  rememberHallReturn(tab,pose,{rounds,workspace:'account'});
  assert.equal(takeHallReturn(tab,'?hall=invited&from=hall',{workspace:'account'}),null);
  assert.deepEqual(takeHallReturn(tab,'?from=hall',{workspace:'account'}),{pose,rounds});
  assert.equal(takeHallReturn(tab,'?from=hall',{workspace:'account'}),null);
  rememberHallReturn(tab,pose,{rounds,workspace:'account'});
  assert.deepEqual(takeHallReturn(tab,'?from=hall'),{pose,rounds:null});
  rememberHallReturn(tab,null,{rounds});
  assert.deepEqual(takeHallReturn(tab,'?from=hall'),{pose:null,rounds});
});

test('previously stored plain poses still restore',()=>{
  const tab=storage();
  tab.setItem('blue-isle-hall-return-v1',JSON.stringify(pose));
  assert.deepEqual(takeHallReturn(tab,'?from=hall'),{pose,rounds:null});
});

test('a personal destination follows the hall return only for the same workspace and save generation',()=>{
 const tab=storage(),scope={workspace:'account',generation:'journey'},destination='observatory';
 for(const change of [{workspace:null},{generation:'new-journey'}]){
  rememberHallReturn(tab,pose,{...scope,destination});
  assert.deepEqual(takeHallReturn(tab,'?from=hall',{...scope,...change}),{pose,rounds:null});
 }
 rememberHallReturn(tab,pose,{...scope,destination});
 assert.equal(takeHallReturn(tab,'?hall=friend&from=hall',scope),null);
 assert.deepEqual(takeHallReturn(tab,'?from=hall',scope),{pose,rounds:null,destination});
 assert.equal(takeHallReturn(tab,'?from=hall',scope),null);
});

test('the hall return restores the active scene only in its original save',()=>{
 const tab=storage(),scope={workspace:'account',generation:'journey'};
 const rounds={memory,hunt:{seconds:4.75,collected:[0]}},destination='garden';
 for(const activity of ['hunt','hub','roaming']){
  rememberHallReturn(tab,pose,{...scope,rounds,destination,activity});
  assert.deepEqual(takeHallReturn(tab,'?from=hall',scope),{pose,rounds,destination,activity});
 }
 for(const change of [{generation:'replacement'},{workspace:'another-account'}]){
  rememberHallReturn(tab,pose,{...scope,rounds,destination,activity:'hunt'});
  assert.deepEqual(takeHallReturn(tab,'?from=hall',{...scope,...change}),{pose,rounds:null});
 }
});

test('a shared route returns on browser back and stays out of the ordinary island',()=>{
 const tab=storage(),scope={generation:'journey',puzzle:761};
 const rounds={memory,route:{moves:2},hunt:null};
 rememberHallReturn(tab,pose,{...scope,rounds,activity:'route'});
 assert.deepEqual(takeHallReturn(tab,'?puzzle=761',{...scope,back:true}),{pose,rounds,activity:'route'});
 for(const puzzle of [null,762]){
  rememberHallReturn(tab,pose,{...scope,rounds,activity:'route'});
  assert.deepEqual(takeHallReturn(tab,'?from=hall',{...scope,puzzle}),{
   pose,rounds:{memory,hunt:null},activity:'roaming',
  });
 }
});

test('an open result can restore without turning a completed board into a checkpoint',()=>{
 const tab=storage(),scope={entry:'/explore.html?puzzle=761',workspace:null,generation:'journey'};
 const solvedMemory={...memory,matched:[0,1,2,3,4,5,6,7],flipped:[],moves:4};
 assert.deepEqual(readMemoryRound(solvedMemory,{completed:true}),solvedMemory);
 assert.equal(readMemoryRound(solvedMemory),null);
 assert.equal(readMemoryRound(memory,{completed:true}),null);

 let board=createRoutePuzzle(761);
 for(const index of board.path){
  for(let turn=0;turn<4&&!puzzleStatus(board).won&&board.cells[index].mask!==board.cells[index].solutionMask;turn++)
   board=rotateTile(board,index);
 }
 assert.ok(puzzleStatus(board).won);
 const completed={seed:board.seed,masks:board.cells.map(cell=>cell.mask),moves:board.moves,focus:8};
 assert.deepEqual(restoreRouteRound(completed,{completed:true}),{state:board,focus:8});
 assert.equal(restoreRouteRound(completed),null);
 const result={game:'route',round:completed,next:'passport'};
 rememberRoundReload(tab,null,{result},scope,{activity:'result'});
 assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose:null,rounds:{result},activity:'result'});
 rememberRoundReload(tab,pose,{result},scope,{activity:'result'});
 assert.equal(takeRoundReload(tab,{...scope,reload:true,generation:'another-save'}),null);
 rememberRoundReload(tab,pose,{result},scope,{activity:'result'});
 assert.equal(takeRoundReload(tab,{...scope,reload:true,entry:'/explore.html'}),null);
 rememberHallReturn(tab,pose,{generation:scope.generation,puzzle:761,rounds:{result},activity:'result'});
 assert.deepEqual(takeHallReturn(tab,'?from=hall',{generation:scope.generation,puzzle:2}),{pose,rounds:null,activity:'roaming'});
});

test('reload and account-switch recovery carry only a valid landmark in their original save',()=>{
 const tab=storage(),scope={entry:'/explore.html',workspace:null,generation:'guest-journey'};
 for(const destination of ['constructor','map:garden','unknown',{id:'garden'}]){
  rememberRoundReload(tab,null,null,scope,{destination});
  assert.equal(takeRoundReload(tab,{...scope,reload:true}),null);
 }
 rememberRoundReload(tab,pose,null,scope,{destination:'garden'});
 assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose,rounds:null,destination:'garden'});
 rememberGuestScene(tab,pose,null,scope.generation,'lighthouse');
 assert.equal(takeGuestScene(tab,'different-guest-save'),null);
 rememberGuestScene(tab,pose,null,scope.generation,'lighthouse');
 assert.deepEqual(takeGuestScene(tab,scope.generation),{pose,rounds:{},destination:'lighthouse'});
});

test('a game venue destination survives reload and hall return only in the same save',()=>{
 const tab=storage(),scope={entry:'/explore.html',workspace:'visitor-a',generation:'game-session'};
 for(const dest of ['game:garden','game:grove','game:observatory']){
  rememberRoundReload(tab,pose,null,scope,{destination:dest});
  assert.deepEqual(takeRoundReload(tab,{...scope,reload:true}),{pose,rounds:null,destination:dest});
  rememberHallReturn(tab,pose,{...scope,destination:dest});
  assert.deepEqual(takeHallReturn(tab,'?from=hall',scope),{pose,rounds:null,destination:dest});
  rememberRoundReload(tab,pose,null,scope,{destination:dest});
  assert.equal(takeRoundReload(tab,{...scope,generation:'changed-save',reload:true}),null);
 }
 for(const dest of ['game:work','game:constructor','game:','game:__proto__','game:map:garden']){
  rememberRoundReload(tab,null,null,scope,{destination:dest});
  assert.equal(takeRoundReload(tab,{...scope,reload:true}),null);
 }
});
test('memory keeps a single revealed card and rejects inconsistent matches or move counts',()=>{
  assert.deepEqual(readMemoryRound(memory),memory);
  for(const changes of [
    {matched:[0,1]},{matched:[0,4,6,6]},{flipped:[0]},
    {deck:Array(8).fill('fox')},{moves:0},{flipped:[3,6]},
  ])assert.equal(readMemoryRound({...memory,...changes}),null);
});

test('a map resumes at its saved rotations and keyboard cell without a new seed',()=>{
  const board=rotateTile(rotateTile(createRoutePuzzle(761),4),11);
  const saved={seed:board.seed,masks:board.cells.map(cell=>cell.mask),moves:board.moves,focus:11};
  assert.deepEqual(restoreRouteRound(saved),{state:board,focus:11});
  assert.equal(restoreRouteRound({...saved,moves:0}),null);
  assert.equal(restoreRouteRound({...saved,masks:Array(16).fill(15)}),null);
});

test('restoring a star round keeps the clock and prevents duplicate pickups or completion',()=>{
  const hunt=createStarHunt();
  assert.equal(hunt.restore({seconds:3,collected:[0,0]}),null);
  const saved={seconds:4.75,collected:[0]};
  assert.deepEqual(hunt.restore(saved),{running:true,finished:false,seconds:4.75,collected:[0],count:1,total:8});
  assert.deepEqual(hunt.step(STAR_POSITIONS[0],.2).pickups,[]);
  assert.deepEqual(hunt.step(STAR_POSITIONS[1],.2).pickups,[1]);
  assert.equal(hunt.snapshot().seconds,5.15);
  const terminal=hunt.restore({seconds:6,collected:STAR_POSITIONS.map((_,index)=>index)});
  assert.ok(terminal.finished&&!terminal.running);
  assert.equal(hunt.step(STAR_POSITIONS[0],1).state.seconds,6);
});
