import test from 'node:test';import assert from 'node:assert/strict';
import {createRoutePuzzle,rotateTile,rotateMask,puzzleStatus,puzzleRating,parsePuzzleCode,N,E,S,W} from '../dist/route-puzzle.mjs';
function solve(state){for(const index of state.path){for(let n=0;n<4&&!puzzleStatus(state).won&&state.cells[index].mask!==state.cells[index].solutionMask;n++)state=rotateTile(state,index);}return state;}
test('one thousand generated boards begin unsolved and have a valid solution through three beacons',()=>{for(let seed=1;seed<=1000;seed++){const state=createRoutePuzzle(seed);assert.equal(puzzleStatus(state).won,false,`seed ${seed}`);assert.equal(state.beacons.length,3);assert.ok(state.path.length>=10);assert.ok(state.par>0);const solved=solve(state);assert.equal(puzzleStatus(solved).won,true,`solution seed ${seed}`);assert.ok(solved.moves>0);}});
test('puzzle codes reproduce the same initial board and unsafe or out-of-range codes are rejected',()=>{assert.deepEqual(createRoutePuzzle(12345),createRoutePuzzle(12345));for(const value of ['0','-1','4294967296','1.2','<script>','1e3',null])assert.equal(parsePuzzleCode(value),null);assert.equal(parsePuzzleCode('4294967295'),4294967295);});
test('a board cannot win unless both the outlet and all marked points are connected',()=>{const solved=solve(createRoutePuzzle(52));assert.equal(puzzleStatus(solved).won,true);const noExit=structuredClone(solved);noExit.cells[11].mask&=~E;assert.equal(puzzleStatus(noExit).won,false);const missing=structuredClone(solved),unused=Array.from({length:16},(_,i)=>i).find(i=>!solved.path.includes(i));missing.beacons[0]=unused;assert.equal(puzzleStatus(missing).won,false);});
test('turning is immutable, four quarter turns restore a road, and a completed board cannot change',()=>{for(const mask of [3,5,6,9,10,12]){let result=mask;for(let i=0;i<4;i++)result=rotateMask(result);assert.equal(result,mask);}const state=createRoutePuzzle(23),next=rotateTile(state,3);assert.equal(state.moves,0);assert.equal(next.moves,1);assert.notEqual(state.cells,next.cells);const solved=solve(state);assert.equal(rotateTile(solved,1),solved);});
test('ratings reward a solved route and remain meaningful for less efficient play',()=>{const state=createRoutePuzzle(33);assert.equal(puzzleRating(state),0);const solved=solve(state);assert.equal(puzzleRating(solved),3);assert.equal(puzzleRating({...solved,moves:solved.par*3+30}),1);});

test('only correctly joined roads reachable from the entrance power their ports and beacons',()=>{
 const cells=Array.from({length:16},()=>({mask:N|S}));
 for(const index of [2,3,4,5])cells[index].mask=E|W;
 const state={cells,beacons:[5,6,11],moves:0};
 let status=puzzleStatus(state);
 assert.equal(status.entryConnected,true);
 assert.equal(status.exitConnected,false);
 assert.deepEqual(status.reached,[4,5]);
 assert.equal(status.beacons,1);
 assert.equal(status.connectedPorts[4],W|E);
 assert.equal(status.connectedPorts[5],W);
 assert.equal(status.connectedPorts[6],0);
 assert.equal(status.connectedPorts[2]|status.connectedPorts[3],0);
 assert.equal(state.cells[5].mask&~status.connectedPorts[5],E);

 status=puzzleStatus(rotateTile(state,6));
 assert.deepEqual(status.reached,[4,5,6]);
 assert.equal(status.beacons,2);
 assert.equal(status.connectedPorts[5],W|E);
 assert.equal(status.connectedPorts[6],W);

 status=puzzleStatus(rotateTile(state,4));
 assert.equal(status.entryConnected,false);
 assert.equal(status.beacons,0);
 assert.ok(status.connectedPorts.every(mask=>mask===0));
});
