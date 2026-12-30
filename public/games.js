import {bestRecords,normalizeGameRecords} from './game-records.mjs?v=assets-v4312';
import {MEMORY_FACES,readMemoryRound} from './memory-round.mjs';
import {createRouteGame} from './route-game.js?v=assets-v4312';
import {getStorage,readJourney} from './visitor-data.mjs?v=assets-v4312';
import {createBoardCheckpoints} from './board-checkpoints.mjs';
import {PLACE_GAMES} from './adventure-data.mjs?v=assets-v4312';
const $=id=>document.getElementById(id);
const NEXT_CHALLENGE={memory:'下一项 · 翻牌找伙伴',route:'下一项 · 海风连路',passport:'查看漫游护照'};
const GAME_ACTIONS={hunt:['开始追星','继续追星'],memory:['开始翻牌','继续翻牌'],route:['开始连路','继续连路']};
const HUNT_DIRECTIONS={forward:'向前走',left:'向左转',right:'向右转',turn:'转身'};
const MEMORY_COLUMNS=4;
const MEMORY_ARROWS=new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
export function memoryArrowTarget(index,key,count,available){
  const row=Math.floor(index/MEMORY_COLUMNS),column=index%MEMORY_COLUMNS;
  if(key==='ArrowLeft'||key==='ArrowRight'){
    const step=key==='ArrowLeft'?-1:1;
    for(let next=index+step;next>=0&&next<count&&Math.floor(next/MEMORY_COLUMNS)===row;next+=step){
      if(available(next))return next;
    }
  }else if(key==='ArrowUp'||key==='ArrowDown'){
    const start=(row+(key==='ArrowUp'?-1:1))*MEMORY_COLUMNS;
    if(start<0||start>=count)return index;
    let best=index,distance=Infinity;
    for(let next=start;next<Math.min(start+MEMORY_COLUMNS,count);next++){
      const gap=Math.abs(next-start-column);
      if(available(next)&&gap<distance){best=next;distance=gap;}
    }
    return best;
  }
  return index;
}
export function formatTime(seconds){const t=Math.max(0,Math.floor(seconds*10));return `${Math.floor(t/600).toString().padStart(2,'0')}:${Math.floor(t/10)%60<10?'0':''}${Math.floor(t/10)%60}.${t%10}`;}
export function initGames({getWorld,openDialog,toast,onComplete=()=>{},nextAfterResult=()=>null,navigateToPlace,persistBoards=false,persistRoute=true}){
  const hub=$('games-dialog'),memory=$('memory-dialog'),result=$('hunt-result'),routeDialog=$('route-dialog');
  let records={},ready=false,huntRunning=false,huntOutcome=null;
  const storage=getStorage(),initial=readJourney(storage);
  const checkpoints=persistBoards&&!initial.readOnly?createBoardCheckpoints({
    storage,generation:initial.generation,
    isCurrent:()=>{if(getStorage()!==storage)return false;const current=readJourney(storage);return !current.readOnly&&current.generation===initial.generation;},
  }):null;
  const venueButtons=[...hub.querySelectorAll('[data-game-destination]')];
  for(const button of venueButtons){
    button.hidden=!navigateToPlace;
    button.addEventListener('click',()=>{
      if(!navigateToPlace||!ready||huntRunning)return;
      hub.close();
      if(!navigateToPlace(button.dataset.gameDestination))toast('这次没能打开路线。');
    });
  }
  function updateVenueButtons(){
    for(const button of venueButtons)button.disabled=!ready||huntRunning;
  }
  records=initial.state.records;
  function refreshRecords(){$('route-best').textContent=records.route?`本机最佳：${records.route} 枚海风星`:'第一次连路，等你来挑战';$('hunt-best').textContent=!ready?'画面准备好后可以追星，现在也能玩翻牌和连路':records.hunt?`本机最佳：${formatTime(records.hunt)}`:'第一次追星，等你来挑战';$('memory-best').textContent=records.memory?`本机最佳：${records.memory} 步`:'第一次翻牌，等你来挑战';}
  function open(dialog){openDialog(dialog,{returnFocus:()=>huntRunning&&ready?$('scene'):null});}
  function progress(game){
    if(game==='hunt')return huntRunning;
    if(game==='memory')return deck.length>0&&matched.size<deck.length;
    return route.inProgress();
  }
  function actionLabel(game){return GAME_ACTIONS[game][Number(progress(game))]+' ↗';}
  function gameAt(place){
    const activity=PLACE_GAMES[place];
    return activity?{game:activity.game,label:GAME_ACTIONS[activity.game][Number(progress(activity.game))]}:null;
  }
  function returnLabel(){return !ready?'返回页面':huntRunning?'回到追星':'继续逛岛';}
  function setNextChallenge(dialog,step){
    const button=dialog.querySelector('[data-next-challenge]');
    button.dataset.nextChallenge=step??'';
    button.hidden=!step;
    button.textContent=step?NEXT_CHALLENGE[step]:'';
    return step?button:null;
  }
  for(const dialog of [result,memory,routeDialog]){
    dialog.addEventListener('keydown',event=>{
      if(event.repeat&&(event.code==='Enter'||event.code==='NumpadEnter'||event.code==='Space'))event.preventDefault();
    });
    const button=dialog.querySelector('[data-next-challenge]');
    button.addEventListener('click',()=>{
      const step=button.dataset.nextChallenge;
      if(!step)return;
      dialog.close();
      if(step==='passport')open($('stroll-dialog'));
      else startGame(step);
    });
  }
  function drawHub(){
    refreshRecords();
    for(const game of Object.keys(GAME_ACTIONS))$('start-'+game).textContent=actionLabel(game);
    $('games-finish').textContent=returnLabel();
    $('start-hunt').disabled=!ready;
    updateVenueButtons();
  }
  function openHub(){drawHub();open(hub);}
  function refreshOpenGame(){
    if(hub.open)drawHub();else updateVenueButtons();
    if(memory.open)$('memory-finish').textContent=returnLabel();
    if(routeDialog.open)$('route-finish').textContent=returnLabel();
    if(result.open){
      $('finish-hunt').textContent=returnLabel();
      $('replay-hunt').disabled=!ready;
    }
  }
  document.querySelectorAll('[data-open-games]').forEach(b=>b.addEventListener('click',openHub));
  function beginHunt(){
    if(!ready){toast('小岛还没准备好，可以先玩翻牌。');return;}
    hub.close();result.close();
    if(!huntRunning)getWorld().startHunt();
    focusScene();
  }
  $('start-hunt').addEventListener('click',beginHunt);
  $('replay-hunt').addEventListener('click',beginHunt);
  function focusScene(){if(ready)$('scene').focus({preventScroll:true});}
  function leaveToIsland(dialog){dialog.close();focusScene();}
  $('games-finish').addEventListener('click',()=>leaveToIsland(hub));
  $('finish-hunt').addEventListener('click',()=>leaveToIsland(result));
  $('pause-hunt').addEventListener('click',openHub);
  $('hunt-guide').addEventListener('click',()=>{
    getWorld()?.toggleHuntGuide();
    $('scene').focus({preventScroll:true});
  });
  $('quit-hunt').addEventListener('click',()=>{
    const returned=getWorld()?.stopHunt();
    focusScene();
    toast(returned?'已回到挑战前的位置。':'星星先留在这里，随时可以重新挑战。');
  });
  const faces=MEMORY_FACES,memoryGrid=$('memory-grid');
  let deck=[],flipped=[],matched=new Set(),moves=0,locked=false,mismatchTimer=null,memoryBest=false;
  let memoryFocus=-1;
  const canFlip=index=>index>=0&&index<deck.length&&!locked&&!matched.has(index)&&!flipped.includes(index);
  function nextMemoryFocus(index){
    for(let offset=1;offset<=deck.length;offset++){
      const next=(index+offset)%deck.length;
      if(canFlip(next))return next;
    }
    return -1;
  }
  function setMemoryFocus(index){
    if(index===memoryFocus)return;
    if(memoryGrid.children[memoryFocus])memoryGrid.children[memoryFocus].tabIndex=-1;
    memoryFocus=index;
    if(memoryGrid.children[index])memoryGrid.children[index].tabIndex=0;
  }
  function drawCards(){
    const previousFocus=memoryFocus,focused=memoryGrid.contains(document.activeElement);
    if(matched.has(memoryFocus))setMemoryFocus(nextMemoryFocus(memoryFocus));
    $('memory-pairs').textContent=matched.size/2;$('memory-moves').textContent=moves;
    $('restart-memory').textContent=matched.size===8?'再玩一轮 ↻':'重新洗牌 ↻';
    for(const [index,button]of [...memoryGrid.children].entries()){
      const visible=flipped.includes(index)||matched.has(index),face=deck[index];
      button.textContent=visible?face.icon:'?';button.classList.toggle('revealed',visible);button.classList.toggle('matched',matched.has(index));button.disabled=matched.has(index);button.setAttribute('aria-disabled',String(!canFlip(index)));
      button.setAttribute('aria-label',visible?`第 ${index+1} 张，${face.name}${matched.has(index)?'，已配对':'，已翻开'}`:`翻开第 ${index+1} 张卡片`);button.setAttribute('aria-pressed',String(visible));
    }
    if(focused&&memoryFocus!==previousFocus)memoryGrid.children[memoryFocus]?.focus({preventScroll:true});
  }
  function startMemory(){
    setNextChallenge(memory,null);
    clearTimeout(mismatchTimer);mismatchTimer=null;flipped=[];matched=new Set();moves=0;locked=false;memoryBest=false;deck=[...faces,...faces];
    for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
    renderMemoryBoard('先点一张卡片，看看里面是谁。');
    saveMemory();
  }
  function renderMemoryBoard(message){
    memoryFocus=-1;
    memoryGrid.replaceChildren(...deck.map((_,index)=>{
      const button=document.createElement('button');
      button.className='memory-card';
      button.type='button';
      button.tabIndex=-1;
      button.addEventListener('focus',()=>setMemoryFocus(index));
      button.addEventListener('click',()=>flip(index));
      button.addEventListener('keydown',event=>{
        if(event.altKey||event.ctrlKey||event.metaKey||event.isComposing||!MEMORY_ARROWS.has(event.code))return;
        event.preventDefault();
        const next=memoryArrowTarget(index,event.code,deck.length,canFlip);
        if(next!==index)memoryGrid.children[next].focus({preventScroll:true});
      });
      return button;
    }));
    setMemoryFocus(nextMemoryFocus(-1));
    $('memory-message').textContent=message;
    drawCards();
  }
  function restoreRounds(rounds){
    const saved=readMemoryRound(rounds?.memory);
    if(saved)restoreMemory(saved,'接着刚才这一轮，找齐剩下的小伙伴。');
    route.restore(rounds?.route);
  }
  function restoreMemory(saved,message){
    setNextChallenge(memory,null);
    clearTimeout(mismatchTimer);mismatchTimer=null;locked=false;
    deck=saved.deck.map(key=>faces.find(face=>face.key===key));
    flipped=saved.flipped;matched=new Set(saved.matched);moves=saved.moves;
    renderMemoryBoard(message);
  }
  const memoryRound=()=>({deck:deck.map(face=>face.key),flipped:locked?[]:[...flipped],matched:[...matched],moves});
  const memoryResultText=(score,best)=>`四对都找到啦！用了 ${score} 步。${best?'这是你的本机最佳成绩。':''}`;
  function memorySnapshot(){return progress('memory')?memoryRound():null;}
  function saveMemory(){checkpoints?.write('memory',memorySnapshot());}
  function completedGame(){
    if(result.open&&huntOutcome)return 'hunt';
    if(memory.open&&matched.size===8)return 'memory';
    if(routeDialog.open&&!route.inProgress())return 'route';
    return null;
  }
  function snapshotResult(){
    const game=completedGame();
    const dialog={hunt:result,memory,route:routeDialog}[game];
    if(!dialog)return null;
    const next=dialog.querySelector('[data-next-challenge]').dataset.nextChallenge||null;
    if(game==='hunt')return {game,next,...huntOutcome};
    if(game==='memory')return {game,next,round:memoryRound(),best:memoryBest};
    return {game,next,round:route.resultSnapshot()};
  }
  function snapshotRounds(){
    const memory=memorySnapshot();
    const path=route.snapshot(),hunt=getWorld()?.snapshotHunt()??null;
    const result=snapshotResult();
    return memory||path||hunt||result?{memory,route:path,hunt,...(result&&{result})}:null;
  }
  function snapshotActivity(){
    if(hub.open)return 'hub';
    if(memory.open&&progress('memory'))return 'memory';
    if(routeDialog.open&&progress('route'))return 'route';
    if(completedGame())return 'result';
    if(huntRunning)return document.querySelector('dialog[open]')?'hub':'hunt';
    return 'roaming';
  }
  function closeMismatchedCards(){
    clearTimeout(mismatchTimer);mismatchTimer=null;flipped=[];locked=false;drawCards();
  }
  function flip(index){
    if(!canFlip(index))return;
    flipped.push(index);if(flipped.length===1){$('memory-message').textContent=`第 ${index+1} 张是${deck[index].name}，记住它，再翻开一张。`;drawCards();saveMemory();return;}
    moves++;const [a,b]=flipped;
    if(deck[a].key===deck[b].key){matched.add(a);matched.add(b);flipped=[];$('memory-message').textContent=`第 ${a+1} 张和第 ${b+1} 张都是${deck[a].name}。找到第 ${matched.size/2} 对！继续找下一位伙伴。`;
      if(matched.size===8){records=bestRecords(records,readJourney(getStorage()).state.records);memoryBest=!records.memory||moves<records.memory;if(memoryBest)records.memory=moves;$('memory-message').textContent=memoryResultText(moves,memoryBest);refreshRecords();}
      drawCards();
      if(matched.size===8){
        const next=setNextChallenge(memory,onComplete('memory',moves));
        (next??$('memory-finish')).focus();
      }
    }else{locked=true;$('memory-message').textContent=`第 ${a+1} 张是${deck[a].name}，第 ${b+1} 张是${deck[b].name}，不是一对。它们会盖回，记住位置后继续。`;drawCards();mismatchTimer=setTimeout(closeMismatchedCards,850);}
    saveMemory();
  }
  function beginMemory(){
    hub.close();
    if(!progress('memory'))startMemory();
    else if(locked)closeMismatchedCards();
    $('memory-finish').textContent=returnLabel();
    open(memory);
    focusAvailableCard();
  }
  function focusAvailableCard(){
    if(!canFlip(memoryFocus))setMemoryFocus(nextMemoryFocus(memoryFocus));
    memoryGrid.children[memoryFocus]?.focus({preventScroll:true});
  }
  $('start-memory').addEventListener('click',beginMemory);
  const route=createRouteGame({openDialog:open,toast,onBack:openHub,onLeave:leaveToIsland,onReset:()=>setNextChallenge(routeDialog,null),onRoundChange:round=>{if(persistRoute)checkpoints?.write('route',round);},onComplete:({rating})=>{records=bestRecords(records,readJourney(getStorage()).state.records);if(!records.route||rating>records.route){records.route=rating;}refreshRecords();return setNextChallenge(routeDialog,onComplete('route',rating));}});
  function beginRoute(seed){hub.close();result.close();$('route-finish').textContent=returnLabel();route.start(seed);}
  $('start-route').addEventListener('click',()=>beginRoute());
  $('restart-memory').addEventListener('click',()=>{startMemory();focusAvailableCard();});
  $('memory-back').addEventListener('click',()=>{memory.close();openHub();});
  $('memory-finish').addEventListener('click',()=>leaveToIsland(memory));
  memory.addEventListener('close',()=>{if(!memory.open&&locked)closeMismatchedCards();});
  function startGame(game,seed){if(game==='hunt')beginHunt();else if(game==='memory')beginMemory();else if(game==='route')beginRoute(seed);}
  function renderHuntResult(outcome){
    $('result-time').textContent=formatTime(outcome.seconds);
    $('result-record').textContent=outcome.best?'新的本机最佳成绩！':records.hunt?`本机最佳：${formatTime(records.hunt)}`:'';
    const note=$('hunt-result-note');
    if(note)note.hidden=!outcome.returnedToWalk;
  }
  function restoreResult(saved){
    const game=saved?.game;
    let dialog,finish;
    if(game==='hunt'){
      const {hunt:seconds}=normalizeGameRecords({hunt:saved.seconds});
      if(seconds===undefined)return false;
      huntOutcome={seconds,best:saved.best===true,returnedToWalk:saved.returnedToWalk===true};
      renderHuntResult(huntOutcome);
      dialog=result;finish=$('finish-hunt');
      open(dialog);
    }else if(game==='memory'){
      const completed=readMemoryRound(saved.round,{completed:true});
      if(!completed)return false;
      memoryBest=saved.best===true;
      restoreMemory(completed,memoryResultText(completed.moves,memoryBest));
      dialog=memory;finish=$('memory-finish');
      open(dialog);
    }else if(game==='route'){
      if(!route.restoreResult(saved.round))return false;
      dialog=routeDialog;finish=$('route-finish');
    }else return false;
    refreshOpenGame();
    const next=Object.hasOwn(NEXT_CHALLENGE,saved.next)?nextAfterResult(game,saved.next):null;
    (setNextChallenge(dialog,next)??finish).focus({preventScroll:true});
    return true;
  }
  function restoreActivity(activity,result){
    if(activity==='hub'){openHub();return;}
    if(activity==='result'){if(!restoreResult(result))openHub();return;}
    if(activity!=='memory'&&activity!=='route')return;
    if(progress(activity))startGame(activity);
    else openHub();
  }
  function activityAt(place,onEnter){
    const activity=PLACE_GAMES[place];
    if(!activity)return null;
    const section=document.createElement('article'),details=document.createElement('div');
    const title=document.createElement('h3'),description=document.createElement('p'),button=document.createElement('button');
    section.className='place-game';title.textContent=activity.name;
    description.textContent=progress(activity.game)?'继续刚才这一轮。':activity.description;
    button.type='button';button.className='blue-button';button.textContent=actionLabel(activity.game);
    button.addEventListener('click',()=>{
      if(activity.game==='hunt'&&!ready){toast('小岛画面准备好后，就可以追星。');return;}
      onEnter();startGame(activity.game);
    });
    details.append(title,description);section.append(details,button);
    return section;
  }
  if(checkpoints){
    restoreRounds({memory:checkpoints.read('memory'),route:persistRoute?checkpoints.read('route'):null});
    if(persistRoute)hub.querySelector('.games-intro').textContent='游客的翻牌和连路进度保存在当前浏览器，打开「玩一会儿」就能继续。';
  }
  refreshRecords();$('start-hunt').disabled=true;updateVenueButtons();
  return {
    syncStorage(loaded){records={...loaded.state.records};refreshRecords();},
    startGame,activityAt,gameAt,openHub,snapshotRounds,snapshotActivity,restoreRounds,restoreActivity,
    worldReady(){ready=true;$('start-hunt').disabled=false;refreshRecords();refreshOpenGame();},
    worldUnavailable(){ready=false;huntRunning=false;$('hunt-hud').hidden=true;document.body.classList.remove('hunt-active');$('start-hunt').disabled=true;refreshRecords();refreshOpenGame();},
    onHuntChange(state){
      const changed=huntRunning!==state.running;
      huntRunning=state.running;
      if(changed)refreshOpenGame();
      const hud=$('hunt-hud'),counter=$('hunt-count'),count=`${state.count} / ${state.total}`;
      hud.hidden=!state.running;
      document.body.classList.toggle('hunt-active',state.running);
      if(counter.textContent!==count){
        counter.textContent=count;
        $('hunt-progress').value=state.count;
      }
      $('hunt-time').textContent=formatTime(state.seconds);
      const guide=state.guide;
      const guideButton=$('hunt-guide');
      guideButton.disabled=Boolean(state.settling);
      guideButton.setAttribute('aria-pressed',String(Boolean(guide?.enabled)));
      hud.dataset.routeTarget=guide?.routeAvailable ? String(guide.target) : '';
      const guidance=guide?.guidance;
      const hint=state.settling?'星星都找齐了':guidance
        ?`${HUNT_DIRECTIONS[guidance.direction]} · 沿路约 ${guidance.metres} 米`
        :guide?.routeAvailable?'沿蓝点找星星':'靠近星星自动收集';
      if($('hunt-hint').textContent!==hint)$('hunt-hint').textContent=hint;
      if(state.finished){
        records=bestRecords(records,readJourney(getStorage()).state.records);
        const best=!records.hunt||state.seconds<records.hunt;
        if(best)records.hunt=state.seconds;
        huntOutcome={seconds:state.seconds,best,returnedToWalk:state.returnedToWalk};
        renderHuntResult(huntOutcome);
        refreshRecords();
        const next=setNextChallenge(result,onComplete('hunt',state.seconds));
        open(result);
        next?.focus();
      }
    }
  };
}
