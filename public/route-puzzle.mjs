export const N=1,E=2,S=4,W=8,SIZE=4,START=4,FINISH=11;
export function rotateMask(mask){return ((mask<<1)&15)|((mask>>3)&1);}
const neighbors=index=>[{index:index-4,port:N,other:S},{index:index+1,port:E,other:W},{index:index+4,port:S,other:N},{index:index-1,port:W,other:E}].filter(n=>n.index>=0&&n.index<16&&Math.abs(n.index%4-index%4)+Math.abs(Math.floor(n.index/4)-Math.floor(index/4))===1);
export function puzzleStatus(state){
 const reachable=new Set(),queue=[],connectedPorts=new Uint8Array(SIZE*SIZE);
 const entryConnected=Boolean(state.cells[START].mask&W);
 if(entryConnected){
  reachable.add(START);
  queue.push(START);
  connectedPorts[START]|=W;
 }
 for(let position=0;position<queue.length;position++){
  const index=queue[position];
  for(const next of neighbors(index)){
   if(!(state.cells[index].mask&next.port)||!(state.cells[next.index].mask&next.other))continue;
   connectedPorts[index]|=next.port;
   connectedPorts[next.index]|=next.other;
   if(reachable.has(next.index))continue;
   reachable.add(next.index);
   queue.push(next.index);
  }
 }
 const beacons=state.beacons.filter(index=>reachable.has(index)).length;
 const exitConnected=reachable.has(FINISH)&&Boolean(state.cells[FINISH].mask&E);
 if(exitConnected)connectedPorts[FINISH]|=E;
 return {reached:queue,beacons,won:exitConnected&&beacons===state.beacons.length,connectedPorts,entryConnected,exitConnected};
}
export function createRoutePuzzle(seed=1){
 let value=(Number(seed)>>>0)||1;const actual=value,random=()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;},shuffle=items=>{for(let i=items.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;};
 let calls=0,path=null;function search(current,route,seen){if(++calls>20000)return false;if(current===FINISH){if(route.length>=10){path=route;return true;}return false;}for(const n of shuffle(neighbors(current))){if(seen.has(n.index))continue;const next=new Set(seen);next.add(n.index);if(search(n.index,[...route,n.index],next))return true;}return false;}
 search(START,[START],new Set([START]));path??=[4,0,1,2,3,7,6,5,9,8,12,13,14,15,11];
 const cells=Array.from({length:16},()=>({mask:random()<.5?N|E:N|S,solutionMask:0}));
 path.forEach((cell,i)=>{let mask=0;mask|=i?neighbors(cell).find(n=>n.index===path[i-1]).port:W;mask|=i<path.length-1?neighbors(cell).find(n=>n.index===path[i+1]).port:E;cells[cell].mask=mask;});
 for(const cell of cells){cell.solutionMask=cell.mask;let turns=Math.floor(random()*4);while(turns--)cell.mask=rotateMask(cell.mask);}
 const state={seed:actual,moves:0,cells,path,beacons:[...new Set([.25,.5,.75].map(f=>path[Math.floor((path.length-1)*f)]))],par:0};
 // A new board never starts already solved.
 while(puzzleStatus(state).won)cells[START].mask=rotateMask(cells[START].mask);
 for(const index of path){let mask=cells[index].mask;for(let i=0;i<4&&mask!==cells[index].solutionMask;i++){state.par++;mask=rotateMask(mask);}}
 return state;
}
export function restoreRouteRound(value,{completed=false}={}){
 const {seed,masks,moves,focus}=value??{};
 const size=SIZE*SIZE;
 if(!Number.isInteger(seed)||seed<1||seed>0xffffffff||!Number.isSafeInteger(moves)||moves<0
   ||!Number.isInteger(focus)||focus<0||focus>=size||!Array.isArray(masks)||masks.length!==size)return null;
 const state=createRoutePuzzle(seed);
 let minimum=0;
 for(const [i,cell] of state.cells.entries()){
  let mask=cell.mask,turns=0;
  while(mask!==masks[i]&&turns<4){mask=rotateMask(mask);turns++;}
  if(turns===4)return null;
  minimum+=turns;cell.mask=mask;
 }
 if(minimum>moves||(moves-minimum)%2!==0||puzzleStatus(state).won!==completed)return null;
 state.moves=moves;
 return {state,focus};
}
export function rotateTile(state,index){if(!Number.isInteger(index)||index<0||index>=16||puzzleStatus(state).won)return state;return{...state,moves:state.moves+1,cells:state.cells.map((c,i)=>i===index?{...c,mask:rotateMask(c.mask)}:c)};}
export function puzzleRating(state){if(!puzzleStatus(state).won)return 0;return state.moves<=state.par+3?3:state.moves<=Math.ceil(state.par*1.8)+4?2:1;}
export function parsePuzzleCode(value){if(typeof value!=='string'||!/^\d{1,10}$/.test(value))return null;const seed=Number(value);return Number.isInteger(seed)&&seed>0&&seed<=0xffffffff?seed:null;}
