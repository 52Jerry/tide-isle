import {createSceneSession} from './scene-session.mjs?v=assets-v4312';
import {createFailureDiagnostics} from './failure-diagnostics.mjs?v=assets-v4312';
import {createRetryableModule} from './retryable-module.mjs?v=assets-v4312';
import {GARDEN_NOTES} from './adventure-data.mjs?v=assets-v4312';
import {parsePuzzleCode} from './route-puzzle.mjs?v=assets-v4312';
import {applyBrand} from './brand-theme.js?v=assets-v4312';
import {initVisitorBackup} from './visitor-backup.js?v=assets-v4312';
import {getStorage,readJourney,refreshVisitor,markVisited,settleVisitorWrites,KEYS} from './visitor-data.mjs?v=assets-v4312';
import {initIslandUI} from './island-ui.js?v=assets-v4312';
import {createIslandAudio} from './island-audio.js';
import {LANDMARKS} from './island-data.mjs?v=assets-v4312';
import {initGames} from './games.js?v=assets-v4312';
import {createDialogFocus} from './dialog-focus.js?v=assets-v4312';
import {preservesGuidedWalk} from './scene-input.mjs?v=assets-v4312';
import {observeVisitorStorage} from './visitor-sync.mjs?v=assets-v4312';
import {getSiteContent,galleryExhibits,workHref} from './site-content.js?v=assets-v4312';
import {initStroll} from './stroll-experience.js?v=assets-v4312';
import {prepareHallIsland,mountHallIsland} from './hall-island-ui.mjs';
import {initExplorerAccount} from './account/explorer-account.mjs';
import {rememberHallReturn,takeHallReturn,rememberRoundReload,takeRoundReload,rememberGuestScene as saveGuestScene,takeGuestScene} from './hall-return.mjs';
export async function startApp({isCurrent=()=>true}={}){
const hallContext=await prepareHallIsland();if(hallContext===false||!isCurrent())return;
const accountWorkspace=await initExplorerAccount();
try{await refreshVisitor(getStorage());}catch{}
if(!isCurrent())return;
const loadWorldModule=createRetryableModule(attempt=>import(new URL(`./runtime/world.js?v=assets-v4312&attempt=${attempt}`,location.href).href));
const $=id=>document.getElementById(id),contentData=getSiteContent(),profile=contentData.profile;
const gallery=galleryExhibits(contentData.works);
applyBrand(contentData);
document.querySelectorAll('[data-profile-name]').forEach(el=>el.textContent=profile.name);
const visited=new Set(readJourney(getStorage()).visited),pendingVisits=new Map(),placeDialog=$('place-dialog');let world=null,toastTimer;
const sharedIsland=hallContext?mountHallIsland(hallContext,{getWorld:()=>world,toast,showDialog}):null;
const failureDiagnostics=createFailureDiagnostics();
const islandAudio=createIslandAudio(),soundToggle=$('island-sound');
soundToggle.checked=false;
function syncSound(){islandAudio.setQuiet(!world||document.hidden||!!document.querySelector('dialog[open]'));}
soundToggle.addEventListener('change',async()=>{
 const requested=soundToggle.checked;
 if(!await islandAudio.setEnabled(requested)&&soundToggle.checked===requested){
  soundToggle.checked=false;
  toast('当前浏览器暂时无法开启小岛音效。');
 }
});
document.addEventListener('visibilitychange',syncSound);
function toast(message,duration=4000){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);if(duration>0)toastTimer=setTimeout(()=>$('toast').classList.remove('show'),duration);}
const dialogFocus=createDialogFocus({fallbackTarget:target=>{
 if(target?.matches('[data-open-games]')){
  if(world&&target.closest('#loading'))return $('scene');
  return document.querySelector('.games-launch');
 }
 if(target?.id==='context-action')return $('scene');
 return null;
}});
function showDialog(dialog,options){
 world?.clearInput({dialogOpening:true,preserveGuide:preservesGuidedWalk(dialog)});
 dialogFocus.open(dialog,options);
 syncSound();
}
// Opening a modal already clears input synchronously. Its queued close event
// must not cancel a fresh scene key pressed after the modal has closed.
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();});});
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('close',syncSound));
const preferences=initIslandUI({openDialog:showDialog,onQuality:quality=>world?.setQuality(quality),toast});
const sharedPuzzle=parsePuzzleCode(new URLSearchParams(location.search).get('puzzle'));
const games=initGames({getWorld:()=>world,openDialog:showDialog,toast,persistBoards:!hallContext&&!getStorage()?.owner,persistRoute:sharedPuzzle===null,navigateToPlace:hallContext?null:id=>stroll.navigateToPlace(id),onComplete:(game,score)=>stroll.gameComplete(game,score),nextAfterResult:(game,next)=>stroll.nextAfterResult(game,next)}),stroll=initStroll({getWorld:()=>world,openDialog:showDialog,toast,name:profile.name,brand:contentData.brand.name,allowMap:!hallContext,startGame:(game,seed)=>games.startGame(game,seed),gameAt:games.gameAt,onVenueVisit:markPlaceVisited,openPlace,onState:loaded=>games.syncStorage(loaded)});
let tabs,leavingForHall=false,pendingScene=null;
try{tabs=sessionStorage;}catch{}
const navigationType=performance.getEntriesByType('navigation')[0]?.type;
const activeStorage=getStorage(),activeGeneration=readJourney(activeStorage).generation;
const reloadScope=()=>({entry:location.pathname+location.search,workspace:activeStorage?.owner??null,generation:activeGeneration});
function snapshotRoundScene(){
 const rounds=games.snapshotRounds(),pendingHunt=pendingScene?.rounds?.hunt;
 const activity=games.snapshotActivity();
 return {
  pose:world?.getRoamingPose()??pendingScene?.pose,
  rounds:pendingHunt?{...rounds,hunt:rounds?.hunt??pendingHunt}:rounds,
  destination:stroll.getDestination()??pendingScene?.destination,
  activity:!world&&activity==='roaming'?(pendingScene?.activity??activity):activity,
 };
}
if(!hallContext)document.querySelectorAll('[data-open-hall], .account-hall-link').forEach(link=>{
 link.addEventListener('click',async event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
  event.preventDefault();
  if(leavingForHall)return;
  leavingForHall=true;
  const href=event.currentTarget.href;
  const storage=getStorage(),generation=readJourney(storage).generation;
  const sameWork=storage===activeStorage&&generation===activeGeneration;
  const {pose,...scene}=sameWork?snapshotRoundScene():{pose:world?.getRoamingPose()};
  rememberHallReturn(tabs,pose,{...scene,workspace:storage?.owner??null,generation,puzzle:sharedPuzzle});
  world?.clearInput();
  let timer;
  try{
   await Promise.race([
    stroll.flush().then(()=>settleVisitorWrites()),
    new Promise(resolve=>{timer=setTimeout(resolve,400);}),
   ]);
  }catch{}finally{
   clearTimeout(timer);
   location.assign(href);
  }
 });
});
function readHallReturn(){
 if(hallContext)return;
 const url=new URL(location.href);
 const storage=getStorage();
 const saved=takeHallReturn(tabs,url.search,{back:navigationType==='back_forward'||leavingForHall,workspace:storage?.owner??null,generation:readJourney(storage).generation,puzzle:sharedPuzzle});
 leavingForHall=false;
 if(saved){
  $('account-dialog')?.close();
  games.restoreRounds(saved.rounds);
  pendingScene=saved;
  games.restoreActivity(saved.activity,saved.rounds?.result);
 }
 if(url.searchParams.get('from')==='hall'){
  url.searchParams.delete('from');
  history.replaceState(history.state,'',url);
 }
 return saved;
}
function resumeRoundScene(){
 if(!pendingScene)return;
 const {pose,rounds,destination,fromReload,activity}=pendingScene;
 pendingScene=null;
 if(pose)world.restoreRoamingPose(pose);
 const continuedHunt=rounds?.hunt&&world.resumeHunt(rounds.hunt);
 stroll.restoreDestination(destination);
 if(document.querySelector('dialog[open]'))return;
 if(!activity&&(continuedHunt||fromReload&&rounds&&games.snapshotRounds()))games.openHub();
 else if(continuedHunt&&activity==='hunt')$('scene').focus({preventScroll:true});
}
function renderVisited(){
 $('discovered').textContent=visited.size;
 document.querySelectorAll('[data-place],[data-dot]').forEach(el=>el.classList.toggle('visited',visited.has(el.dataset.place||el.dataset.dot)));
}
let refreshing=false,refreshAgain=false;
observeVisitorStorage(()=>{
 refreshAgain=true;if(refreshing)return;refreshing=true;
 (async()=>{try{while(refreshAgain){
  refreshAgain=false;const storage=getStorage();try{await refreshVisitor(storage);}catch{}
  const loaded=readJourney(storage);stroll.syncStorage(loaded);preferences.syncStorage();
  for(const [id,pending]of pendingVisits)if(pending.generation!==loaded.generation)pendingVisits.delete(id);visited.clear();for(const id of [...loaded.visited,...pendingVisits.keys()])visited.add(id);renderVisited();
 }}finally{refreshing=false;}})().catch(error=>toast(error.message||'本机进度暂时无法同步。'));
});
function paragraph(text){const p=document.createElement('p');p.className='body-copy';p.textContent=text;return p;}
function makeTile(kicker,title,text,type='work-tile'){const tile=document.createElement('article');tile.className=type;const label=document.createElement('span');label.className='tile-kicker';label.textContent=kicker;const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=text;tile.append(label,h,p);return tile;}
function workTile(work,index,exhibit){
 const section=work.caseStudy?.sections[exhibit?.sectionIndex];
 const tile=exhibit?document.createElement('article'):makeTile(String(index+1).padStart(2,'0')+' · '+(work.type||'创作'),work.title,work.summary);
 if(exhibit){
  tile.className='work-tile exhibit-tile';
  tile.append(paragraph(section?.text??work.summary));
 }
 const cover=exhibit?.image??work.cover;
 if(cover){
  const img=document.createElement('img');
  img.className='work-cover';img.loading='lazy';img.src=cover;img.alt=exhibit?.alt??work.title;
  img.addEventListener('error',()=>img.remove(),{once:true});
  tile.prepend(img);
 }
 const links=document.createElement('div');
 links.className='work-links';
 function addLink(href,label,className){
  if(!href)return;
  const a=document.createElement('a');
  a.href=href;a.textContent=label;a.className=className;a.target='_blank';a.rel='noopener noreferrer';
  links.append(a);
 }
 const destination=workHref(work,contentData);
 const primary=section?destination+'#section-'+(exhibit.sectionIndex+1):destination;
 addLink(primary,section?'阅读案例章节 ↗':work.caseStudy?'阅读完整案例 ↗':work.linkLabel||'打开作品 ↗','work-link');
 if(work.caseStudy)addLink(work.url,work.linkLabel||'打开作品 ↗','work-secondary');
 tile.append(links);
 return tile;
}
const notes=GARDEN_NOTES;
function markPlaceVisited(key){
 visited.add(key);
 const pendingVisit={generation:readJourney(getStorage()).generation};
 pendingVisits.set(key,pendingVisit);
 markVisited(getStorage(),key,{expectedGeneration:pendingVisit.generation})
  .then(()=>{if(pendingVisits.get(key)===pendingVisit)pendingVisits.delete(key);})
  .catch(error=>toast(error.message||'这个地点暂时只记在本页。'));
 $('discovered').textContent=visited.size;
 document.querySelectorAll(`[data-place="${key}"],[data-dot="${key}"]`).forEach(el=>el.classList.add('visited'));
}
function openPlace(key,{observationFirst=false,noteFirst=false,exhibitIndex,returnFocus}={}){
 if(!['about','work','garden'].includes(key)&&!LANDMARKS[key])return;
 markPlaceVisited(key);const content=$('place-content');content.replaceChildren();
 if(LANDMARKS[key]){const landmark=LANDMARKS[key];$('place-kicker').textContent=`${landmark.number} · 新的风景`;$('place-title').textContent=landmark.name;$('place-lead').textContent=landmark.lead;content.append(paragraph(landmark.text));const overview=document.createElement('button');overview.className='profile-trigger';overview.textContent='切换全景看看 ↗';overview.addEventListener('click',()=>{placeDialog.close();world?.setView('overview');});content.append(overview);}
 else if(key==='about'){$('place-kicker').textContent='01 · 关于我';$('place-title').textContent=`欢迎来到我的小岛。`;$('place-lead').textContent='世界很大，先从这个小小的角落认识我。';content.append(paragraph(profile.bio));if(contentData.contact.email||contentData.contact.url){const links=document.createElement('div');links.className='work-links';for(const [href,label]of [[contentData.contact.email?'mailto:'+encodeURIComponent(contentData.contact.email):'','写封邮件 ↗'],[contentData.contact.url,'更多联系方式 ↗']])if(href){const a=document.createElement('a');a.href=href;a.className='work-link';a.textContent=label;a.rel='noopener noreferrer';links.append(a);}content.append(links);}}
 else if(key==='work'){
  const exhibit=gallery[exhibitIndex],work=exhibit&&contentData.works.find(work=>work.id===exhibit.workId);
  $('place-kicker').textContent='02 · 作品展厅';
  $('place-title').textContent=exhibit?.title??'小岛上的作品。';
  $('place-lead').textContent=exhibit?.sectionIndex!==undefined?work.title:exhibit?(work.type||'作品介绍'):'从一个想法，慢慢搭建成可以体验的作品。';
  if(work)content.append(workTile(work,0,exhibit));
  else for(const [i,item] of contentData.works.entries())content.append(workTile(item,i));
  if(!contentData.works.length)content.append(paragraph('新的作品正在整理中。'));
 }
 else{
  $('place-kicker').textContent='03 · 灵感花园';$('place-title').textContent='灵感在这里生长。';$('place-lead').textContent='挑一张喜欢的便笺，收进这趟漫游。';
  const noteButtons=[];
  function refreshNotes(){
   for(const {note,button} of noteButtons){
    const action=stroll.noteAction(note.id);
    button.disabled=!action;
    button.textContent=action==='read'?'再读这张便笺':action==='collect'?'收进漫游册':'已收进漫游册';
   }
  }
  for(const note of notes){
   const tile=makeTile('花园便笺',note.title,note.text,'garden-note'),button=document.createElement('button');
   button.className='note-collect';
   button.addEventListener('click',()=>{
    const hadFocus=document.activeElement===button;
    stroll.collectNote(note);
    refreshNotes();
    if(button.disabled&&hadFocus){
     const title=tile.querySelector('h3');
     title.tabIndex=-1;
     title.focus({preventScroll:true});
    }
   });
   noteButtons.push({note,button});
   tile.append(button);content.append(tile);
  }
  refreshNotes();
 }
 const activity=games.activityAt(key,()=>placeDialog.close());if(activity)content.prepend(activity);
 if(contentData.isDraft){const p=document.createElement('p');p.className='draft-note';p.textContent='当前浏览器的内容草稿预览';content.append(p);}const observation=stroll.observationPanel(key);
 if(observation&&observationFirst){
  content.prepend(observation);
  $('place-lead').textContent='印记会保存在漫游护照里。';
 }else if(observation)content.append(observation);
 stroll.visit(key);
 showDialog(placeDialog,{returnFocus});
 placeDialog.scrollTop=0;
 if(observationFirst)observation?.querySelector('button:enabled')?.focus({preventScroll:true});
 if(noteFirst)content.querySelector('.note-collect:enabled')?.focus();
}
document.querySelectorAll('[data-place]').forEach(button=>button.addEventListener('click',()=>openPlace(button.dataset.place)));
$('help-button').addEventListener('click',()=>showDialog($('help-dialog')));
document.querySelectorAll('[data-reset-world]').forEach(button=>button.addEventListener('click',()=>{if(!world)return;world.reset();$('settings-dialog').close();$('scene').focus({preventScroll:true});toast('已经回到起点，换个方向逛逛吧。');}));
$('nearby').addEventListener('click',()=>world?.interact());
const backup=initVisitorBackup({toast,getWorld:()=>world,getStartup:()=>window.BlueIsleStartup?.snapshot(),getLastFailure:failureDiagnostics.snapshot,beforeExport:async()=>{const pending=await stroll.prepareBackup();await settleVisitorWrites();return {...pending,visited:[...pendingVisits.keys()],...(preferences.hasUnsaved()?{quality:preferences.getQuality()}:{}),unsaved:pending.unsaved||pendingVisits.size>0||preferences.hasUnsaved()};}});
accountWorkspace.attach({openDialog:showDialog,rememberGuestScene(){
 if(!hallContext&&!activeStorage?.owner){const {pose,rounds,destination}=snapshotRoundScene();saveGuestScene(tabs,pose,rounds,activeGeneration,destination);}
},beforeSwitch:async()=>{const pending=await stroll.prepareBackup();await settleVisitorWrites();if(pending.unsaved||pendingVisits.size||preferences.hasUnsaved())throw new Error('本页还有未保存的操作，请先下载存档备份后再切换。');}});
$('discovered').textContent=visited.size;for(const key of visited)document.querySelectorAll(`[data-place="${key}"],[data-dot="${key}"]`).forEach(el=>el.classList.add('visited'));
let loadingDismiss=null;
function finishLoading(){document.querySelectorAll('.world-content').forEach(content=>content.inert=false);clearTimeout(loadingDismiss);$('loading').inert=true;$('loading').classList.add('done');loadingDismiss=setTimeout(()=>{if($('loading').classList.contains('done'))$('loading').hidden=true},350);}
let qualityMessage='';
function clearQualityStatus(){const status=$('quality-status');if(status){status.hidden=true;status.textContent='';delete status.dataset.phase;}$('quality-mode').setAttribute('aria-busy','false');if($('toast').textContent===qualityMessage){clearTimeout(toastTimer);$('toast').classList.remove('show');}qualityMessage='';}
function showQualityStatus(state){
 const actual=state.target==='lite'?'流畅画质':'标准画质',label=state.preference==='auto'?'自动画质':actual,pending=['queued','preparing'].includes(state.phase),status=$('quality-status');
 qualityMessage=state.phase==='failed'?`画质暂时未能切换，当前仍为${state.effective==='lite'?'流畅画质':'标准画质'}。可以再选一次重试。`:pending?`正在准备${label}，完成后自动生效。`:state.preference==='auto'?(state.adaptation==='frame-budget'?`画面已自动调整为${actual}。`:`已启用自动画质，当前为${actual}。`):`已切换为${label}。`;
 $('quality-mode').setAttribute('aria-busy',String(pending));if(status){status.hidden=false;status.dataset.phase=state.phase;status.textContent=qualityMessage;}
 if(!$('settings-dialog').open)toast(qualityMessage,pending?0:4000);
}
$('settings-dialog').addEventListener('close',()=>{const status=$('quality-status');if(status&&!status.hidden&&['queued','preparing'].includes(status.dataset.phase))toast(qualityMessage,0);});
$('settings-button').addEventListener('click',()=>{if($('toast').textContent===qualityMessage){clearTimeout(toastTimer);$('toast').classList.remove('show');}});
function renderUnavailable(reason='load-failed'){
 clearQualityStatus(); document.querySelectorAll('[data-reset-world]').forEach(button=>button.disabled=true);delete document.body.dataset.cameraView;$('camera-toolbar').hidden=true;finishLoading();$('fallback').hidden=false;$('labels').hidden=true;$('scene').hidden=true;$('nearby').hidden=true;document.body.classList.remove('has-context','is-sitting');document.querySelector('.touch-controls').hidden=true;document.querySelector('.keyboard-hint').hidden=true;$('fallback-title').textContent=reason==='context-lost'?'画面暂时中断了':'小岛暂时没有准备好';$('fallback-message').textContent='可以重新载入，或先阅读介绍与作品。你的本机进度会保留。';
}
const session=createSceneSession({
 renderTimeout:15000,
 onDiagnostics:state=>window.dispatchEvent(new CustomEvent('blue-isle:startup',{detail:state})),
 onError:error=>console.error('Blue Isle scene:',error),
 onState:state=>{
  if(state.phase==='unavailable'&&world)failureDiagnostics.capture(()=>world.getDiagnostics(),{reason:state.reason,generation:state.generation});
  world=state.resource;document.body.dataset.runtime=state.phase==='unavailable'?'unavailable':state.phase;document.body.dataset.sceneGeneration=state.generation;
  syncSound();
  backup.showRecoveryReport(state.phase==='unavailable'&&failureDiagnostics.has());
  if(state.phase==='loading'){
   clearQualityStatus();clearTimeout(loadingDismiss);games.worldUnavailable();stroll.worldUnavailable();sharedIsland?.unavailable();document.querySelectorAll('[data-reset-world]').forEach(button=>button.disabled=true);$('camera-toolbar').hidden=true;$('fallback').hidden=true;$('loading').hidden=false;$('loading').inert=false;document.querySelectorAll('.world-content').forEach(content=>content.inert=true);$('loading').classList.remove('done');$('loading-label').textContent='正在准备小岛';$('loading-progress').value=0;$('labels').hidden=false;document.querySelector('.touch-controls').hidden=false;document.querySelector('.keyboard-hint').hidden=false;
  }else if(state.phase==='ready'){
   if(world.getDiagnostics().quality.requested!==preferences.getQuality())world.setQuality(preferences.getQuality());
   document.querySelectorAll('[data-reset-world]').forEach(button=>button.disabled=false);$('loading-progress').value=100;games.worldReady();stroll.worldReady();sharedIsland?.ready();finishLoading();resumeRoundScene();
  }else{
   games.worldUnavailable();stroll.worldUnavailable();sharedIsland?.unavailable();document.querySelectorAll('[data-reset-world]').forEach(button=>button.disabled=true);if(state.phase==='unavailable')renderUnavailable(state.reason);
  }
 },
 load:async({signal,isCurrent,remainingMs,fail,mark})=>{
  const old=$('scene'),canvas=old.cloneNode(false);for(const key of Object.keys(canvas.dataset))delete canvas.dataset[key];canvas.hidden=false;old.replaceWith(canvas);
  const {startWorld}=await loadWorldModule({signal});if(!isCurrent())return null;
  return startWorld({exhibitCards:gallery,audio:islandAudio,hallMode:Boolean(hallContext),hallState:sharedIsland?.getWorldState(),onHallAction:event=>sharedIsland?.action(event),onHallGameChange:value=>sharedIsland?.gameChanged(value),canvas,signal,isCurrent,remainingMs,quality:preferences.getQuality(),getRequestedQuality:()=>preferences.getQuality(),onQualityState:state=>{if(isCurrent())showQualityStatus(state);},onProgress:state=>{if(!isCurrent())return;mark(state.phase||'assets',state);$('loading-progress').value=({transfer:2,context:4,shaders:98,building:94,'first-frame':99})[state.phase]??Math.round(5+state.complete/Math.max(state.total,1)*85);$('loading-label').textContent=({transfer:'正在载入风景',context:'正在准备画面',shaders:'正在准备光影',building:'正在摆好建筑和花草','first-frame':'正在打开小岛'})[state.phase]||`正在载入风景 · ${state.complete} / ${state.total}`;},onVisit:openPlace,onMap:stroll.openMap,isPaused:()=>leavingForHall||!!document.querySelector('dialog[open]'),onNearby:key=>{$('nearby').hidden=!key;if(key)$('nearby-name').textContent={about:'抵达 · 关于我',work:'抵达 · 作品展厅',garden:'抵达 · 灵感花园',lighthouse:'抵达 · 灯塔海岸',grove:'抵达 · 风车林地',observatory:'抵达 · 海风观星台'}[key];},onSpeed:speed=>$('speed').textContent=speed==='sit'?'坐着看海':Math.abs(speed)>.12?'正在散步':'歇一会儿',onFailure:fail,onHuntChange:state=>{games.onHuntChange(state);stroll.gameState(state.running);},onSurprise:toast,onContextChange:stroll.context,onNavigation:stroll.navigation,getVenueAction:stroll.arrivalGameAction,onVenueAction:stroll.launchDestinationGame,onInteract:event=>event.type==='stamp'?openPlace(event.place,{observationFirst:true}):openPlace('work',{exhibitIndex:event.index}),onSeatChange:stroll.seatChanged});
 }
});
$('retry-world').addEventListener('click',()=>session.retry());
$('retry-world-lite')?.addEventListener('click',()=>{preferences.setQuality('lite');session.retry();});
window.addEventListener('pagehide',()=>{
 islandAudio.setQuiet(true);
 if(!hallContext&&!leavingForHall){
  const sameWork=getStorage()===activeStorage&&readJourney(activeStorage).generation===activeGeneration;
  const {pose,rounds,destination,activity}=sameWork?snapshotRoundScene():{};
  rememberRoundReload(tabs,pose,rounds,reloadScope(),{destination,activity});
 }
 clearTimeout(loadingDismiss);world?.clearInput();session.suspend();
});
window.addEventListener('pageshow',event=>{if(event.persisted){readHallReturn();session.ensure();syncSound();}});
const hallReturn=readHallReturn();
const reloadScene=hallContext?null:takeRoundReload(tabs,{...reloadScope(),reload:navigationType==='reload'});
const guestReturn=hallContext||activeStorage?.owner?null:takeGuestScene(tabs,activeGeneration);
const returnedScene=guestReturn??reloadScene;
const reloadActivity=!hallReturn&&returnedScene===reloadScene?reloadScene?.activity:null;
if(returnedScene&&!hallReturn){
 games.restoreRounds(returnedScene.rounds);
 pendingScene={...returnedScene,fromReload:true};
 games.restoreActivity(reloadActivity,returnedScene.rounds?.result);
}
if(sharedPuzzle!==null&&!hallReturn?.activity&&!reloadActivity){
 const restoredRoute=games.snapshotRounds()?.route;
 games.startGame('route',restoredRoute?.seed===sharedPuzzle?undefined:sharedPuzzle);
}
session.ensure();
}
