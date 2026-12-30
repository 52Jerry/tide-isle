import {createRoundClient} from './coop-round-client.mjs';
import {ROUND_GOAL,ROUND_PERSON_LIMIT,ROUND_SHELLS,ROUND_PICKUP_RANGE,ROUND_CONFIRMED_RANGE,ROUND_POSITION_MAX_AGE,roundPhase,roundContext} from './coop-round-rules.mjs';
import {canReconnectPresence} from './presence-client.mjs';
const RESULT_TITLES={complete:'接力完成',timeout:'本轮结束',cancelled:'岛主已收起接力'};
const ACCESS_ENDED=new Set(['signed-out','account_changed','not_found','locked']);
const PICKUP_WAIT=1800;
const PICKUP_WAIT_ERROR='还没同步你的位置，靠近海风贝后可以再拾取。';
const timeTaken=round=>Number.isFinite(round.startsAt)&&Number.isFinite(round.endedAt)&&round.endedAt>=round.startsAt
 ?Math.max(1,Math.ceil((round.endedAt-round.startsAt)/1000))+' 秒':'';
const setText=(node,value)=>{if(node.textContent!==value)node.textContent=value;};

export function rememberedRoundResult({round,history},playedRound){
 if(!playedRound||round?.status==='active')return null;
 const result=history.find(entry=>entry.id===playedRound&&Object.hasOwn(RESULT_TITLES,entry.status));
 const contributor=result?.contributors?.find(member=>member.mine);
 if(contributor)return{...result,ownCount:contributor.count};
 if(round?.id!==playedRound||!Object.hasOwn(RESULT_TITLES,round.status))return null;
 const me=round.members.find(member=>member.mine&&member.playing);
 if(!me)return null;
 const {id,status,startsAt,endedAt,pickups}=round;
 return{id,status,startsAt,endedAt,count:pickups.length,ownCount:me.count};
}

function historyItem(result){
 const item=document.createElement('li'),duration=timeTaken(result);
 item.dataset.roundId=result.id;
 const label=(result.status==='complete'?'完成':result.status==='timeout'?'时间到':'已收起')+' · '+result.count+' / 6'+(duration?' · '+duration:'')+' · '+new Date(result.endedAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
 if(!result.contributors?.length){item.textContent=label;return item;}
 const details=document.createElement('details'),summary=document.createElement('summary'),list=document.createElement('ul');
 summary.textContent=label;list.className='coop-history-contributors';
 for(const member of result.contributors){
  const row=document.createElement('li');
  row.textContent=member.nickname+(member.mine?'（你）':'')+' · '+member.count+' 枚';
  list.append(row);
 }
 details.append(summary,list);item.append(details);
 return item;
}
export function mountCoopRound({hallId,sessionKey,panel,getWorld,getPresence,getPickupPresence,reconnect,showDialog,onAccessInterrupted=()=>{}}){
 const launch=document.createElement('button');launch.className='coop-launch';launch.textContent='玩海风接力';panel.querySelector('.shared-island-actions').append(launch);
 const dialog=document.createElement('dialog');dialog.id='coop-round-dialog';dialog.className='coop-dialog';dialog.setAttribute('aria-labelledby','coop-title');
 dialog.innerHTML='<button class="coop-close" data-close aria-label="关闭海风接力">×</button><p class="coop-kicker">和伙伴一起完成</p><h2 id="coop-title">海风接力</h2><p class="coop-rules">2–4 位伙伴准备后，由岛主开始。90 秒内一起收集 6 枚海风贝，每人最多 4 枚。走近后按 E 拾起。</p><p class="coop-status" role="status"></p><ul class="coop-members" aria-label="本轮伙伴与贡献"></ul><div class="coop-buttons"><button data-round="create">邀请伙伴准备</button><button data-round="ready">我准备好了</button><button data-round="start">开始接力</button><button data-round="cancel">收起这一轮</button><button data-round="refresh">刷新记录</button></div><p class="coop-message" role="status"></p><details><summary>最近的接力</summary><ol class="coop-history"></ol></details><p class="coop-note">只记录大厅称呼、收集数量和本轮结果；个人漫游存档各自保留。</p>';
 document.body.append(dialog);
 const hud=document.createElement('section');hud.className='coop-hud';hud.hidden=true;hud.setAttribute('aria-label','海风接力进度');hud.innerHTML='<strong>海风接力</strong><span class="coop-clock"></span><p class="coop-progress" role="status"></p><p class="coop-hint" role="status"></p><div><button class="coop-guide">带我去海风贝</button><button class="coop-reconnect" hidden>重新连接</button><button class="coop-details">本轮伙伴</button><button class="coop-dismiss" hidden>收起成绩</button></div>';document.body.append(hud);
 const $=s=>dialog.querySelector(s);
 const hint=hud.querySelector('.coop-hint'),guide=hud.querySelector('.coop-guide'),reconnectButton=hud.querySelector('.coop-reconnect');
 const detailsButton=hud.querySelector('.coop-details'),dismiss=hud.querySelector('.coop-dismiss');
 const historyList=$('.coop-history'),clock=hud.querySelector('.coop-clock');
 const resultKey='blue-isle-played-round:'+hallId+':'+sessionKey;
 let state,playedRound=null,settlement=null,lastMemberKey='',lastHistoryKey='',available=false,lastPhase='',lastConnection,accessEnded=false;
 let pendingPickup=null,pickupNotice=null;
 try{playedRound=sessionStorage.getItem(resultKey);}catch{}
 function rememberRound(id){
  if(playedRound===id)return;
  playedRound=id;
  try{
   if(id)sessionStorage.setItem(resultKey,id);
   else sessionStorage.removeItem(resultKey);
  }catch{}
 }
 const client=createRoundClient({hallId,sessionKey,canPoll:()=>available&&!document.hidden,onChange:value=>{
  state=value;
  // A rejected pickup is reported before the client's automatic readback.
  // Hold that message in the visible play HUD even if polling clears it.
  if(pendingPickup?.sending&&value.round?.id===pendingPickup.roundId&&value.busy&&value.status==='ready'&&value.message){
   noticePickup(pendingPickup,value.message);
  }
  if(!accessEnded&&ACCESS_ENDED.has(value.status)){
   accessEnded=true;
   onAccessInterrupted({status:value.status,message:value.message});
  }
  syncWorld();draw();
 }});
 state=client.snapshot();
 function syncWorld(){
  const status=state.status==='ready'&&getPresence()?.status!=='connected'?'offline':state.status;
  getWorld()?.setCoopRound({...state,status,clock:client.time()});
 }
 function draw(){
  checkPickup();
  const connection=getPresence()?.status,connected=connection==='connected';
  const r=state.round,phase=roundPhase(r,client.time()),me=r?.members.find(m=>m.mine),playing=['countdown','playing','confirming'].includes(phase),openRound=r&&['lobby','active'].includes(r.status);
  if(state.status==='ready'&&playing&&me?.playing)rememberRound(r.id);
  settlement=rememberedRoundResult(state,playedRound);
  const seconds=r?Math.max(0,Math.ceil(((phase==='countdown'?r.startsAt:r.deadline)-client.time())/1000)):0;
  const status=state.status!=='ready'?(state.message||'正在读取接力记录。'):phase==='idle'?'还没有接力，岛主可以邀请大家一起准备。':phase==='lobby'?'等伙伴准备 · '+r.members.filter(m=>m.ready&&m.online).length+' 位已就绪':phase==='countdown'?'还有 '+seconds+' 秒，一起出发！':phase==='playing'?'已收集 '+r.pickups.length+' / 6 · 剩余 '+seconds+' 秒':phase==='confirming'?'时间到了，正在确认本轮结果。':phase==='complete'?'接力完成！每一枚都有伙伴的帮助。':phase==='timeout'?'这次收集了 '+r.pickups.length+' / 6，准备好可以再来一轮。':'这一轮已收起，准备好可以重新开始。';
  setText($('.coop-status'),status);setText($('.coop-message'),state.message||(!connected&&openRound?'先连接同岛小岛，再准备或收集。':''));
  launch.disabled=!available;launch.textContent=phase==='lobby'?'伙伴正在准备':playing?'查看海风接力':r&&phase!=='idle'?'接力结果 / 再玩一轮':'玩海风接力';
  const buttons=Object.fromEntries([...dialog.querySelectorAll('[data-round]')].map(b=>[b.dataset.round,b]));
  buttons.create.hidden=!state.owner||Boolean(openRound);buttons.create.textContent=r?'再开一轮':'邀请伙伴准备';buttons.create.disabled=state.busy||state.status!=='ready'||!connected;
  buttons.ready.hidden=phase!=='lobby';buttons.ready.textContent=me?.ready?'取消准备':'我准备好了';buttons.ready.disabled=state.busy||state.status!=='ready'||!connected;
  buttons.start.hidden=!state.owner||phase!=='lobby';buttons.start.disabled=state.busy||!connected||!me?.ready||r.members.filter(m=>m.ready&&m.online).length<2;
  buttons.cancel.hidden=!state.owner||!openRound;buttons.cancel.disabled=state.busy||state.status!=='ready';buttons.refresh.disabled=state.busy;
  const memberKey=JSON.stringify(r?.members??[]);if(lastMemberKey!==memberKey){lastMemberKey=memberKey;$('.coop-members').replaceChildren(...(r?.members??[]).map(m=>{const li=document.createElement('li'),name=document.createElement('span'),result=document.createElement('span');name.textContent=m.nickname+(m.mine?'（你）':'');result.textContent=phase==='lobby'?(m.online?(m.ready?'已准备':'还没准备'):'暂时离开'):(m.playing?m.count+' 枚'+(!m.online?' · 暂时离开':''):'旁观中');li.append(name,result);return li;}));}
  const historyKey=JSON.stringify(state.history);if(lastHistoryKey!==historyKey){lastHistoryKey=historyKey;historyList.replaceChildren(...state.history.map(historyItem));if(!state.history.length){const li=document.createElement('li');li.textContent='完成一轮后，会留在这里。';historyList.append(li);}}
  hud.hidden=!playing&&!settlement;hud.dataset.phase=settlement?.status??phase;hud.classList.toggle('coop-result',Boolean(settlement));
  hud.setAttribute('aria-label',settlement?'海风接力成绩':'海风接力进度');
  setText(hud.querySelector('strong'),settlement?RESULT_TITLES[settlement.status]:'海风接力');
  const clockText=settlement?timeTaken(settlement):phase==='countdown'?seconds+' 秒后出发':phase==='confirming'?'确认中':seconds+' 秒';
  setText(clock,clockText);clock.hidden=!clockText;
  const count=settlement?.count??r?.pickups.length??0,ownCount=settlement?.ownCount??me?.count??0;
  setText(hud.querySelector('.coop-progress'),'共同收集 '+count+' / '+ROUND_GOAL+' · 你 '+ownCount+' / '+ROUND_PERSON_LIMIT);
  let hintText=state.status!=='ready'?state.message:!me?.playing?'本轮已开始，你可以观战，下一轮再一起。':me.count>=4?'你已收满四枚，等伙伴接上。':'走近贝壳，按 E 拾起。';
  if(connected&&state.status==='ready'&&phase==='playing'&&pickupNotice?.roundId===r?.id&&performance.now()<pickupNotice.until){
   hintText=pickupNotice.text;
  }
  if(connected&&state.status==='ready'&&phase==='playing'&&pendingPickup?.settle)hintText='正在同步你的位置，稍等一下。';
  if(!connected)hintText=phase==='confirming'?'时间已到，恢复连接后可查看结果。':connection==='connecting'?'正在连接同岛，倒计时继续。':'同岛连接中断，倒计时继续。恢复连接后可回到本轮。';
  setText(hint,settlement?'成绩已记入最近的接力。':hintText);
  reconnectButton.hidden=!playing||!canReconnectPresence(connection);reconnectButton.disabled=!available;
  guide.hidden=!playing||!connected;
  guide.disabled=phase!=='playing'||!me?.playing||me.count>=4||state.status!=='ready'||!connected;
  setText(detailsButton,settlement?'查看本轮成绩':'本轮伙伴');
  dismiss.hidden=!settlement;
  panel.classList.toggle('coop-in-progress',playing);
  if(lastPhase==='lobby'&&playing&&dialog.open){
   dialog.close();
   if(available&&!document.querySelector('dialog[open]'))document.getElementById('scene')?.focus({preventScroll:true});
  }
  lastPhase=phase;
 }
 launch.addEventListener('click',()=>{draw();showDialog(dialog);void client.refresh();});
 detailsButton.addEventListener('click',()=>{
  showDialog(dialog);
  if(!settlement||settlement.id===state.round?.id)return;
  const entry=[...historyList.children].find(item=>item.dataset.roundId===settlement.id);
  const details=entry?.querySelector('details');
  if(details){
   historyList.parentElement.open=true;
   details.open=true;
   details.querySelector('summary').focus();
  }
 });
 guide.addEventListener('click',()=>{getWorld()?.guideCoopRound();document.getElementById('scene').focus({preventScroll:true});});
 dismiss.addEventListener('click',()=>{rememberRound(null);draw();document.getElementById('scene').focus({preventScroll:true});});
 reconnectButton.addEventListener('click',()=>{document.getElementById('scene').focus({preventScroll:true});void reconnect();});
 dialog.querySelectorAll('[data-round]').forEach(button=>button.addEventListener('click',()=>{const action=button.dataset.round;if(action==='ready')void client.ready(!state.round?.members.find(m=>m.mine)?.ready);else if(action==='refresh')void client.refresh();else void client[action]();}));
 function noticePickup(pickup,text){
  pickupNotice={roundId:pickup.roundId,text,until:performance.now()+4500};
 }
 function currentPickup(pickup){
  if(!available||accessEnded||document.hidden||state.status!=='ready'||state.round?.id!==pickup.roundId||roundPhase(state.round,client.time())!=='playing')return null;
  const position=getPickupPresence();
  if(!position||position.leaseId!==pickup.leaseId)return null;
  const player=getWorld()?.getHallPresencePoint(),shell=ROUND_SHELLS[pickup.slot];
  if(!player||player.seatBlend>=.1||Math.hypot(player.x-shell.x,player.z-shell.z)>=ROUND_PICKUP_RANGE){
   noticePickup(pickup,'离开了海风贝旁边，靠近后可以再拾取。');
   return null;
  }
  if(roundContext({...state,busy:false},player,client.time())?.id!=='coop:shell:'+pickup.slot)return null;
  return position;
 }
 function confirmedPickup(pickup,position){
  const shell=ROUND_SHELLS[pickup.slot];
  return position.age<ROUND_POSITION_MAX_AGE&&position.seatBlend<.1&&Math.hypot(position.x-shell.x,position.z-shell.z)<=ROUND_CONFIRMED_RANGE;
 }
 function checkPickup(){
  const pickup=pendingPickup;
  if(!pickup?.settle)return;
  const position=currentPickup(pickup);
  if(!position)pickup.settle(false);
  else if(performance.now()>=pickup.until){
   noticePickup(pickup,PICKUP_WAIT_ERROR);
   pickup.settle(false);
  }else if(confirmedPickup(pickup,position))pickup.settle(true);
 }
 function waitForPickup(pickup){
  return new Promise(resolve=>{
   const timer=setTimeout(draw,PICKUP_WAIT);
   pickup.settle=value=>{clearTimeout(timer);pickup.settle=null;resolve(value);};
   draw();
  });
 }
 async function collect(slot){
  if(pendingPickup||state.busy||!ROUND_SHELLS[slot])return false;
  const roundId=state.round?.id,leaseId=getPickupPresence()?.leaseId;
  if(!roundId||!leaseId)return false;
  const pickup={roundId,leaseId,slot,until:performance.now()+PICKUP_WAIT,settle:null,sending:false};
  const position=currentPickup(pickup);
  if(!position)return false;
  pendingPickup=pickup;
  pickupNotice=null;
  try{
   if(!confirmedPickup(pickup,position)&&!await waitForPickup(pickup))return false;
   return await client.collect(slot,()=>{
    const latest=currentPickup(pickup);
    if(!latest)return false;
    if(performance.now()>=pickup.until||!confirmedPickup(pickup,latest)){
     noticePickup(pickup,PICKUP_WAIT_ERROR);
     return false;
    }
    pickup.sending=true;
    return true;
   });
  }finally{pendingPickup=null;draw();}
 }
 const timer=setInterval(draw,250);client.startPolling();
 return{ready(){available=true;syncWorld();void client.refresh();draw();},unavailable(){available=false;draw();},presenceChanged(){const status=getPresence()?.status;if(status!==lastConnection){lastConnection=status;syncWorld();draw();}else checkPickup();},lock(message){accessEnded=true;pickupNotice=null;client.lock(message);},collect,dispose(){available=false;pendingPickup?.settle?.(false);clearInterval(timer);client.dispose();hud.remove();dialog.remove();launch.remove();}};
}
