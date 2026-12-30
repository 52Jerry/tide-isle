import {createRoutePuzzle,restoreRouteRound,rotateTile,puzzleStatus,puzzleRating,N,E,S,W,SIZE,START,FINISH} from './route-puzzle.mjs?v=assets-v4312';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const ports=[[N,'北',12,0],[E,'东',24,12],[S,'南',12,24],[W,'西',0,12]];
export function createRouteGame({openDialog,onComplete,toast,onBack,onLeave,onReset=()=>{},onRoundChange=()=>{}}){
 const dialog=$('route-dialog'),grid=$('route-grid');
 const entry=dialog.querySelector('.route-entry'),exit=dialog.querySelector('.route-exit');
 let state=null,focus=0;
 const cellPosition=index=>`第 ${Math.floor(index/SIZE)+1} 行第 ${index%SIZE+1} 列`;
 $('route-endpoints').textContent=`入口在${cellPosition(START)}的西侧，出口在${cellPosition(FINISH)}的东侧。两岸和三个蓝点都要接通。`;
 function randomSeed(){try{return crypto.getRandomValues(new Uint32Array(1))[0]||1}catch{return Date.now()>>>0||1}}
 function svgShape(name,attributes){
  const node=document.createElementNS(NS,name);
  for(const [key,value] of Object.entries(attributes))node.setAttribute(key,value);
  return node;
 }
 const roadPath=mask=>ports.filter(([bit])=>mask&bit).map(([,name,x,y])=>`M12 12L${x} ${y}`).join(' ');
 function icon(mask,{beacon,lit,active,breaks}){
  const svg=svgShape('svg',{viewBox:'0 0 24 24','aria-hidden':'true'});
  const d=roadPath(mask);
  for(const className of ['route-road','route-road-inner'])svg.append(svgShape('path',{d,class:className}));
  if(active)svg.append(svgShape('path',{d:roadPath(active),class:'route-flow'}));
  for(const [bit,,x,y] of ports){
   if(breaks&bit)svg.append(svgShape('circle',{cx:12+(x-12)*.82,cy:12+(y-12)*.82,r:1.45,class:'route-break'}));
  }
  if(beacon){
   svg.append(svgShape('circle',{cx:12,cy:12,r:2.7,class:lit?'route-beacon route-beacon-lit':'route-beacon'}));
   if(lit)svg.append(svgShape('path',{d:'M10.8 12l.8 .85 1.65-1.75',class:'route-beacon-check'}));
  }
  return svg;
 }
 function bridge(direction){
  const link=document.createElement('span');
  link.className='route-bridge route-bridge-'+direction;
  link.setAttribute('aria-hidden','true');
  return link;
 }
 function showEndpoint(node,name,connected){
  node.classList.toggle('connected',connected);
  node.setAttribute('aria-label',name+(connected?'，已连通':'，尚未连通'));
 }
 const tiles=Array.from({length:16},(_,index)=>{const button=document.createElement('button');button.type='button';button.className='route-tile';button.addEventListener('click',()=>{if(!state)return;const next=rotateTile(state,index);if(next===state)return;focus=index;state=next;const result=draw();onRoundChange(snapshot());if(result.won){const nextAction=onComplete({rating:puzzleRating(state),moves:state.moves,seed:state.seed});(nextAction??$('route-finish')).focus();}});button.addEventListener('keydown',event=>{if(event.altKey||event.ctrlKey||event.metaKey||event.isComposing)return;const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[event.code];let next;if(event.code==='Home')next=4*Math.floor(index/4);else if(event.code==='End')next=4*Math.floor(index/4)+3;else if(offset){next=index+offset;if(next<0||next>=16||Math.abs(offset)===1&&Math.floor(next/4)!==Math.floor(index/4)){event.preventDefault();return;}}else return;event.preventDefault();focus=next;tiles.forEach((tile,i)=>tile.tabIndex=i===next?0:-1);tiles[next].focus();});grid.append(button);return button;});
 function draw(){
  const status=puzzleStatus(state);
  grid.dataset.seed=state.seed;
  $('route-moves').textContent=state.moves;
  $('route-beacons').textContent=status.beacons+' / 3';
  const hint=!status.entryConnected?'先把入口格的路转向左岸。':status.exitConnected
   ?'两岸已经连通。继续调整路线，让剩下的蓝点亮起来。':status.beacons===state.beacons.length
   ?'三个蓝点都亮了。把路线接到右侧出口。':'沿亮起的蓝线找空心接头，让三个蓝点都亮起来。';
  $('route-message').textContent=status.won?`连通啦！用了 ${state.moves} 次转向，获得 ${puzzleRating(state)} 枚海风星。`:hint;
  dialog.classList.toggle('route-won',status.won);
  showEndpoint(entry,'左侧入口',status.entryConnected);
  showEndpoint(exit,'右侧出口',status.exitConnected);

  tiles.forEach((tile,index)=>{
   const {mask}=state.cells[index],beacon=state.beacons.includes(index),reached=status.reached.includes(index);
   const connected=status.connectedPorts[index],breaks=reached?mask&~connected:0,lit=beacon&&reached;
   const endpoint=index===START?'，入口格，西侧须连到岸边':index===FINISH?'，出口格，东侧须连到岸边':'';
   tile.replaceChildren(icon(mask,{beacon,lit,active:connected,breaks}));
   if((connected&E)&&index%SIZE<SIZE-1)tile.append(bridge('east'));
   if((connected&S)&&index<SIZE*(SIZE-1))tile.append(bridge('south'));
   tile.disabled=status.won;
   tile.tabIndex=index===focus?0:-1;
   tile.classList.toggle('connected',reached);
   tile.classList.toggle('has-beacon',beacon);
   tile.dataset.mask=mask;
   const directions=ports.filter(([bit])=>mask&bit).map(([,name])=>name).join('和');
   const unjoined=ports.filter(([bit])=>breaks&bit).map(([,name])=>name).join('和');
   const beaconState=beacon?lit?'，蓝点已点亮':'，蓝点尚未点亮':'';
   const linkState=reached?'，已与入口连通':'，未与入口连通';
   const openEnds=unjoined?'，'+unjoined+'侧接头未连上':'';
   tile.setAttribute('aria-label',`${cellPosition(index)}${endpoint}，连接${directions}侧${beaconState}${linkState}${openEnds}。${status.won?'路线已完成。':'点击顺时针转向。'}`);
  });
  return status;
 }
 function newBoard(seed=randomSeed()){
  state=createRoutePuzzle(seed);
  focus=0;
  onReset();
  $('route-share-link').hidden=true;
  draw();
  onRoundChange(snapshot());
  if(dialog.open)tiles[focus].focus({preventScroll:true});
 }
 $('route-new').addEventListener('click',()=>newBoard());$('route-retry').addEventListener('click',()=>newBoard(state.seed));
 $('route-share').addEventListener('click',async()=>{const url=new URL('./explore.html',location.href);url.searchParams.set('puzzle',state.seed);try{await navigator.clipboard.writeText(url.href);toast('路线链接已复制。朋友打开后会从同一张初始地图开始。');}catch{const input=$('route-share-link');input.value=url.href;input.hidden=false;input.focus();input.select();toast('可以复制下方的路线链接。');}});
 $('route-back').addEventListener('click',()=>{dialog.close();onBack();});
 $('route-finish').addEventListener('click',()=>onLeave(dialog));
 function inProgress(){return Boolean(state&&!puzzleStatus(state).won);}
 function roundSnapshot(){return {seed:state.seed,masks:state.cells.map(cell=>cell.mask),moves:state.moves,focus};}
 function snapshot(){return inProgress()?roundSnapshot():null;}
 function restore(saved,options){
  const restored=restoreRouteRound(saved,options);
  if(!restored)return false;
  ({state,focus}=restored);onReset();$('route-share-link').hidden=true;draw();
  return true;
 }
 return{
  snapshot,restore,
  resultSnapshot:()=>state&&!inProgress()?roundSnapshot():null,
  restoreResult(saved){if(!restore(saved,{completed:true}))return false;openDialog(dialog);return true;},
  start(seed){if(seed!==undefined)newBoard(seed);else if(!state||puzzleStatus(state).won)newBoard();openDialog(dialog);tiles[focus].focus({preventScroll:true});},
  inProgress,isOpen:()=>dialog.open
 };
}
