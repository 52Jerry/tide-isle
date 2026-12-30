import {getStorage,readJourney} from './visitor-data.mjs?v=assets-v4312';
import {createJourneySession} from './visitor-session.mjs?v=assets-v4312';
import {CHAPTERS,STAMPS} from './adventure-data.mjs?v=assets-v4312';
import {createJourney,chapterStatus,taskComplete} from './journey-model.mjs?v=assets-v4312';
import {createPassport} from './passport.js?v=assets-v4312';
import {createIslandMap} from './island-map.js';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const arrivalLabels={about:'阅读小屋介绍',work:'查看展厅作品',note:'挑一张花园便笺',rest:'坐下看海'};
function icon(path){const svg=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');p.setAttribute('d',path);svg.append(p);return svg;}
export function initStroll({getWorld,openDialog,toast,name,brand='潮汐岛',allowMap=true,startGame=()=>{},gameAt=()=>null,onVenueVisit=()=>{},openPlace=()=>{},onState=()=>{}}){
 let loaded=readJourney(getStorage()),engine=createJourney(loaded.state),readOnly=loaded.readOnly,storageMessage=loaded.message,ready=false,hunt=false,lastTarget='',welcomeShown=false,photoBusy=false,passportBusy=false;
 let destination=null,gameDestination=false,arrived=false,contextId=null,routeAvailable=false,following=false,previewChapter=null;
 const card=$('stroll-card'),cardLink=$('stroll-chapter-label'),directionRow=card.querySelector('.stroll-direction-row'),passportDialog=$('stroll-dialog');
 function setDestination(stamp,visitGame=false){
  visitGame=Boolean(visitGame&&stamp&&gameAt(stamp.id));
  if(destination===stamp&&gameDestination===visitGame)return false;
  destination=stamp;gameDestination=visitGame;arrived=false;
  return true;
 }
 function chooseDestination(stamp,visitGame=false){
  const world=getWorld();
  if(!allowMap||!ready||hunt||!world||!stamp)return false;
  setDestination(stamp,visitGame);
  draw();
  $('scene').focus({preventScroll:true});
  return true;
 }
 const map=createIslandMap({getWorld,openDialog,allowed:allowMap,choose:chooseDestination});
 const session=createJourneySession({storage:getStorage(),onChange:value=>{loaded=value;engine=createJourney(value.state);readOnly=value.readOnly;storageMessage=value.message;draw();},onError:error=>toast(error.message||'本次进度暂时无法保存在浏览器。')});
 function persist(action){session.dispatch(action);}
 function sync(){
  const state=engine.snapshot(),task=engine.status().current;
  const repeat=state.active&&state.replay?.chapter==='coast-stamps'?STAMPS.filter(s=>!state.replay.done.includes('stamp:'+s.id)).map(s=>s.id):[];
  getWorld()?.setExpeditionState({stamps:state.stamps,repeat,guide:state.active&&state.chapter==='coast-stamps'});
  let target=null;
  if(ready&&!hunt){
   if(destination)target={...destination.target,id:(gameDestination?'game:':'map:')+destination.id,place:destination.id,label:destination.place,gameVenue:gameDestination};
   else if(state.active&&task?.target){
    const label=STAMPS.find(stamp=>stamp.id===task.place)?.place??'海边长椅';
    target={...task.target,id:task.id,place:task.place,label};
   }
  }
  const id=target?.id??'';
  if(id===lastTarget)return;
  lastTarget=id;
  arrived=false;
  routeAvailable=false;
  following=false;
  $('stroll-direction').textContent='正在找路…';
  $('stroll-distance').textContent='';
  getWorld()?.setRouteTarget(target);
 }
 function commit(event,message=''){const result=engine.record(event);persist(event);draw();if(result.completed.length)message='获得漫游徽章：'+result.completed.map(id=>CHAPTERS.find(c=>c.id===id).reward).join('、');if(message)toast(message);return result;}
 function taskDone(state,task){return state.replay?.chapter===state.chapter?state.replay.done.includes(task.id):taskComplete(state,task);}
 function drawDestination(taskHasTarget=false){
  const activity=ready&&!hunt&&destination&&arrived?gameAt(destination.id):null;
  const button=$('stroll-game-start');
  button.hidden=!activity;
  if(activity)button.textContent=activity.label;
  directionRow.hidden=destination?!!activity:!taskHasTarget;
  if(destination)$('stroll-title').textContent=(arrived?'已到':'前往')+destination.place;
 }
 function arrivalLabel(task){
  if(!ready||hunt||destination||!arrived||task?.id!==lastTarget)return '';
  if(task.id==='rest'&&contextId!=='seat:coast')return '';
  return arrivalLabels[task.id]||'';
 }
 function drawPrimary(task=engine.status().current){
  const action=arrivalLabel(task),button=$('stroll-primary');
  button.textContent=destination?'结束导航':action||(!task?'打开护照，看看收获':task.action==='photo'?'保存当前风景':task.game?'开始挑战':task.stamp?'观察这处风景':'查看漫游护照');
  button.disabled=photoBusy&&!destination;
  if(!destination)directionRow.hidden=!!action||!task?.target;
 }
 function drawFollow(){
  const button=$('stroll-follow');
  button.hidden=!allowMap||!ready||hunt||!lastTarget||(!following&&(arrived||!routeAvailable));
  button.textContent=following?'停止跟随':'沿路前往';
  button.toggleAttribute('data-following',following);
 }
 function draw(){
  const state=engine.snapshot(),status=engine.status(),chapter=status.chapter,task=status.current;
  const cardVisible=ready&&!hunt&&(state.active||!!destination);
  map.update({available:ready&&!hunt,destination:destination?.id});
  $('stroll-count').textContent=`${status.done} / ${status.total}`;
  $('stroll-count').hidden=!!destination;
  cardLink.textContent=destination?'换个目的地 ▾':chapter.number+' · '+chapter.title+' ▾';
  cardLink.setAttribute('aria-controls',destination?'map-dialog':'stroll-dialog');
  cardLink.setAttribute('aria-label',destination?'打开小岛地图，换个目的地':'打开漫游护照，查看章节');
  if(!destination)$('stroll-title').textContent=task?task.title:'这一段旅程，完成啦。';
  sync();
  drawDestination(!!task?.target);
  $('stroll-description').hidden=!!destination;
  $('stroll-description').textContent=task?task.text:state.replay?'这一轮已经走完，收藏与徽章都完整保留。':'把这一段的风景收好，再选一段新的旅程。';
  card.toggleAttribute('data-destination',!!destination);
  card.hidden=!cardVisible;
  document.body.classList.toggle('stroll-active',cardVisible&&!destination);
  drawPrimary(task);
  drawFollow();
  drawPassport(state);
  onState({...loaded,state});
 }
 function drawPassport(state=engine.snapshot()){
  const focusedChapter=document.activeElement?.dataset?.chapter;
  const status=chapterStatus(state,previewChapter??state.chapter,{replay:true}),chapter=status.chapter,task=status.current;
  const current=chapter.id===state.chapter,replay=current&&state.replay,pausedReplay=replay&&!state.active&&!status.complete;
  const complete=chapterStatus(state,chapter.id).complete;
  $('stroll-start').textContent=replay&&!status.complete?'继续本轮体验':complete?'再走一遍本章':current&&state.active?'继续这一章':'开始这一章';$('stroll-start').disabled=!ready&&chapter.id!=='island-games';$('stroll-stop').hidden=!current||!state.active;$('stroll-photo').disabled=!ready||photoBusy;
  $('journey-selected-title').textContent=chapter.title;$('journey-selected-status').textContent=(replay?'本轮 ':'')+`${status.done} / ${status.total}`+(pausedReplay?' · 已暂停':current?'':' · 预览');const description=$('journey-selected-description');if(description)description.textContent=chapter.description;
  $('journey-storage').textContent=storageMessage|| (loaded.unsaved?'正在保存本次进度…':'完成记录会保存在当前浏览器，也可以在设置里备份。');$('journey-storage').classList.toggle('journey-storage-notice',readOnly||!!storageMessage);
  $('journey-chapters').replaceChildren(...CHAPTERS.map(ch=>{const s=chapterStatus(state,ch.id),b=document.createElement('button');b.type='button';b.className='journey-chapter'+(s.complete?' complete':'');b.dataset.chapter=ch.id;b.setAttribute('aria-pressed',String(ch.id===chapter.id));const number=document.createElement('span'),title=document.createElement('strong'),count=document.createElement('small');number.className='chapter-number';number.textContent=s.complete?'✓':ch.number;title.textContent=ch.title;count.textContent=s.done+' / '+s.total;b.append(number,title,count);b.addEventListener('click',()=>{previewChapter=ch.id;drawPassport();});return b;}));
  $('stroll-steps').replaceChildren(...chapter.tasks.map((t,i)=>{const li=document.createElement('li'),b=document.createElement('b'),p=document.createElement('p'),done=current?taskDone(state,t):taskComplete(state,t);li.className=done?'done':current&&t.id===task?.id?'current':'';b.textContent=(done?'✓':String(i+1).padStart(2,'0'))+' '+t.title;p.textContent=t.text;li.append(b,p);if(current&&!done&&!pausedReplay&&(t.game||t.place||t.action==='photo')){const action=document.createElement('button');action.type='button';action.textContent=t.game?'开始挑战':t.action==='photo'?'保存当前风景':t.stamp?'查看这处风景':'打开介绍';action.disabled=t.game==='hunt'&&!ready||t.action==='photo'&&(!ready||photoBusy);action.addEventListener('click',()=>{passportDialog.close();if(t.game)startGame(t.game);else if(t.action==='photo')photo();else openPlace(t.place,{observationFirst:!!t.stamp});});li.append(action);}return li;}));
  $('journey-stamps-count').textContent=state.stamps.length+' / 6';$('journey-stamps').replaceChildren(...STAMPS.map(stamp=>{const div=document.createElement('div'),label=document.createElement('span');div.className='journey-stamp'+(state.stamps.includes(stamp.id)?' collected':'');label.textContent=stamp.name;div.append(icon(stamp.icon),label);div.setAttribute('aria-label',stamp.place+(state.stamps.includes(stamp.id)?'，已收集':'，尚未收集'));return div;}));
  $('save-passport').disabled=state.stamps.length<6||passportBusy;$('save-passport').textContent=passportBusy?'正在整理护照…':state.stamps.length===6?'保存漫游护照 PNG':'集齐六枚后，保存漫游护照';$('journey-passport-note').textContent=state.stamps.length===6?'你的六枚风景印记已收齐。护照会保存到设备，不会上传。':'走近各处建筑入口，观察风景后收下印记。';
  $('journey-badges').replaceChildren(...CHAPTERS.map(c=>{const earned=chapterStatus(state,c.id).complete,span=document.createElement('span');span.className='journey-badge'+(earned?' earned':'');span.textContent=(earned?'✓ ':'○ ')+c.reward;return span;}));
  $('stroll-notes').replaceChildren(...state.notes.map(note=>{const p=document.createElement('p');p.textContent=note.title;return p;}));$('stroll-empty').hidden=state.notes.length>0;if(focusedChapter&&passportDialog.open)$('journey-chapters').querySelector(`[data-chapter="${focusedChapter}"]`)?.focus({preventScroll:true});
 }
 function gameComplete(game,score){
  const before=engine.status();
  const advancing=engine.snapshot().active&&before.chapter.id==='island-games'&&before.current?.game===game;
  commit({type:'game',game,score});
  if(!advancing)return null;
  const after=engine.status();
  return after.current?.game??(after.complete?'passport':null);
 }
 function noteAction(id){
  const state=engine.snapshot();
  if(!state.notes.some(note=>note.id===id))return 'collect';
  if(state.active&&state.replay?.chapter==='first-steps'&&!state.replay.done.includes('note'))return 'read';
  return null;
 }
 function collectNote(note){
  const action=noteAction(note.id);
  if(action)commit({type:'note',note},action==='read'?'已经重读这张便笺。':'灵感已收进漫游册。');
 }
 function nextAfterResult(game,next){
  const state=engine.snapshot(),status=engine.status();
  if(!state.active||status.chapter.id!=='island-games')return null;
  const task=status.chapter.tasks.find(task=>task.game===game);
  if(!task||!taskDone(state,task))return null;
  const current=status.current?.game??(status.complete?'passport':null);
  return current===next?next:null;
 }
 function start(chapter){if(!ready&&chapter!=='island-games')return;setDestination(null);persist({type:'start',chapter});const task=engine.status().current;if(task?.game)startGame(task.game);else{getWorld()?.setView('third');if(ready)$('scene').focus({preventScroll:true});}}
 async function photo(){if(photoBusy||!getWorld())return;photoBusy=true;draw();try{const blob=await getWorld().captureView();download(blob,name+'的小岛_明信片.png');commit({type:'photo'},'这一刻的风景已保存。');}catch{toast('暂时没能保存风景，请稍后再试。');}finally{photoBusy=false;draw();}}
 function download(blob,filename){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
 async function passport(){if(passportBusy)return;passportBusy=true;draw();try{download(await createPassport({name,brand,state:engine.snapshot()}),'BLUE-ISLE-漫游护照.png');toast('六枚风景印记，已经装进你的漫游护照。');}catch(error){toast(error.message||'护照暂时没能保存。');}finally{passportBusy=false;draw();}}
 function observationPanel(id){
  const stamp=STAMPS.find(s=>s.id===id);if(!stamp)return null;const state=engine.snapshot(),owned=state.stamps.includes(id),repeat=state.active&&state.replay?.chapter==='coast-stamps'&&!state.replay.done.includes('stamp:'+id),near=!!getWorld()?.canCollectStamp(id);
  if(state.chapter!=='coast-stamps'&&!near&&!owned)return null;
  const card=document.createElement('article'),kicker=document.createElement('p'),title=document.createElement('h3'),p=document.createElement('p'),button=document.createElement('button');card.className='observation-card';card.dataset.stamp=id;kicker.className='tile-kicker';kicker.textContent='海风印记 '+String(stamp.number).padStart(2,'0');title.textContent=stamp.name;title.tabIndex=-1;p.textContent=stamp.note;button.type='button';button.textContent=owned&&!repeat?'已收下这枚印记':near?repeat?'再次观察，保留原记录':'收下这枚风景印记':'走近入口后，可以收下';button.disabled=owned&&!repeat||!near;
  button.addEventListener('click',()=>{if(!getWorld()?.claimStamp(id)){toast('再靠近建筑入口一点，就能收下印记。');return;}const owner=getWorld(),generation=session.snapshot().generation;commit({type:'stamp',stamp:id},'收下风景印记：'+stamp.name);const wasFocused=document.activeElement===button;button.disabled=true;button.textContent='已收下这枚印记';if(wasFocused)title.focus({preventScroll:true});void session.flush().then(saved=>{if(getWorld()===owner&&saved.generation===generation&&saved.state.stamps.includes(id))owner?.acknowledgeCollection?.();}).catch(()=>{});});card.append(kicker,title,p,button);return card;
 }
 passportDialog.addEventListener('close',()=>{
  if(passportDialog.open||previewChapter===null)return;
  previewChapter=null;
  drawPassport();
 });
 cardLink.addEventListener('click',()=>destination?map.open():openDialog(passportDialog));document.querySelectorAll('[data-open-passport]').forEach(button=>button.addEventListener('click',()=>openDialog(passportDialog)));
 $('stroll-start').addEventListener('click',()=>{
  const chapter=previewChapter??engine.snapshot().chapter;
  passportDialog.close();
  start(chapter);
 });
 $('stroll-stop').addEventListener('click',()=>{
  const state=engine.snapshot();
  if(!state.active||(previewChapter??state.chapter)!==state.chapter)return;
  persist({type:'stop',chapter:state.chapter});
  passportDialog.close();
  if(ready)$('scene').focus({preventScroll:true});
 });
 $('stroll-primary').addEventListener('click',()=>{
  if(destination){setDestination(null);draw();$('scene').focus({preventScroll:true});return;}
  const task=engine.status().current;
  if(arrivalLabel(task)){
   if(task.id==='rest'){
    $('scene').focus({preventScroll:true});
    getWorld()?.interact();
   }else openPlace(task.place,{noteFirst:task.id==='note',returnFocus:()=>$('scene')});
  }else if(task?.action==='photo')photo();else if(task?.game)startGame(task.game);else if(task?.stamp)openPlace(task.place,{observationFirst:true});else openDialog(passportDialog);
 });
 function venueAction(place){
  if(!ready||hunt||!gameDestination||destination?.id!==place)return null;
  const activity=gameAt(place);
  return activity&&{id:'venue:'+place,label:activity.label};
 }
 function launchDestinationGame(place){
  const activity=ready&&!hunt&&destination?.id===place&&getWorld()?.arrivedAtRoute(lastTarget)?gameAt(place):null;
  if(!activity)return false;
  onVenueVisit(place);setDestination(null);draw();$('scene').focus({preventScroll:true});
  startGame(activity.game);
  return true;
 }
 $('stroll-game-start').addEventListener('click',()=>launchDestinationGame(destination?.id));
 $('stroll-follow').addEventListener('click',()=>{
  const world=getWorld();
  if(following){
   world?.stopRouteWalk();
   following=false;
  }else if(routeAvailable&&!arrived&&world?.startRouteWalk(lastTarget)){
   following=true;
  }else return;
  drawFollow();
  $('scene').focus({preventScroll:true});
 });
 $('stroll-photo').addEventListener('click',()=>{passportDialog.close();photo();});$('save-passport').addEventListener('click',passport);$('welcome-start').addEventListener('click',()=>{$('welcome-dialog').close();start('first-steps');});$('welcome-dialog').addEventListener('close',()=>{try{localStorage.setItem('blue-isle-welcome-v1','seen')}catch{}});$('context-action').addEventListener('click',()=>getWorld()?.interact());
 $('welcome-name').textContent=name;draw();
 return{openMap:map.open,getDestination:()=>destination&&(gameDestination?'game:':'')+destination.id,
  navigateToPlace:id=>chooseDestination(STAMPS.find(stamp=>stamp.id===id),true),
  arrivalGameAction:venueAction,launchDestinationGame,
  restoreDestination(id){
   const visitGame=typeof id==='string'&&id.startsWith('game:');
   const place=visitGame?id.slice(5):id;
   const next=allowMap?STAMPS.find(stamp=>stamp.id===place)??null:null;
   if(setDestination(next,visitGame))draw();
  },
  syncStorage:session.sync,flush:session.flush,prepareBackup:session.prepareBackup,visit(place){if(['about','work'].includes(place))commit({type:'read',place});},collectNote,noteAction,observationPanel,gameComplete,nextAfterResult,seatChanged(value){if(value)commit({type:'rest'});document.body.classList.toggle('is-sitting',value);},navigation(nav){
  if(!nav||nav.id!==lastTarget)return;
  const walking=Boolean(nav.following),atDestination=nav.arrived&&!walking;
  if(arrived!==atDestination||following!==walking||routeAvailable!==nav.pathAvailable){
   arrived=atDestination;
   following=walking;
   routeAvailable=nav.pathAvailable;
   if(destination)drawDestination();else drawPrimary();
   drawFollow();
  }
  let direction;
  if(following)direction='正在沿蓝点前往';
  else if(!nav.pathAvailable)direction='先从开阔处走近地标';
  else if(arrived)direction='到了，试试附近的互动';
  else if(Math.abs(nav.bearing)<.42)direction='沿前方的蓝点慢慢走';
  else if(Math.abs(nav.bearing)>2.6)direction='转身，再沿蓝点前进';
  else direction=nav.bearing>0?'向左转，再沿蓝点前进':'向右转，再沿蓝点前进';
  $('stroll-direction').textContent=direction;
  $('stroll-distance').textContent=arrived?'就在附近':nav.pathAvailable?'沿路约 '+Math.round(nav.remainingDistance):'直线约 '+Math.round(nav.distance);
  $('stroll-compass').style.transform='rotate('+(-nav.bearing)+'rad)';
 },context(value){contextId=value?.id??null;$('context-action').hidden=!value;document.body.classList.toggle('has-context',!!value);if(value)$('context-label').textContent=value.label;if(arrived&&!destination)drawPrimary();},gameState(value){if(hunt===value)return;hunt=value;arrived=false;draw();},worldReady(){ready=true;if(engine.snapshot().active)getWorld()?.setView('third');draw();let seen=false;try{seen=!!localStorage.getItem('blue-isle-welcome-v1')}catch{}if(!document.body.classList.contains('shared-island-mode')&&!seen&&!welcomeShown&&!document.querySelector('dialog[open]')){welcomeShown=true;openDialog($('welcome-dialog'));}},worldUnavailable(){ready=false;arrived=false;lastTarget='';contextId=null;draw();$('context-action').hidden=true;},photo};
}
